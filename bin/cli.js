#!/usr/bin/env node
import os from 'node:os';
import { WebSocketServer } from 'ws';

const PHONE_PORT = Number(process.env.BALL_PHONE_PORT) || 8080;
const BROWSER_PORT = Number(process.env.BALL_BROWSER_PORT) || 8081;

const phoneWss = new WebSocketServer({ host: '0.0.0.0', port: PHONE_PORT });
const browserWss = new WebSocketServer({ host: '127.0.0.1', port: BROWSER_PORT });

function getLanIps() {
  return Object.entries(os.networkInterfaces())
    .filter(([name]) => !/vEthernet|WSL|Docker|Hyper-V|utun|lo/i.test(name))
    .flatMap(([, nets]) => nets ?? [])
    .filter((net) => net.family === 'IPv4' && !net.internal)
    .map((net) => net.address);
}

function broadcast(payload) {
  for (const client of browserWss.clients) {
    if (client.readyState === 1) client.send(payload);
  }
}

phoneWss.on('connection', (ws, req) => {
  const remote = req.socket.remoteAddress;
  console.log(`[phone] connected (${remote})`);
  broadcast(JSON.stringify({ type: 'bridge:phone', connected: true }));

  ws.on('message', (data) => {
    broadcast(data.toString());
  });

  ws.on('close', () => {
    console.log('[phone] disconnected');
    broadcast(JSON.stringify({ type: 'bridge:phone', connected: false }));
  });
});

browserWss.on('connection', () => {
  console.log('[browser] HUD connected');
});

const ips = getLanIps();
console.log('\n@run-time/ball-kit bridge running\n');
if (ips.length) {
  for (const ip of ips) {
    console.log(`  Ball 2 App URL:  ws://${ip}:${PHONE_PORT}`);
  }
} else {
  console.log(`  Ball 2 App URL:  ws://localhost:${PHONE_PORT}`);
}
console.log(`  Browser Bridge:  ws://localhost:${BROWSER_PORT}\n`);
