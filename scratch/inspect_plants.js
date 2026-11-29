const fs = require('fs');
const path = require('path');

const categories = require(path.join(__dirname, 'extracted_categories_raw.js'));
const plants = require(path.join(__dirname, 'extracted_initial_plants_raw.js'));

const catMap = {};
categories.forEach(c => { catMap[c.id] = c; });

console.log(`Total categories: ${categories.length}`);
categories.forEach(c => console.log(`Category: ${c.name} (${c.slug}) -> id: ${c.id}`));

console.log(`\nTotal plants in website database: ${plants.length}`);

const plantsSummary = plants.map((p, idx) => {
  const cat = catMap[p.category_id];
  const catName = cat ? cat.name : 'Unknown';
  const catSlug = cat ? cat.slug : 'unknown';
  
  // check image file path
  let imgPath = p.main_image_url;
  if (imgPath.startsWith('/')) imgPath = imgPath.slice(1);
  const exists = fs.existsSync(imgPath);
  
  return {
    index: idx + 1,
    id: p.id,
    category_id: p.category_id,
    category_name: catName,
    category_slug: catSlug,
    slug: p.slug,
    name: p.name,
    scientific_name: p.scientific_name,
    short_description: p.short_description,
    image_url: p.main_image_url,
    image_file_path: imgPath,
    image_exists: exists
  };
});

fs.writeFileSync('scratch/website_plants_summary.json', JSON.stringify(plantsSummary, null, 2));

console.log(`\nPlant list summary written to scratch/website_plants_summary.json`);
plantsSummary.forEach(p => {
  console.log(`[#${p.index}] [${p.category_name}] "${p.name}" | Sci: "${p.scientific_name}" | Img: ${p.image_file_path} (exists: ${p.image_exists})`);
});
