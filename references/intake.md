# Intake: understand the request before drawing anything

Requests often come conversationally, sometimes dictated by voice, with the intent spread across several sentences. Turn the request into this brief first. Fill it from the conversation, the repo and common sense. **Ask only about a field that would change the build and can't be inferred.** Ask once, at most 1–3 questions, each with a recommended default.

```
Job        : the one thing the user is trying to get done ("know if my pay is right")
Who        : who uses it, how often, how expert (first-time testers? daily power use?)
Where      : phone-first / desktop-first / both. Shared as a URL? Installed?
Input      : what they give the app (typing, photo, file, paste, nothing)
Output     : the result they want to see, and its single most important number or state
Next action: what they do after seeing the output (save, send, copy, pay, share)
Surface    : mobile app | tool | dashboard | website | flow | document (see surfaces.md)
Must-haves : features explicitly asked for, all of them, none silently dropped
Not now    : things to leave out, written down so they aren't silently forgotten
Language   : UI language and number/date locale (Swedish users → sv-SE, "1 118 kr")
Data       : real, sample or simulated? Say plainly what is faked
```

## How to read conversational requests

- **"Easy", "not overwhelmed", "clear where to click"** means fewer things visible at once, one primary action per screen, and progressive disclosure. It does **not** mean fewer features: "all of the functionality should be there."
- **"Remove text", "not needed"** means delete hints, eyebrows, subtitles, explainer paragraphs and decorative containers. Keep labels, values, errors and consequences.
- **"Static"** means it needs touch: gestures, press feedback, sheets that move, transitions between periods.
- **"Don't stack things on top of each other"** means no modals on modals, no cards in cards, no long scroll of every setting. Use sheets and grouped lists.
- **"Top tier" or "like Linear/Vercel"** means the restraint of base-design, not more decoration.
- **"Something I can send to people"** means it must work on any phone browser with no login wall: a demo or sample-data path, a public link, and no dead ends.
- **"For family, friends or testers to try"** means non-technical first-time users. Make the first screen self-evident, write labels in their language, and skip jargon.
- **A product or app name** (e.g. "like <existing app>") means study what it does and do it better. Never copy its branding.

## Before building, decide and write down (1 line each)

1. **The primary screen**, and what is on it above the fold on a 390×844 phone.
2. **The one primary action**, and where the thumb finds it.
3. **What opens as a sheet**, and what (if anything) deserves its own page.
4. **The empty state** and the **sample-data path**.
5. **Which numbers need "explain this"** breakdowns.

Put these five lines in the project's DESIGN.md, or at the top of the reply if there is no project.

## After building, report like this

- **The link or file**, and how to try it ("tap *Try with sample data*").
- **What was built** as a short feature list in user terms.
- **What was checked:** the audit result, gestures tested, and screenshots looked at.
- **What wasn't checked** (real iPhone, real backend) and **what is simulated.**
- **Open decisions**, at most 3, each with a recommended default.
