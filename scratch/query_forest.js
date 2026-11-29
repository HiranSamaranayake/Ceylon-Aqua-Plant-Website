const fs = require('fs');
const forestList = JSON.parse(fs.readFileSync('scratch/forest_plants_list.json', 'utf8'));

function query(str) {
  const parts = str.toLowerCase().split(/\s+/);
  return forestList.filter(p => {
    const target = `${p.code} ${p.scientific_name} ${p.common_name}`.toLowerCase();
    return parts.every(part => target.includes(part));
  });
}

// Let's test search for some key genera
['Anubias', 'Echinodorus', 'Cryptocoryne', 'Pogostemon', 'Dracaena', 'Aglaonema', 'Micranthemum', 'Hemianthus', 'Glossostigma', 'Eleocharis', 'Salvinia', 'Cabomba', 'Vallisneria'].forEach(g => {
  const res = query(g);
  console.log(`\n=== GENUS: ${g} (${res.length} entries) ===`);
  res.forEach(r => console.log(`  [${r.code}] Sci: "${r.scientific_name}" | Common: "${r.common_name}" (Row ${r.row}, #${r.num})`));
});
