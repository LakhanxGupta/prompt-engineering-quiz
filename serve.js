// Small local server for the quiz. No dependencies.
//   node serve.js          this computer only
//   node serve.js --lan    also reachable from phones on the same network
'use strict';
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');

const FILES = {
  'index.html': 'text/html; charset=utf-8',
  'app.js': 'text/javascript; charset=utf-8',
  'questions.js': 'text/javascript; charset=utf-8',
  'style.css': 'text/css; charset=utf-8',
  'mine.js': 'text/javascript; charset=utf-8',
  'icon.png': 'image/png',
};
const lan = process.argv.includes('--lan');
const port = Number(process.env.PORT) || 8766;

http.createServer((req, res) => {
  const name = req.url.split('?')[0].slice(1) || 'index.html';
  if (!Object.prototype.hasOwnProperty.call(FILES, name)) { res.writeHead(404).end('Not found'); return; }
  fs.readFile(path.join(__dirname, name), (err, body) => {
    if (err) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': FILES[name], 'Cache-Control': 'no-cache' }).end(body);
  });
}).listen(port, lan ? '0.0.0.0' : '127.0.0.1', () => {
  console.log(`Open http://localhost:${port}`);
  if (!lan) return;
  for (const nets of Object.values(os.networkInterfaces())) {
    for (const n of nets) if (n.family === 'IPv4' && !n.internal) console.log(`On your phone: http://${n.address}:${port}`);
  }
});
