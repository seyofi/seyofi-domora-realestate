/* Domora language toggle: English is the default; Arabic is a secondary option.
   Every translatable element carries data-ar (and data-ar-href for links); the
   first toggle caches the live English markup so switching back is exact. */
(function () {
  'use strict';
  var KEY = 'domora-lang';

  function apply(lang) {
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-ar]').forEach(function (el) {
      if (el.dataset.enCache === undefined) el.dataset.enCache = el.innerHTML;
      el.innerHTML = lang === 'ar' ? el.dataset.ar : el.dataset.enCache;
    });
    document.querySelectorAll('[data-ar-href]').forEach(function (el) {
      if (el.dataset.enHref === undefined) el.dataset.enHref = el.getAttribute('href');
      el.setAttribute('href', lang === 'ar' ? el.dataset.arHref : el.dataset.enHref);
    });
    document.querySelectorAll('.langsw button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  document.querySelectorAll('.langsw button').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.lang); });
  });

  var saved;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'ar') apply('ar');
})();
