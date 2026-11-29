const fs = require('fs');
const path = require('path');

// 1. Read workbook.xml to get sheet names
const wbXml = fs.readFileSync('scratch/xl/workbook.xml', 'utf8');
const sheetMatches = [...wbXml.matchAll(/<sheet[^>]+name="([^"]+)"[^>]+sheetId="([^"]+)"[^>]+r:id="([^"]+)"/g)];
console.log('Sheets found:');
sheetMatches.forEach(m => console.log(` - Name: ${m[1]}, sheetId: ${m[2]}, r:id: ${m[3]}`));

// 2. Read sharedStrings.xml
let sharedStrings = [];
if (fs.existsSync('scratch/xl/sharedStrings.xml')) {
  const ssXml = fs.readFileSync('scratch/xl/sharedStrings.xml', 'utf8');
  // Each <si>...</si> contains string items, text can be inside <t>...</t>
  const siRegex = /<si>(.*?)<\/si>/gs;
  let match;
  while ((match = siRegex.exec(ssXml)) !== null) {
    const siContent = match[1];
    const tRegex = /<t[^>]*>(.*?)<\/t>/gs;
    let tMatch;
    let text = '';
    while ((tMatch = tRegex.exec(siContent)) !== null) {
      text += tMatch[1];
    }
    sharedStrings.push(text.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'"));
  }
}
console.log(`Total shared strings: ${sharedStrings.length}`);

// 3. Helper to parse a sheet XML
function parseSheet(sheetPath) {
  if (!fs.existsSync(sheetPath)) return [];
  const xml = fs.readFileSync(sheetPath, 'utf8');
  const rows = [];
  const rowRegex = /<row[^>]+r="(\d+)"[^>]*>(.*?)<\/row>/gs;
  let rMatch;
  while ((rMatch = rowRegex.exec(xml)) !== null) {
    const rowNum = parseInt(rMatch[1], 10);
    const rowContent = rMatch[2];
    const rowData = {};
    const cRegex = /<c[^>]+r="([A-Z]+)\d+"(?:[^>]+t="([^"]+)")?[^>]*>(?:<v>(.*?)<\/v>)?<\/c>/gs;
    let cMatch;
    while ((cMatch = cRegex.exec(rowContent)) !== null) {
      const col = cMatch[1];
      const type = cMatch[2];
      const val = cMatch[3];
      let cellValue = '';
      if (type === 's' && val !== undefined) {
        cellValue = sharedStrings[parseInt(val, 10)] || '';
      } else if (type === 'inlineStr') {
        const isMatch = cMatch[0].match(/<t[^>]*>(.*?)<\/t>/);
        cellValue = isMatch ? isMatch[1] : '';
      } else if (val !== undefined) {
        cellValue = val;
      }
      rowData[col] = cellValue;
    }
    rows.push({ rowNum, data: rowData });
  }
  return rows;
}

// Parse sheet 1
const sheet1Rows = parseSheet('scratch/xl/worksheets/sheet1.xml');
console.log(`Sheet 1 has ${sheet1Rows.length} rows.`);

// Print first 20 rows of Sheet 1
sheet1Rows.slice(0, 25).forEach(r => {
  console.log(`R${r.rowNum}:`, JSON.stringify(r.data));
});

// Also save all rows to scratch/sheet1_parsed.json
fs.writeFileSync('scratch/sheet1_parsed.json', JSON.stringify(sheet1Rows, null, 2));

// Parse sheet 2 and 3 if they have rows
const sheet2Rows = parseSheet('scratch/xl/worksheets/sheet2.xml');
console.log(`Sheet 2 has ${sheet2Rows.length} rows.`);
if (sheet2Rows.length > 0) {
  sheet2Rows.slice(0, 10).forEach(r => console.log(`Sheet2 R${r.rowNum}:`, JSON.stringify(r.data)));
}

const sheet3Rows = parseSheet('scratch/xl/worksheets/sheet3.xml');
console.log(`Sheet 3 has ${sheet3Rows.length} rows.`);
if (sheet3Rows.length > 0) {
  sheet3Rows.slice(0, 10).forEach(r => console.log(`Sheet3 R${r.rowNum}:`, JSON.stringify(r.data)));
}
