// מדריך לדוגמה — פרק אחד בכל פעם, סימון "סיימתי", התקדמות, ושלוש שאלות מהמבחן. הכול נשאר בדפדפן של המבקר.
(function () {
  'use strict';
  document.documentElement.classList.add('js'); // בלי JS כל הפרקים מוצגים אחד אחרי השני
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var chapters = all('.d-ch'), links = all('.d-side a[data-slug]'), side = $('#d-side'), menuBtn = $('.d-menu-btn');
  var KEY = 'demoDone', done = {};
  try { done = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { done = {}; }
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) { /* בלי אחסון — הסימון נשאר עד סגירת העמוד */ } };

  function paint() {
    var n = 0;
    links.forEach(function (a) { var d = !!done[a.dataset.slug]; a.classList.toggle('is-done', d); if (d) n++; });
    all('.d-done').forEach(function (b) { var d = !!done[b.dataset.slug]; b.classList.toggle('is-done', d); b.textContent = d ? '✓ סומן שלמדת. לחיצה מבטלת' : '✓ סיימתי את הפרק'; b.setAttribute('aria-pressed', d); });
    $('#d-bar').style.width = Math.round(n / chapters.length * 100) + '%';
    $('#d-prog-t').textContent = 'למדת ' + n + ' מתוך ' + chapters.length + ' פרקים';
  }

  function closeMenu() { side.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  function show(slug, focus) {
    var target = document.getElementById(slug);
    if (!target || !target.classList.contains('d-ch')) { target = chapters[0]; slug = target.id; }
    chapters.forEach(function (c) { c.classList.toggle('active', c === target); });
    links.forEach(function (a) { if (a.dataset.slug === slug) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    closeMenu();
    if (focus) { window.scrollTo(0, 0); var h = $('h2', target); if (h) h.focus({ preventScroll: true }); }
  }
  window.addEventListener('hashchange', function () { show(location.hash.slice(1), true); });
  menuBtn.addEventListener('click', function () { var o = side.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.d-done');
    if (b) { done[b.dataset.slug] = !done[b.dataset.slug]; save(); paint(); return; }
    var s = e.target.closest && e.target.closest('[data-say]');
    if (s) { $('.d-say', s.parentNode).textContent = s.dataset.say; }
  });

  // המבחן: אחרי בחירה מסמנים נכון / לא נכון במילים ובצבע, ומציגים את ההסבר.
  all('.q').forEach(function (q) {
    q.addEventListener('change', function (e) {
      var right = +q.dataset.c, picked = +e.target.value, why = $('.why', q);
      all('label', q).forEach(function (l, j) { l.className = j === right ? 'right' : (j === picked ? 'wrong' : ''); });
      why.textContent = (picked === right ? '✓ נכון. ' : '✗ לא נכון. ') + why.dataset.w;
    });
  });

  paint();
  show(location.hash.slice(1) || chapters[0].id, false);
})();
