# Exam Practice

Two installable practice apps (PWAs), served by GitHub Pages:

- `falisha/` – Falisha, Grade 5
- `azlan/` – Azlan, Grade 3

Each app has a subject menu. Questions are generated fresh for every test, with instant marking, topic scores and a mistakes review. Works offline after the first visit; updates arrive automatically when online.

## Adding a subject
1. Add `build/subjects/<kid>/<subject>.js` that calls `SUBJECTS.push({id, name, icon, topics})`.
2. Run `python3 build/build_kid_apps.py` and commit.
