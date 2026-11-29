const fs = require('fs');

// We can read initialPlants from src/lib/data-service.ts
const dsContent = fs.readFileSync('src/lib/data-service.ts', 'utf8');

// Also categories
const categoriesMatch = dsContent.match(/const initialCategories: Category\[\] = (\[.*?\]);/s);
let categories = [];
if (categoriesMatch) {
  try {
    // evaluate safely or regex parse
  } catch (e) {}
}

// Let's parse initialPlants array
const plantsMatch = dsContent.match(/const initialPlants: Plant\[\] = (\[.*?\]);\s*const initialGallery/s);
if (plantsMatch) {
  fs.writeFileSync('scratch/extracted_initial_plants_raw.js', 'module.exports = ' + plantsMatch[1] + ';');
}

// Let's also extract categories
const catMatch = dsContent.match(/const initialCategories: Category\[\] = (\[.*?\]);\s*const initialPlants/s);
if (catMatch) {
  fs.writeFileSync('scratch/extracted_categories_raw.js', 'module.exports = ' + catMatch[1] + ';');
}

console.log('Wrote raw extracts. Let us load and verify.');
