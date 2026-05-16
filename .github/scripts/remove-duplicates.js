#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Remove duplicate test cases and clean up spec files
 */

function removeDuplicateTests(specPath) {
  let content = fs.readFileSync(specPath, 'utf8');
  const lines = content.split('\n');
  const seen = new Set();
  const uniqueLines = [];
  let inTestBlock = false;
  let testBlockContent = [];

  lines.forEach((line, index) => {
    // Detect test blocks
    if (line.includes('it(') || line.includes('describe(')) {
      inTestBlock = true;
      testBlockContent = [line];
    } else if (inTestBlock) {
      testBlockContent.push(line);
      
      // Check if test block ends
      if (line.trim() === '});') {
        const blockSignature = testBlockContent[0]; // Use first line as identifier
        
        if (!seen.has(blockSignature)) {
          seen.add(blockSignature);
          uniqueLines.push(...testBlockContent);
        } else {
          console.log(`⚠️  Removed duplicate test block in ${specPath}`);
        }
        
        testBlockContent = [];
        inTestBlock = false;
      }
    } else {
      // Non-test lines
      const lineHash = line.trim();
      if (lineHash && !seen.has(lineHash)) {
        seen.add(lineHash);
        uniqueLines.push(line);
      } else if (!lineHash || !seen.has(lineHash)) {
        uniqueLines.push(line);
      }
    }
  });

  const cleanedContent = uniqueLines.join('\n');
  if (cleanedContent !== content) {
    fs.writeFileSync(specPath, cleanedContent, 'utf8');
    console.log(`✅ Cleaned duplicates in: ${specPath}`);
  }
}

function main() {
  const componentsDir = './src/app/components';
  
  function walkDir(dir) {
    if (!fs.existsSync(dir)) return;
    
    const items = fs.readdirSync(dir);
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        walkDir(fullPath);
      } else if (item.endsWith('.spec.ts')) {
        removeDuplicateTests(fullPath);
      }
    });
  }

  walkDir(componentsDir);
  console.log('\n✅ Duplicate removal complete.');
}

main();
