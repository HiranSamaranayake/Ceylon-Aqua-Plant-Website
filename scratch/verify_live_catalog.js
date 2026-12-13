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
  const regex =
    /<p class="([^"]*font-serif italic[^"]*)"[^>]*>([^<]+)<\/p>\s*<h3 class="([^"]*)"[^>]*>\s*<a[^>]*href="\/plants\/([^"]+)"[^>]*>([^<]+)<\/a><\/h3>/g;
  let m;
  while ((m = regex.exec(html)) !== null) {
    cards.push({
      sciClass: m[1],
      scientificName: decodeHtml(m[2].trim()),
      nameClass: m[3],
      slug: m[4],
      name: decodeHtml(m[5].trim()),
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
    { path: '/aquarium-plants', label: 'All Plants', expectedCount: 63 },
    { path: '/aquarium-plants/plants-bunch', label: 'Plants Bunch', expectedCount: 10, sortBy: 'name' },
    { path: '/aquarium-plants/potted-plants', label: 'Potted Plants', expectedCount: 29, sortBy: 'name' },
    { path: '/aquarium-plants/garden-pond-plants', label: 'Garden-Pond Plants', expectedCount: 8, sortBy: 'scientificName', boldNormal: true },
    { path: '/aquarium-plants/tissue-culture', label: 'Tissue Culture', expectedCount: 9, sortBy: 'name' },
    { path: '/aquarium-plants/plant-production', label: 'Plant Production', expectedCount: 7, sortBy: 'scientificName', boldNormal: true },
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

      if (r.sortBy && cards.length > 1) {
        const vals = cards.map((c) => c[r.sortBy]);
        const sorted = [...vals].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
        if (JSON.stringify(vals) !== JSON.stringify(sorted)) {
          console.error(`FAIL ${r.path}: cards are NOT sorted A-Z by ${r.sortBy}`, vals);
          failures++;
        } else {
          console.log(`PASS ${r.path}: A-Z order (${r.sortBy}) verified`);
        }

        const uniqueVals = new Set(vals.map((n) => n.toLowerCase()));
        if (uniqueVals.size !== vals.length) {
          console.error(`FAIL ${r.path}: duplicate ${r.sortBy} values detected!`);
          failures++;
        }
      }

      if (r.boldNormal) {
        const badTypo = cards.filter(
          (c) =>
            !c.sciClass.includes('text-[15px] xs:text-base sm:text-lg') ||
            !c.sciClass.includes('font-bold') ||
            !c.nameClass.includes('text-xs xs:text-[13px] sm:text-sm')
        );
        if (badTypo.length > 0) {
          console.error(`FAIL ${r.path}: bold prominent typography mismatch on ${badTypo.length} cards`);
          failures++;
        } else {
          console.log(`PASS ${r.path}: bold normal name > smaller common name classes verified`);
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
    '/plants/mayaca-fluviatilis-production-review',
    '/plants/rotala-varieties-field-review',
    '/plants/rotala-varieties-in-production-field-review',
    '/plants/submerse-plants-in-tanks-review',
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

  // Sample detail pages checking both Normal Name and Common Name
  const detailRoutes = [
    { path: '/plants/water-primrose-ludwigia-adscendens', expect: ['creeping primrose-willow', 'Ludwigia helminthorhitza'] },
    { path: '/plants/water-mimosa-neptunia-oleracea', expect: ['Giant water sensitive plant', 'Aeschynomeme fluitans (Mimosa)'] },
    { path: '/plants/bacopa-caroliniana-production', expect: ['Blue Water Hyssop', 'Bacopa caroliniana'] },
    { path: '/plants/rotala-macrandra-production', expect: ['Giant Red Rotala', 'Rotala macrandra'] },
  ];
  for (const dr of detailRoutes) {
    const res = await fetchUrl(dr.path);
    const decoded = decodeHtml(res.body);
    const ok = res.status === 200 && dr.expect.every((t) => decoded.includes(t));
    if (!ok) {
      console.error(`FAIL ${dr.path}: status=${res.status}, missing one of ${JSON.stringify(dr.expect)}`);
      failures++;
    } else {
      console.log(`PASS ${dr.path}: verified Normal & Common Name`);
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
