# Test Management Quick Start

## Getting Started

### 1. Automatic Workflow (Recommended)

The test management workflow runs automatically when you:
- Push code to `main` or `develop` branches
- Create a pull request
- Manually trigger via GitHub Actions

**No setup needed!** The workflow handles everything.

### 2. Local Development

Run test management scripts locally during development:

```bash
# Generate missing spec files
npm run generate-specs

# Generate/update test cases
npm run generate-tests

# Run tests with coverage
npm run test

# Generate coverage report
npm run coverage:report

# Generate HTML dashboard
npm run coverage:html
```

## Add npm Scripts

Add these to `package.json`:

```json
{
  "scripts": {
    "test": "ng test --watch=false --code-coverage --browsers=ChromeHeadless",
    "test:watch": "ng test --watch=true",
    "generate-specs": "node .github/scripts/generate-spec-files.js",
    "generate-tests": "node .github/scripts/generate-tests.js",
    "coverage:report": "node .github/scripts/generate-coverage-report.js",
    "coverage:html": "node .github/scripts/generate-coverage-html.js",
    "fix-smells": "node .github/scripts/fix-code-smells.js",
    "remove-dupes": "node .github/scripts/remove-duplicates.js"
  }
}
```

## Workflow Overview

```
Code Change
     ↓
[Auto-triggered on push/PR]
     ↓
Generate Missing Specs
     ↓
Generate Test Cases
     ↓
Run Individual Component Tests
     ↓
Auto-fix Failing Tests
     ↓
Check Coverage (95%+ required)
     ↓
Generate HTML Report
     ↓
Remove Duplicates
     ↓
Fix Code Smells
     ↓
Final Test Run
     ↓
Upload Artifacts
```

## Viewing Reports

### Coverage Dashboard

After tests run:
1. Go to GitHub Actions → Workflow Run
2. Download `coverage-reports` artifact
3. Extract and open `coverage/index.html` in browser

**Dashboard shows:**
- 📊 Overall coverage metrics
- 📁 Per-component coverage
- 🎨 Color-coded status
- 📈 Coverage trends

### Test Documentation

View at: `.github/docs/test-cases/TEST_CASES.md`

**Contains:**
- All test cases by component
- Method-to-test mapping
- Coverage requirements
- Best practices

## Common Tasks

### Add Tests for New Component

1. Create component:
   ```bash
   ng generate component new-feature
   ```

2. The workflow automatically:
   - Generates `new-feature.component.spec.ts`
   - Creates test cases for all methods
   - Runs tests and checks coverage

### Fix Failing Tests

If tests fail in the workflow:

1. Check error in GitHub Actions logs
2. Run locally: `npm run test:watch`
3. Fix the issue
4. Push code → workflow auto-fixes and re-runs

### Improve Coverage

1. Check coverage dashboard: `coverage/index.html`
2. Identify components below 95%
3. Add test cases for missing paths:
   ```bash
   npm run generate-tests
   ```
4. Review generated tests and customize as needed

## Test Naming Convention

Tests are auto-named following pattern:

```
it('should [action] [when/then condition]', () => {
  // test code
});
```

Examples:
```
✅ should create component
✅ should display error message when input is invalid
✅ should call service.save when form is submitted
✅ should handle network error gracefully
```

## Coverage Requirements

All components **MUST** meet:

| Metric | Requirement |
|--------|------------|
| Line Coverage | ≥ 95% |
| Branch Coverage | ≥ 95% |
| Function Coverage | ≥ 95% |
| Statement Coverage | ≥ 95% |

## PR Checks

When you create a PR:

1. ✅ Tests must pass
2. ✅ Coverage must be ≥95%
3. ✅ No duplicate test cases
4. ✅ Code smells fixed
5. ✅ All components tested

If any check fails, the workflow shows:
- ❌ What failed
- 💡 How to fix it
- 📊 Detailed coverage report

## Troubleshooting

### Issue: "No spec file found for component"

**Solution:**
```bash
npm run generate-specs
```

### Issue: "Tests are failing"

**Solution:**
1. Run locally: `npm run test:watch`
2. Fix the failing tests
3. Push code → workflow auto-fixes if possible

### Issue: "Coverage below 95%"

**Solution:**
1. View coverage report: `coverage/index.html`
2. Find components below 95%
3. Add more test cases:
   ```bash
   npm run generate-tests
   ```

### Issue: "Duplicate test cases detected"

**Solution:**
```bash
npm run remove-dupes
```

## Best Practices

1. ✅ Write tests as you write code
2. ✅ Keep test cases focused and independent
3. ✅ Test both happy path and error scenarios
4. ✅ Mock external dependencies
5. ✅ Review auto-generated tests and customize
6. ✅ Run `npm run test:watch` frequently during development
7. ✅ Aim for 100% line coverage, 95%+ branch coverage

## Need Help?

- 📖 See `.github/README.md` for full documentation
- 📊 Check coverage report: `coverage/index.html`
- 📝 Review test cases: `docs/test-cases/TEST_CASES.md`
- 🐛 Check GitHub Actions logs for detailed errors

---

**Pro Tip:** Use `npm run test:watch` during development to see test results in real-time!
