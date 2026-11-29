const fs = require('fs');
const forestList = JSON.parse(fs.readFileSync('scratch/forest_plants_list.json', 'utf8'));

function searchForest(term) {
  const t = term.toLowerCase();
  return forestList.filter(p => 
    p.scientific_name.toLowerCase().includes(t) || 
    p.common_name.toLowerCase().includes(t) ||
    p.code.toLowerCase().includes(t)
  );
}

console.log('--- ROTALA in Excel ---');
console.log(searchForest('rotala'));

console.log('--- LUDWIGIA in Excel ---');
console.log(searchForest('ludwigia'));

console.log('--- ALTERNANTHERA in Excel ---');
console.log(searchForest('alternanthera'));

console.log('--- BACOPA in Excel ---');
console.log(searchForest('bacopa'));
