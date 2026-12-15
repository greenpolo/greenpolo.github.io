(function () {
  'use strict';
  window.NB_SITE = true;
  var html = document.documentElement;
  var mq = window.matchMedia('(prefers-color-scheme: dark)'), mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------- theme ---------------- */
  var btn = document.getElementById('theme-toggle');
  function current() { return html.getAttribute('data-theme') || (mq.matches ? 'dark' : 'light'); }
  function label() {
    if (!btn) return;
    var dark = current() === 'dark';
    btn.querySelector('.path-name').textContent = dark ? 'Fluorescence' : 'Brightfield';
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.setAttribute('aria-label', dark ? 'Switch to brightfield view (light)' : 'Switch to fluorescence view (dark)');
  }
  function announce() { label(); document.dispatchEvent(new Event('nb-theme')); }
  if (btn) btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    function apply() {
      html.setAttribute('data-theme', next);
      try { localStorage.setItem('nb-theme', next); } catch (e) {}
      announce();
    }
    if (document.startViewTransition && !mqReduce.matches) {
      var r = btn.getBoundingClientRect();
      html.style.setProperty('--iris-x', (r.left + r.width / 2) + 'px');
      html.style.setProperty('--iris-y', (r.top + r.height / 2) + 'px');
      document.startViewTransition(apply);
    } else apply();
  });
  mq.addEventListener('change', announce);
  window.addEventListener('storage', function (e) {            // another tab changed it
    if (e.key !== 'nb-theme' || (e.newValue !== 'light' && e.newValue !== 'dark')) return;
    html.setAttribute('data-theme', e.newValue); announce();
  });
  label();

  /* ---------------- a dose ---------------- */
  var level = 0, soberT = 0, typed = '', status = document.querySelector('.site-footer .status');
  function say(t) { if (status) status.textContent = t; }
  function sober() {
    level = 0; html.removeAttribute('data-dose'); say('');
    if (window.NB_GROUND && window.NB_GROUND.dose) window.NB_GROUND.dose(0);
  }
  function dose() {
    if (mqReduce.matches || !window.NB_GROUND || document.querySelector(".is-still")) return;
    level = Math.min(3, level + 1); html.setAttribute('data-dose', level);
    if (window.NB_GROUND && window.NB_GROUND.dose) window.NB_GROUND.dose(level);
    say('LSD ×' + level + '  ·  spine growth');
    clearTimeout(soberT); soberT = setTimeout(sober, 15000 + 7000 * level);
  }
  window.addEventListener('keydown', function (e) {
    var t = e.target;
    if (e.metaKey || e.ctrlKey || e.altKey || !e.key || e.key.length !== 1 || (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))) return;
    typed = (typed + e.key.toLowerCase()).slice(-3);
    if (typed === 'lsd') { typed = ''; dose(); }
  });
  var bar = document.querySelector('.scalebar'), taps = 0, tapT = 0;
  if (bar) bar.addEventListener('click', function () {
    taps++; clearTimeout(tapT); tapT = setTimeout(function () { taps = 0; }, 420);
    if (taps === 3) { taps = 0; dose(); }
  });

})();
