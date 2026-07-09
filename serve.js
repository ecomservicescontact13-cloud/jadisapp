const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8765;
const DIR = path.join(__dirname, 'dist');

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function tryFile(filePath) {
  if (fs.existsSync(filePath) && !fs.statSync(filePath).isDirectory()) {
    return filePath;
  }
  const htmlPath = filePath + '.html';
  if (fs.existsSync(htmlPath)) {
    return htmlPath;
  }
  const indexPath = path.join(filePath, 'index.html');
  if (fs.existsSync(indexPath)) {
    return indexPath;
  }
  return null;
}

const server = http.createServer((req, res) => {
  try {
    const reqPath = req.url.split('?')[0];
    let filePath = path.join(DIR, reqPath);
    
    const resolved = tryFile(filePath);

    if (!resolved) {
      // SPA fallback for client-side routes
      const fallback = path.join(DIR, 'index.html');
      if (fs.existsSync(fallback)) {
        fs.readFile(fallback, (err, content) => {
          if (err) {
            res.writeHead(500); res.end('Error'); return;
          }
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(content);
        });
        return;
      }
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found: ' + reqPath);
      return;
    }

    const ext = path.extname(resolved).toLowerCase();
    const contentType = mimeTypes[ext] || 'application/octet-stream';

    fs.readFile(resolved, (err, content) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    });
  } catch (e) {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Server Error');
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Server running at http://127.0.0.1:${PORT}/`);
});
