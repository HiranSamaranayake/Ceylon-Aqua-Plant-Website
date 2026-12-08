const slugs = [
  { slug: 'plants-bunch', expectedCount: 12 },
  { slug: 'potted-plants', expectedCount: 33 },
  { slug: 'tissue-culture', expectedCount: 10 },
  { slug: 'garden-pond-plants', expectedCount: 9 },
  { slug: 'terrarium-plants', expectedCount: 7 },
  { slug: 'other-products', expectedCount: 0 },
];

async function verify() {
  // Verify home and all-plants
  for (const p of ['/', '/aquarium-plants', '/gallery', '/about', '/contact']) {
    const r = await fetch('http://localhost:3000' + p);
    console.log(p, '=> HTTP', r.status);
    if (r.status !== 200) throw new Error('Non-200 on ' + p);
  }

  let totalVerified = 0;
  for (const { slug, expectedCount } of slugs) {
    const r = await fetch('http://localhost:3000/aquarium-plants/' + slug);
    const html = await r.text();
    console.log(`\n=== /aquarium-plants/${slug} (HTTP ${r.status}) ===`);
    if (r.status !== 200) throw new Error('Non-200 on ' + slug);

    // Extract rendered card plant titles inside <h3 ...><a href="/plants/...">TITLE</a></h3>
    const matches = [...html.matchAll(/<h3[^>]*><a[^>]*href="\/plants\/([^"]+)"[^>]*>([^<]+)<\/a><\/h3>/g)];
    const names = matches.map(m => m[2].replace(/&#x27;/g, "'").replace(/&amp;/g, '&'));
    console.log(`Rendered count: ${names.length} (expected ${expectedCount})`);
    if (names.length !== expectedCount) {
      throw new Error(`Count mismatch on ${slug}: got ${names.length}, expected ${expectedCount}`);
    }
    totalVerified += names.length;

    // Check A-Z sorting
    for (let i = 1; i < names.length; i++) {
      if (names[i - 1].localeCompare(names[i], 'en', { sensitivity: 'base' }) > 0) {
        throw new Error(`Out of A-Z order on ${slug}: "${names[i - 1]}" came before "${names[i]}"`);
      }
    }
    if (names.length > 0) {
      console.log('A-Z check PASSED:', names[0], '...', names[names.length - 1]);
    }
  }
  console.log('\nTotal published cards verified across categories:', totalVerified);
}

verify().catch(err => {
  console.error('VERIFICATION FAILED:', err);
  process.exit(1);
});
