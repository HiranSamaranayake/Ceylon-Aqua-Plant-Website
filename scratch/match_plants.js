const fs = require('fs');
const forestList = JSON.parse(fs.readFileSync('scratch/forest_plants_list.json', 'utf8'));
const websitePlants = JSON.parse(fs.readFileSync('scratch/all_website_plants.json', 'utf8'));

console.log(`Forest list items: ${forestList.length}`);
console.log(`Website plants items: ${websitePlants.length}`);

// Let's create an index of forest list by scientific name and common name
const forestBySci = new Map();
const forestByCommon = new Map();
const forestByCode = new Map();

forestList.forEach(p => {
  if (p.code) forestByCode.set(p.code.toLowerCase(), p);
  if (p.scientific_name) {
    const normSci = p.scientific_name.toLowerCase().replace(/['"’]/g, '').trim();
    forestBySci.set(normSci, p);
  }
  if (p.common_name) {
    const normCom = p.common_name.toLowerCase().replace(/['"’]/g, '').trim();
    forestByCommon.set(normCom, p);
  }
});

// Let's test matching for each website plant
const matchResults = websitePlants.map(wp => {
  const normSci = wp.scientific_name.toLowerCase().replace(/['"’]/g, '').trim();
  const normName = wp.name.toLowerCase()
    .replace(/\s*\((bunch|potted|in-vitro cup|terrarium)\)/gi, '')
    .replace(/['"’]/g, '')
    .trim();

  // Try direct match
  let matched = null;
  let matchType = '';

  // 1. Direct scientific match
  for (const [key, val] of forestBySci.entries()) {
    if (key === normSci) {
      matched = val;
      matchType = 'exact_scientific';
      break;
    }
  }

  // 2. Partial scientific match
  if (!matched) {
    for (const [key, val] of forestBySci.entries()) {
      if (key.includes(normSci) || normSci.includes(key)) {
        matched = val;
        matchType = 'partial_scientific';
        break;
      }
    }
  }

  // 3. Common name match
  if (!matched) {
    for (const [key, val] of forestByCommon.entries()) {
      if (key === normName || normName.includes(key) || key.includes(normName)) {
        matched = val;
        matchType = 'common_name';
        break;
      }
    }
  }

  return {
    index: wp.index,
    category: wp.category_name,
    current_name: wp.name,
    current_sci: wp.scientific_name,
    image: wp.main_image_url,
    matchType,
    matched_entry: matched ? {
      num: matched.num,
      code: matched.code,
      scientific_name: matched.scientific_name,
      common_name: matched.common_name
    } : null
  };
});

fs.writeFileSync('scratch/initial_matches.json', JSON.stringify(matchResults, null, 2));
console.log('Saved initial matches.');

let matchCount = matchResults.filter(m => m.matched_entry).length;
console.log(`Matched ${matchCount} / ${websitePlants.length} plants directly.`);
