# Angular Test Management - Complete Guide

## Table of Contents

1. [Setup](#setup)
2. [How It Works](#how-it-works)
3. [Using the System](#using-the-system)
4. [Understanding Coverage](#understanding-coverage)
5. [Writing Better Tests](#writing-better-tests)
6. [Troubleshooting](#troubleshooting)
7. [FAQ](#faq)

---

## Setup

### Prerequisites

- Node.js 18+
- Angular 17+
- Git
- GitHub repository

### Installation

The system is ready to use once `.github/workflows/` directory exists with the test-management.yml file.

No additional packages needed - all scripts use Node.js built-in modules and Angular CLI.

### Verify Setup

```bash
# Check files exist
ls -la .github/
ls -la .github/workflows/test-management.yml
ls -la .github/scripts/

# Check npm scripts
npm run --list | grep test

# Run a quick test
npm run generate-specs
npm run generate-tests
npm run test
```

---

## How It Works

### Automatic Workflow (GitHub Actions)

```
Developer pushes code
        ↓
GitHub Actions triggered
        ↓
├─→ Generate spec files (missing components)
├─→ Generate test cases (per method)
├─→ Run all tests
├─→ Auto-fix failing tests
├─→ Check coverage (95%+ required)
├─→ Generate HTML report
├─→ Remove duplicate tests
├─→ Fix code smells
├─→ Run final test suite
└─→ Upload artifacts
        ↓
Coverage report available in artifacts
```

### Local Development Flow

```
Code change
     ↓
npm run test:watch (see immediate feedback)
     ↓
[if coverage <95%] npm run generate-tests
     ↓
[if tests fail] npm run fix-tests
     ↓
npm run coverage:html (view report)
     ↓
Push to GitHub → Workflow validates
```

---

## Using the System

### 1. Generating Test Specs

**When**: First time setting up component tests

```bash
npm run generate-specs
```

**What it does**:
- Finds all `.component.ts` files without `.spec.ts`
- Creates spec file template
- Adds basic test structure
- Outputs to console

**Example output**:
```
✅ Created spec file: src/app/components/dashboard/dashboard.component.spec.ts
✅ Created spec file: src/app/components/report-form/report-form.component.spec.ts
✅ Spec file generation complete. Created 5 new files.
```

### 2. Generating Test Cases

**When**: Need to expand test coverage

```bash
npm run generate-tests
```

**What it does**:
- Analyzes all component methods
- Generates 4 test cases per method:
  - Happy path test
  - Return value test
  - Error handling test
  - Edge case test
- Skips methods already tested
- Updates spec files

**Example output**:
```
✅ Enhanced spec file with 6 method tests: src/app/components/report-form/report-form.component.spec.ts
✅ Test generation complete. Enhanced 8 spec files.
```

### 3. Running Tests

**Local development** (watch mode):
```bash
npm run test:watch
```

**CI/CD** (single run):
```bash
npm test
```

**Headless** (no browser UI):
```bash
npm run test:headless
```

### 4. Checking Coverage

**View detailed coverage**:
```bash
npm run coverage:report
```

**Generate HTML dashboard**:
```bash
npm run coverage:html
open coverage/index.html  # or use your browser
```

**Validate thresholds**:
```bash
npm run coverage:check
```

### 5. Fixing Issues

**Auto-fix common test issues**:
```bash
npm run fix-tests
```

**Remove duplicate test cases**:
```bash
npm run remove-dupes
```

**Fix code smells**:
```bash
npm run fix-smells
```

### 6. Full Test Cycle

**Complete workflow**:
```bash
npm run test:full
```

This runs:
1. All tests with coverage
2. Generates coverage report
3. Creates HTML dashboard
4. Updates test documentation

---

## Understanding Coverage

### Coverage Metrics Explained

| Metric | What It Measures | Example |
|--------|-----------------|---------|
| **Lines** | Individual code lines executed | Each line in a function |
| **Branches** | If/else, switch paths taken | Both true/false of an if statement |
| **Functions** | Functions that were called | Each component method |
| **Statements** | Individual statements executed | Variable assignments |

### Coverage Example

```typescript
// Component code
export class UserComponent {
  user: any;

  loadUser(id: number) {                    // Line
    if (id > 0) {                           // Branch
      this.user = { id, name: 'User' };     // Line
    } else {                                // Branch
      this.user = null;                     // Line
    }
  }

  displayUser() {                           // Function
    return `${this.user?.name}`;            // Line
  }
}
```

**Test requirements** for 95% coverage:

1. ✅ Call `loadUser(5)` - true branch
2. ✅ Call `loadUser(-1)` - false branch
3. ✅ Call `displayUser()` - function coverage

### Achieving High Coverage

**95% coverage means**:
- 95 of 100 lines tested
- All major code paths exercised
- Most edge cases handled

**How to achieve it**:
1. Test each method
2. Test both if/else paths
3. Test error scenarios
4. Test edge cases
5. Test integration points

---

## Writing Better Tests

### Test Structure

```typescript
// 1. Describe component
describe('LoginComponent', () => {
  
  // 2. Setup
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  // 3. BeforeEach (runs before each test)
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoginComponent ],
      imports: [ HttpClientTestingModule ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // 4. Individual tests
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should validate email format', () => {
    component.email = 'invalid-email';
    expect(component.isValidEmail()).toBeFalse();
    
    component.email = 'valid@email.com';
    expect(component.isValidEmail()).toBeTrue();
  });
});
```

### Best Practices

#### 1. Use Descriptive Names
```typescript
// ❌ Bad
it('works', () => {});

// ✅ Good
it('should display error message when email format is invalid', () => {});
```

#### 2. Follow AAA Pattern (Arrange-Act-Assert)
```typescript
it('should calculate total price correctly', () => {
  // Arrange - Setup data
  const items = [
    { price: 10, quantity: 2 },
    { price: 5, quantity: 1 }
  ];
  
  // Act - Perform action
  const total = component.calculateTotal(items);
  
  // Assert - Verify result
  expect(total).toBe(25);
});
```

#### 3. Mock External Dependencies
```typescript
it('should load users from API', () => {
  // Mock the service
  const mockUsers = [{ id: 1, name: 'John' }];
  spyOn(userService, 'getUsers').and.returnValue(of(mockUsers));
  
  // Call component
  component.ngOnInit();
  
  // Verify
  expect(component.users).toEqual(mockUsers);
});
```

#### 4. Test Both Success and Failure
```typescript
describe('UserService.saveUser', () => {
  
  it('should save user successfully', () => {
    const user = { name: 'John' };
    expect(service.saveUser(user)).toBeTruthy();
  });

  it('should handle save error gracefully', () => {
    spyOn(service, 'saveUser').and.throwError('Network error');
    expect(() => service.saveUser({})).toThrow();
  });
});
```

#### 5. Use beforeEach and afterEach
```typescript
describe('Component', () => {
  let component: MyComponent;

  beforeEach(() => {
    // Setup before each test
    component = new MyComponent();
  });

  afterEach(() => {
    // Cleanup after each test
    component = null;
  });
});
```

### Common Test Patterns

#### Pattern 1: Component Creation
```typescript
it('should create the component', () => {
  expect(component).toBeTruthy();
});
```

#### Pattern 2: Property Testing
```typescript
it('should have default values', () => {
  expect(component.title).toBe('');
  expect(component.items).toEqual([]);
});
```

#### Pattern 3: Method Calling
```typescript
it('should call save method when submit is clicked', () => {
  spyOn(component, 'save');
  component.submit();
  expect(component.save).toHaveBeenCalled();
});
```

#### Pattern 4: DOM Testing
```typescript
it('should display user name in template', () => {
  component.user = { name: 'John' };
  fixture.detectChanges();
  
  const element = fixture.debugElement.query(By.css('.user-name'));
  expect(element.nativeElement.textContent).toContain('John');
});
```

#### Pattern 5: Service Integration
```typescript
it('should load data from service', (done) => {
  spyOn(service, 'getData').and.returnValue(of([1, 2, 3]));
  
  component.ngOnInit();
  
  fixture.whenStable().then(() => {
    expect(component.data).toEqual([1, 2, 3]);
    done();
  });
});
```

---

## Troubleshooting

### Issue 1: Tests Not Running

**Error**: `Cannot find module '@angular/core/testing'`

**Solution**:
```bash
npm install
npm run test:headless
```

### Issue 2: Coverage Below 95%

**Check which components need more tests**:
```bash
npm run coverage:report
```

**View HTML report**:
```bash
npm run coverage:html
open coverage/index.html
```

**Add more tests**:
```bash
npm run generate-tests
# Then customize the generated tests
```

### Issue 3: Tests Failing After Code Change

**Run tests in watch mode**:
```bash
npm run test:watch
```

**Fix automatically**:
```bash
npm run fix-tests
npm run test:watch
```

### Issue 4: Duplicate Test Cases

**Remove duplicates**:
```bash
npm run remove-dupes
```

### Issue 5: Test Takes Too Long

**Check test file size**:
```bash
wc -l src/app/**/*.spec.ts
```

**Optimize tests**:
- Remove unnecessary test cases
- Use more efficient spy methods
- Group related tests with describe

### Issue 6: Spies Not Working

**Common mistake**:
```typescript
// ❌ Wrong - spy won't work on property
spyOn(component, 'myProp');

// ✅ Correct - use on method
spyOn(component, 'myMethod').and.returnValue(value);
```

---

## FAQ

### Q: How often does the workflow run?
**A**: Every time you push code or create a PR. Also manually anytime via GitHub Actions UI.

### Q: Can I skip the workflow?
**A**: Yes, but not recommended. The workflow ensures quality. Use `[skip ci]` in commit message only if necessary.

### Q: What's the difference between branch and line coverage?
**A**: 
- **Line coverage**: Did the line execute?
- **Branch coverage**: Did all if/else paths execute?

Line coverage 100% doesn't mean branch coverage 100%.

### Q: Why do I need 95% coverage?
**A**: 95% coverage catches most bugs. 100% is impractical for common patterns. 95% is industry standard.

### Q: Can I modify generated tests?
**A**: Yes! Generated tests are templates. Customize them for your specific needs.

### Q: Do I need to write all tests manually?
**A**: No! The system generates 4 basic tests per method. Enhance these with custom tests.

### Q: How do I run tests locally?
**A**: 
```bash
npm run test:watch        # Watch mode (interactive)
npm run test:headless     # Single run (CI mode)
npm test                  # Default
```

### Q: What if the workflow takes too long?
**A**: 
- It typically takes 2-3 minutes
- Check GitHub Actions logs for bottlenecks
- Split into separate workflows if needed

### Q: Can I view coverage without running tests?
**A**: No. Coverage must be calculated by running tests with `--code-coverage` flag.

### Q: How do I debug failing tests?
**A**:
```bash
npm run test:watch
# Click DEBUG button
# Open DevTools (F12)
# Set breakpoints
```

### Q: What happens if coverage drops?
**A**: Workflow fails. Fix by:
1. Adding more tests: `npm run generate-tests`
2. Removing less-tested code
3. Improving existing tests

---

## Additional Resources

- 📖 [Angular Testing Guide](https://angular.io/guide/testing)
- 📖 [Jasmine Documentation](https://jasmine.github.io/)
- 📖 [Karma Configuration](https://karma-runner.github.io/)
- 🎥 [Angular Testing Tutorial](https://www.youtube.com/results?search_query=angular+unit+testing)

## Quick Reference

```bash
# Generate specs for new components
npm run generate-specs

# Enhance existing tests
npm run generate-tests

# Run tests locally
npm run test:watch
npm run test:headless
npm test

# View coverage
npm run coverage:report
npm run coverage:html

# Fix issues
npm run fix-tests
npm run remove-dupes
npm run fix-smells

# Full cycle
npm run test:full
```

---

**Generated by**: Angular Test Management System
**Version**: 1.0
**Last Updated**: 2024
