// Langue du site : choix enregistré, sinon celle du navigateur (français ou anglais).
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var lang = saved || ((navigator.language || 'fr').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en');

  function apply(l) {
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    var buttons = document.querySelectorAll('.lang button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set') === l));
    }
    var title = root.getAttribute('data-title-' + l);
    if (title) document.title = title;
  }

  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () {
        lang = b.getAttribute('data-set');
        try { localStorage.setItem('lang', lang); } catch (e) {}
        apply(lang);
      });
    });
  });
})();
