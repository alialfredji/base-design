#!/usr/bin/env node
// Base-design audit: loads a page at phone + desktop sizes, light + dark, and checks
// the rules from SKILL.md that a machine can check. Prints a short report and saves
// screenshots so you can LOOK at them (always look; passing checks ≠ good design).
//
// Usage: node audit.mjs <url-or-file> [outDir] [--root dir] [--states "#a,#b"]
//   e.g. node audit.mjs dist/index.html /tmp/shots
//   --root    folder to serve local files from. Default: the nearest ancestor of the file
//             that holds a .git, package.json or references/ folder, else the file's folder.
//   --states  extra URL hashes to audit on phone (flows, tabs, steps), e.g. "#tid,#uppgifter"
// Needs playwright-core (auto-installed next to this script on first run) and a
// Chromium from ~/Library/Caches/ms-playwright or a system Chrome.
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import os from "node:os";

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(here, "package.json"));
let pw;
try { pw = require("playwright-core"); } catch {
  console.error("installing playwright-core next to the audit script (one time)…");
  execSync("npm i --silent --no-audit --no-fund playwright-core@1.57.0", { cwd: here, stdio: "inherit" });
  pw = require("playwright-core");
}

const argv = process.argv.slice(2);
const flag = (n) => { const i = argv.indexOf(n); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const rootFlag = flag("--root");
const states = (flag("--states") || "").split(",").map((x) => x.trim()).filter(Boolean);
const arg = argv[0];
if (!arg) { console.error("usage: node audit.mjs <url-or-file> [outDir]"); process.exit(2); }
// Local files are served over a throwaway HTTP server (file:// blocks ES modules).
// The server root is the current directory when the file is inside it, else the file's folder.
let url = arg, server;
if (!/^https?:|^file:/.test(arg)) {
  const { createServer } = await import("node:http");
  const { readFile } = await import("node:fs/promises");
  const { extname, relative, sep } = await import("node:path");
  const file = resolve(arg);
  const findRoot = (d) => { for (let c = d; ; c = dirname(c)) { if (["references", ".git", "package.json"].some((m) => existsSync(join(c, m)))) return c; if (dirname(c) === c) return d; } };
  const root = rootFlag ? resolve(rootFlag) : findRoot(dirname(file));
  const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".woff": "font/woff" };
  server = createServer(async (req, res) => {
    const p = resolve(root, "." + decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (!p.startsWith(root)) { res.writeHead(403).end(); return; }
    try { const body = await readFile(p); res.writeHead(200, { "content-type": types[extname(p)] || "application/octet-stream" }).end(body); }
    catch { res.writeHead(404).end(); }
  });
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  url = `http://127.0.0.1:${server.address().port}/${relative(root, file).split(sep).join("/")}`;
}
const out = resolve(argv[1] || join(os.tmpdir(), "base-design-audit"));
mkdirSync(out, { recursive: true });

function findChrome() {
  const cache = join(os.homedir(), "Library/Caches/ms-playwright");
  if (existsSync(cache)) {
    for (const d of readdirSync(cache).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse()) {
      for (const sub of ["chrome-mac-arm64", "chrome-mac-x64", "chrome-mac"]) {
        const p = join(cache, d, sub, "Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing");
        if (existsSync(p)) return p;
      }
    }
  }
  const sys = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  return existsSync(sys) ? sys : undefined;
}

const MIN_TAP = 40; // hard floor on touch. SKILL.md target is 44; 40 is allowed only for inline chips/segments
const browser = await pw.chromium.launch({ executablePath: findChrome() });
const problems = [];
const runs = [
  { name: "phone-light", vp: { width: 390, height: 844 }, scheme: "light", mobile: true },
  { name: "phone-dark", vp: { width: 390, height: 844 }, scheme: "dark", mobile: true },
  { name: "phone-small", vp: { width: 360, height: 640 }, scheme: "light", mobile: true },
  { name: "desktop-light", vp: { width: 1440, height: 900 }, scheme: "light", mobile: false },
];

for (const st of states) runs.push({ name: "state-" + st.replace(/[^\w-]/g, ""), vp: { width: 390, height: 844 }, scheme: "light", mobile: true, hash: st.startsWith("#") ? st : "#" + st });
for (const r of runs) {
  const ctx = await browser.newContext({ viewport: r.vp, colorScheme: r.scheme, deviceScaleFactor: 2, hasTouch: r.mobile, isMobile: r.mobile });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => m.type() === "error" && !/favicon/.test(m.location()?.url || "") && errs.push(m.text()));
  try {
    await page.goto(url, { waitUntil: "load", timeout: 30000 });
    if (r.hash) { await page.waitForTimeout(400); await page.evaluate((h) => { location.hash = h; }, r.hash); }
  }
  catch (e) { problems.push(`[${r.name}] page failed to load: ${e.message.split("\n")[0]}`); await ctx.close(); continue; }
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(out, r.name + ".png") });
  if (r.name === "phone-light" || r.name === "desktop-light") await page.screenshot({ path: join(out, r.name + "-full.png"), fullPage: true });

  const res = await page.evaluate(({ mobile, MIN_TAP }) => {
    const vis = (el) => { const s = getComputedStyle(el); const b = el.getBoundingClientRect(); return s.visibility !== "hidden" && s.display !== "none" && b.width > 0 && b.height > 0; };
    const label = (el) => (el.getAttribute("aria-label") || el.textContent || el.id || el.className || el.tagName).toString().trim().slice(0, 40);
    const o = {};
    o.overflowX = document.documentElement.scrollWidth - innerWidth;
    o.viewport = document.querySelector('meta[name="viewport"]')?.content || null;
    o.themeColor = !!document.querySelector('meta[name="theme-color"]');
    o.smallInputs = [...document.querySelectorAll("input:not([type=checkbox]):not([type=radio]):not([type=range]), select, textarea")]
      .filter(vis).filter((i) => parseFloat(getComputedStyle(i).fontSize) < 16).map(label);
    o.smallTargets = !mobile ? [] : [...document.querySelectorAll("button, a[href], [role=button], [role=tab], input[type=checkbox], input[type=radio], summary")]
      .filter(vis).filter((el) => { const b = el.getBoundingClientRect(); return b.height < MIN_TAP || b.width < MIN_TAP; })
      .filter((el) => !el.closest("label")?.getBoundingClientRect || el.closest("label").getBoundingClientRect().height < MIN_TAP)
      .map(label);
    // content spilling out of its container (cards, buttons, rows): right edge past the parent's padding box
    o.spill = [...document.querySelectorAll("main *, .sheet *, body > *")].filter(vis).filter((el) => {
      const p = el.parentElement; if (!p || p === document.body) return false;
      const ps = getComputedStyle(p); if (/(auto|scroll|hidden)/.test(ps.overflowX)) return false;
      const cs = getComputedStyle(el);
      if (cs.position === "fixed" || cs.position === "absolute") return false;
      if (parseFloat(cs.marginRight) < 0) return false;                 // intentional bleed (chips, lists to the edge)
      return el.getBoundingClientRect().right - p.getBoundingClientRect().right > 1.5;
    }).slice(0, 5).map(label);
    o.unnamedButtons = [...document.querySelectorAll("button, [role=button]")].filter(vis)
      .filter((b) => !(b.getAttribute("aria-label") || b.textContent.trim() || b.title)).length;
    o.tinyText = [...document.querySelectorAll("body *")].filter((el) => el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && vis(el))
      .filter((el) => parseFloat(getComputedStyle(el).fontSize) < 11).length;
    o.bodyBg = getComputedStyle(document.body).backgroundColor;
    return o;
  }, { mobile: r.mobile, MIN_TAP });

  const p = (msg) => problems.push(`[${r.name}] ${msg}`);
  if (res.overflowX > 0) p(`horizontal scroll: page is ${res.overflowX}px wider than the viewport`);
  if (r.mobile && !/width=device-width/.test(res.viewport || "")) p("missing <meta name=viewport content=\"width=device-width, initial-scale=1, viewport-fit=cover\">");
  if (r.mobile && res.viewport && !/viewport-fit=cover/.test(res.viewport)) p("viewport lacks viewport-fit=cover (safe-area insets will be 0 on iPhone)");
  if (!res.themeColor && r.name === "phone-light") p("no <meta name=theme-color> (browser chrome won't match the app)");
  if (r.mobile && res.smallInputs.length) p(`inputs under 16px (iOS Safari zooms on focus): ${res.smallInputs.slice(0, 6).join(" | ")}`);
  if (res.smallTargets.length) p(`${res.smallTargets.length} tap targets under ${MIN_TAP}px: ${res.smallTargets.slice(0, 6).join(" | ")}`);
  if (res.spill?.length) p(`content spills out of its container: ${res.spill.join(" | ")}`);
  if (res.unnamedButtons) p(`${res.unnamedButtons} buttons with no text or aria-label`);
  if (res.tinyText) p(`${res.tinyText} visible text elements under 11px`);
  if (/rgba\(0, 0, 0, 0\)|transparent/.test(res.bodyBg)) p("body has no explicit background color");
  errs.forEach((e) => p("error: " + e));
  await ctx.close();
}
await browser.close();
server?.close();

console.log(problems.length ? `${problems.length} problem(s):\n- ` + problems.join("\n- ") : "No automated problems found.");
console.log(`Screenshots: ${out}/{${runs.map((r) => r.name).join(",")}}.png (+ phone-light-full, desktop-light-full)  ← open and look at every one.`);
process.exit(problems.length ? 1 : 0);
