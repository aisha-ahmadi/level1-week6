# Day 29: test record

**Browser/version:** Chromium 148 (Electron 42 / VS Code integrated browser), macOS

**Date:** December 6, 2026

**Page/path tested:** `daily-exercises/day-29/index.html`

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Initial load: all three objects and their properties appear with accurate status. | Three rows appeared: Constellation Compass, Moonlit Telescope Tour, and Meteor Compass Challenge, each with topic and duration; status showed three activities. | Pass |
| One-match query (record exact input): only the intended object appears. | Entering `constellation` showed only Constellation Compass and status showed one matching activity. | Pass |
| Multiple-match query (record exact input): at least two intended objects appear. | Entering `compass` showed Constellation Compass and Meteor Compass Challenge, with no Moonlit Telescope Tour row. | Pass |
| Mixed-case version of a known query: same matches. | Entering `CoMpAsS` returned the same two compass activities. | Pass |
| Known query with surrounding spaces: same matches. | Entering `  compass  ` returned the same two compass activities. | Pass |
| No-match query after a match: zero rows; old rows removed; helpful status. | Entering `comet` after matching searches removed all rows and showed `No activities matched that title. Try another search or clear the field to restore all activities.` | Pass |
| Submit empty input after filtering: all three objects return. | After filtering, submitting an empty field restored all three rows and the three-activity status. | Pass |
| Submit spaces-only input after filtering: all three objects return. | After filtering, submitting five spaces restored all three rows and the three-activity status. | Pass |
| Repeat known/no-match/reset searches: no duplicate or stale rows; source remains three objects. | Repeated searches stayed limited to intended rows or zero rows, resets restored exactly three rows, and the source array remained at length three. | Pass |
| Function check: returned collection is a new array; original records are unchanged. | Console reported `Blank search returns new array: true`, `Source array length: 3`, and matching arrays containing the intended titles. | Pass |
| Tab/Enter: visible focus, submit without reload, input remains usable. | Tab moved between the input and submit button; Enter submitted and the URL stayed unchanged while the input remained active and usable. | Pass |
| 320 px and 1280 px: usable controls/results without horizontal scrolling. | At 320 px and 1280 px, `scrollWidth` matched `clientWidth`; controls and rows remained readable. | Pass |
| Console through load/search/reset: no unexpected JavaScript errors. | Console showed source length three, new-array confirmation, one/multiple/no-match results, and no unexpected JavaScript errors. | Pass |

## One finding

No issue was found. The exact browser searches, console output, row counts, URL stability, and 320/1280 px overflow checks confirmed the search and reset behavior without repair.
