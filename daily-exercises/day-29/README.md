# Day 29: Find matching activity objects

**Class:** Thursday, December 3, 2026

**Assignment:** Part of Assignment 1; this day earns up to 1 of its 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST (America/Tegucigalpa).

## Files and run instructions

From the repository root, edit `daily-exercises/day-29/index.html`, `style.css`, and `script.js`. This README and `TESTS.md` stay beside those files. Open this folder's `index.html` in a browser from Finder/File Explorer, or follow [the exercise navigation](../index.html). Refresh after edits and use the browser Console. Do not run the DOM script with Node.

## Build it step by step

1. Create this day's own three-object array with `title`, `topic`, and numeric `minutes`. Choose original fictional titles so one query finds one result and another finds at least two.
2. Build a labeled search form, native submit button, result list, and polite status paragraph in `index.html`. Keep the form present in every result state. Empty submission is a reset; do not block it with `required`.
3. Define `findActivities(items, query)`. Normalize query with `.trim().toLowerCase()`, create a new array, and use `for...of` plus `.push()` to collect objects whose lowercased titles `.includes()` the query. Return the new array, including for blank/whitespace input. Do not mutate or return the original array. Do not use `.filter()` in place of the required loop.
4. Define a separate `renderActivities(items)`. Clear previous rows, create safe DOM elements with `document.createElement`/`.textContent`, append them, and update the status. A no-match result leaves zero rows and helpful feedback. Do not use `innerHTML`.
5. Render all three objects on load. On form submit, prevent the default, read current `.value`, call the search function, then render the returned collection. Erase/submit empty input to restore all. Preserve usable keyboard focus.
6. Save, open this day's `index.html` in a browser, complete every `TESTS.md` case with your actual queries and observations, repair/retest, then commit/push and inspect GitHub.

## Explain my own work

- Your fictional collection and useful test queries: The collection contains Constellation Compass (35 minutes), Moonlit Telescope Tour (25 minutes), and Meteor Compass Challenge (20 minutes). `constellation` is a one-match query, `compass` is a multiple-match query, and `comet` is a no-match query.
- Explain findActivities parameters, returned value, and why the result is a new array: `findActivities(items, query)` receives the source array and current form query, normalizes the query, and returns `matches`. It pushes matched objects into a newly created array, so a blank or filtering search never returns or mutates the source array.
- Trace a real query from form value to matching collection to visible rows: For `  compass  `, the submit handler calls `event.preventDefault()` and reads `titleQuery.value`; `findActivities` trims and lowercases it to `compass`, finds Constellation Compass and Meteor Compass Challenge with `includes()`, and `renderActivities(matches)` clears and rebuilds the list with those two rows.
- Explain the separate search/render responsibilities: `findActivities` decides and creates the matching collection; `renderActivities` only clears and creates DOM rows and updates the status for any returned collection.
- What confirms the source array still has its original three objects: Console logging showed `Source array length: 3`, and the blank search confirmed `blankResult !== activities` while returning all three objects. Repeated and reset searches continued to show the original collection.
- Issue/repair/retest or honest no-issue finding: No issue was found. Browser checks confirmed one, multiple, mixed-case, spaced, no-match, empty, and spaces-only searches, with no stale rows or JavaScript errors.

## Ready for review

- [x] Required behavior works in this day's own page.
- [x] `TESTS.md` contains actual observations, not prefilled claims.
- [x] These explanations match my element and function names and data.
- [ ] Intended changes are committed, pushed, and visible in my public repository.

[Back to root README](../../README.md). Submit only the root public repository URL to Moodle Assignment 1; do not submit a day-folder or live URL. Submit the same root URL separately to Assignment 2. See the complete assignment in the Week 6 student pack for the rubric.
