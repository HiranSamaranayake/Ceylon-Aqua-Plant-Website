const http = require('http');
http.get('http://localhost:3000/contact', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const regex = /<iframe[^>]*src="([^"]+)"[^>]*>/i;
    const match = data.match(regex);
    console.log('Iframe src:', match ? match[1] : 'No iframe found');
  });
});
