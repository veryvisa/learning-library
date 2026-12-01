// Article-kind category sites: the language switch itself (kit-book.js keeps aria-pressed, the stored choice and the
// English-only tab title in sync). Modes: en | zh | both on <html data-lang>. 0 CJK on purpose.
(function () {
  var root = document.documentElement;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-set-lang]');
    if (!b) return;
    var l = b.getAttribute('data-set-lang');
    root.dataset.lang = l; root.lang = l === 'zh' ? 'zh-Hans' : 'en';
    try { localStorage.setItem('bml.lang', l); } catch (x) {}
    if (b.closest('.cat-more')) { var m = document.querySelector('main > .zh-only'); if (m) m.scrollIntoView(); }
  });
})();
