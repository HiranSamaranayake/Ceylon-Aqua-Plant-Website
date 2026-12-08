async function verifyAllPlants() {
  const r = await fetch('http://localhost:3000/aquarium-plants');
  const html = await r.text();
  const matches = [...html.matchAll(/<h3[^>]*><a[^>]*href="\/plants\/([^"]+)"[^>]*>([^<]+)<\/a><\/h3>/g)];
  console.log('/aquarium-plants rendered cards:', matches.length);
  if (matches.length !== 71) throw new Error('Expected 71 on /aquarium-plants, got ' + matches.length);

  // Check sample plant detail pages across categories
  for (const slug of [matches[0][1], matches[12][1], matches[45][1], matches[60][1], matches[70][1]]) {
    const dr = await fetch('http://localhost:3000/plants/' + slug);
    console.log('/plants/' + slug, '=> HTTP', dr.status);
    if (dr.status !== 200) throw new Error('Detail page failed for ' + slug);
  }

  // Verify every image URL referenced in data-service.ts returns 200 from live server
  const fs = require('fs');
  const ts = fs.readFileSync('src/lib/data-service.ts', 'utf8');
  const slice = ts.slice(ts.indexOf('const initialPlants: Plant[] = ['), ts.indexOf('const initialAlbums:'));
  const imgUrls = [...new Set([...slice.matchAll(/main_image_url:\s*"([^"]+)"/g)].map(m => m[1]))];
  console.log('Checking', imgUrls.length, 'unique plant image URLs...');
  for (const u of imgUrls) {
    const ir = await fetch('http://localhost:3000' + u);
    if (ir.status !== 200) throw new Error('Broken image URL: ' + u + ' -> ' + ir.status);
  }
  console.log('All', imgUrls.length, 'plant image URLs returned HTTP 200!');
}

verifyAllPlants().catch(err => {
  console.error(err);
  process.exit(1);
});
