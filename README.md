# CPhO training log

A study site for the Canadian Association of Physicists (CAP) High School Prize Exam, the qualifier for the Canadian Physics Olympiad camp.

- **Today:** the next session, step by step, with a shared timer and dates
- **Plan:** 17 weeks and 51 sessions. Do a week's sessions on any days, in any order
- **Lessons:** 28 lessons with diagrams and worked examples
- **Problems:** 253 original problems with solutions, plus 12 long problems with marking schemes
- **Real CAP questions by topic** at the end of each lesson, from the 2012 to 2016 papers
- **Past papers:** links to 21 CAP papers, 24 F=ma papers and 11 USAPhO papers, with an answer sheet that times you, marks itself and sorts your misses by lesson
- **Answer keys:** AAPT's official F=ma keys, CAP's official answers for 2024 to 2026, and unofficial AI-solved CAP keys for 2004 to 2023, each with a short note per question (`src/data/cpho-cap-keys.json`)
- **Mistakes:** every miss comes back after 7 days, then 21

## Put it online

In the repository on GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main`, `/ (root)` → Save**. The site appears at `https://<username>.github.io/cpho/` after a minute or two.

There is nothing to compile. The HTML in this repository is the finished site. Progress is saved in your browser. To continue on another computer, open **Guide → Use it on more than one computer** and connect your GitHub account. That keeps a copy in a secret gist only you can change.

## Change something

The pages are generated. Edit the files in `src/`, then rebuild:

```
npm install
npm run build
npm run check
```

| File | What it holds |
|---|---|
| `src/lessons/*.md` | Lessons and problems |
| `src/lessons/long.md` | Long problems and marking schemes |
| `src/data/plan.js` | Weeks, sessions and steps |
| `src/data/papers.js` | Links to past papers |
| `src/data/papermap.json` | Topic of each question on 12 CAP papers |
| `src/figures.js` | Diagrams |
| `src/assets/` | Styles and scripts |

`npm run check` recalculates every numeric answer from the `check:` lines next to each problem. It needs Python 3 and nothing else.

## Credits

Lessons and problems are original. Past papers belong to CAP, UBC and AAPT, so they are linked and not copied here. Maths is set with [KaTeX](https://katex.org) (MIT). Fonts are STIX Two Text and Barlow Semi Condensed (SIL Open Font License). Their licences are in `licences/`.
