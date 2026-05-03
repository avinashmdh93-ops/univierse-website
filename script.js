// ----- Live clock in hero footer -----
const clockEl = document.getElementById('clock');

function updateClock() {
  if (!clockEl) return;
  const now = new Date();
  const time = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata'
  });
  clockEl.textContent = `${time} IST`;
}
updateClock();
setInterval(updateClock, 1000 * 30);

// ----- CTA button click -----
const ctaBtn = document.getElementById('ctaBtn');
ctaBtn?.addEventListener('click', () => {
  window.location.href = 'mailto:hello@example.com';
});

// ----- Smooth scroll + active nav state -----
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// ----- Subtle parallax on the ambient glow -----
const glow = document.querySelector('.bg-glow');
let rafId = null;

window.addEventListener('mousemove', (e) => {
  if (rafId) return;
  rafId = requestAnimationFrame(() => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    if (glow) {
      glow.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    }
    rafId = null;
  });
});