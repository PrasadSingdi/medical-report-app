#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Update test case documentation in markdown files
 * Track all test cases by component
 */

function getComponentInfo() {
  const components = [];
  const componentsDir = './src/app/components';

  function walkDir(dir) {
    if (!fs.existsSync(dir)) return;

    const items = fs.readdirSync(dir);
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        walkDir(fullPath);
      } else if (item.endsWith('.component.spec.ts')) {
        const componentName = item.replace('.component.spec.ts', '');
        const specContent = fs.readFileSync(fullPath, 'utf8');
        
        // Extract test case names
        const testRegex = /it\(['"`](.+?)['"` ]/g;
        const tests = [];
        let match;

        while ((match = testRegex.exec(specContent)) !== null) {
          tests.push(match[1]);
        }

        components.push({
          name: componentName,
          path: fullPath,
          testCount: tests.length,
          tests: tests
        });
      }
    });
  }

  walkDir(componentsDir);
  return components;
}

function generateMarkdownDoc() {
  const components = getComponentInfo();
  const timestamp = new Date().toLocaleString();

  let markdown = `# Test Cases Documentation
Generated: ${timestamp}

## Summary
- Total Components: ${components.length}
- Total Test Cases: ${components.reduce((sum, c) => sum + c.testCount, 0)}

---

`;

  components.forEach(component => {
    markdown += `## ${component.name}
**File:** \`${component.path}\`
**Test Count:** ${component.testCount}

### Test Cases:
`;
    component.tests.forEach(test => {
      markdown += `- ✓ ${test}\n`;
    });

    markdown += '\n---\n\n';
  });

  markdown += `## Coverage Requirements
- **Minimum Line Coverage:** 95%
- **Minimum Branch Coverage:** 95%
- **Minimum Function Coverage:** 95%

## Best Practices
1. Each component method should have at least 4 test cases (happy path, error, edge cases, integration)
2. All test cases must have clear, descriptive names
3. Avoid duplicate test cases
4. Keep tests focused and independent
5. Use proper mocking for external dependencies

## Last Updated
${timestamp}
`;

  const docsPath = './docs/test-cases/TEST_CASES.md';
  const dir = path.dirname(docsPath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(docsPath, markdown, 'utf8');
  console.log(`✅ Test documentation updated: ${docsPath}`);
}

function main() {
  try {
    generateMarkdownDoc();
    console.log('✅ Test case documentation generation complete.');
  } catch (e) {
    console.error('Error generating test documentation:', e.message);
  }
}

main();
