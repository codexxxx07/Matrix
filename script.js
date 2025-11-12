// MATRIX RAIN JAVASCRIPT

const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d', { alpha: true });

let W = innerWidth;
let H = innerHeight;
canvas.width = W;
canvas.height = H;

// Character set: Katakana + alphanumeric
// Character set: Only keyboard characters (no Japanese)
const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*()<>/?\\|[]{}-=+_!%^&*~:;.,'\"`".split('');


let fontSize = parseInt(document.getElementById('fontSize').value, 10);
let columns = Math.floor(W / fontSize);
let drops = new Array(columns).fill(0).map(() => Math.floor(Math.random() * H / fontSize));
let speedFactor = parseFloat(document.getElementById('speed').value);
let fadeAlpha = parseFloat(document.getElementById('fade').value);
let running = true;

const headColor = { r: 180, g: 255, b: 180 };
const trailColor = { r: 35, g: 120, b: 45 };

function randChar() {
  return charset[Math.floor(Math.random() * charset.length)];
}

let lastTime = performance.now();
function loop(t) {
  const dt = (t - lastTime) / 16.67;
  lastTime = t;
  if (!running) return requestAnimationFrame(loop);

  ctx.fillStyle = `rgba(0,0,0,${fadeAlpha})`;
  ctx.fillRect(0, 0, W, H);

  ctx.font = `${fontSize}px monospace`;
  ctx.textBaseline = 'top';
  ctx.globalCompositeOperation = 'lighter';

  for (let i = 0; i < columns; i++) {
    const x = i * fontSize;
    const y = drops[i] * fontSize;

    ctx.fillStyle = `rgba(${headColor.r},${headColor.g},${headColor.b},0.98)`;
    ctx.fillText(randChar(), x, y);

    ctx.fillStyle = `rgba(${trailColor.r},${trailColor.g},${trailColor.b},0.85)`;
    ctx.fillText(randChar(), x, y - fontSize);

    const velocity = (0.5 + Math.random() * 0.9) * speedFactor;
    drops[i] += velocity * dt;

    if (drops[i] * fontSize > H + Math.random() * H * 0.5) {
      drops[i] = Math.random() * -10;
    }
  }

  ctx.globalCompositeOperation = 'source-over';
  requestAnimationFrame(loop);
}

function resize() {
  W = innerWidth;
  H = innerHeight;
  canvas.width = W;
  canvas.height = H;
  columns = Math.floor(W / fontSize) || 1;
  const newDrops = new Array(columns);
  for (let i = 0; i < columns; i++) {
    newDrops[i] = drops[i] !== undefined ? drops[i] : Math.floor(Math.random() * H / fontSize);
  }
  drops = newDrops;
}

const speedEl = document.getElementById('speed');
const fontEl = document.getElementById('fontSize');
const fadeEl = document.getElementById('fade');
const toggleBtn = document.getElementById('toggle');
const randomizeBtn = document.getElementById('randomize');

speedEl.addEventListener('input', e => {
  speedFactor = parseFloat(e.target.value);
});

fontEl.addEventListener('input', e => {
  fontSize = parseInt(e.target.value, 10);
  resize();
});

fadeEl.addEventListener('input', e => {
  fadeAlpha = parseFloat(e.target.value);
});

function setRunning(val) {
  running = val;
  toggleBtn.textContent = running ? 'Pause' : 'Resume';
}

toggleBtn.addEventListener('click', () => setRunning(!running));
canvas.addEventListener('click', () => setRunning(!running));

randomizeBtn.addEventListener('click', () => {
  headColor.r = 140 + Math.floor(Math.random() * 120);
  headColor.g = 180 + Math.floor(Math.random() * 75);
  headColor.b = 140 + Math.floor(Math.random() * 100);

  trailColor.r = 10 + Math.floor(Math.random() * 60);
  trailColor.g = 60 + Math.floor(Math.random() * 140);
  trailColor.b = 30 + Math.floor(Math.random() * 70);

  drops = drops.map(() => Math.floor(Math.random() * H / fontSize));
});

ctx.fillStyle = '#000';
ctx.fillRect(0, 0, W, H);
requestAnimationFrame(loop);

let resizeTimeout = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => resize(), 120);
});

window.addEventListener('keydown', e => {
  if (e.key === ' ') {
    e.preventDefault();
    setRunning(!running);
  }
});

let uiVisible = true;
canvas.addEventListener('contextmenu', ev => {
  ev.preventDefault();
  uiVisible = !uiVisible;
  document.getElementById('ui').style.display = uiVisible ? 'block' : 'none';
});
