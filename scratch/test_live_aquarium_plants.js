const http = require('http');

function get(path) {
  return new Promise((resolve, reject) => {
    http.get('http://localhost:3000' + path, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ path, status: res.statusCode, body }));
    }).on('error', reject);
  });
}

async function verify() {
  console.log('--- Testing /aquarium-plants ---');
  const main = await get('/aquarium-plants');
  console.log('Status:', main.status);
  console.log('Has Search input:', main.body.includes('Search plants by common name'));
  console.log('Has All Plants tab:', main.body.includes('All Plants'));
  console.log('Has Plants Bunch tab:', main.body.includes('Plants Bunch'));
  console.log('Has Potted Plants tab:', main.body.includes('Potted Plants'));
  console.log('Has Garden-Pond Plants tab:', main.body.includes('Garden-Pond Plants'));
  console.log('Has Terrarium Plants tab:', main.body.includes('Terrarium Plants'));
  console.log('Has Tissue Culture tab:', main.body.includes('Tissue Culture'));
  console.log('Has Other Products tab:', main.body.includes('Other Products'));

  // Count plant card links
  const cardMatches = main.body.match(/href="\/plants\/[^"]+"/g) || [];
  console.log('Total plant card links rendered on default page:', cardMatches.length);

  // Check some specific plant names from different categories
  const hasRotala = main.body.includes('Rotala Rotundifolia');
  const hasAmazonSword = main.body.includes('Amazon Sword');
  const hasWaterMimosa = main.body.includes('Water Mimosa');
  const hasHairgrass = main.body.includes('Dwarf Hairgrass');
  const hasDracaena = main.body.includes('Dracaena Sanderiana');

  console.log('Plants Bunch present (Rotala):', hasRotala);
  console.log('Potted Plants present (Amazon Sword):', hasAmazonSword);
  console.log('Garden-Pond Plants present (Water Mimosa):', hasWaterMimosa);
  console.log('Tissue Culture present (Hairgrass):', hasHairgrass);
  console.log('Terrarium Plants present (Dracaena):', hasDracaena);

  console.log('--- Testing Category Filter URL /aquarium-plants?category=plants-bunch ---');
  const bunch = await get('/aquarium-plants?category=plants-bunch');
  const bunchCards = bunch.body.match(/href="\/plants\/[^"]+"/g) || [];
  console.log('Status:', bunch.status);
  console.log('Cards rendered for Plants Bunch:', bunchCards.length);

  console.log('--- Testing Dedicated Category Page /aquarium-plants/plants-bunch ---');
  const catPage = await get('/aquarium-plants/plants-bunch');
  const catCards = catPage.body.match(/href="\/plants\/[^"]+"/g) || [];
  console.log('Status:', catPage.status);
  console.log('Cards on dedicated category page:', catCards.length);
}

verify().catch(console.error);
