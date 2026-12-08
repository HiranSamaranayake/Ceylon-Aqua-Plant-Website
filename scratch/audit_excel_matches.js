const fs = require('fs');
const dump = fs.readFileSync('scratch/excel_dump.txt', 'utf8').split(/\r?\n/);

const excelRows = [];
for (const line of dump) {
  const m = line.match(/^A(\d+):([^|]*)\|\s*B\d+:([^|]*)\|\s*C\d+:([^|]*)\|\s*D\d+:(.*)$/);
  if (m) {
    excelRows.push({
      row: Number(m[1]),
      nr: m[2].trim(),
      code: m[3].trim(),
      sci: m[4].trim(),
      common: m[5].trim(),
    });
  }
}

console.log('Total parsed Excel rows:', excelRows.length);

// Search helper
const queries = [
  'alternanthera', 'ammania', 'anubias', 'aponogeton', 'bacopa', 'blyxa', 'cabomba',
  'ceratophyllum', 'echinodorus', 'eleocharis', 'eustralis', 'pogostemon', 'glossostigma',
  'hydrocotyle', 'hygrophila', 'hygroyza', 'limnophila', 'lobelia', 'ludwig', 'ludweg',
  'mayaca', 'micranthemum', 'myriophyllum', 'neptunia', 'nomaphila', 'nymphaea', 'pistia',
  'polygonum', 'rotala', 'salvinia', 'tonina', 'trapa', 'vallisneria', 'aeschynomeme'
];

for (const r of excelRows) {
  const low = (r.sci + ' ' + r.common).toLowerCase();
  if (queries.some(q => low.includes(q))) {
    console.log(`Row ${r.row} | ${r.code} | Sci: "${r.sci}" | Common: "${r.common}"`);
  }
}
