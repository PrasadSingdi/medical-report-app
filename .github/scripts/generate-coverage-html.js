#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Generate or update HTML coverage report showing component-wise coverage
 */

function parseCoverageData() {
  const coverageFile = './coverage/coverage-summary.json';
  
  if (!fs.existsSync(coverageFile)) {
    console.log('Coverage file not found');
    return null;
  }

  return JSON.parse(fs.readFileSync(coverageFile, 'utf8'));
}

function getStatusBadge(pct) {
  if (pct >= 95) return '<span class="badge badge-success">✅ Excellent</span>';
  if (pct >= 80) return '<span class="badge badge-warning">⚠️ Good</span>';
  if (pct >= 50) return '<span class="badge badge-danger">❌ Poor</span>';
  return '<span class="badge badge-critical">🔴 Critical</span>';
}

function generateCoverageRow(file, data) {
  return `
    <tr>
      <td>${path.basename(file)}</td>
      <td>${data.lines.pct.toFixed(2)}%</td>
      <td>${data.branches.pct.toFixed(2)}%</td>
      <td>${data.functions.pct.toFixed(2)}%</td>
      <td>${data.statements.pct.toFixed(2)}%</td>
      <td>${getStatusBadge(data.lines.pct)}</td>
    </tr>`;
}

function generateHTMLReport() {
  const coverage = parseCoverageData();
  if (!coverage) return;

  let rows = '';
  let totalComponents = 0;

  Object.entries(coverage).forEach(([file, data]) => {
    if (file !== 'total' && data.lines) {
      rows += generateCoverageRow(file, data);
      totalComponents++;
    }
  });

  const total = coverage.total || {};
  const timestamp = new Date().toLocaleString();

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Angular Code Coverage Report</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 20px;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      background: white;
      border-radius: 10px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      overflow: hidden;
    }

    header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px;
      text-align: center;
    }

    header h1 {
      font-size: 2.5em;
      margin-bottom: 10px;
    }

    header p {
      font-size: 1.1em;
      opacity: 0.9;
    }

    .summary {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      padding: 30px;
      background: #f8f9fa;
      border-bottom: 1px solid #e0e0e0;
    }

    .summary-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      text-align: center;
    }

    .summary-card h3 {
      font-size: 0.9em;
      color: #666;
      margin-bottom: 10px;
      text-transform: uppercase;
    }

    .summary-card .value {
      font-size: 2.5em;
      font-weight: bold;
      color: #667eea;
    }

    .summary-card .unit {
      font-size: 1.2em;
      color: #999;
    }

    .badge {
      display: inline-block;
      padding: 5px 10px;
      border-radius: 4px;
      font-size: 0.85em;
      font-weight: 600;
    }

    .badge-success {
      background: #d4edda;
      color: #155724;
    }

    .badge-warning {
      background: #fff3cd;
      color: #856404;
    }

    .badge-danger {
      background: #f8d7da;
      color: #721c24;
    }

    .badge-critical {
      background: #f5c6cb;
      color: #721c24;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
    }

    thead {
      background: #f8f9fa;
      border-bottom: 2px solid #dee2e6;
    }

    thead th {
      padding: 15px;
      text-align: left;
      font-weight: 600;
      color: #495057;
    }

    tbody tr {
      border-bottom: 1px solid #dee2e6;
      transition: background-color 0.2s;
    }

    tbody tr:hover {
      background-color: #f8f9fa;
    }

    tbody td {
      padding: 12px 15px;
      color: #212529;
    }

    .percent-100 { color: #28a745; font-weight: 600; }
    .percent-90-99 { color: #17a2b8; font-weight: 600; }
    .percent-80-89 { color: #ffc107; font-weight: 600; }
    .percent-below-80 { color: #dc3545; font-weight: 600; }

    .table-container {
      padding: 30px;
    }

    footer {
      background: #f8f9fa;
      padding: 20px 30px;
      text-align: center;
      color: #666;
      font-size: 0.9em;
      border-top: 1px solid #e0e0e0;
    }

    .progress-bar {
      width: 100%;
      height: 8px;
      background: #e0e0e0;
      border-radius: 4px;
      overflow: hidden;
      margin: 5px 0;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
      border-radius: 4px;
    }

    @media (max-width: 768px) {
      header h1 { font-size: 1.8em; }
      .summary { grid-template-columns: 1fr; }
      table { font-size: 0.9em; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>📊 Angular Code Coverage Report</h1>
      <p>Generated on ${timestamp}</p>
    </header>

    <div class="summary">
      <div class="summary-card">
        <h3>Line Coverage</h3>
        <div class="value">${(total.lines?.pct || 0).toFixed(1)}<span class="unit">%</span></div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${Math.min(total.lines?.pct || 0, 100)}%"></div>
        </div>
      </div>
      <div class="summary-card">
        <h3>Branch Coverage</h3>
        <div class="value">${(total.branches?.pct || 0).toFixed(1)}<span class="unit">%</span></div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${Math.min(total.branches?.pct || 0, 100)}%"></div>
        </div>
      </div>
      <div class="summary-card">
        <h3>Function Coverage</h3>
        <div class="value">${(total.functions?.pct || 0).toFixed(1)}<span class="unit">%</span></div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${Math.min(total.functions?.pct || 0, 100)}%"></div>
        </div>
      </div>
      <div class="summary-card">
        <h3>Total Components</h3>
        <div class="value">${totalComponents}</div>
      </div>
    </div>

    <div class="table-container">
      <h2>Component-wise Coverage</h2>
      <table>
        <thead>
          <tr>
            <th>Component</th>
            <th>Lines</th>
            <th>Branches</th>
            <th>Functions</th>
            <th>Statements</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </div>

    <footer>
      <p>✅ All components must achieve 95%+ branch coverage for production readiness</p>
      <p>Generated by Angular Test Management Workflow</p>
    </footer>
  </div>
</body>
</html>`;

  fs.writeFileSync('./coverage/index.html', html, 'utf8');
  console.log('✅ Coverage HTML report generated: ./coverage/index.html');
}

generateCoverageHTML();

function generateCoverageHTML() {
  generateHTMLReport();
}
