const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const baseDir = __dirname; // serve files from current folder

http.createServer((req, res) => {
  // Default file
  let file = req.url === '/' ? 'index.html' : req.url;
  let filePath = path.join(baseDir, file);

  // Content type
  let ext = path.extname(filePath);
  let type = 'text/plain';
  if (ext === '.html') type = 'text/html';
  if (ext === '.css') type = 'text/css';
  if (ext === '.js') type = 'application/javascript';

  // Serve file
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
    } else {
      res.writeHead(200, { 'Content-Type': type });
      res.end(data);
    }
  });
}).listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
