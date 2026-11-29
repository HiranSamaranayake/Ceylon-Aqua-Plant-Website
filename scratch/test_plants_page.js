const http = require('http');

http.get('http://localhost:3000/aquarium-plants', (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Contains No plants found:', body.includes('No plants found'));
    const match = body.match(/Showing <span[^>]*>(\d+)<\/span>/);
    if (match) console.log('Showing count:', match[1]);
    const allPlantsMatch = body.match(/All Plants \((\d+)\)/);
    if (allPlantsMatch) console.log('All plants tab count:', allPlantsMatch[1]);
    console.log('Snippet around main grid:');
    const idx = body.indexOf('Showing');
    if (idx !== -1) {
      console.log(body.substring(idx - 100, idx + 400).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
    }
  });
}).on('error', console.error);
