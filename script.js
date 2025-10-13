document.addEventListener("DOMContentLoaded", function () {
  const lang = localStorage.getItem('language') || 'sq';
  loadLanguage(lang);

  document.querySelectorAll('.language-switcher button').forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang');
      localStorage.setItem('language', selectedLang);
      loadLanguage(selectedLang);
    });
  });
});

async function loadLanguage(lang) {
  try {
    const res = await fetch(`translations/${lang}.json`);
    const data = await res.json();

    document.querySelectorAll('[data-translate]').forEach(el => {
      const key = el.getAttribute('data-translate');
      const keys = key.split('.');
      let value = data;
      keys.forEach(k => value = value?.[k]);
      if (value) el.textContent = value;
    });
  } catch (err) {
    console.error('Translation load error:', err);
  }
}
