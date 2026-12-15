/* Projects (mockup d). Everything on the page is baked in by build/site_build.py.
   This adds two small things: a readout for the day under the pointer (or tapped) on the calendar, and an
   optional, silent refresh of the star counts (one unauthenticated request, cached for the session). */
(function () {
  'use strict';
  var cal = document.querySelector('svg.cal'), tip = document.getElementById('gh-tip');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmt(n) { return Number(n).toLocaleString('en-US'); }

  if (cal && tip) {
    var shown = null;
    var hide = function () { tip.classList.remove('is-on'); shown = null; };
    var show = function (e) {
      var r = e.target;
      if (!r.getAttribute || !r.getAttribute('data-d')) return hide();
      if (shown !== r) {
        shown = r;
        var d = r.getAttribute('data-d').split('-'), n = Number(r.getAttribute('data-n'));
        tip.innerHTML = '<b>' + (n ? fmt(n) : 'No') + '</b> contribution' + (n === 1 ? '' : 's') + ' on ' + MON[d[1] - 1] + ' ' + Number(d[2]);
        tip.classList.add('is-on');
      }
      var w = tip.offsetWidth, h = tip.offsetHeight, vw = document.documentElement.clientWidth;
      var top = e.clientY - h - 14;
      tip.style.left = Math.min(Math.max(8, e.clientX - w / 2), vw - w - 8) + 'px';
      tip.style.top = (top < 8 ? e.clientY + 18 : top) + 'px';
    };
    cal.addEventListener('pointermove', show);
    cal.addEventListener('pointerdown', show);
    cal.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') hide(); });
    document.addEventListener('pointerdown', function (e) { if (!cal.contains(e.target)) hide(); });
    window.addEventListener('scroll', function () { if (shown) hide(); }, { passive: true });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  }

  /* optional live star counts. Any failure leaves the baked page as it is. */
  function apply(stars) {
    document.querySelectorAll('[data-stars-for]').forEach(function (el) {
      var n = stars[el.getAttribute('data-stars-for')];
      if (typeof n !== 'number') return;
      el.querySelector('b').textContent = fmt(n);
      el.hidden = !n;
    });
  }
  function refresh() {
    var KEY = 'nb-gh-stars';
    try {
      var c = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (c && Date.now() - c.t < 36e5) return apply(c.s);
    } catch (e) {}
    if (!window.fetch || navigator.onLine === false || location.protocol === 'file:') return;
    var ctl = window.AbortController ? new AbortController() : null;
    if (ctl) setTimeout(function () { ctl.abort(); }, 6000);
    fetch('https://api.github.com/users/greenpolo/repos?per_page=100&type=owner', { signal: ctl ? ctl.signal : undefined, headers: { Accept: 'application/vnd.github+json' } })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (list) {
        if (!Array.isArray(list)) return;
        var s = {};
        list.forEach(function (x) { if (!x.private && !x.fork) s[x.name] = x.stargazers_count; });
        try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), s: s })); } catch (e) {}
        apply(s);
      })
      .catch(function () {});
  }
  (window.requestIdleCallback || setTimeout)(refresh, { timeout: 2500 });
})();
