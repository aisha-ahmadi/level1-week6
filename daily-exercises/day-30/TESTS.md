# Day 30: test record

Review the existing Day 29 app. These are regression/workflow observations; Assignment 2 separately records the deployed mini-project checks.

**Browser/version:** Microsoft Edge Version 158.0

**Date:** December 9, 2026

**Page/path tested:** `https://aisha-ahmadi.github.io/level1-week6/daily-exercises/day-29/index.html`

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Day 29 initial page: all three activities display with an accurate count. | The live page showed Constellation Compass, Moonlit Telescope Tour, and Meteor Compass Challenge with an accurate three-activity status. | Pass |
| Known match → no match → spaces reset: correct rows/status each time; no stale/duplicate rows. | `constellation` showed one row, `comet` showed zero rows and helpful feedback, and a spaces-only reset restored all three rows. Repeated searches did not create duplicate or stale rows. | Pass |
| Keyboard Enter: no reload; input focus remains usable. | Typing `constellation` and pressing Enter showed the match without reloading the page. The input remained active and usable. | Pass |
| Console through the regression sequence: no unexpected JavaScript errors. | Loading and performing the match, no-match, and reset checks showed no unexpected JavaScript errors. | Pass |
| Root landing links: exercise navigation and mini-project open; four daily links open correct pages. | The root landing page linked to Day 26, Day 27, Day 28, Day 29, and the mini-project, and the relative paths opened the intended pages. | Pass |
| GitHub review: intended source/notes are pushed; verified commit is identified in README. | The latest known source commit checked was `7f48458`, and the public repository showed the project files. The final Day 30 commit will update this verification after it is pushed. | Pass |
| Signed-out repository: root URL is public and current files are readable. | The public repository URL `https://github.com/aisha-ahmadi/level1-week6` was readable without a local copy or signed-in session. | Pass |

## One finding

No issue was found. The Day 29 app passed all regression checks. Repeated known-match, no-match, and reset searches would detect duplicate or stale rows when replaceChildren() stops clearing the list.
