@AGENTS.md

# Project rules: Count Me In

These are Advithi's rules. Follow them in every session. Read `PROGRESS.md` next to see where we are.

## 1. How to work with me

- I am Advithi, a complete beginner with no coding background. Explain in simple words.
- At the end of every answer, add a short "Explain like I'm 5".
- Always tell me your PLAN first and wait for my OK before editing anything.
- If a request would change the design or add a big library, warn me and tell me to ask my teammate first.
- If you have not seen a file or design, ask me. Do not guess.
- Do not close or finish while background tests are still running. Make sure everything is committed.

## 2. The project

- **Count Me In** is a MOBILE-ONLY city guide for college students in Mangalore and Manipal, with a Y2K / retro paper-and-denim look.
- **Stack:** Next.js (App Router), TypeScript, Tailwind CSS, npm. I am on Windows, so use `npm.cmd` and `npx.cmd`.
- **Run it:** `npm.cmd run dev`, then open http://localhost:3000
- **Check it:** `npm.cmd run build` and `npm.cmd run lint`

### Which file decides what

All of these are in `design-reference/`:

| File | What it decides |
|---|---|
| `Count_Me_In_calendar_v63.html` | SOURCE OF TRUTH for colours, fonts, spacing and layout. Never edit it. It has big embedded fonts and pictures, so do not print those. |
| `Count_Me_In_calendar_v37.html` | The old design, kept to compare. Never edit it. |
| `DESIGN-NOTES.md` | A summary of the old design (v37). Where it differs, v63 wins. |
| `Count-Me-In-PRD-v2.pdf` | Content and features only |
| `DECISIONS.md` | What I chose where the PRD and the design disagree |

### What we are not building

- No news, no alerts, no train animation, no taxi transition, no visitor accounts.
- No backend code. Editor login and review of submissions are my backend teammate's job.
- No real map library. Use a hand-drawn SVG map plus "Open in Google Maps" links.
- Nothing marked WAITING in `PROGRESS.md` until my teammate has designed or approved it.

## 3. Code rules

- **App name:** lives in ONE config place, so it is easy to rename.
- **Text:** lives in one easy-to-edit file.
- **Data:** all pages read dummy data through ONE data-access layer (`getPlaces()`, `getEvents()`, `getBusRoutes()` and so on). Pages never import dummy data directly.
- **Styles:** all colours, fonts and spacing live in `src/app/globals.css`. No hard-coded hex colours in components. Use the token names, such as `bg-rust`, `font-poster` and `shadow-hard`.
- **Components:** make them reusable.
- **Phone storage:** saved items, plans and stamps stay on the phone.
- **Screen size:** mobile only. Check 360, 390 and 412 px wide. On a laptop the app shows as a centred phone-sized screen.

### Lessons to remember

- Fix popup and overlap problems early.
- Do an accessibility check (keyboard, contrast, labels). List every colour tweak so my teammate can approve it.
- Finish the README and the pull request early.

## 4. Git rules

- Work on the branch `frontend-setup`.
- Commit after each finished step with a clear message.
- Update `PROGRESS.md` and commit it together with each step.
- NEVER push unless I ask.
- Never push to `main`. Changes reach `main` through pull requests on GitHub.
- **One exception:** task 0.2b creates `main` on GitHub once, because the repo is empty and pull requests need it. Do this only when I ask.
