# Mid-Project Test Execution Report
## OrangeHRM – Playwright QA

**Report status:** Prepared from the uploaded project inventory. A live execution has not been performed in this environment.

### 1. Scope and test inventory

| Test group | Existing tests | New tests in this deliverable | Total |
|---|---:|---:|---:|
| ADM specifications | 10 | 0 | 10 |
| ADV specifications | 6 | 0 | 6 |
| Visual regression | 0 | 3 | 3 |
| Network interception / mocking | 0 | 2 | 2 |
| **Total** | **16** | **5** | **21** |

The count is based on the 16 root-level `.spec.ts` files in the uploaded ZIP, each containing one `test(...)` declaration, plus the five new tests supplied here. The nested ZIP archives were treated as packaged prior deliverables, not counted again, to avoid double-counting duplicate project copies.

### 2. Execution metrics

| Metric | Result |
|---|---|
| Tests written / inventoried | 21 |
| Passed | Not measured |
| Failed | Not measured |
| Skipped | Not measured |
| Pass rate | N/A – no live run recorded |
| Execution duration | N/A – no live run recorded |

**Important:** Do not submit invented pass/fail percentages or execution time. Run the suite with valid OrangeHRM credentials to populate these figures.

### 3. New test coverage

**Visual regression**
- `VIS-01`: Dashboard screenshot baseline.
- `VIS-02`: Admin – System Users screenshot baseline.
- `VIS-03`: Admin – Add User screenshot baseline.

**Network interception**
- `NET-01`: Mocks `GET /api/v2/admin/users` with HTTP 500 and checks that the System Users page remains rendered without an uncaught page error.
- `NET-02`: Delays the Admin Users API request by approximately three seconds and checks that the page completes loading and remains usable.

### 4. Environment and prerequisites

- Playwright Test with the project's installed browser dependencies.
- Chromium.
- `ORANGE_USERNAME` and `ORANGE_PASSWORD` configured in a local `.env` file.
- Network access to `https://opensource-demo.orangehrmlive.com`.

Never commit `.env` or real credentials to the repository.

### 5. How to execute

Run from the project root:

```bash
npx playwright test
```

Run only the new advanced tests:

```bash
npx playwright test tests/advanced-qa
```

Generate the three visual baseline images on the first approved baseline run:

```bash
npx playwright test tests/advanced-qa/visual-regression.spec.ts --update-snapshots
```

Then run normally (without `--update-snapshots`) to compare against the saved baselines:

```bash
npx playwright test tests/advanced-qa/visual-regression.spec.ts
```

Run network tests:

```bash
npx playwright test tests/advanced-qa/network-interception.spec.ts
```

Open the HTML report:

```bash
npx playwright show-report
```

### 6. How to calculate the final metrics

After a complete run, use the terminal summary and HTML report. Record:
- Total tests executed (excluding tests not discovered).
- Passed, failed, and skipped counts.
- Pass rate = `passed / (passed + failed) × 100`.
- Total execution duration shown by Playwright.

If the run includes retries, report both the final test status and the retry count. Keep skipped tests separate from the pass-rate denominator.
