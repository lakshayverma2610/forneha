/* ==========================================================================
   APP.JS - Simple Minimalist Keepsake for Neha
   Live counter & Photo swap
   ========================================================================== */

// 1. Ambient Floating Canvas
const canvas = document.getElementById('ambientCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let particles = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class AmbientDot {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * (canvas ? canvas.width : 500);
    this.y = Math.random() * (canvas ? canvas.height : 500);
    this.size = Math.random() * 1.5 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.25;
    this.speedY = (Math.random() - 0.5) * 0.25;
    this.alpha = Math.random() * 0.5 + 0.15;
    this.color = Math.random() > 0.4 ? '255, 117, 140' : '244, 194, 117';
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
      this.reset();
    }
  }
  draw() {
    if (!ctx) return;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
    ctx.fill();
  }
}

if (canvas) {
  for (let i = 0; i < 35; i++) {
    particles.push(new AmbientDot());
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(loop);
  }
  loop();
}

// 2. Live Relationship Counter (Since Oct 6, 2026, 8:00 AM)
function updateLoveTimer() {
  const startDate = new Date('2026-10-06T08:00:00+05:30');
  const now = new Date();
  let diff = now - startDate;
  if (diff < 0) diff = Math.abs(diff);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const elD = document.getElementById('cDays');
  const elH = document.getElementById('cHours');
  const elM = document.getElementById('cMins');
  const elS = document.getElementById('cSecs');

  if (elD) elD.textContent = days;
  if (elH) elH.textContent = String(hours).padStart(2, '0');
  if (elM) elM.textContent = String(minutes).padStart(2, '0');
  if (elS) elS.textContent = String(seconds).padStart(2, '0');
}

setInterval(updateLoveTimer, 1000);
updateLoveTimer();

// 3. Photo Click to Swap or Auto-load
function handlePhotoUpload(inputId, imgId) {
  const input = document.getElementById(inputId);
  const img = document.getElementById(imgId);
  if (!input || !img) return;

  input.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        img.src = evt.target.result;
      };
      reader.readAsDataURL(file);
    }
  });
}

handlePhotoUpload('uploadPhoto1', 'img1');
handlePhotoUpload('uploadPhoto2', 'img2');

// Auto-check if user placed photo1.jpg or photo2.jpg in assets
function checkCustomPhoto(path, imgId) {
  const testImg = new Image();
  testImg.onload = () => {
    const el = document.getElementById(imgId);
    if (el) el.src = path;
  };
  testImg.src = path;
}

checkCustomPhoto('assets/photo1.jpg', 'img1');
checkCustomPhoto('assets/photo2.jpg', 'img2');
