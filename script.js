const root = document.documentElement;
const buttons = document.querySelectorAll('[data-set-lang]');
const titles = {
  en: 'Andrea Celine Nicolas, software developer',
  sv: 'Andrea Celine Nicolas, systemutvecklare'
};

function setLanguage(lang) {
  root.lang = lang;
  document.title = titles[lang];
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
}

function savedLanguage() {
  try { return localStorage.getItem('lang'); } catch { return null; }
}

const requested = new URLSearchParams(location.search).get('lang') || savedLanguage();
setLanguage(requested === 'sv' ? 'sv' : 'en');

buttons.forEach(b => b.addEventListener('click', () => {
  setLanguage(b.dataset.setLang);
  try { localStorage.setItem('lang', b.dataset.setLang); } catch {}
}));
