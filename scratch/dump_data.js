const fs = require('fs');
const lines = fs.readFileSync('src/lib/data-service.ts', 'utf8').split('\n');

// Lines 17 to 96: initialCategories
const catLines = lines.slice(16, 96).join('\n')
  .replace('const initialCategories: PlantCategory[] =', 'module.exports =')
  .replace(/new Date\(\)\.toISOString\(\)/g, '"2026-01-01T00:00:00.000Z"');

fs.writeFileSync('scratch/categories.js', catLines);

// Lines 98 to 1344: initialPlants
const plantLines = lines.slice(97, 1344).join('\n')
  .replace('const initialPlants: Plant[] =', 'module.exports =')
  .replace(/new Date\(\)\.toISOString\(\)/g, '"2026-01-01T00:00:00.000Z"');

fs.writeFileSync('scratch/plants.js', plantLines);

console.log('Saved scratch/categories.js and scratch/plants.js');
