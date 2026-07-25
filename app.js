'use strict';
const http = require('node:http');

const HEADERS = {
  'Content-Type':                      'application/json',
  'X-Content-Type-Options':            'nosniff',
  'X-Frame-Options':                   'DENY',
  'Strict-Transport-Security':         'max-age=31536000',
  'Content-Security-Policy':           "default-src 'none'",
  'Cache-Control':                     'no-store',
  'Referrer-Policy':                   'no-referrer',
  'Permissions-Policy':                'geolocation=(), camera=(), microphone=()',
  'Cross-Origin-Resource-Policy':      'same-origin',
  'X-Permitted-Cross-Domain-Policies': 'none',
  'Cross-Origin-Opener-Policy':        'same-origin',
  'Cross-Origin-Embedder-Policy':      'require-corp',
};

const ROUTES = {
  '/':       { status: 'ok', service: 'SimpleHealthAPI', version: '1.0.0' },
  '/health': { status: 'ok' },
};

const server = http.createServer((req, res) => {
  const body = ROUTES[req.url];
  if (!body) {
    res.writeHead(404, HEADERS);
    res.end(JSON.stringify({ error: 'Not found' }));
    return;
  }
  res.writeHead(200, HEADERS);
  res.end(JSON.stringify(body));
});

server.listen(3000, '0.0.0.0', () =>
  console.log('SimpleHealthAPI listening on 3000')
);