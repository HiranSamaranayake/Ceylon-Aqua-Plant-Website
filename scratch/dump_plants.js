const fs = require('fs');
const ts = fs.readFileSync('src/lib/data-service.ts', 'utf8');
const start = ts.indexOf('const initialPlants: Plant[] = [');
const end = ts.indexOf('const initialAlbums:');
const slice = ts.slice(start, end);
const blocks = slice.split('  {').slice(1);
console.log('Total plant blocks:', blocks.length);
const cats = {
  'c1000000-0000-0000-0000-000000000001': 'Plants Bunch',
  'c1000000-0000-0000-0000-000000000002': 'Potted Plants',
  'c1000000-0000-0000-0000-000000000003': 'Garden-Pond Plants',
  'c1000000-0000-0000-0000-000000000004': 'Terrarium Plants',
  'c1000000-0000-0000-0000-000000000005': 'Tissue Culture',
  'c1000000-0000-0000-0000-000000000006': 'Other Products',
};
blocks.forEach((b, i) => {
  const get = (k) => { const m = b.match(new RegExp(k + ':\\s*"([^"]*)"')); return m ? m[1] : ''; };
  console.log((i+1) + ' | ' + cats[get('category_id')] + ' | ' + get('name') + ' | ' + get('scientific_name') + ' | ' + get('main_image_url'));
});
