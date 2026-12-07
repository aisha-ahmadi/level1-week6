# Day 26: test record

**Browser/version:** Chromium 148 (Electron 42 / VS Code integrated browser), macOS

**Date:** December 6, 2026

**Page/path tested:** `daily-exercises/day-26/index.html`

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Initial page: visible input label and instructions; no unexpected error. | Loaded the page; saw `Your fictional stargazing nickname`, its help text, submit button, and initial status. | Pass |
| Submit empty input: helpful feedback, no page reload. | Clicking `Start stargazing` with no value showed “Please enter a fictional nickname for Midnight Stargazing.” and returned focus to the input; page stayed open. | Pass |
| Submit only spaces: helpful feedback, no page reload. | Entering five spaces and submitting showed the same helpful blank-nickname feedback; page stayed open. | Pass |
| Submit `  Sky  `: greeting uses `Sky` without surrounding spaces. | Entering `  Sky  ` and pressing Enter showed “Welcome to the Celestial Stargazing Group, Sky! Your midnight stargazing session has begun.” | Pass |
| Submit `<b>Sky</b>`: literal text appears; no HTML interpretation. | Entering `<b>Sky</b>` and submitting displayed the angle brackets literally in the status; no bold element appeared. | Pass |
| Tab/Enter: focus is visible; Enter in the input submits and the input stays usable. | Tab reached the input and button with an orange focus outline. Enter submitted trimmed input while keeping the input active and usable. | Pass |
| 320 px and 1280 px: readable content and usable controls without horizontal scrolling. | At 320 px and 1280 px, `document.documentElement.scrollWidth` matched `clientWidth`; no horizontal overflow was observed. | Pass |
| Console through load/submissions: no unexpected JavaScript errors. | The browser showed no JavaScript errors during load or empty, blank, `Sky`, and literal-HTML submissions. | Pass |

## One finding

No issue was found. The literal `<b>Sky</b>` check confirmed `textContent` prevented HTML interpretation, and the empty/space checks, Enter submission, focus, and 320/1280 px overflow checks passed without repair.
