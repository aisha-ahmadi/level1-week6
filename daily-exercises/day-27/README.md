# Day 27: Render an array of fictional titles

## Explain my own work

- Starting three titles: `Constellation Mapping`, `Moonlit Telescope Tour`, and `Meteor Watch`.
- Observed starting `.length` and index `0` value: The starting length was `3`, and `activityTitles[0]` was `Constellation Mapping`.
- Fourth title added with `.push()` and observed new length: I added `Aurora Sketching` with `.push()`, and the observed length became `4`.
- How an array string becomes a DOM list item: `renderTitles(items)` loops through each title with `for...of`, creates a `<li>` with `document.createElement`, assigns the string to `.textContent`, and appends it to the list.
- Why clear before the loop: `activityList.replaceChildren()` removes prior `<li>` elements before rebuilding the list, preventing duplicate rows during repeated renders.
- Repeat-render observation and any issue/repair: Rendering the same array twice left exactly four rows. No issue or repair was needed; the first and repeated row counts both remained four, and the source array stayed at length four.

## Ready for review

- [x] Required behavior works in this day's own page.
- [x] `TESTS.md` contains actual observations, not prefilled claims.
- [x] These explanations match my element and function names and data.
- [ ] Intended changes are committed, pushed, and visible in my public repository.
