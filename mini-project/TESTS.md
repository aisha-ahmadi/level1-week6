# Assignment 2: fictional workshop finder test record

## Local testing

**Browser/version:** Chromium 148 (Electron 42 / VS Code integrated browser), macOS

**Date:** December 6, 2026

**Page/path tested:** `mini-project/index.html`

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Initial load: all three workshops and properties appear with accurate status. | The page showed Moon Lantern Painting, Lantern Light Storytelling, and Star Map Sketching, each with topic and duration. Status showed three workshops. | Pass |
| One-match query: exact one result, exact input recorded. | Entering `moon` displayed only Moon Lantern Painting and status reported 1 matching workshop. | Pass |
| Multiple-match query: at least two exact intended results. | Entering `lantern` displayed Moon Lantern Painting and Lantern Light Storytelling. | Pass |
| Mixed-case query: same matches as lowercase query. | Entering `LaNtErN` returned the same two lantern workshops. | Pass |
| Surrounding-spaces query: same matches with spaces trimmed. | Entering `  lantern  ` returned the same two lantern workshops. | Pass |
| No-match query: old rows removed and helpful status appears. | Entering `comet` removed all three old rows and showed helpful no-match feedback. | Pass |
| Empty reset: all three workshops return. | Submitting an empty field after filtering restored all three workshops and the three-workshop status. | Pass |
| Spaces-only reset: all three workshops return. | Submitting five spaces after filtering restored all three workshops and the three-workshop status. | Pass |
| Repeated known/no-match/reset searches: no duplicates or stale rows; source remains three. | Repeated searches produced only the intended rows or zero rows, resets restored exactly three rows, and the source remained three workshops. | Pass |
| Function check: search returns a new array and source objects remain unchanged. | Console showed source count 3 and `Blank search returns a new array: true`; blank search returned three results. | Pass |
| Labels, keyboard, and status: label visible, Tab/Enter usable, polite status present. | The visible label was associated with the input, Tab reached the input and submit button, Enter submitted without changing URL, and the status has `role="status"`. | Pass |
| 320 px and 1280 px: readable content with no horizontal scrolling. | At 320 px and 1280 px, `scrollWidth` matched `clientWidth`; no horizontal overflow was observed. | Pass |
| Console through load/search/reset: no unexpected JavaScript errors. | Load and searches logged expected source/match counts with no unexpected JavaScript errors. | Pass |

## One local finding

No issue was found. Initial, one-match, multiple-match, mixed-case, spaced, no-match, empty, and spaces-only searches all matched their expected rows and statuses. Responsive and console checks passed without repair.

## Published/deployed testing

**Browser/version:** `Microsoft Edge Version 158.0`

**Deployed date:** `December 6, 2026`

**Actual deployed URL:** `https://aisha-ahmadi.github.io/level1-week6/mini-project/`

**Source-code commit/hash tested:** `b5ed8c6`

**Pages branch/folder:** `main` `/ (root)`

| Deployed input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Live initial load: all three workshops and accurate status. | The live page showed all 3 workshops with accurate information. | Pass |
| Live one-match query: exact input and one intended row. |  Entered `moon` and it showed only Moon Lantern Painting and the one workshop status. | Pass |
| Live multiple-match query: exact input and at least two intended rows. | Entering `lantern` showed Moon Lantern Painting and Lantern Light Storytelling. | Pass |
| Live no-match query: zero rows and helpful status. | Entering `comet` removed all rows and displayed helpful no-match feedback. | Pass|
| Live empty and spaces-only reset: all three return. | Submitting empty and spaces-only values restored all three workshops. | Pass |
| Live mixed-case/spaces: normalized matches remain correct. | `LaNtErN` and `  lantern  ` produced the same two intended matches. | Pass |
| Live keyboard/focus/status and 320/1280 px layouts. | Tab/Enter submission worked; status was readable; both 320 px and 1280 px layouts had no horizontal overflow. | Pass |
| Live Console: no unexpected JavaScript or asset errors. | Loading and searching produced no unexpected console or asset errors. | Pass |

## Deployed finding

No issue was found. The live workshop finder passed all 8 checks on GitHub Pages.
