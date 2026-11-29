const fs = require('fs');
const forestList = JSON.parse(fs.readFileSync('scratch/forest_plants_list.json', 'utf8'));

const genera = new Set();
forestList.forEach(p => {
  const parts = p.scientific_name.trim().split(/\s+/);
  if (parts.length > 0 && parts[0]) {
    genera.add(parts[0].replace(/[^a-zA-Z]/g, ''));
  }
});

console.log(`Found ${genera.size} distinct genera in Forest Dept list:`);
console.log([...genera].sort().join(', '));
