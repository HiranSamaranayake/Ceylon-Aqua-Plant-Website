const fs = require('fs');
const path = require('path');

const categories = require('./categories.js');
const plants = require('./plants.js');

const catMap = {};
categories.forEach(c => { catMap[c.id] = c; });

console.log(`Total categories: ${categories.length}`);
categories.forEach(c => console.log(`Category: ${c.name} (${c.slug}) -> id: ${c.id}`));

console.log(`\nTotal plants in database: ${plants.length}`);

const plantsList = plants.map((p, idx) => {
  const cat = catMap[p.category_id];
  let imgPath = p.main_image_url;
  if (imgPath.startsWith('/')) imgPath = imgPath.slice(1);
  const exists = fs.existsSync(imgPath);
  return {
    index: idx + 1,
    id: p.id,
    category_id: p.category_id,
    category_name: cat ? cat.name : 'Unknown',
    category_slug: cat ? cat.slug : 'unknown',
    slug: p.slug,
    name: p.name,
    scientific_name: p.scientific_name,
    short_description: p.short_description,
    main_image_url: p.main_image_url,
    image_file_path: imgPath,
    image_exists: exists
  };
});

fs.writeFileSync('scratch/all_website_plants.json', JSON.stringify(plantsList, null, 2));

console.log(`\nPlant breakdown by category:`);
const countByCat = {};
plantsList.forEach(p => {
  countByCat[p.category_name] = (countByCat[p.category_name] || 0) + 1;
});
console.log(countByCat);

console.log(`\nAll ${plantsList.length} plants list:`);
plantsList.forEach(p => {
  console.log(`[#${p.index}] [${p.category_name}] "${p.name}" | "${p.scientific_name}" | Img: "${p.main_image_url}" (file exists: ${p.image_exists})`);
});
