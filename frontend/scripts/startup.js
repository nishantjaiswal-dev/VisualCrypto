const canvas = document.getElementById('rain-canvas');
const ctx = canvas.getContext('2d');
 
let W, H, cols, drops, fontSize;
 
const chars = '01';
 
function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  fontSize = window.innerWidth < 600 ? 14 : 16;
  cols = Math.floor(W / (fontSize * 0.7));
  drops = Array.from({ length: cols }, () => Math.random() * -H / fontSize);
}
 
resize();
window.addEventListener('resize', resize);
 
function drawRain() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  ctx.fillRect(0, 0, W, H);
 
  for (let i = 0; i < cols; i++) {
    const x = i * fontSize * 0.7;
    const y = drops[i] * fontSize;
 
const bright = Math.random();
if (bright > 0.97) {
  ctx.fillStyle = '#d0ffd8';
  ctx.shadowColor = '#5af0c4';
  ctx.shadowBlur = 12;
} else if (bright > 0.85) {
  ctx.fillStyle = '#5af0c4';
  ctx.shadowColor = '#5af0c4';
  ctx.shadowBlur = 6;
} else {
  ctx.fillStyle = '#1a4a3a';
  ctx.shadowBlur = 0;
}
 
    ctx.font = `${fontSize}px "Share Tech Mono", monospace`;
    ctx.fillText(Math.random() > 0.5 ? '0' : '1', x, y);
    ctx.shadowBlur = 0;
 
    if (y > H && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i] += 0.5 + Math.random() * 0.5;
  }
}
 
const rainInterval = setInterval(drawRain, 35);
 
let progress = 0;
const logoWrap = document.getElementById('logo-wrap');
const progressBar = document.getElementById('progress-bar');
const barFill = document.getElementById('bar-fill');
const pctEl = document.getElementById('pct');
const enterBtn = document.getElementById('enter-btn');
 
setTimeout(() => {
  logoWrap.classList.add('visible');
  progressBar.classList.add('visible');
 
  const prog = setInterval(() => {
    progress += Math.random() * 3 + 0.5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(prog);
      barFill.style.width = '100%';
      pctEl.textContent = '100%';
      setTimeout(() => {
        progressBar.style.opacity = '0';
        enterBtn.classList.add('visible');
      }, 400);
    }
    barFill.style.width = progress + '%';
    pctEl.textContent = Math.floor(progress) + '%';
  }, 60);
}, 900);
enterBtn.addEventListener('click', () => {
  const startup = document.getElementById('startup');
  clearInterval(rainInterval);
  startup.classList.add('fade-out');
  setTimeout(() => {
    startup.style.display = 'none';
    document.getElementById('main-app').style.display = 'block';
  }, 900);
});
