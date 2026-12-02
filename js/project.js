/* Renders one project page. The project is chosen by the URL hash, e.g. project.html#sabaygala */
(function () {
  var S = window.SITE, root = document.getElementById('proj');
  function render() {
    var slug = (location.hash || '').replace('#', '');
    var idx = S.projects.findIndex(function (p) { return p.slug === slug; });
    if (idx < 0) idx = 0;
    var p = S.projects[idx];
    var prev = S.projects[(idx + S.projects.length - 1) % S.projects.length];
    var next = S.projects[(idx + 1) % S.projects.length];
    document.title = p.title + ' | Reinald Amposta';
    root.innerHTML =
      '<div class="ph"><span class="label">' + esc(p.category) + '</span>' +
      '<h1>' + esc(p.title) + '</h1><p class="sub">' + esc(p.subtitle) + '</p><p class="sum">' + esc(p.summary) + '</p>' +
      '<dl class="facts"><div><dt>Date</dt><dd>' + esc(p.date) + '</dd></div><div><dt>My role</dt><dd>' + esc(p.role) + '</dd></div><div><dt>Platform</dt><dd>' + esc(p.platform) + '</dd></div></dl>' +
      (p.metrics && p.metrics.length ? '<dl class="facts m">' + p.metrics.map(function (m) { return '<div><dd><b>' + esc(m.big) + '</b></dd><dt>' + esc(m.label) + '</dt></div>'; }).join('') + '</dl>' : '') + '</div>' +
      '<div class="pcover">' + coverHTML(p) + '</div>' +
      '<div class="pn" style="margin-bottom:8px">' + (S.profile.github ? '<a class="btn sm" href="' + esc(S.profile.github) + '" target="_blank" rel="noopener">GitHub profile</a>' : '') + '</div>' +
      '<section class="s"><div class="sh"><h2>How the data moves</h2></div>' + flowHTML(p) + '</section>' +
      '<section class="s"><div class="pg"><div><div class="sh"><h2>What it does</h2></div><ul>' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
      '<div class="tags" style="margin-top:20px">' + p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div>' +
      '<div><div class="sh"><h2>How it works</h2></div><ol class="steps">' + p.how.map(function (h) { return '<li><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></li>'; }).join('') + '</ol></div></div></section>' +
      '<section class="s"><div class="pn"><a class="btn" href="#' + esc(prev.slug) + '">← ' + esc(prev.title) + '</a>' +
      (p.links && p.links.source ? '<a class="btn solid" href="' + esc(p.links.source) + '" target="_blank" rel="noopener">Source code</a>' : '') +
      '<a class="btn" href="#' + esc(next.slug) + '">' + esc(next.title) + ' →</a></div></section>';
    window.scrollTo(0, 0);
  }
  /* fade the header border in as the page scrolls (reads every possible scroller, and polls as a fallback) */
  var hdr = document.querySelector('header.top'), lastP = -1;
  function fade() {
    var de = document.documentElement, y = Math.max(window.pageYOffset || 0, window.scrollY || 0, de.scrollTop || 0, document.body.scrollTop || 0, window.__sy || 0);
    var v = Math.min(1, y / 140);
    if (v !== lastP) { lastP = v; hdr.style.setProperty('--bp', v.toFixed(3)); }
  }
  window.addEventListener('scroll', function (e) {
    var t = e.target; window.__sy = (t && t !== document && t.scrollTop) ? t.scrollTop : 0; fade();
  }, { passive: true, capture: true });
  (function tick() { fade(); requestAnimationFrame(tick); })();
  window.addEventListener('hashchange', render);
  render();
})();
