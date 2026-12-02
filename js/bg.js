/* Calm background: a few soft, blurred glows that drift very slowly.
   The pointer only nudges them gently; there are no lines, ripples or sudden movement.
   Theme-aware, pauses when the tab is hidden, and is static for reduced-motion users. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;display:block';
  document.body.insertBefore(cv, document.body.firstChild);
  var ctx = cv.getContext('2d');
  var W = 0, H = 0, dpr = 1, raf = 0;
  var col = { sig: '95,180,208', acc: '229,166,47' };
  var mult = 1;                                       // light mode needs stronger glows to be visible on a pale page
  var look = { x: 0, y: 0, tx: 0, ty: 0 };            // pointer parallax, -1..1, heavily smoothed
  var glow = { x: -9999, y: -9999, tx: -9999, ty: -9999, k: 0, on: false };

  /* x, y = centre (0..1), r = radius (share of the screen), sx/sy = drift range, p = period in seconds */
  var BLOBS = [
    { x: .82, y: .08, r: .48, c: 'sig', a: .13, sx: .06, sy: .05, p: 90, ph: 0 },
    { x: .08, y: .92, r: .46, c: 'acc', a: .07, sx: .05, sy: .06, p: 110, ph: 2 },
    { x: .50, y: .50, r: .42, c: 'sig', a: .07, sx: .08, sy: .06, p: 130, ph: 4 },
    { x: .15, y: .20, r: .34, c: 'sig', a: .06, sx: .05, sy: .07, p: 100, ph: 1 }
  ];

  function rgb(v, fb) {
    v = (v || '').trim(); var m;
    if ((m = v.match(/^#([0-9a-f]{3})$/i))) return parseInt(m[1][0] + m[1][0], 16) + ',' + parseInt(m[1][1] + m[1][1], 16) + ',' + parseInt(m[1][2] + m[1][2], 16);
    if ((m = v.match(/^#([0-9a-f]{6})$/i))) return parseInt(m[1].slice(0, 2), 16) + ',' + parseInt(m[1].slice(2, 4), 16) + ',' + parseInt(m[1].slice(4, 6), 16);
    return fb;
  }
  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    col.sig = rgb(cs.getPropertyValue('--signal'), col.sig);
    col.acc = rgb(cs.getPropertyValue('--accent'), col.acc);
    var t = document.documentElement.getAttribute('data-ra-theme');
    var dark = t ? t === 'dark' : !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    mult = dark ? 1 : 2.2;
  }
  function orb(x, y, r, c, a) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(' + c + ',' + a + ')');
    g.addColorStop(.55, 'rgba(' + c + ',' + (a * .4) + ')');
    g.addColorStop(1, 'rgba(' + c + ',0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function draw(now) {
    var t = reduce ? 0 : now / 1000, S = Math.max(W, H), i, b, ang, x, y;
    ctx.clearRect(0, 0, W, H);
    for (i = 0; i < BLOBS.length; i++) {
      b = BLOBS[i]; ang = t / b.p * 6.2832 + b.ph;
      x = (b.x + Math.sin(ang) * b.sx) * W + look.x * 26 * (i % 2 ? -1 : 1);
      y = (b.y + Math.cos(ang * .8) * b.sy) * H + look.y * 26 * (i % 2 ? -1 : 1);
      orb(x, y, b.r * S, col[b.c], Math.min(b.a * mult * (b.c === 'acc' && mult > 1 ? .6 : 1), .5));
    }
    if (glow.k > .01) orb(glow.x, glow.y, 260, col.sig, .07 * mult * glow.k);   // soft light that trails the pointer
  }
  function loop(now) {
    look.x += (look.tx - look.x) * .03; look.y += (look.ty - look.y) * .03;
    glow.x += (glow.tx - glow.x) * .05; glow.y += (glow.ty - glow.y) * .05;
    glow.k += ((glow.on ? 1 : 0) - glow.k) * .03;
    draw(now); raf = requestAnimationFrame(loop);
  }
  function start() { if (!raf && !reduce) raf = requestAnimationFrame(loop); }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduce) draw(0);
  }
  function point(x, y) {
    if (!glow.on) { glow.x = x; glow.y = y; }
    glow.tx = x; glow.ty = y; glow.on = true;
    look.tx = x / W * 2 - 1; look.ty = y / H * 2 - 1;
  }
  if (!reduce) {
    window.addEventListener('mousemove', function (e) { point(e.clientX, e.clientY); }, { passive: true });
    document.addEventListener('mouseleave', function () { glow.on = false; look.tx = look.ty = 0; });
  }
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  new MutationObserver(function () { readColors(); if (reduce) draw(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-ra-theme'] });
  if (window.matchMedia) { var mq = matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', function () { readColors(); if (reduce) draw(0); }); }
  readColors(); resize(); start();
})();
