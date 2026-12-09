const http = require('http');

function fetchUrl(urlPath) {
  return new Promise((resolve, reject) => {
    const req = http.get(`http://localhost:3000${urlPath}`, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          body: Buffer.concat(chunks).toString('utf8'),
          headers: res.headers,
        });
      });
    });
    req.on('error', reject);
  });
}

function decodeHtml(str) {
  return str
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function extractCards(html) {
  const cards = [];
  // Match scientific name + h3 Common Name link in PlantCard
  const regex =
    /<p class="[^"]*font-serif italic[^"]*"[^>]*>([^<]+)<\/p>\s*<h3[^>]*>\s*<a[^>]*href="\/plants\/([^"]+)"[^>]*>([^<]+)<\/a><\/h3>/g;
  let m;
  while ((m = regex.exec(html)) !== null) {
    cards.push({
      scientificName: decodeHtml(m[1].trim()),
      slug: m[2],
      name: decodeHtml(m[3].trim()),
    });
  }
  return cards;
}

(async () => {
  const routes = [
    { path: '/', label: 'Homepage' },
    { path: '/about', label: 'About' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/video', label: 'Video' },
    { path: '/aquarium-plants', label: 'All Plants', expectedCount: 55 },
    { path: '/aquarium-plants/plants-bunch', label: 'Plants Bunch', expectedCount: 10 },
    { path: '/aquarium-plants/potted-plants', label: 'Potted Plants', expectedCount: 29 },
    { path: '/aquarium-plants/garden-pond-plants', label: 'Garden-Pond Plants', expectedCount: 7 },
    { path: '/aquarium-plants/tissue-culture', label: 'Tissue Culture', expectedCount: 9 },
    { path: '/aquarium-plants/other-products', label: 'Other Products', expectedCount: 0 },
  ];

  const allImgPaths = new Set();
  let failures = 0;

  for (const r of routes) {
    const res = await fetchUrl(r.path);
    if (res.status !== 200) {
      console.error(`FAIL ${r.path}: expected 200, got ${res.status}`);
      failures++;
      continue;
    }

    if (/terrarium-plants|Terrarium Plants/.test(res.body)) {
      console.error(`FAIL ${r.path}: found Terrarium Plants category/slug reference in HTML`);
      failures++;
    }
    if (/Needs Manual Verification/i.test(res.body)) {
      console.error(`FAIL ${r.path}: found Needs Manual Verification text in HTML`);
      failures++;
    }
    if (/\(Bunch\)|\(Potted\)|\(In-Vitro Cup\)/i.test(res.body)) {
      console.error(`FAIL ${r.path}: found forbidden suffix in HTML`);
      failures++;
    }

    const imgMatches = res.body.match(/\/images\/[^"'\s)]+\.(?:jpg|jpeg|png|webp)/gi) || [];
    for (const img of imgMatches) allImgPaths.add(img);

    if (typeof r.expectedCount === 'number') {
      const cards = extractCards(res.body);
      if (cards.length !== r.expectedCount) {
        console.error(`FAIL ${r.path}: expected ${r.expectedCount} plant cards, found ${cards.length}`);
        failures++;
      } else {
        console.log(`PASS ${r.path}: ${cards.length} cards`);
      }

      if (r.path !== '/aquarium-plants' && cards.length > 1) {
        const names = cards.map((c) => c.name);
        const sorted = [...names].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
        if (JSON.stringify(names) !== JSON.stringify(sorted)) {
          console.error(`FAIL ${r.path}: cards are NOT sorted A-Z`, names);
          failures++;
        } else {
          console.log(`PASS ${r.path}: A-Z order verified`);
        }

        const uniqueNames = new Set(names.map((n) => n.toLowerCase()));
        if (uniqueNames.size !== names.length) {
          console.error(`FAIL ${r.path}: duplicate names detected!`);
          failures++;
        }
      }
    } else {
      console.log(`PASS ${r.path}: HTTP 200`);
    }
  }

  // Hidden / unpublished checks
  const hiddenRoutes = [
    '/aquarium-plants/terrarium-plants',
    '/plants/aglaonema-species-maria-terrarium',
    '/plants/ludwigia-glandulosa-in-vitro',
    '/plants/hygrophila-stricta-bunch',
    '/plants/asian-hooded-fern-salvinia-cucullata',
  ];
  for (const hr of hiddenRoutes) {
    const res = await fetchUrl(hr);
    if (res.status !== 404) {
      console.error(`FAIL ${hr}: expected 404 (hidden/unpublished), got ${res.status}`);
      failures++;
    } else {
      console.log(`PASS ${hr}: HTTP 404 as expected`);
    }
  }

  // Sample detail pages checking both Common Name and Scientific Name
  const detailRoutes = [
    { path: '/plants/alternanthera-lilacina-bunch', expect: ["Alternanthera 'Lila'", 'Alternanthera lilacina'] },
    { path: '/plants/cabomba-aquatica-potted', expect: ['Yellow Cabomba', 'Cabomba aquatica'] },
    { path: '/plants/water-mimosa-neptunia-oleracea', expect: ['Giant water sensitive plant', 'Aeschynomeme fluitans (Mimosa)'] },
    { path: '/plants/alternanthera-reineckii-mini', expect: ['Alternanthera reineckii minor', "Alternanthera reineckii 'Mini'"] },
  ];
  for (const dr of detailRoutes) {
    const res = await fetchUrl(dr.path);
    const decoded = decodeHtml(res.body);
    const ok = res.status === 200 && dr.expect.every((t) => decoded.includes(t));
    if (!ok) {
      console.error(`FAIL ${dr.path}: status=${res.status}, missing one of ${JSON.stringify(dr.expect)}`);
      failures++;
    } else {
      console.log(`PASS ${dr.path}: verified Common & Scientific Name`);
    }
  }

  // Verify every referenced image URL returns HTTP 200
  let imgOk = 0;
  for (const imgPath of allImgPaths) {
    const res = await fetchUrl(imgPath);
    if (res.status !== 200) {
      console.error(`FAIL image ${imgPath}: status=${res.status}`);
      failures++;
    } else {
      imgOk++;
    }
  }
  console.log(`Image check: ${imgOk} / ${allImgPaths.size} unique image assets returned HTTP 200`);

  if (failures > 0) {
    console.error(`TOTAL FAILURES: ${failures}`);
    process.exit(1);
  }
  console.log('ALL LIVE VERIFICATION CHECKS PASSED!');
})();
