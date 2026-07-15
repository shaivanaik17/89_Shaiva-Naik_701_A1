const http = require('http');

// Simple async function to fetch Google
async function getGooglePage() {
  const response = await fetch('https://www.google.com');
  const text = await response.text();
  return text;
}

http.createServer(async (req, res) => {
  if (req.url === '/google') {
    try {
      const data = await getGooglePage();
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Error fetching Google: ' + err.message);
    }
  } else {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome! Use /google to fetch Google page.');
  }
}).listen(3000, () => console.log('Server running at http://localhost:3000'));
