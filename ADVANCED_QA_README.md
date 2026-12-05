# Advanced QA: Visual Regression & Network Mocking

These files extend the uploaded OrangeHRM Playwright project.

## Files
- `tests/advanced-qa/visual-regression.spec.ts`
- `tests/advanced-qa/network-interception.spec.ts`
- `MID_PROJECT_TEST_EXECUTION_REPORT.md`

## Important project-layout note
The uploaded ZIP has a root-level `playwright.config.ts` with `testDir: './tests'`, while its 16 existing `.spec.ts` files are at the archive root. Playwright's configured discovery path will not discover those root-level specs. The new tests are correctly placed under `tests/advanced-qa` and import the root-level page objects. Before claiming all 21 tests run together, move the existing ADM/ADV specs into `tests/` and adjust their page-object imports, or update `testDir` and the imports consistently.

The uploaded root archive also does not include a root-level `package.json`; use the package setup from the matching full project copy or install the project's Playwright dependencies before running.

## Visual baselines
The ZIP did not contain baseline screenshots for the three requested pages. Baselines must be generated against the live site using the same credentials, browser, viewport, and test data as later runs. Do not fabricate baseline PNGs. Generate them using:

```bash
npx playwright test tests/advanced-qa/visual-regression.spec.ts --update-snapshots
```

Review and commit the resulting `*-snapshots/` PNG files. Future runs should omit `--update-snapshots`.

## Environment
Set `ORANGE_USERNAME` and `ORANGE_PASSWORD` in an untracked `.env` file. Do not copy credentials from an archive into source control.
