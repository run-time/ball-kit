import { BallEngine } from './ball-engine.js';
import { LowOrbitBlackjack } from './games/low-orbit-blackjack.js';
import './components/ball-hud.js';

const engine = new BallEngine();
const game = new LowOrbitBlackjack();

const hud = document.getElementById('hud');
const bridgePill = document.getElementById('bridge-pill');
const phonePill = document.getElementById('phone-pill');
const streamLog = document.getElementById('stream-log');

hud.state = game.getState();

function setPill(el, online, label) {
  el.textContent = label;
  el.classList.toggle('online', online);
  el.classList.toggle('offline', !online);
}

engine.addEventListener('ball:bridge', ({ detail }) => {
  setPill(bridgePill, detail.connected, detail.connected ? 'Bridge: Connected' : 'Bridge: Offline');
});

engine.addEventListener('ball:phone', ({ detail }) => {
  setPill(phonePill, detail.connected, detail.connected ? 'Ball 2: Live' : 'Ball 2: Waiting');
});

engine.addEventListener('ball:packet', ({ detail }) => {
  hud.state = game.onPacket(detail);
  const line = `${new Date().toLocaleTimeString()}  ${JSON.stringify(detail)}`;
  streamLog.textContent = [line, ...streamLog.textContent.split('\n').slice(0, 14)].join('\n');
});

for (const btn of document.querySelectorAll('[data-sim]')) {
  btn.addEventListener('click', () => {
    engine.simulate(JSON.parse(btn.dataset.sim));
  });
}

engine.connect();
