// AJMDS — shared behavior

(function () {
  // === Flip cards ===
  document.querySelectorAll('.sec-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.back-cta')) return;
      card.classList.toggle('flipped');
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('flipped');
      }
    });
  });

  // === Dark mode toggle ===
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      root.classList.toggle('dark');
      localStorage.setItem('ajmds-theme', root.classList.contains('dark') ? 'dark' : 'light');
    });
  }

  // === Language switcher (homepage only — sub-pages omit this) ===
  const langEN = document.getElementById('langEN');
  const langFR = document.getElementById('langFR');
  function setLanguage(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-en]').forEach(el => {
      const text = el.dataset[lang];
      if (text !== undefined) el.innerHTML = text;
    });
    if (langEN && langFR) {
      langEN.classList.toggle('active', lang === 'en');
      langFR.classList.toggle('active', lang === 'fr');
    }
    localStorage.setItem('ajmds-lang', lang);
  }
  if (langEN && langFR) {
    langEN.addEventListener('click', (e) => { e.preventDefault(); setLanguage('en'); });
    langFR.addEventListener('click', (e) => { e.preventDefault(); setLanguage('fr'); });
    const savedLang = localStorage.getItem('ajmds-lang');
    if (savedLang === 'fr') setLanguage('fr');
  }

  // === Mobile menu ===
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.querySelector('nav .nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
})();
