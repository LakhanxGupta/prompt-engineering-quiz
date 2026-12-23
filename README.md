# Prompt Engineering Quiz (SCSE4041)

A practice quiz for the Prompt Engineering end-term exam: **1,238 multiple-choice questions** with explanations, covering Modules I–IV.

| Module | Course bank | New | Total |
|---|---|---|---|
| I. Introduction to Prompt Engineering | 50 | 264 | 314 |
| II. Advanced Prompting Techniques | 50 | 225 | 275 |
| III. Practical Applications, Ethics and Security | 50 | 250 | 300 |
| IV. Tools, Platforms and Agents | 50 | 299 | 349 |

> The new questions and explanations have not been reviewed by faculty. If one disagrees with your course notes, go with the notes, and please open an issue.

## Get it

On this page, press **Code → Download ZIP**, then unzip it. Or with Git:

```sh
git clone https://github.com/LakhanxGupta/prompt-engineering-quiz.git
cd prompt-engineering-quiz
```

## Run it

**Nothing to install:** open the folder and double-click `index.html`. It opens in your browser.

| System | From a terminal, inside the folder |
|---|---|
| Linux | `xdg-open index.html` |
| macOS | `open index.html` |
| Windows | `start index.html` |

**Or run a local server** (needs [Node.js](https://nodejs.org); same command on all three systems):

```sh
npm start
```

Then open http://localhost:8766.

**On a phone:** run `npm run phone` on your computer and open the address it prints, with both devices on the same Wi-Fi. Anyone on that network can open the quiz while it runs. On Windows, allow Node.js if the firewall asks. On iPhone, Share → Add to Home Screen makes it open like an app.

## How to study with it

Pick a module and a set, then press **Start quiz**.

1. **Original bank** (200): the course's practice questions.
2. **Core new** (289): the most important of the new questions.
3. **All new** (1,038): finer detail, if you have time.

Press **Flag** on anything you get wrong, then revise from the **Flagged** page.

## Features

- Questions and options are shuffled for every quiz.
- After you submit: right or wrong, what the concept means, and why the answer is correct.
- An unfinished quiz resumes where you left off.
- History with scores and a per-module breakdown.
- Export and Import move your progress between browsers.

Progress is saved in your browser, so each browser or device keeps its own. Keep the folder in the same place, or export a backup before moving it.

## Edit questions

Change `data/bank.json` or `data/new.json`, then run `npm run build`.

| File | What it is |
|---|---|
| `index.html`, `app.js`, `style.css` | The app |
| `questions.js` | The question bank the app loads (built from `data/`) |
| `data/` | Source questions |
| `build.js` | Builds `questions.js` |
| `serve.js` | Local server |
