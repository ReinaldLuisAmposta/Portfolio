/* Shared helpers: escaping, theme toggle, footer year, flow diagrams. */
(function () {
  var S = window.SITE;
  window.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  /* Brand icons: GitHub, Sololearn, Gmail from Simple Icons (CC0); LinkedIn from Font Awesome Free (CC BY 4.0). */
  var ICONS = {
    github: ["0 0 24 24", "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"],
    linkedin: ["0 0 448 512", "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3M135.4 416H69V202.2h66.5V416zM102.2 96a38.5 38.5 0 1 1 0 77 38.5 38.5 0 1 1 0-77m282.1 320h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9z"],
    sololearn: ["0 0 24 24", "M18.621 16.084a8.48 8.48 0 0 1-2.922 6.427c-.603.53-.19 1.522.613 1.442a9 9 0 0 0 1.587-.3 8.32 8.32 0 0 0 5.787-5.887 8.555 8.555 0 0 0-8.258-10.832 9 9 0 0 0-1.045.06c-.794.1-.995 1.161-.29 1.542 2.701 1.452 4.53 4.285 4.53 7.548zM7.906 18.597a8.54 8.54 0 0 1-6.45-2.913c-.532-.6-1.527-.19-1.446.61a9 9 0 0 0 .3 1.582c.794 2.823 3.064 5.026 5.907 5.766 5.727 1.492 10.87-2.773 10.87-8.229 0-.35-.02-.7-.06-1.04-.1-.792-1.165-.992-1.547-.29a8.6 8.6 0 0 1-7.574 4.514M5.382 7.916a8.48 8.48 0 0 1 2.924-6.427c.603-.531.19-1.522-.613-1.442a10 10 0 0 0-1.598.29A8.34 8.34 0 0 0 .31 6.224a8.555 8.555 0 0 0 8.258 10.832c.352 0 .704-.02 1.045-.06.794-.1.995-1.162.29-1.542a8.54 8.541 0 0 1-4.52-7.538zm10.72-2.513a8.54 8.54 0 0 1 6.45 2.913c.53.6 1.526.19 1.445-.61a9 9 0 0 0-.3-1.583C22.902 3.3 20.632 1.098 17.788.357 12.071-1.145 6.928 3.12 6.928 8.576c0 .35.02.7.06 1.041.1.791 1.168.991 1.549.29A8.58 8.58 0 0 1 16.1 5.404z"],
    phone: ["0 0 24 24", "M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02z"],
    gmail: ["0 0 24 24", "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457"]
  };
  window.iconSVG = function (name) {
    var i = ICONS[name]; if (!i) return '';
    return '<svg viewBox="' + i[0] + '" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false"><path d="' + i[1] + '"/></svg>';
  };
  window.flowHTML = function (p) {
    var out = '';
    (p.flow || []).forEach(function (chain) {
      out += '<div class="flow" role="img" aria-label="Data flow: ' + esc(chain.join(' to ')) + '">' +
        chain.map(function (n) { return '<span class="b">' + esc(n) + '</span>'; }).join('<span class="a">→</span>') + '</div>';
    });
    if (p.flowAlt) out += '<div class="flow dash" style="margin-top:8px"><span class="b">' + esc(p.flowAlt) + '</span></div>';
    return out;
  };

  window.coverHTML = function (p) {
    if (p.cover) return '<img class="cover" src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.title) + '" loading="lazy">';
    return '';
  };

  var root = document.documentElement;
  function saveTheme(t) {
    try { localStorage.setItem('ra-theme', t); } catch (e) {}
    try { sessionStorage.setItem('ra-theme', t); } catch (e) {}
    window.name = 'ra-theme=' + t;
  }
  function currentTheme() {
    return root.getAttribute('data-ra-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  /* keep the same theme when moving between the home page and project pages */
  root.setAttribute('data-ra-theme', currentTheme());
  var tb = document.getElementById('theme');
  if (tb) tb.addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-ra-theme', next);
    tb.setAttribute('aria-label', 'Switch to ' + (next === 'dark' ? 'light' : 'dark') + ' theme');
    saveTheme(next);
  });
  window.addEventListener('pagehide', function () { saveTheme(currentTheme()); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var t = currentTheme();
    saveTheme(t);
    /* carry the theme in the URL too, so it survives even where storage is blocked */
    var h = a.getAttribute('href') || '';
    if (/^(index|project)\.html/.test(h)) {
      var m = /^([^#?]*)(\?[^#]*)?(#.*)?$/.exec(h);
      a.setAttribute('href', m[1] + '?t=' + t + (m[3] || ''));
    }
  });
  var c = document.getElementById('copy');
  if (c) c.textContent = '© ' + new Date().getFullYear() + ' ' + S.profile.name + ' · ' + S.profile.location;
})();
