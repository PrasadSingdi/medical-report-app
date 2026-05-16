#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Generate comprehensive coverage report
 * Analyzes coverage data and provides insights
 */

function parseCoverageData() {
  const coverageFile = './coverage/coverage-summary.json';

  if (!fs.existsSync(coverageFile)) {
    console.log('⚠️  Coverage summary not found. Make sure tests were run with coverage.');
    return null;
  }

  try {
    const data = JSON.parse(fs.readFileSync(coverageFile, 'utf8'));
    return data;
  } catch (e) {
    console.log('Error parsing coverage data:', e.message);
    return null;
  }
}

function generateReport() {
  const coverage = parseCoverageData();
  if (!coverage) return;

  const threshold = 95;
  const total = coverage.total;

  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║          CODE COVERAGE ANALYSIS REPORT                     ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  // Overall summary
  console.log('📊 OVERALL COVERAGE:\n');
  console.log(`  Lines:      ${total.lines.pct.toFixed(2)}% (${total.lines.covered}/${total.lines.total})`);
  console.log(`  Branches:   ${total.branches.pct.toFixed(2)}% (${total.branches.covered}/${total.branches.total})`);
  console.log(`  Functions:  ${total.functions.pct.toFixed(2)}% (${total.functions.covered}/${total.functions.total})`);
  console.log(`  Statements: ${total.statements.pct.toFixed(2)}% (${total.statements.covered}/${total.statements.total})\n`);

  // Component analysis
  console.log('📁 COMPONENT ANALYSIS:\n');

  const components = Object.entries(coverage)
    .filter(([file, data]) => file !== 'total' && data.lines)
    .sort((a, b) => b[1].lines.pct - a[1].lines.pct);

  const excellent = components.filter(([, d]) => d.lines.pct >= threshold);
  const good = components.filter(([, d]) => d.lines.pct >= 80 && d.lines.pct < threshold);
  const poor = components.filter(([, d]) => d.lines.pct < 80);

  if (excellent.length > 0) {
    console.log(`✅ EXCELLENT (≥${threshold}%): ${excellent.length} components\n`);
    excellent.forEach(([file, data]) => {
      console.log(`   ${path.basename(file)}: ${data.lines.pct.toFixed(1)}%`);
    });
    console.log();
  }

  if (good.length > 0) {
    console.log(`⚠️  GOOD (80-95%): ${good.length} components - Need improvement\n`);
    good.forEach(([file, data]) => {
      console.log(`   ${path.basename(file)}: ${data.lines.pct.toFixed(1)}%`);
    });
    console.log();
  }

  if (poor.length > 0) {
    console.log(`❌ CRITICAL (<80%): ${poor.length} components - Needs test cases\n`);
    poor.forEach(([file, data]) => {
      console.log(`   ${path.basename(file)}: ${data.lines.pct.toFixed(1)}%`);
    });
    console.log();
  }

  // Recommendations
  console.log('💡 RECOMMENDATIONS:\n');
  
  if (total.lines.pct < threshold) {
    const gap = (threshold - total.lines.pct).toFixed(1);
    console.log(`  • Overall line coverage needs ${gap}% improvement`);
  }

  if (total.branches.pct < threshold) {
    console.log('  • Add more test cases for branch coverage (if/else paths)');
  }

  if (poor.length > 0) {
    console.log(`  • ${poor.length} component(s) need additional test cases`);
    poor.forEach(([file]) => {
      console.log(`    - Focus on: ${path.basename(file)}`);
    });
  }

  console.log('\n' + '═'.repeat(60) + '\n');

  // Status
  const allPassed = total.lines.pct >= threshold && 
                   total.branches.pct >= threshold && 
                   total.functions.pct >= threshold;

  if (allPassed) {
    console.log('✅ RESULT: All coverage thresholds met!\n');
  } else {
    console.log('❌ RESULT: Some thresholds not met. See recommendations above.\n');
  }

  // Save report to file
  const reportPath = './coverage/coverage-report.txt';
  const reportContent = `CODE COVERAGE REPORT
Generated: ${new Date().toLocaleString()}

OVERALL COVERAGE:
- Lines:      ${total.lines.pct.toFixed(2)}%
- Branches:   ${total.branches.pct.toFixed(2)}%
- Functions:  ${total.functions.pct.toFixed(2)}%
- Statements: ${total.statements.pct.toFixed(2)}%

COMPONENTS: ${components.length}
- Excellent (≥${threshold}%): ${excellent.length}
- Good (80-95%): ${good.length}
- Critical (<80%): ${poor.length}

Status: ${allPassed ? 'PASSED' : 'NEEDS IMPROVEMENT'}
`;

  fs.writeFileSync(reportPath, reportContent, 'utf8');
  console.log(`📄 Report saved to: ${reportPath}`);
}

generateReport();
