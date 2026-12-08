const fs = require('fs');
const ts = fs.readFileSync('src/lib/data-service.ts', 'utf8');
const s = ts.slice(ts.indexOf('const initialPlants'), ts.indexOf('const initialAlbums'));
const blocks = s.split('  {').slice(1);
blocks.forEach((b, i) => {
  const get = (k) => { const m = b.match(new RegExp(k + ':\\s*"([^"]*)"')); return m ? m[1] : ''; };
  console.log((i+1) + ' | ' + get('id') + ' | ' + get('category_id').slice(-2) + ' | ' + get('slug') + ' | ' + get('name'));
});
