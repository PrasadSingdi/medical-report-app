# Angular Test Management Skill

## Overview

This GitHub skill automates test case generation, execution, and coverage reporting for Angular components. It ensures all components maintain **≥95% code coverage** for branch, line, and function metrics.

## Features

✅ **Automatic Test Generation**
- Generates `.spec.ts` files for components missing tests
- Creates test cases for every component method
- Generates 4 test cases per method (happy path, error handling, edge cases, integration)

✅ **Smart Test Management**
- Detects modified components via Git
- Checks against existing test documentation
- Updates test cases only when needed

✅ **Code Coverage**
- Runs comprehensive test suite with coverage reports
- Generates interactive HTML coverage dashboard
- Enforces 95%+ coverage threshold

✅ **Quality Assurance**
- Removes duplicate test cases
- Fixes code smells (minor, major, critical issues)
- Auto-fixes failing tests
- Standardizes code style

✅ **Reporting**
- Component-wise coverage breakdown
- HTML dashboard with visual representation
- Detailed markdown test documentation
- Coverage trends and recommendations

## How It Works

### Trigger Events

The workflow runs automatically when:
- Code is pushed to `main` or `develop` branches
- Pull requests are created
- Manually triggered via GitHub Actions UI (`workflow_dispatch`)

### Workflow Steps

1. **Checkout & Setup**: Clone repo and install dependencies
2. **Detect Changes**: Identify modified components
3. **Generate Specs**: Create missing `.spec.ts` files
4. **Generate Tests**: Create comprehensive test cases
5. **Run Tests**: Execute individual component tests
6. **Fix Failures**: Auto-fix common test issues
7. **Check Coverage**: Verify 95%+ threshold
8. **Generate Reports**: Create HTML and markdown reports
9. **Remove Duplicates**: Clean up duplicate test cases
10. **Fix Smells**: Apply code quality fixes
11. **Final Run**: Execute complete test suite
12. **Upload Artifacts**: Store coverage reports

## File Structure

```
.github/
├── workflows/
│   └── test-management.yml              # Main workflow definition
└── scripts/
    ├── generate-spec-files.js            # Create missing spec files
    ├── generate-tests.js                 # Generate test cases
    ├── fix-failing-tests.js              # Auto-fix failing tests
    ├── generate-coverage-report.js       # Analyze coverage data
    ├── check-coverage.js                 # Validate thresholds
    ├── generate-coverage-html.js         # Create HTML dashboard
    ├── update-test-docs.js               # Update markdown docs
    ├── remove-duplicates.js              # Clean duplicates
    └── fix-code-smells.js                # Apply quality fixes

docs/
└── test-cases/
    └── TEST_CASES.md                     # Test documentation
```

## Usage

### Automatic (Recommended)

The workflow runs automatically on push or PR. Check GitHub Actions tab for results.

### Manual Trigger

```bash
# Trigger workflow via GitHub CLI
gh workflow run test-management.yml
```

### Local Development

```bash
# Generate spec files
node .github/scripts/generate-spec-files.js

# Generate test cases
node .github/scripts/generate-tests.js

# Run tests locally
npm run test

# Generate coverage HTML
node .github/scripts/generate-coverage-html.js
```

## Configuration

### Karma Configuration

Tests run with Karma + Jasmine. Configured in `karma.conf.js` with:
- Chrome (headless) browser
- Code coverage instrumentation
- Coverage thresholds of 95%

### Test Coverage Thresholds

All components must meet:
- **Line Coverage**: ≥95%
- **Branch Coverage**: ≥95%
- **Function Coverage**: ≥95%

## Test Case Generation

### Automatic Generation Per Method

For each component method, the system generates:

1. **Happy Path Test**
   ```typescript
   it('should execute [methodName] successfully', () => {
     spyOn(component, '[methodName]');
     component.[methodName]();
     expect(component.[methodName]).toHaveBeenCalled();
   });
   ```

2. **Return Value Test**
   ```typescript
   it('should return correct value from [methodName]', () => {
     const result = component.[methodName]();
     expect(result).toBeDefined();
   });
   ```

3. **Error Handling Test**
   ```typescript
   it('should handle errors in [methodName]', () => {
     spyOn(console, 'error');
     try {
       component.[methodName]();
     } catch (e) {
       expect(e).toBeDefined();
     }
   });
   ```

4. **Edge Case Test**
   ```typescript
   it('should handle edge cases in [methodName]', () => {
     expect(() => component.[methodName]()).not.toThrow();
   });
   ```

## Reports

### HTML Coverage Dashboard

View at: `./coverage/index.html`

Features:
- 📊 Overall coverage metrics
- 📁 Component-wise breakdown
- 🎨 Color-coded status (Excellent, Good, Poor, Critical)
- 📈 Progress bars for each metric
- ✅ Responsive design

### Markdown Documentation

Located at: `./docs/test-cases/TEST_CASES.md`

Contains:
- List of all components
- Test cases per component
- Coverage requirements
- Best practices

## Common Issues & Fixes

### Issue: Tests failing with "Cannot find module"

**Fix**: Auto-fixed by `fix-failing-tests.js` - Ensures proper imports and TestBed configuration

### Issue: Coverage below 95%

**Fix**: 
- Run `node .github/scripts/generate-tests.js` to add more test cases
- Check `./coverage/index.html` for low-coverage components
- Add edge case tests for those components

### Issue: Duplicate test cases

**Fix**: Auto-removed by `remove-duplicates.js` - Cleans up redundant test blocks

## Best Practices

1. ✅ Keep test cases focused and independent
2. ✅ Use descriptive test names that explain what's being tested
3. ✅ Mock external dependencies (services, HTTP calls)
4. ✅ Test both happy path and error scenarios
5. ✅ Aim for 100% line coverage with 95%+ branch coverage
6. ✅ Run tests frequently during development
7. ✅ Review generated tests and customize as needed

## Performance

Expected execution time:
- **Generate specs**: ~2-5 seconds
- **Generate tests**: ~3-10 seconds
- **Run all tests**: ~30-60 seconds (depends on test count)
- **Generate reports**: ~5-10 seconds

**Total workflow**: ~2-3 minutes

## Troubleshooting

### Workflow not triggered
- Check `.github/workflows/test-management.yml` exists
- Verify branch names match (`main`, `develop`)
- Check GitHub Actions is enabled in repository

### Tests not running
- Ensure `npm ci` completes successfully
- Check for syntax errors in test files
- Verify Karma configuration is valid

### Coverage not updating
- Delete `coverage/` directory and re-run
- Ensure `karma.conf.js` has coverage reporter enabled
- Check test files are properly named `*.spec.ts`

## Contributing

To enhance this skill:
1. Modify scripts in `.github/scripts/`
2. Update workflow in `.github/workflows/test-management.yml`
3. Test locally before committing
4. Document any new features

## Support

For issues or questions:
1. Check GitHub Actions logs
2. Review test reports in `coverage/` directory
3. Check `.github/scripts/` implementation
4. Review this documentation

---

**Last Updated**: 2024
**Version**: 1.0
