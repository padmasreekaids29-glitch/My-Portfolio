
// ── THEME TOGGLE ──
const html = document.documentElement;
const themeIcon = document.getElementById('themeIcon');
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  localStorage.setItem('ps-theme', theme);
}

// Load saved theme
const saved = localStorage.getItem('ps-theme') || 'dark';
applyTheme(saved);

themeToggle.addEventListener('click', () => {
  const cur = html.getAttribute('data-theme');
  applyTheme(cur === 'dark' ? 'light' : 'dark');
});

// ── MOBILE MENU ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

// ── SCROLL ANIMATIONS ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── SKILL BARS ──
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.w + '%';
      });
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('#skills').forEach(s => barObserver.observe(s));

// ── BACK TO TOP ──
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 400);
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── CERTIFICATE TABS ──
function switchTab(tab) {
  document.querySelectorAll('.cert-tab').forEach((t, i) => {
    const tabs = ['all', 'online', 'offline'];
    t.classList.toggle('active', tabs[i] === tab);
  });
  document.querySelectorAll('.cert-panel').forEach(p => {
    p.classList.toggle('active', p.id === 'tab-' + tab);
  });
}

// ── FORM VALIDATION ──
const form = document.getElementById('contactForm');

function setError(id, errId, condition) {
  const input = document.getElementById(id);
  const err = document.getElementById(errId);
  if (condition) {
    input.classList.add('error');
    err.classList.add('show');
    return false;
  } else {
    input.classList.remove('error');
    err.classList.remove('show');
    return true;
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fname = document.getElementById('fname').value.trim();
  const lname = document.getElementById('lname').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  const v1 = setError('fname', 'err-fname', !fname);
  const v2 = setError('lname', 'err-lname', !lname);
  const v3 = setError('email', 'err-email', !email || !email.includes('@') || !email.includes('.'));
  const v4 = setError('subject', 'err-subject', !subject);
  const v5 = setError('message', 'err-message', !message);

  if (v1 && v2 && v3 && v4 && v5) {
    const success = document.getElementById('formSuccess');
    success.classList.add('show');
    form.reset();
    setTimeout(() => success.classList.remove('show'), 5000);
  }
});

// Active nav highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});


// ── THEME TOGGLE ──
const html = document.documentElement;
const themeIcon = document.getElementById('themeIcon');
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  localStorage.setItem('ps-theme', theme);
}

// Load saved theme
const saved = localStorage.getItem('ps-theme') || 'dark';
applyTheme(saved);

themeToggle.addEventListener('click', () => {
  const cur = html.getAttribute('data-theme');
  applyTheme(cur === 'dark' ? 'light' : 'dark');
});

// ── MOBILE MENU ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

// ── SCROLL ANIMATIONS ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── SKILL BARS ──
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.w + '%';
      });
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('#skills').forEach(s => barObserver.observe(s));

// ── BACK TO TOP ──
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 400);
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── CERTIFICATE TABS ──
function switchTab(tab) {
  document.querySelectorAll('.cert-tab').forEach((t, i) => {
    const tabs = ['all', 'online', 'offline'];
    t.classList.toggle('active', tabs[i] === tab);
  });
  document.querySelectorAll('.cert-panel').forEach(p => {
    p.classList.toggle('active', p.id === 'tab-' + tab);
  });
}

// ── FORM VALIDATION ──
const form = document.getElementById('contactForm');

function setError(id, errId, condition) {
  const input = document.getElementById(id);
  const err = document.getElementById(errId);
  if (condition) {
    input.classList.add('error');
    err.classList.add('show');
    return false;
  } else {
    input.classList.remove('error');
    err.classList.remove('show');
    return true;
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fname = document.getElementById('fname').value.trim();
  const lname = document.getElementById('lname').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  const v1 = setError('fname', 'err-fname', !fname);
  const v2 = setError('lname', 'err-lname', !lname);
  const v3 = setError('email', 'err-email', !email || !email.includes('@') || !email.includes('.'));
  const v4 = setError('subject', 'err-subject', !subject);
  const v5 = setError('message', 'err-message', !message);

  if (v1 && v2 && v3 && v4 && v5) {
    const success = document.getElementById('formSuccess');
    success.classList.add('show');
    form.reset();
    setTimeout(() => success.classList.remove('show'), 5000);
  }
});

// Active nav highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});
