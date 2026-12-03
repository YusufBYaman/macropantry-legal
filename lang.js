(function () {
  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('lang');
      if (q === 'tr' || q === 'en') return q;
      var saved = localStorage.getItem('mp_legal_lang');
      if (saved === 'tr' || saved === 'en') return saved;
      var nav = (navigator.language || '').toLowerCase();
      return nav.indexOf('tr') === 0 ? 'tr' : 'en';
    } catch (_) {
      return 'en';
    }
  }

  function applyLang(lang) {
    document.documentElement.setAttribute('data-active-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem('mp_legal_lang', lang);
    } catch (_) {}
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      if (btn.getAttribute('data-set-lang') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    }
  }

  applyLang(detectInitialLang());

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(document.documentElement.getAttribute('data-active-lang') || 'en');
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (e) {
        var targetLang = e.currentTarget.getAttribute('data-set-lang');
        if (targetLang === 'tr' || targetLang === 'en') {
          applyLang(targetLang);
        }
      });
    }
  });
})();
