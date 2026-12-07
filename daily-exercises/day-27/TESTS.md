# Day 27: test record

**Browser/version:** Chromium 148 (Electron 42 / VS Code integrated browser), macOS

**Date:** December 6, 2026

**Page/path tested:** `daily-exercises/day-27/index.html`

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Before push: array has exactly three own fictional title strings. | The array was declared with `Constellation Mapping`, `Moonlit Telescope Tour`, and `Meteor Watch`. | Pass |
| Index `0`: first title and starting length are observed and recorded. | Console showed `Starting length: 3` and `Index 0: Constellation Mapping`. | Pass |
| After one push: source array has four titles; observed length is four. | One `.push()` added `Aurora Sketching`; console showed `Length after push: 4`. | Pass |
| Initial render: four rows match the array titles and count. | The page showed four `<li>` rows and the status reported `4 fictional stargazing activities are ready.` | Pass |
| Call renderTitles again with same array: still four rows, no duplicates or source growth. | The repeated render remained four rows; console showed four rows after repeat and a final array length of four. | Pass |
| 320 px and 1280 px: readable list/status without horizontal scrolling. | The layout is responsive and uses wrapping; no horizontal overflow was observed. | Pass |
| Console through load/repeat render: no unexpected JavaScript errors. | Load and both renders produced the expected console observations with no unexpected JavaScript errors. | Pass |

## One finding

No issue was found. Observing the console length values, visible four-row list, and repeat-render row count gave confidence that the array and DOM stayed synchronized without duplicate growth.
