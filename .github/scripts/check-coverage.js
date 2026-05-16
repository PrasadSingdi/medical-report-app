#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Check if coverage meets 95% threshold for all components
 */

function parseCoverageFile() {
  const coverageFile = './coverage/coverage-summary.json';
  
  if (!fs.existsSync(coverageFile)) {
    console.log('⚠️  Coverage summary file not found');
    return null;
  }

  try {
    const coverage = JSON.parse(fs.readFileSync(coverageFile, 'utf8'));
    return coverage;
  } catch (e) {
    console.log('Error parsing coverage file:', e.message);
    return null;
  }
}

function checkComponentCoverage() {
  const coverage = parseCoverageFile();
  if (!coverage) return false;

  const threshold = 95;
  let allPassed = true;
  const results = [];

  Object.entries(coverage).forEach(([file, data]) => {
    if (file === 'total' || !data.lines) return;

    const lineCoverage = data.lines.pct;
    const branchCoverage = data.branches.pct;
    const functionCoverage = data.functions.pct;

    const filePassed = lineCoverage >= threshold && 
                      branchCoverage >= threshold && 
                      functionCoverage >= threshold;

    results.push({
      file: path.basename(file),
      lines: lineCoverage,
      branches: branchCoverage,
      functions: functionCoverage,
      passed: filePassed
    });

    if (!filePassed) {
      allPassed = false;
    }
  });

  // Print summary
  console.log('\n📊 Coverage Summary:\n');
  console.log('Component'.padEnd(40) + 'Lines'.padEnd(10) + 'Branches'.padEnd(10) + 'Functions'.padEnd(10) + 'Status\n');
  console.log('-'.repeat(80));

  results.forEach(r => {
    const status = r.passed ? '✅' : '⚠️';
    console.log(
      r.file.padEnd(40) + 
      `${r.lines.toFixed(1)}%`.padEnd(10) + 
      `${r.branches.toFixed(1)}%`.padEnd(10) + 
      `${r.functions.toFixed(1)}%`.padEnd(10) + 
      status
    );
  });

  // Total coverage
  if (coverage.total) {
    console.log('-'.repeat(80));
    console.log(
      'TOTAL'.padEnd(40) + 
      `${coverage.total.lines.pct.toFixed(1)}%`.padEnd(10) + 
      `${coverage.total.branches.pct.toFixed(1)}%`.padEnd(10) + 
      `${coverage.total.functions.pct.toFixed(1)}%`.padEnd(10) + 
      (allPassed && coverage.total.lines.pct >= threshold ? '✅' : '⚠️')
    );
  }

  if (!allPassed) {
    console.log('\n⚠️  Some components are below 95% coverage threshold\n');
    return false;
  } else {
    console.log('\n✅ All components meet 95% coverage threshold\n');
    return true;
  }
}

function main() {
  const passed = checkComponentCoverage();
  process.exit(passed ? 0 : 1);
}

main();
