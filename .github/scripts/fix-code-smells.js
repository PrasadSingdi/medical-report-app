#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Detect and fix code smells in test files
 * - Remove unused variables
 * - Fix code style issues
 * - Improve test readability
 * - Handle duplicate code
 */

function fixCodeSmells(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // Fix 1: Remove console.log statements
  if (content.includes('console.log') && !content.includes('spyOn(console')) {
    content = content.replace(/\s*console\.log\([^)]*\);\n?/g, '');
    console.log(`  ⚠️  Removed console.log statements`);
    modified = true;
  }

  // Fix 2: Fix improper indentation
  const lines = content.split('\n');
  const fixedLines = lines.map(line => {
    if (line.startsWith('  ') && !line.startsWith('    ')) {
      // Fix 2-space indentation to 4-space
      return line.replace(/^  /, '    ');
    }
    return line;
  });

  if (fixedLines.join('\n') !== content) {
    content = fixedLines.join('\n');
    console.log(`  ✓ Fixed indentation`);
    modified = true;
  }

  // Fix 3: Remove trailing whitespace
  const withoutTrailing = content.split('\n').map(line => line.trimEnd()).join('\n');
  if (withoutTrailing !== content) {
    content = withoutTrailing;
    console.log(`  ✓ Removed trailing whitespace`);
    modified = true;
  }

  // Fix 4: Ensure consistent quotes (single quotes for strings)
  const doubleQuoteRegex = /"(?:[^"\\]|\\.)*"/g;
  const matches = content.match(doubleQuoteRegex) || [];
  if (matches.length > 0) {
    matches.forEach(match => {
      if (!match.includes("'")) {
        content = content.replace(match, match.replace(/"/g, "'"));
        modified = true;
      }
    });
    if (modified) console.log(`  ✓ Standardized quotes`);
  }

  // Fix 5: Add missing semicolons
  const noSemicolonRegex = /([^;{\s])\n\s*(describe|it|beforeEach|afterEach)/g;
  if (noSemicolonRegex.test(content)) {
    content = content.replace(noSemicolonRegex, '$1;\n  $2');
    console.log(`  ✓ Added missing semicolons`);
    modified = true;
  }

  // Fix 6: Fix expect statement formatting
  if (content.includes('expect')) {
    content = content.replace(/expect\s*\(\s*([^)]+)\s*\)/g, 'expect($1)');
    console.log(`  ✓ Standardized expect() statements`);
    modified = true;
  }

  // Fix 7: Remove unused variables detected by pattern
  const unusedVarRegex = /let\s+(\w+)\s*=.*?;[\s\S]*?(?!.*\b\1\b)/;
  if (unusedVarRegex.test(content)) {
    console.log(`  ⚠️  Note: Check for unused variables manually`);
  }

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
  }

  return false;
}

function main() {
  const componentsDir = './src/app/components';
  const servicesDir = './src/app/services';
  const modelsDir = './src/app/models';

  let fixedCount = 0;

  function processDir(dir, label) {
    if (!fs.existsSync(dir)) return;

    const items = fs.readdirSync(dir);
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        processDir(fullPath, label);
      } else if (item.endsWith('.spec.ts')) {
        console.log(`\n📝 Processing ${item}...`);
        if (fixCodeSmells(fullPath)) {
          fixedCount++;
        }
      }
    });
  }

  console.log('🔍 Scanning for code smells...\n');
  processDir(componentsDir, 'Components');
  processDir(servicesDir, 'Services');
  processDir(modelsDir, 'Models');

  console.log(`\n✅ Code smell fixes applied to ${fixedCount} files.`);
}

main();
