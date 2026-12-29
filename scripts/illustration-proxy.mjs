#!/usr/bin/env node
// Stands in front of the test site for `kit docs illustrations check` (scripts/test.sh).
//   node scripts/illustration-proxy.mjs <port> <port of the test site>
// The check compares a page's JavaScript with the site's start page, which it opens at `/`. This
// site starts at /pae-docs/fr/ and has nothing at `/`, so the whole site's JavaScript would count
// as the illustration's. Here `/` goes to the homepage; everything else passes through unchanged.
import { createServer, request } from 'node:http';

const [port, target] = process.argv.slice(2).map(Number);
if (!port || !target) { console.error('Usage: illustration-proxy.mjs <port> <port of the test site>'); process.exit(2); }

createServer((req, res) => {
  if (req.url === '/') { res.writeHead(302, { location: '/pae-docs/fr/' }).end(); return; }
  const onward = request({ host: '127.0.0.1', port: target, path: req.url, method: req.method, headers: req.headers }, (answer) => {
    res.writeHead(answer.statusCode, answer.headers);
    answer.pipe(res);
  });
  onward.on('error', () => { if (!res.headersSent) res.writeHead(502); res.end(); });
  req.pipe(onward);
}).listen(port, '127.0.0.1', () => console.log('ready'));
