# Day 26: Read a nickname from a form

## Explain my own work

- Fictional activity and own element IDs: The fictional activity is midnight stargazing with the Celestial Stargazing Group beneath the Silver Star Sky. The page uses `nickname-form`, `hiker-nickname`, and `nickname-feedback`.
- Why read the current `.value` inside the handler? It reads the latest text the user entered at submit time, rather than keeping a stale value captured when the page loaded.
- Trace using my own names: `submit` fires → `event.preventDefault()` stops navigation/reload → `nicknameInput.value.trim()` reads and cleans the value → the blank check decides whether to show helpful feedback or continue → `textContent` safely displays the greeting or blank-input message.
- One issue/repair/retest, or honest no-issue finding: No issue was found. The test record documents passing checks for blank values, trimmed values, literal HTML text, keyboard submission, focus, responsive widths, and console errors.

## Ready for review

- [x] Required behavior works in this day's own page.
- [x] `TESTS.md` contains actual observations.
- [x] Explanations match my element and function names.
- [ ] Intended changes are committed, pushed, and visible in my public repository.
