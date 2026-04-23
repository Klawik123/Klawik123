const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

const gravity = 0.38;
const floorY = 500;

const sling = { x: 170, y: 410, maxStretch: 90 };

let bird;
let pigs;
let blocks;
let dragging = false;
let launched = false;
let score = 0;

function resetLevel() {
  bird = {
    x: sling.x,
    y: sling.y,
    r: 16,
    vx: 0,
    vy: 0,
    active: true,
  };

  pigs = [
    { x: 735, y: 455, r: 18, alive: true },
    { x: 812, y: 418, r: 18, alive: true },
    { x: 853, y: 455, r: 18, alive: true },
  ];

  blocks = [
    { x: 690, y: 472, w: 180, h: 18 },
    { x: 710, y: 436, w: 20, h: 36 },
    { x: 780, y: 398, w: 20, h: 74 },
    { x: 840, y: 436, w: 20, h: 36 },
  ];

  dragging = false;
  launched = false;
  score = 0;
  statusEl.textContent = 'Przeciągnij ptaka i puść, żeby strzelić.';
}

function clampStretch(dx, dy) {
  const dist = Math.hypot(dx, dy);
  if (dist <= sling.maxStretch) return { dx, dy };
  const scale = sling.maxStretch / dist;
  return { dx: dx * scale, dy: dy * scale };
}

canvas.addEventListener('mousedown', (e) => {
  if (!bird.active || launched) return;
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  const hitBird = Math.hypot(mx - bird.x, my - bird.y) < bird.r + 8;
  if (hitBird) dragging = true;
});

window.addEventListener('mouseup', () => {
  if (!dragging || launched) return;
  dragging = false;
  launched = true;

  const pullX = sling.x - bird.x;
  const pullY = sling.y - bird.y;
  bird.vx = pullX * 0.21;
  bird.vy = pullY * 0.21;

  statusEl.textContent = 'Ptak w locie! Traf cele.';
});

canvas.addEventListener('mousemove', (e) => {
  if (!dragging || launched) return;
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  const dx = mx - sling.x;
  const dy = my - sling.y;
  const clamped = clampStretch(dx, dy);
  bird.x = sling.x + clamped.dx;
  bird.y = sling.y + clamped.dy;
});

resetBtn.addEventListener('click', resetLevel);

function circleRectCollision(c, r) {
  const nearestX = Math.max(r.x, Math.min(c.x, r.x + r.w));
  const nearestY = Math.max(r.y, Math.min(c.y, r.y + r.h));
  const dx = c.x - nearestX;
  const dy = c.y - nearestY;
  return dx * dx + dy * dy <= c.r * c.r;
}

function update() {
  if (launched && bird.active) {
    bird.vy += gravity;
    bird.x += bird.vx;
    bird.y += bird.vy;
    bird.vx *= 0.995;

    if (bird.y + bird.r > floorY) {
      bird.y = floorY - bird.r;
      bird.vy *= -0.46;
      bird.vx *= 0.78;
      if (Math.abs(bird.vx) < 0.3 && Math.abs(bird.vy) < 1.2) {
        bird.active = false;
        statusEl.textContent = 'Koniec strzału. Kliknij reset, aby spróbować ponownie.';
      }
    }

    for (const block of blocks) {
      if (circleRectCollision(bird, block)) {
        bird.vx *= -0.7;
        bird.vy *= -0.7;
      }
    }

    pigs.forEach((pig) => {
      if (!pig.alive) return;
      const dist = Math.hypot(bird.x - pig.x, bird.y - pig.y);
      if (dist < bird.r + pig.r) {
        pig.alive = false;
        score += 100;
      }
    });

    if (pigs.every((p) => !p.alive)) {
      statusEl.textContent = `Wygrana! Wynik: ${score}. Kliknij reset, żeby zagrać jeszcze raz.`;
      bird.active = false;
    }
  }
}

function drawBackground() {
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, '#87d9ff');
  grad.addColorStop(1, '#dff3ff');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#87c95f';
  ctx.fillRect(0, floorY, canvas.width, canvas.height - floorY);
}

function drawSlingshot() {
  ctx.strokeStyle = '#5b3a24';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(sling.x - 12, floorY);
  ctx.lineTo(sling.x - 12, sling.y + 20);
  ctx.moveTo(sling.x + 12, floorY);
  ctx.lineTo(sling.x + 12, sling.y + 20);
  ctx.stroke();

  if (!launched) {
    ctx.strokeStyle = '#2f1d12';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sling.x - 12, sling.y + 18);
    ctx.lineTo(bird.x, bird.y);
    ctx.lineTo(sling.x + 12, sling.y + 18);
    ctx.stroke();
  }
}

function drawBird() {
  ctx.fillStyle = '#e23d28';
  ctx.beginPath();
  ctx.arc(bird.x, bird.y, bird.r, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(bird.x + 5, bird.y - 3, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(bird.x + 6, bird.y - 3, 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawPigs() {
  pigs.forEach((pig) => {
    if (!pig.alive) return;
    ctx.fillStyle = '#79d85f';
    ctx.beginPath();
    ctx.arc(pig.x, pig.y, pig.r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#2b5b2a';
    ctx.beginPath();
    ctx.arc(pig.x - 5, pig.y - 3, 2.5, 0, Math.PI * 2);
    ctx.arc(pig.x + 5, pig.y - 3, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawBlocks() {
  ctx.fillStyle = '#b77f44';
  blocks.forEach((b) => ctx.fillRect(b.x, b.y, b.w, b.h));
}

function drawHUD() {
  ctx.fillStyle = '#1b2530';
  ctx.font = 'bold 24px Segoe UI';
  ctx.fillText(`Wynik: ${score}`, 20, 36);
}

function loop() {
  update();
  drawBackground();
  drawSlingshot();
  drawBlocks();
  drawPigs();
  if (bird.active || !launched) drawBird();
  drawHUD();
  requestAnimationFrame(loop);
}

resetLevel();
loop();
