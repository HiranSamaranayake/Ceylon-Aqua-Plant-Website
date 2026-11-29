const fs = require('fs');
const sheet1 = JSON.parse(fs.readFileSync('scratch/sheet1_parsed.json', 'utf8'));

const plants = [];
for (const r of sheet1) {
  if (r.rowNum >= 5) {
    const d = r.data;
    const num = d.A ? d.A.trim() : '';
    const code = d.B ? d.B.trim() : '';
    const sciName = d.C ? d.C.trim() : '';
    const comName = d.D ? d.D.trim() : '';
    if (code || sciName || comName) {
      plants.push({
        row: r.rowNum,
        num,
        code,
        scientific_name: sciName,
        common_name: comName
      });
    }
  }
}

console.log(`Parsed ${plants.length} plant records from Forest Dept Excel.`);
fs.writeFileSync('scratch/forest_plants_list.json', JSON.stringify(plants, null, 2));

// Print summary of codes and categories of plants in Excel
console.log('Sample rows:');
console.log(plants.slice(0, 10));
console.log('Last 10 rows:');
console.log(plants.slice(-10));
