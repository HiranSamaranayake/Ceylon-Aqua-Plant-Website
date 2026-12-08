async function verifyNoTerrarium() {
  const publicPages = ['/', '/aquarium-plants', '/about', '/contact', '/gallery', '/video', '/sitemap.xml'];
  for (const p of publicPages) {
    const r = await fetch('http://localhost:3000' + p);
    const body = await r.text();
    if (r.status !== 200) throw new Error('Expected 200 for ' + p + ', got ' + r.status);
    if (body.includes('/aquarium-plants/terrarium-plants')) {
      throw new Error('Found /aquarium-plants/terrarium-plants link on ' + p);
    }
    if (body.includes('Terrarium Plants')) {
      throw new Error('Found "Terrarium Plants" text on ' + p);
    }
    console.log(p, '=> HTTP 200, zero Terrarium Plants links/cards');
  }

  // Verify direct terrarium routes return 404
  for (const blocked of ['/aquarium-plants/terrarium-plants', '/plants/aglaonema-species-maria-terrarium']) {
    const r = await fetch('http://localhost:3000' + blocked);
    console.log(blocked, '=> HTTP', r.status);
    if (r.status !== 404) throw new Error('Expected 404 for ' + blocked + ', got ' + r.status);
  }

  // Verify All Plants count is 64 (12 + 33 + 10 + 9)
  const aqRes = await fetch('http://localhost:3000/aquarium-plants');
  const aqHtml = await aqRes.text();
  const allMatches = [...aqHtml.matchAll(/<h3[^>]*><a[^>]*href="\/plants\/([^"]+)"[^>]*>([^<]+)<\/a><\/h3>/g)];
  console.log('/aquarium-plants rendered cards:', allMatches.length);
  if (allMatches.length !== 64) throw new Error('Expected 64 plants on /aquarium-plants, got ' + allMatches.length);

  // Verify remaining 5 categories untouched & A-Z
  const remaining = [
    { slug: 'plants-bunch', count: 12 },
    { slug: 'potted-plants', count: 33 },
    { slug: 'tissue-culture', count: 10 },
    { slug: 'garden-pond-plants', count: 9 },
    { slug: 'other-products', count: 0 },
  ];
  for (const cat of remaining) {
    const cr = await fetch('http://localhost:3000/aquarium-plants/' + cat.slug);
    const ch = await cr.text();
    if (cr.status !== 200) throw new Error('Non-200 on ' + cat.slug);
    const m = [...ch.matchAll(/<h3[^>]*><a[^>]*href="\/plants\/([^"]+)"[^>]*>([^<]+)<\/a><\/h3>/g)];
    const names = m.map(x => x[2].replace(/&#x27;/g, "'").replace(/&amp;/g, '&'));
    if (names.length !== cat.count) throw new Error(`Count mismatch on ${cat.slug}: ${names.length} vs ${cat.count}`);
    for (let i = 1; i < names.length; i++) {
      if (names[i - 1].localeCompare(names[i], 'en', { sensitivity: 'base' }) > 0) {
        throw new Error(`Order error on ${cat.slug}: ${names[i - 1]} before ${names[i]}`);
      }
    }
    console.log(`/aquarium-plants/${cat.slug} => HTTP 200, count=${names.length}, A-Z OK`);
  }
}

verifyNoTerrarium().catch(err => {
  console.error('CHECK FAILED:', err);
  process.exit(1);
});
