/* ===========================
   WORD MASTERS — main.js
   =========================== */

// Active nav link
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
})();

// Mobile menu toggle
function toggleMenu() {
  document.getElementById('mobileMenu')?.classList.toggle('open');
}

// ---- Background floating tiles (hero + cta) ----
function buildBgTiles(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const colors = ['#4caf6e','#c9a227','#3a3f55'];
  for (let i = 0; i < 30; i++) {
    const t = document.createElement('div');
    t.className = 'bg-tile';
    t.textContent = letters[Math.floor(Math.random() * letters.length)];
    t.style.background = colors[Math.floor(Math.random() * colors.length)];
    t.style.left = Math.random() * 100 + '%';
    t.style.animationDuration = (8 + Math.random() * 12) + 's';
    t.style.animationDelay = (-Math.random() * 15) + 's';
    t.style.width = t.style.height = (2 + Math.random() * 2) + 'rem';
    t.style.fontSize = (1 + Math.random()) + 'rem';
    el.appendChild(t);
  }
}
buildBgTiles('bgTiles');
buildBgTiles('ctaTiles');

// ---- Mini board (hero) ----
(function () {
  const board = document.getElementById('miniBoard');
  if (!board) return;
  const rows = [
    [{l:'C',s:'absent'},{l:'R',s:'absent'},{l:'A',s:'present'},{l:'N',s:'absent'},{l:'E',s:'absent'}],
    [{l:'S',s:'absent'},{l:'T',s:'absent'},{l:'O',s:'correct'},{l:'R',s:'absent'},{l:'M',s:'absent'}],
    [{l:'F',s:'absent'},{l:'L',s:'present'},{l:'O',s:'correct'},{l:'A',s:'present'},{l:'T',s:'absent'}],
    [{l:'G',s:'correct'},{l:'L',s:'correct'},{l:'O',s:'correct'},{l:'W',s:'absent'},{l:'S',s:'absent'}],
    [{l:'G',s:'correct'},{l:'L',s:'correct'},{l:'O',s:'correct'},{l:'B',s:'correct'},{l:'E',s:'correct'}],
    [{l:'',s:'empty'},{l:'',s:'empty'},{l:'',s:'empty'},{l:'',s:'empty'},{l:'',s:'empty'}],
  ];
  rows.forEach((row, ri) => {
    row.forEach((cell, ci) => {
      const t = document.createElement('div');
      t.className = 'mb-tile ' + cell.s;
      t.textContent = cell.l;
      t.style.animationDelay = (ri * 0.12 + ci * 0.06) + 's';
      board.appendChild(t);
    });
  });
})();

// ---- Example board (how it works) ----
(function () {
  const board = document.getElementById('exampleBoard');
  if (!board) return;
  const rows = [
    [{l:'P',s:'absent'},{l:'I',s:'absent'},{l:'A',s:'absent'},{l:'N',s:'absent'},{l:'O',s:'absent'}],
    [{l:'S',s:'absent'},{l:'H',s:'absent'},{l:'A',s:'present'},{l:'R',s:'absent'},{l:'K',s:'absent'}],
    [{l:'B',s:'correct'},{l:'R',s:'correct'},{l:'A',s:'correct'},{l:'V',s:'correct'},{l:'E',s:'correct'}],
  ];
  const empties = 3;
  rows.forEach(row => {
    row.forEach(cell => {
      const t = document.createElement('div');
      t.className = 'ex-tile ' + cell.s;
      t.textContent = cell.l;
      board.appendChild(t);
    });
  });
  for (let i = 0; i < empties * 5; i++) {
    const t = document.createElement('div');
    t.className = 'ex-tile empty';
    board.appendChild(t);
  }
})();

// ---- FAQ accordion ----
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ---- Contact form ----
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = '#3d9e5e';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.disabled = false;
      contactForm.reset();
    }, 3000);
  });
}

// ---- Leaderboard tabs ----
document.querySelectorAll('.lb-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.lb-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});
