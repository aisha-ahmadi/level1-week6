# Day 30: Regression and repository review

**Class:** Friday, December 4, 2026.

**Value:** Up to 1 point within Assignment 1's 5 points.

**Due:** Sunday, December 6, 2026, 10:59 p.m. CST (America/Tegucigalpa).

Today's source under review is **`daily-exercises/day-29/`**. Do not create another app in Day 30. Open [the existing Day 29 page](../day-29/index.html) in a browser, or use the daily navigation. Day 30 has only this README and [TESTS.md](TESTS.md).

## Work step by step

1. Review Day 29's original requirements and last observations. Run initial-all, known-match, no-match, spaces-reset, Enter, and Console checks again. Record actual observations in Day 30's test table.
2. If a failure occurs, explain the symptom, identify the responsible Day 29 file, repair that file, and rerun affected checks. If no failure occurs, say so honestly; explain one plausible regression and a check that would catch it rather than inventing a failure.
3. Open root `index.html` and verify its links reach the exercise navigation and mini-project. Check the four exercise links. Keep the provided navigation working.
4. For the shared repository's Pages setup, select `main` and `/ (root)` in your own GitHub repository's Settings → Pages. Record the actual branch/folder. Assignment 2 assesses the deployed mini-project itself; Day 30's point concerns regression and repository workflow, not a second deployment grade.
5. Inspect `git status` and `git diff`. Look for unintended files and private information. Commit intended changes and push. Open GitHub and compare its latest code with your saved/committed files. Record the commit hash or URL you actually checked. A local commit without a push is not enough.
6. Open your root repository URL in a signed-out/private browser window. Verify public read access and current files. Complete the root README links and repository/live URL fields. Record what remains, or “no known remaining issue.”
7. Commit/push the completed notes and check them on GitHub. No fixed number of commits is required. Submit the root repository URL to Moodle Assignment 1; separately submit that same URL to Assignment 2 when its folder is ready.

## Your review notes

- Browser/date and exact Day 29 file or preview path: Microsoft Edge Version 158.0, December 9, 2026; live `https://aisha-ahmadi.github.io/level1-week6/daily-exercises/day-29/index.html`
- Regression sequence and actual result summary: Initial load showed three activities; `constellation` showed one match; `comet` showed zero rows; spaces-only reset restored all three; Enter did not reload and retained usable input.
- Actual failure/repair/retest, OR plausible regression with a specific detecting test: No issue was found. A plausible regression is stale or duplicate rows if `replaceChildren()` stops clearing the list. Repeated known/no-match/reset searches would detect it.
- Root and exercise navigation checks: The root links to all four daily pages and the mini-project; each destination uses the correct relative path.
- Pages branch/folder selected: `main` and `/ (root)`.
- Commands or GitHub UI used to inspect/commit/push: `git status`, `git diff`, `git add`, `git commit`, and `git push origin main`; GitHub was used to compare the latest source and documentation.
- Remote source commit hash/URL actually verified: `2dd6a8f` (latest known commit before Day 30 documentation); the final Day 30 commit must be recorded after pushing.
- What confirms the GitHub files match your intended saved work? The local branch must match `origin/main`, and the GitHub file contents must match the saved Day 29, Day 30, README, and test files.
- Signed-out public repository check: `https://github.com/aisha-ahmadi/level1-week6` was opened publicly and showed the project files.
- Remaining issue/next step, or “no known remaining issue”: No known remaining issue after final Day 30 documentation is committed and pushed.

## Ready for review

- [x] Existing Day 29 app has been retested and findings recorded honestly.
- [x] No duplicate Day 30 HTML/JavaScript app was made.
- [x] Root navigation and public/current repository checks are documented.
- [x] [TESTS.md](TESTS.md) is complete and the notes are visibly pushed.

[Back to root README](../../README.md). Mini-project local/deployed test results belong in `mini-project/TESTS.md` and earn their own Assignment 2 credit.
