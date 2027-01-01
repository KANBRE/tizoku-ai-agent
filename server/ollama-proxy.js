#!/usr/bin/env node
/**
 * Optional Zero-Dependency Local Ollama Companion Proxy for TIZOKU AI Agent.
 * Solves browser CORS and lets your local PC/Mac/Linux serve Ollama cleanly to
 * the TIZOKU AI web app on your phone over Wi-Fi or a tunnel.
 *
 * Usage:
 *   OLLAMA_HOST=http://127.0.0.1:11434 PORT=11435 node server/ollama-proxy.js
 */

const http = require('node:http');
const { URL } = require('node:url');

const PORT = Number(process.env.PORT) || 11435;
const OLLAMA_HOST = (process.env.OLLAMA_HOST || 'http://127.0.0.1:11434').replace(/\/$/, '');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, target: OLLAMA_HOST }));
    return;
  }

  const targetUrl = new URL(req.url, OLLAMA_HOST);
  const proxyReq = http.request(
    targetUrl,
    {
      method: req.method,
      headers: {
        ...req.headers,
        host: targetUrl.host,
      },
    },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode || 502, {
        ...proxyRes.headers,
        'access-control-allow-origin': '*',
      });
      proxyRes.pipe(res);
    }
  );

  proxyReq.on('error', (err) => {
    res.writeHead(502, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: `Cannot reach Ollama at ${OLLAMA_HOST}: ${err.message}` }));
  });

  req.pipe(proxyReq);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`TIZOKU AI Ollama Proxy running on http://0.0.0.0:${PORT} -> ${OLLAMA_HOST}`);
  console.log('Point the TIZOKU AI web app Settings -> Ollama URL to this address.');
});
