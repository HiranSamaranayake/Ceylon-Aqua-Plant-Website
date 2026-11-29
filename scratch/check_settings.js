const { getWebsiteSettings } = require('./src/lib/data-service');
async function test() {
  const s = await getWebsiteSettings();
  console.log('map_embed_url:', s.map_embed_url);
}
test();
