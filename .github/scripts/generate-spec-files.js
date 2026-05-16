#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Generate missing .spec.ts files for Angular components
 */

function getAllComponentFiles() {
  const componentsDir = './src/app/components';
  const files = [];

  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    const items = fs.readdirSync(dir);
    
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        walk(fullPath);
      } else if (item.endsWith('.component.ts') && !item.endsWith('.spec.ts')) {
        files.push(fullPath);
      }
    });
  }

  walk(componentsDir);
  return files;
}

function generateSpecTemplate(componentPath) {
  const componentName = path.basename(componentPath).replace('.component.ts', '');
  const componentClass = componentName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('') + 'Component';

  const specTemplate = `import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ${componentClass} } from './${componentName}.component';

describe('${componentClass}', () => {
  let component: ${componentClass};
  let fixture: ComponentFixture<${componentClass}>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [${componentClass}],
    }).compileComponents();

    fixture = TestBed.createComponent(${componentClass});
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // TODO: Add comprehensive test cases here
  // Cover all methods and branches for 95%+ code coverage
});
`;

  return specTemplate;
}

function main() {
  const componentFiles = getAllComponentFiles();
  let createdCount = 0;

  componentFiles.forEach(componentPath => {
    const specPath = componentPath.replace('.component.ts', '.component.spec.ts');

    if (!fs.existsSync(specPath)) {
      const template = generateSpecTemplate(componentPath);
      fs.writeFileSync(specPath, template, 'utf8');
      console.log(`✅ Created spec file: ${specPath}`);
      createdCount++;
    }
  });

  console.log(`\n✅ Spec file generation complete. Created ${createdCount} new files.`);
}

main();
