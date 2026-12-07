# Day 28: Render activity objects

**Class:** Wednesday, December 2, 2026

**Assignment:** Part of Assignment 1; this day earns up to 1 of its 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST (America/Tegucigalpa).

## Files and run instructions

From the repository root, edit `daily-exercises/day-28/index.html`, `style.css`, and `script.js`. This README and `TESTS.md` stay beside those files. Save everything. Open this folder's `index.html` in a browser from Finder/File Explorer, or follow [the exercise navigation](../index.html). Refresh after edits and use the browser Console. Do not run the DOM script with Node.

## Build it step by step

1. In `index.html`, add a meaningful heading, empty list, and polite result-count/status paragraph. Keep external CSS and deferred script links.
2. In `script.js`, create three original fictional activity objects in an array. Use the same properties on every object: `title` string, `topic` string, and `minutes` number.
3. Read an object's properties and explain the difference between the object at index `0` and that object's `.title` value.
4. Define `renderActivities(items)`. Clear the previous rows with `.replaceChildren()` before looping. Use `for...of`, `document.createElement`, `.textContent`, and `.append()` to create fresh rows showing title, topic, and duration with labels. Do not use `innerHTML`.
5. Update the visible count accurately. Render the full array on load. Test repeat rendering and `renderActivities([])`, then restore the normal three-item initial render. An empty collection must remove old rows.
6. Save, open this day's `index.html` in a browser, complete `TESTS.md`, repair/retest, then commit/push and inspect GitHub. No search form is required today.

## Explain my own work

- Your object shape and three fictional records: Every record uses `title` and `topic` strings plus a numeric `minutes` value. The records are Constellation Mapping (30 minutes), Telescope Tour (25 minutes), and Meteor Wish Session (20 minutes).
- Explain `activities[0]` versus `activities[0].title`: `activities[0]` is the complete first object containing `title`, `topic`, and `minutes`; `activities[0].title` reads only the string `Constellation Mapping`.
- Your render function and selected container/status IDs: `renderActivities(items)` uses `#activity-list` for the `<ul>` rows and `#activity-status` for the live count.
- Why clear before looping: `replaceChildren()` removes old rows before rebuilding. This prevents stale or duplicate content during repeat and empty-array renders.
- Actual repeat/empty-array test and how you restored initial display: Browser console checks showed three rows after repeat rendering, zero rows and a zero status after `renderActivities([])`, and three restored rows after calling `renderActivities(activities)` again.
- Issue/repair/retest or honest no-issue finding: No issue was found. Initial, repeat, empty, and restored displays all matched their expected counts, and both 320 px and 1280 px views had no horizontal overflow.

## Ready for review

- [x] Required behavior works in this day's own page.
- [x] `TESTS.md` contains actual observations, not prefilled claims.
- [x] These explanations match my element and function names and data.
- [ ] Intended changes are committed, pushed, and visible in my public repository.

[Back to root README](../../README.md). Submit only the root public repository URL to Moodle Assignment 1; do not submit a day-folder or live URL. Submit the same root URL separately to Assignment 2. See the complete assignment in the Week 6 student pack for the rubric.
