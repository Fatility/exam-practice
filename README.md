# Exam Practice

Two installable practice apps (PWAs) for school exam revision, hosted on GitHub Pages. Each child has a separate app, icon and subject list built from their own school syllabus.

| App | Child | Grade | Address |
|---|---|---|---|
| `falisha/` | Falisha | 5 | https://fatility.github.io/exam-practice/falisha/ |
| `azlan/` | Azlan | 3 | https://fatility.github.io/exam-practice/azlan/ |

The root `index.html` links to both apps.

## Features

- **Subject menu.** Current subjects for both children: Math, English, Science, Social Studies, Islamiyat and Urdu.
- **Generated questions.** Each test is built fresh from topic generators and question banks. Questions are not repeated until the pool for a topic is used up, and this is remembered across app restarts.
- **Weak-topic focus.** A full test covers every topic once, then gives the spare questions mostly to topics with low scores in the last 5 full tests. Missed questions are asked again in later tests, once per topic per test.
- **Practice and Exam modes.** Practice marks each answer instantly with an explanation. Exam mode is timed and marks at the end.
- **Difficulty levels.** Easy, Medium and Hard per subject. A child cannot drop below the level already reached.
- **Progress.** Averages, best and last scores, per-topic bars, stars, streaks and a mistakes review. Only full tests count toward the average.
- **Roblox time.** Exam-mode tests at Medium or Hard with 15 or more questions earn minutes: 90% gives 10, 100% gives 15, capped at 30 per day. During exam weeks, `build/src/rules.js` can limit earning to the next exam's subject.
- **Anti-cheat.** Leaving the app during a test is detected and recorded.
- **Message Dad.** The child can send a short note, which arrives by email.
- **Offline.** A service worker caches everything after the first visit. Finished tests wait in an on-device outbox until the device is online.
- **Automatic updates.** Every build changes the cache name, so tablets pick up a new version the next time the app opens online.

## Repository layout

```
build/
  build_kid_apps.py             Builds falisha/ and azlan/ from src/ and subjects/
  check_banks.js                Checks every fixed question bank (run: node build/check_banks.js)
  src/                          Shared app source (engine, UI, styles, HTML template, rules, score link)
  subjects/<kid>/<subject>.js   Question generators per child and subject
  score-sheet-apps-script.gs    Google Apps Script backend (copy kept for reference)
  make_icons.js                 Draws the app icons (run from build/ with Node and Playwright)
falisha/, azlan/                Built apps served by GitHub Pages (generated; do not edit by hand)
index.html                      Landing page
```

## Editing workflow

Edit only files under `build/`. Then rebuild and commit:

```bash
cd build
python3 build_kid_apps.py
cd ..
git add -A
git commit -m "Describe the change"
git push
```

The script copies the shared source into each app, writes `index.html`, `manifest.json` and a versioned `sw.js`, and removes subjects that no longer exist in `build/subjects/<kid>/`.

### Adding a subject

1. Create `build/subjects/<kid>/<subject>.js` that calls `SUBJECTS.push({id, name, icon, topics, tips})`. Base the topics on that child's syllabus.
2. Use one of these ids so the menu order is correct: `math`, `english`, `science`, `islamiyat`, `social-studies`, `computer`, `urdu`. Others sort last.
3. For fixed question banks, run `node build/check_banks.js`. It fails on repeated questions, an answer listed among its own wrong answers, fewer than 3 wrong answers or an empty explanation.
4. Rebuild, test in a browser, commit and push.

### Changing exam dates or temporary rules

Edit `build/src/rules.js` (times in UTC; Pakistan is UTC+5), then rebuild. It holds the exam dates, the Roblox reset time (minutes earned before it no longer count) and the `only` windows (between `from` and `until`, only that subject's exams earn Roblox time). An exam date in the settings sheet takes priority over the same date in `rules.js`.

## Scores backend

`build/src/score-link.js` holds `SCORE_URL`, the Google Apps Script web app address.

- **POST:** each finished test or message is appended to the *Exam Practice Scores* sheet. Reward alerts and messages are emailed.
- **GET:** returns targets, rewards and exam dates from the *Exam Practice Settings* sheet, plus the weekly board for both children.
- **Daily summary:** a trigger emails a summary at 20:00 Pakistan time.

After editing the `.gs` file, paste it into the Apps Script editor and deploy a new version. If the deployment address changes, update `SCORE_URL` and rebuild. Run `setupAndTest()` once from the editor after any account move.

## Privacy

This repository is public. Anything committed, including names and icon images, is visible to anyone and stays in the history. Do not commit photos, school details or personal data without deciding that first.
