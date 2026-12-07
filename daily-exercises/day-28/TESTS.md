# Day 28: test record

**Browser/version:** Chromium 148 (Electron 42 / VS Code integrated browser), macOS

**Date:** December 6, 2026

**Page/path tested:** `daily-exercises/day-28/index.html`

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Object inspection: three records use title/topic strings and numeric minutes. | Console showed three objects. All three had string `title` and `topic` values and numeric `minutes` values. | Pass |
| Initial display: exactly three rows, each with title, topic, and labeled duration. | The page showed Constellation Mapping, Telescope Tour, and Meteor Wish Session, each with title, topic, and labeled duration. | Pass |
| Property read: index `0` object and its `.title` value are distinguished in notes. | Console showed the complete first object and separately showed `Index 0 title: Constellation Mapping`. | Pass |
| Repeat render: still three rows, no stale/duplicate rows. | Console showed `Rows after repeat render: 3`, and the visible list remained at three rows. | Pass |
| Render empty array: zero rows and an accurate zero status. | Console showed `Rows after empty render: 0`; status became `0 fictional stargazing activities are ready.` | Pass |
| Restore full array: initial three rows return. | Calling `renderActivities(activities)` restored three rows and the status returned to three activities. | Pass |
| 320 px and 1280 px: all properties readable without horizontal scrolling. | At 320 px and 1280 px, `scrollWidth` matched `clientWidth` at 320 and 1280 pixels. | Pass |
| Console through normal/empty/repeat checks: no unexpected JavaScript errors. | Console showed object data and 3/0/3 render counts with no unexpected JavaScript errors. | Pass |

## One finding

No issue was found. The repeat, empty, and restore console counts matched the visible list and status, and both responsive-width checks passed without horizontal overflow.
