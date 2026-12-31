// Vexora backend: serves the site and saves enquiries. No npm packages needed.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'frontend');
const DATA = path.join(__dirname, 'enquiries.jsonl');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png' };
const send = (res, code, body, type = 'text/plain') => { res.writeHead(code, { 'Content-Type': type }); res.end(body); };

http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/api/enquiry') {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 5000) req.destroy(); });
    req.on('end', () => {
      try {
        const d = JSON.parse(body);
        const clean = (v, n) => String(v || '').trim().slice(0, n);
        const row = { name: clean(d.name, 80), contact: clean(d.contact, 120), message: clean(d.message, 1000), time: new Date().toISOString() };
        if (!row.name || !row.contact || !row.message) return send(res, 400, 'Missing fields');
        fs.appendFile(DATA, JSON.stringify(row) + '\n', err => err ? send(res, 500, 'Save failed') : send(res, 201, 'Saved'));
      } catch { send(res, 400, 'Bad request'); }
    });
    return;
  }
  const name = req.url.split('?')[0];
  const file = path.join(ROOT, path.basename(name === '/' ? 'index.html' : name)); // basename blocks ../ access
  fs.readFile(file, (err, data) => err ? send(res, 404, 'Not found') : send(res, 200, data, TYPES[path.extname(file)]));
}).listen(process.env.PORT || 3000, () => console.log('Vexora running: http://localhost:' + (process.env.PORT || 3000)));
