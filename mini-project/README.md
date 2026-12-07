# Assignment 2: Fictional workshop finder

## Plan

- Theme and intended visitor: Moonlight Makers is a fictional evening craft studio for adult hobbyists seeking calm, creative workshops.
- User story: As an evening hobbyist, I want to find a Moonlight Makers workshop by title, so that I can choose a craft activity that fits my interests.
- Acceptance criteria: initial load shows all three workshops; title search finds intended matches; no-match search removes all rows and gives feedback; empty or spaces-only submission restores all workshops; repeated searches do not duplicate rows; keyboard users can tab and submit visibly; the layout works at 320 px and 1280 px.
- Three fictional workshop objects: Moon Lantern Painting (Painted lanterns, 90 minutes), Lantern Light Storytelling (Shadow stories, 60 minutes), and Star Map Sketching (Fictional cartography, 45 minutes).
- Planned queries: `moon` one match, `lantern` multiple matches, and `comet` no match.

## Implementation

- Function and elements: `findWorkshops(items, query)` performs normalized title matching and returns a new array. `renderWorkshops(items)` updates `#workshop-list` and `#workshop-status`.
- Object shape: every object has `title`, `topic`, and numeric `minutes` properties.
- Search trace: entering `lantern` submits to the form handler, which calls `event.preventDefault()`, reads `workshopQuery.value`, and passes `lantern` to `findWorkshops`. The function trims and lowercases it and pushes Moon Lantern Painting and Lantern Light Storytelling into a new array; the renderer clears old rows and displays both workshops plus the status.
- Search versus render: search owns matching and data preservation; render owns DOM clearing, safe element creation, row append operations, and status text.
- Source preservation: the source array remains three objects because the search function creates and returns `matches` and never changes `items`.

## Local testing

`TESTS.md` records verified local browser observations for initial, one-match, multiple-match, mixed-case, surrounding-spaces, no-match, empty, spaces-only, repeated, keyboard, responsive, and console checks.

## Publishing status

- Root public repository URL: `https://github.com/aisha-ahmadi/level1-week6`
- Actual live mini-project URL: `https://aisha-ahmadi.github.io/level1-week6/mini-project/`
- Verified Pages branch/folder: `main / (root)`
- Tested source-code commit: `b5ed8c6`
- Deployed browser/date: `December 6, 2026, Microsoft Edge Version 158.0`
- Remaining issue: The app implementation and local/live verification are complete. `No known remaining issue`

## Ready for review

- [x] Own theme, purpose, acceptance criteria, and three records are documented.
- [x] Functions, form, safe rendering, search states, and source preservation work.
- [x] Local and deployed tables contain real observations for all required checks.
- [x] Labels, keyboard focus, polite status, and both widths are checked locally.
- [x] Root landing navigation and live URL evidence are verified.
