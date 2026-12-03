/* Renders the home page from window.SITE and wires up its interactions. */
(function () {
  var S = window.SITE, P = S.profile, $ = function (id) { return document.getElementById(id); };

  /* hero */
  $('tagline').textContent = P.tagline + ' I am a Computer Science student at Bataan Peninsula State University, and I test what I build.';
  var isoc = function (href, name, label, extra) {
    return '<a class="isoc" href="' + esc(href) + '"' + (extra || ' target="_blank" rel="noopener"') + ' aria-label="' + esc(label) + '" title="' + esc(label) + '">' + iconSVG(name) + '</a>';
  };
  var social = '';
  if (P.github) social += isoc(P.github, 'github', 'GitHub');
  social += isoc(P.linkedin, 'linkedin', 'LinkedIn');
  if (P.sololearn) social += isoc(P.sololearn, 'sololearn', 'Sololearn');
  social += isoc('mailto:' + P.email, 'gmail', 'Email ' + P.email, '');
  $('social').innerHTML = social;
  if (P.resume) { var b2 = $('b2'); b2.href = P.resume; b2.setAttribute('download', ''); b2.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>Resume'; }

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* rotating role: slides in and out of a pill, dots show progress, click a dot to jump, hover to pause */
  var rw = $('rwin'), rd = $('rdots'), ri = 0, rn = P.roles.length;
  rw.innerHTML = P.roles.map(function (r, i) { return '<span class="rs' + (i === 0 ? ' on' : '') + '">' + esc(r) + '</span>'; }).join('');
  rd.innerHTML = P.roles.map(function (r, i) { return '<button type="button" class="rd' + (i === 0 ? ' on' : '') + '" aria-label="Show role: ' + esc(r) + '"><i></i></button>'; }).join('');
  var rs = rw.children, dots = rd.children;
  function showRole(n) {
    if (n === ri) return;
    var old = rs[ri];
    old.classList.remove('on'); old.classList.add('out');
    setTimeout(function () { old.classList.remove('out'); }, 700);
    dots[ri].classList.remove('on');
    ri = n; rs[ri].classList.add('on');
    void dots[ri].offsetWidth; dots[ri].classList.add('on');
  }
  rd.addEventListener('click', function (e) {
    var b = e.target.closest('.rd'); if (!b) return;
    showRole(Array.prototype.indexOf.call(dots, b));
  });
  rd.addEventListener('animationend', function () { showRole((ri + 1) % rn); });

  /* about */
  $('photo').src = P.photo;
  $('aboutText').innerHTML = S.about.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  $('jr').innerHTML = S.journey.map(function (j) {
    return '<li><span class="when label">' + esc(j.when) + '</span><span class="dot" aria-hidden="true"></span><b>' + esc(j.title) + '</b><span class="tx">' + esc(j.text) + '</span></li>';
  }).join('');
  $('hl').innerHTML = S.highlights.map(function (h) { return '<div><b>' + esc(h.big) + '</b><span>' + esc(h.label) + '</span></div>'; }).join('');

  /* experience */
  $('tl').innerHTML = S.experience.map(function (x, i) {
    var no = (i + 1 < 10 ? '0' : '') + (i + 1);
    return '<li><span class="no">' + no + '</span><div class="card"><h3>' + esc(x.role) + '</h3>' +
      '<p class="org">' + esc(x.org) + (x.place ? ' · ' + esc(x.place) : '') + '</p>' +
      '<p class="dates label">' + esc(x.dates) + '</p>' +
      '<ul>' + x.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
      '<div class="tags">' + x.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div></li>';
  }).join('');

  /* skills */
  $('sk').innerHTML = S.skills.map(function (g) {
    return '<div><h3>' + esc(g.group) + '</h3><div class="pills">' + g.items.map(function (i) { return '<span>' + esc(i) + '</span>'; }).join('') + '</div></div>';
  }).join('');

  /* projects carousel */
  var car = $('car');
  car.innerHTML = S.projects.map(function (p) {
    return '<article class="pc" data-href="project.html#' + esc(p.slug) + '">' + coverHTML(p) + '<span class="label">' + esc(p.category) + '</span>' +
      '<h3>' + esc(p.title) + '</h3><p class="sub">' + esc(p.subtitle) + '</p>' +
      '<p>' + esc(p.summary) + '</p>' +
      (p.metrics && p.metrics.length ? '<div class="big">' + p.metrics.map(function (m) { return '<div><b>' + esc(m.big) + '</b><span>' + esc(m.label) + '</span></div>'; }).join('') + '</div>' : '') +
      flowHTML(p) +
      '<div class="tags">' + p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div class="act">' +
      (p.links && p.links.source ? '<a class="btn sm src" href="' + esc(p.links.source) + '" target="_blank" rel="noopener">' + iconSVG('github') + '<span>Source code</span></a>' : '') +
      '<a class="btn sm solid" href="project.html#' + esc(p.slug) + '">View details</a></div></article>';
  }).join('');
  function wireCarousel(el, prevBtn, nextBtn) {
    var step = function (dir) {
      var card = el.firstElementChild; var w = card ? card.getBoundingClientRect().width + 20 : 400;
      el.scrollBy({ left: dir * w, behavior: reduce ? 'auto' : 'smooth' });
    };
    prevBtn.addEventListener('click', function () { step(-1); });
    nextBtn.addEventListener('click', function () { step(1); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  }
  wireCarousel(car, $('prev'), $('next'));
  /* drag to scroll with the mouse; click a card to open its details */
  (function () {
    var down = false, moved = false, sx = 0, sl = 0;
    car.addEventListener('dragstart', function (e) { e.preventDefault(); });
    car.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; sx = e.clientX; sl = car.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 5) { moved = true; car.classList.add('drag'); }
      if (moved) car.scrollLeft = sl - dx;
    });
    function end() {
      if (!down) return; down = false;
      if (moved) { car.classList.remove('drag'); }
    }
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    car.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; return; }
      if (e.target.closest('a,button')) return;
      var card = e.target.closest('.pc');
      if (card && card.dataset.href) location.href = card.dataset.href;
    }, true);
  })();

  /* education + certifications */
  $('edu').innerHTML = S.education.map(function (e) {
    return '<div class="er"><div class="label">' + esc(e.dates) + '</div><div><h3>' + esc(e.degree) + '</h3><p>' + esc(e.school) + (e.note ? ' · ' + esc(e.note) : '') + '</p></div></div>';
  }).join('');
  $('certs').innerHTML = S.certifications.map(function (c, i) {
    var body = c.img
      ? '<img src="' + esc(c.img) + '" alt="Certificate: ' + esc(c.name) + '" loading="lazy" draggable="false">'
      : '<span class="label">' + esc(c.kind) + '</span><b>' + esc(c.name.split(' ')[0]) + '</b><span class="label">' + esc(c.issuer) + '</span>';
    return '<button class="cslide' + (c.img ? '' : ' noimg') + '" type="button" data-i="' + i + '" aria-label="View certificate: ' + esc(c.name) + '">' + body + '</button>';
  }).join('');

  /* certificate carousel + lightbox */
  /* certificate carousel: endless sideways drift (three copies, wrapped seamlessly) */
  var cc = $('certs'), SPEED = 80; /* px per second */
  var orig = Array.prototype.slice.call(cc.children), n = orig.length;
  var mk = function (el) { var c = el.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; return c; };
  orig.map(mk).forEach(function (c) { cc.insertBefore(c, orig[0]); });
  orig.map(mk).forEach(function (c) { cc.appendChild(c); });
  var all = Array.prototype.slice.call(cc.children);
  var centerOf = function (el) { return el.offsetLeft + el.offsetWidth / 2 - cc.clientWidth / 2; };
  var period = function () { return all[n].offsetLeft - all[0].offsetLeft; };
  var centered = function () {
    var mid = cc.scrollLeft + cc.clientWidth / 2, best = 0, bd = 1e9;
    all.forEach(function (s, i) { var d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
    return best;
  };
  var mark = function () { var a = centered(); all.forEach(function (s, i) { s.classList.toggle('on', i === a); }); };
  var pos = centerOf(all[n]), pending = 0, held = false, seen = true, last = 0, resumeT = 0;
  cc.scrollLeft = pos;
  var nudgeTo = function (i) { pending = centerOf(all[i]) - cc.scrollLeft; };
  cc.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); nudgeTo(centered() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); nudgeTo(centered() - 1); }
  });
  var wrap = cc.parentNode;
  /* mouse drag (touch uses native swiping) */
  var drag = null, dragged = false;
  cc.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, s: cc.scrollLeft }; dragged = false; held = true; cc.classList.add('grab');
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x; if (Math.abs(dx) > 5) dragged = true;
    cc.scrollLeft = drag.s - dx;
  });
  var endDrag = function () { if (!drag) return; drag = null; held = false; pos = cc.scrollLeft; cc.classList.remove('grab'); };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  cc.addEventListener('click', function (e) { if (dragged) { e.stopImmediatePropagation(); e.preventDefault(); dragged = false; } }, true);
  wrap.addEventListener('touchstart', function () { held = true; clearTimeout(resumeT); }, { passive: true });
  wrap.addEventListener('touchend', function () { clearTimeout(resumeT); resumeT = setTimeout(function () { held = false; pos = cc.scrollLeft; }, 2500); }, { passive: true });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { seen = en[0].isIntersecting; }, { threshold: 0.1 }).observe(wrap);
  var frame = function (t) {
    var dt = Math.min(64, t - last) / 1000; last = t;
    var run = seen && !document.hidden && !$('lb').open;
    var moved = false;
    if (held) pos = cc.scrollLeft;
    else if (run && !reduce) { pos += SPEED * dt; moved = true; }
    if (pending) {
      var d = Math.abs(pending) < 1 ? pending : pending * Math.min(1, dt * 7);
      pos += d; pending -= d; moved = true;
    }
    var c1 = centerOf(all[n]), P = period();
    if (P > 0) { while (pos >= c1 + P) { pos -= P; moved = true; } while (pos < c1) { pos += P; moved = true; } }
    if (moved) cc.scrollLeft = pos;
    mark();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  var lb = $('lb'), lbi = $('lbi'), lbc = $('lbc'), cur = 0;
  var withImg = S.certifications.map(function (c, i) { return c.img ? i : -1; }).filter(function (i) { return i >= 0; });
  var showCert = function (i) {
    var c = S.certifications[i]; cur = i;
    lbi.src = c.img; lbi.alt = 'Certificate: ' + c.name; lbc.textContent = c.name + ' · ' + c.issuer + ' · ' + c.date;
  };
  var moveCert = function (d) { var p = withImg.indexOf(cur); showCert(withImg[(p + d + withImg.length) % withImg.length]); };
  $('certs').addEventListener('click', function (e) {
    var btn = e.target.closest('.cslide[data-i]'); if (!btn) return;
    var at = all.indexOf(btn);
    if (at !== centered()) { nudgeTo(at); return; }
    showCert(+btn.getAttribute('data-i'));
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
  });
  var closeLb = function () { if (lb.close) lb.close(); else lb.removeAttribute('open'); };
  $('lbx').addEventListener('click', closeLb);
  $('lbp').addEventListener('click', function () { moveCert(-1); });
  $('lbn').addEventListener('click', function () { moveCert(1); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') moveCert(1);
    if (e.key === 'ArrowLeft') moveCert(-1);
  });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  /* contact */
  $('clede').textContent = 'I am looking for a team where I can build real systems and learn from experienced developers. Send a message, or use the details below.';
  function crow(icon, label, value, href, ext) {
    return '<a class="cr" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' +
      '<span class="ci">' + iconSVG(icon) + '</span>' +
      '<span class="ct"><span class="label">' + esc(label) + '</span><span class="cv">' + esc(value) + '</span></span></a>';
  }
  function shortUrl(u) { return String(u).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''); }
  var rows = crow('gmail', 'Email', P.email, 'mailto:' + P.email, false) +
    crow('phone', 'Phone', P.phone, 'tel:' + P.phone.replace(/[^+\d]/g, ''), false) +
    crow('linkedin', 'LinkedIn', shortUrl(P.linkedin), P.linkedin, true);
  if (P.github) rows += crow('github', 'GitHub', shortUrl(P.github), P.github, true);
  if (P.sololearn) rows += crow('sololearn', 'Sololearn', shortUrl(P.sololearn), P.sololearn, true);
  $('cl').innerHTML = rows;

  /* contact form: posts to /api/contact (see api/contact.js) */
  var form = $('form'), msg = $('msg'), send = $('send');
  var setMsg = function (t, cls) { msg.textContent = t; msg.className = 'msg ' + (cls || ''); };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = { name: form.elements['name'].value.trim(), email: form.elements['email'].value.trim(), message: form.elements['message'].value.trim(), website: form.elements['website'].value };
    if (!d.name || !d.email || !d.message) return setMsg('Please fill in your name, email and message.', 'err');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return setMsg('Please enter a valid email address.', 'err');
    send.disabled = true; setMsg('Sending…');
    fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }).then(function (j) { return { r: r, j: j }; }); })
      .then(function (x) {
        if (x.r.ok && x.j.ok) { form.reset(); setMsg('Thank you. Your message was sent.', 'ok'); }
        else setMsg((x.j && x.j.error ? x.j.error + ' ' : 'The message could not be sent. ') + 'You can email ' + P.email + ' directly.', 'err');
      })
      .catch(function () { setMsg('The message could not be sent from here. You can email ' + P.email + ' directly.', 'err'); })
      .then(function () { send.disabled = false; });
  });

  /* mobile menu + scrollspy */
  var nav = $('nav'), menu = $('menu');
  menu.addEventListener('click', function () { var o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } });
  var links = {}; nav.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('data-s')] = a; });
  var order = ['about', 'experience', 'skills', 'projects', 'education', 'contact'];
  var spyTick = false;
  function setActive(id) {
    Object.keys(links).forEach(function (k) { links[k].classList.toggle('on', k === id); });
  }
  function spy() {
    spyTick = false;
    var y = window.scrollY || document.documentElement.scrollTop;
    var line = 120; /* just under the sticky header */
    var cur = 'top';
    for (var i = 0; i < order.length; i++) {
      var el = $(order[i]);
      if (el && el.getBoundingClientRect().top <= line) cur = order[i];
    }
    var atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 4;
    if (atBottom && y > 0) cur = 'contact';
    if (y < 8) cur = 'top';
    setActive(cur);
  }
  function queueSpy() { if (!spyTick) { spyTick = true; requestAnimationFrame(spy); } }
  window.addEventListener('scroll', queueSpy, { passive: true });
  var hdr = document.querySelector('header.top');
  var lastP = -1;
  var shade = function () {
    var de = document.documentElement, y = Math.max(window.pageYOffset || 0, window.scrollY || 0, de.scrollTop || 0, document.body.scrollTop || 0);
    var v = Math.min(1, y / 140);
    if (v !== lastP) { lastP = v; hdr.style.setProperty('--bp', v.toFixed(3)); }
  };
  window.addEventListener('scroll', shade, { passive: true }); shade();
  window.addEventListener('resize', queueSpy);
  window.addEventListener('hashchange', queueSpy);
  spy();
  /* Home: always go to the very top, and drop any leftover hash/query */
  [nav.querySelector('[data-s="top"]'), document.querySelector('a.mark')].forEach(function (a) { a.addEventListener('click', goTop); });
  function goTop(e) {
    e.preventDefault();
    try { history.replaceState(null, '', location.pathname); } catch (er) {}
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
})();
