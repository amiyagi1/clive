import './style.css'

// ===== STAR FIELD =====
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const stars = Array.from({ length: 200 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: Math.random() * 1.5 + 0.3,
  brightness: Math.random(),
  speed: Math.random() * 0.0005 + 0.0001,
  phase: Math.random() * Math.PI * 2,
}));

// A few bigger colored stars
const coloredStars = [
  { x: 0.1, y: 0.3, r: 2.5, color: '#9D4EDD', phase: 0, speed: 0.002 },
  { x: 0.85, y: 0.6, r: 2, color: '#5B8FFF', phase: 1, speed: 0.0015 },
  { x: 0.4, y: 0.85, r: 1.8, color: '#00D4FF', phase: 2, speed: 0.001 },
];

let frame = 0;
function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  stars.forEach(s => {
    const twinkle = 0.4 + 0.6 * Math.sin(frame * s.speed * 60 + s.phase);
    ctx.beginPath();
    ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${twinkle * 0.8})`;
    ctx.fill();
  });

  coloredStars.forEach(s => {
    const glow = 0.6 + 0.4 * Math.sin(frame * s.speed * 60 + s.phase);
    const grad = ctx.createRadialGradient(
      s.x * canvas.width, s.y * canvas.height, 0,
      s.x * canvas.width, s.y * canvas.height, s.r * 6
    );
    grad.addColorStop(0, s.color + 'ff');
    grad.addColorStop(1, s.color + '00');
    ctx.beginPath();
    ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r * 6, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.globalAlpha = glow * 0.8;
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.beginPath();
    ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  });

  frame++;
  requestAnimationFrame(drawStars);
}
drawStars();

// ===== PARALLAX =====
const parallaxBg = document.getElementById('parallaxBg');
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      if (parallaxBg) {
        parallaxBg.style.transform = `translateY(${scrollY * 0.4}px) scale(1.1)`;
      }
      ticking = false;
    });
    ticking = true;
  }
});

// Mouse parallax on hero
const hero = document.getElementById('hero');
if (hero) {
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = (e.clientX - rect.left - cx) / cx;
    const dy = (e.clientY - rect.top - cy) / cy;
    if (parallaxBg) {
      parallaxBg.style.transform = `translate(${dx * -12}px, ${dy * -8}px) scale(1.1)`;
    }
  });
  hero.addEventListener('mouseleave', () => {
    if (parallaxBg) {
      parallaxBg.style.transform = 'translate(0,0) scale(1.1)';
    }
  });
}

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.querySelector('div').style.background = 'rgba(5,5,8,0.95)';
    navbar.querySelector('div').style.borderColor = 'rgba(123,47,190,0.4)';
  } else {
    navbar.querySelector('div').style.background = '';
    navbar.querySelector('div').style.borderColor = '';
  }
});

// ===== COPY ADDRESS =====
function copyAddress() {
  const input = document.getElementById('contractAddr');
  const val = input ? input.value : '';

  navigator.clipboard.writeText(val).then(() => {
    showToast();
  }).catch(() => {
    // Fallback
    const tmp = document.createElement('textarea');
    tmp.value = val;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    document.body.removeChild(tmp);
    showToast();
  });
}

function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.remove('translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');
  setTimeout(() => {
    toast.classList.add('translate-y-20', 'opacity-0');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }, 2500);
}

document.getElementById('copyBtn')?.addEventListener('click', copyAddress);
document.getElementById('copyBtn2')?.addEventListener('click', () => {
  const input = document.getElementById('sectionAddr');
  navigator.clipboard.writeText(input?.value || '').then(showToast).catch(showToast);
});
document.getElementById('heroAddrBtn')?.addEventListener('click', copyAddress);

// Click to select address fields
document.querySelectorAll('#contractAddr, #sectionAddr').forEach(el => {
  el.addEventListener('click', () => el.select());
});

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('#lore .bg-glass, #howtobuy .bg-glass, #howtobuy .flex.gap-4').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
  observer.observe(el);
});
