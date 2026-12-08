/* Interim apex -> www hop until the zone Redirect Rule (301) is in place; the canonical tag already points at www. */
if (location.hostname === 'queenragmar.com') location.replace('https://www.queenragmar.com' + location.pathname + location.search + location.hash);
/* Queen Ragmar homepage: the bookshelf. Click or tap a book to pull it off the shelf.
   Uses <dialog> (Esc, focus handling, inert background) plus a FLIP animation from the shelf. */
(function () {
  var root = document.documentElement;
  root.classList.remove('nojs');
  document.addEventListener('DOMContentLoaded', function () {
    var lb = document.getElementById('lb');
    if (!lb || typeof lb.showModal !== 'function') { root.classList.add('nojs'); return; }
    var cov = lb.querySelector('.lb-cover'), txt = lb.querySelector('.lb-txt'), x = lb.querySelector('.lb-x');
    var rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    var cur = null, busy = false;
    var EASE_IN = 'cubic-bezier(.2,.75,.2,1)', EASE_OUT = 'cubic-bezier(.45,0,.25,1)';

    function delta(btn, v) {
      var a = btn.querySelector('.vol').getBoundingClientRect(), b = v.getBoundingClientRect();
      return 'translate(' + ((a.left + a.width / 2) - (b.left + b.width / 2)) + 'px,' +
             ((a.top + a.height / 2) - (b.top + b.height / 2)) + 'px) scale(' + (a.width / b.width) + ') rotateY(26deg)';
    }
    function open(btn) {
      if (busy || lb.open) return;
      var t = document.getElementById('bk-' + btn.dataset.book); if (!t) return;
      cur = btn;
      var frag = t.content.cloneNode(true);
      cov.replaceChildren(frag.querySelector('.vol'));
      txt.replaceChildren.apply(txt, Array.prototype.slice.call(frag.querySelector('.lb-body').childNodes));
      cov.querySelectorAll('img[loading]').forEach(function (i) { i.loading = 'eager'; });
      document.body.classList.add('lb-open');
      lb.showModal();
      x.focus({ preventScroll: true });
      if (rm.matches || !lb.animate) return;
      var v = cov.firstElementChild;
      btn.classList.add('lifted'); busy = true;
      var a = v.animate([{ transform: delta(btn, v) }, { transform: 'none' }], { duration: 640, easing: EASE_IN });
      txt.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 260, easing: 'ease-out', fill: 'backwards' });
      lb.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
      a.onfinish = a.oncancel = function () { busy = false; };
    }
    function close() {
      if (!lb.open || busy) return;
      var v = cov.firstElementChild;
      if (rm.matches || !lb.animate || !cur || !v) { lb.close(); return; }
      busy = true;
      txt.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' });
      lb.animate([{ backgroundColor: getComputedStyle(lb).backgroundColor, borderColor: getComputedStyle(lb).borderColor, boxShadow: getComputedStyle(lb).boxShadow },
                  { backgroundColor: 'rgba(245,239,226,0)', borderColor: 'rgba(163,131,74,0)', boxShadow: '0 0 0 rgba(0,0,0,0)' }], { duration: 300, delay: 60, fill: 'forwards' });
      var a = v.animate([{ transform: 'none' }, { transform: delta(cur, v) }], { duration: 480, easing: EASE_OUT, fill: 'forwards' });
      a.onfinish = a.oncancel = function () { busy = false; lb.close(); lb.getAnimations().forEach(function (k) { k.cancel(); }); };
    }
    lb.addEventListener('close', function () {
      document.body.classList.remove('lb-open');
      txt.getAnimations && txt.getAnimations().forEach(function (k) { k.cancel(); });
      cov.replaceChildren(); txt.replaceChildren();
      if (cur) { cur.classList.remove('lifted'); cur.focus({ preventScroll: true }); cur = null; }
    });
    lb.addEventListener('cancel', function (ev) { ev.preventDefault(); close(); });   // Esc
    lb.addEventListener('click', function (ev) { if (ev.target === lb) close(); });   // click on the backdrop
    lb.querySelector('.lb-in').addEventListener('click', function (ev) { ev.stopPropagation(); });
    x.addEventListener('click', close);
    document.querySelectorAll('.book').forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
  });
})();

/* v5: dark top bar over dark sections, polaroid stack (front-cycling, parallax), scroll drift, card tilt */
(function () {
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.querySelector('.bar');
    var darks = Array.prototype.slice.call(document.querySelectorAll('.dusk, section.dark'));
    var drifts = Array.prototype.slice.call(document.querySelectorAll('[data-drift]'));
    var ticking = false;
    function onScroll() {
      ticking = false;
      var y = (bar ? bar.offsetHeight : 64) / 2, dark = false;
      darks.forEach(function (d) { var r = d.getBoundingClientRect(); var pad = d.classList.contains('dusk') ? 260 : 120;
        if (r.top + (d.classList.contains('dusk') ? 0 : pad) <= y && r.bottom - pad >= y) dark = true; });
      if (bar) bar.classList.toggle('on-dark', dark);
      if (!rm.matches) drifts.forEach(function (el) {
        var host = el.parentElement.getBoundingClientRect(), k = parseFloat(el.dataset.drift) || .2;
        if (host.bottom < 0 || host.top > innerHeight) return;
        el.style.transform = 'translate3d(0,' + ((host.top + host.height / 2 - innerHeight / 2) * -k).toFixed(1) + 'px,0)';
      });
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    window.addEventListener('resize', onScroll); onScroll();

    // polaroids: click/tap/Enter brings one to the front; tapping the front one sends it to the back (cycles)
    document.querySelectorAll('.stack').forEach(function (stack) {
      var ps = Array.prototype.slice.call(stack.querySelectorAll('.pola'));
      var order = ps.slice().sort(function (a, b) { return (a.classList.contains('main') ? 1 : 0) - (b.classList.contains('main') ? 1 : 0); });
      function apply() { order.forEach(function (p, i) { p.style.zIndex = i + 1; p.classList.toggle('front', i === order.length - 1); }); }
      apply();
      ps.forEach(function (p) { p.addEventListener('click', function () {
        var i = order.indexOf(p);
        if (i === order.length - 1) { order.splice(i, 1); order.unshift(p); } else { order.splice(i, 1); order.push(p); }
        apply();
      }); });
      var desk = stack.closest('.desk');
      if (desk) desk.addEventListener('pointermove', function (e) {
        if (rm.matches || !fine.matches) return;
        var r = desk.getBoundingClientRect();
        desk.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        desk.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
      if (desk) desk.addEventListener('pointerleave', function () { desk.style.setProperty('--mx', 0); desk.style.setProperty('--my', 0); });
    });

    // thread cards: gentle tilt toward the pointer
    document.querySelectorAll('a.tcard').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        if (rm.matches || !fine.matches) return;
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.setProperty('--tx', (x * 6).toFixed(2) + 'deg'); c.style.setProperty('--ty', (-y * 6).toFixed(2) + 'deg');
      });
      c.addEventListener('pointerleave', function () { c.style.removeProperty('--tx'); c.style.removeProperty('--ty'); });
    });
  });
})();

/* v9: fit "Curiosity is currency." under the wordmark: from the left edge of the "u" in queen to the right edge
   of the first "a" in ragmar, tucked just below the q/g descenders. Measured from the real glyph boxes at runtime. */
(function () {
  function textNode(el) { for (var n = el.lastChild; n; n = n.previousSibling) if (n.nodeType === 3 && n.data.trim()) return n; return null; }
  function box(node, i, j) { var r = document.createRange(); r.setStart(node, i); r.setEnd(node, j); return r.getBoundingClientRect(); }
  var cv = document.createElement('canvas').getContext('2d');
  function metrics(el, s) { var cs = getComputedStyle(el); cv.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; return cv.measureText(s); }
  function fit() {
    var h1 = document.querySelector('.hero h1.wordmark'), deck = document.querySelector('.hero .deck');
    if (!h1 || !deck) return;
    var q = textNode(h1.querySelector('.crowned')), em = h1.querySelector('em'), r = em && textNode(em), t = textNode(deck);
    if (!q || !r || !t) return;
    var iu = q.data.indexOf('u'), ia = r.data.indexOf('a');
    if (iu < 0 || ia < 0) return;
    var u = box(q, iu, iu + 1), a = box(r, ia, ia + 1);
    var iq0 = q.data.indexOf('q'), qb0 = iq0 >= 0 ? box(q, iq0, iq0 + 1) : null, hfs0 = parseFloat(getComputedStyle(h1).fontSize);
    var left0 = qb0 ? Math.max(u.left, qb0.left + metrics(h1, 'q').actualBoundingBoxRight + .035 * hfs0) : u.left, want = a.right - left0;
    if (want <= 0) return;
    deck.style.whiteSpace = 'nowrap'; deck.style.letterSpacing = '0';
    var hfs = parseFloat(getComputedStyle(h1).fontSize), n = t.data.length;
    // v10 size: ~72% of the size that would fill u..a with natural spacing
    var fs = parseFloat(getComputedStyle(deck).fontSize), w = box(t, 0, n).width;
    var size = fs * want / w * .72;
    deck.style.fontSize = size.toFixed(2) + 'px';
    // then close the remaining gap with letter-spacing, capped at 0.06em
    var w2 = box(t, 0, n).width, ls = Math.max(0, Math.min(.06 * size, (want - w2) / n));
    // never run under the g descender: keep the line ending before the g with a small margin
    var ig = r.data.indexOf('g'), g = ig >= 0 ? box(r, ig, ig + 1) : null, limit = g ? g.left - left0 - .02 * hfs : want;
    if (w2 + n * ls > limit) ls = Math.max(0, (limit - w2) / n);
    if (w2 > limit) { size *= limit / w2; deck.style.fontSize = size.toFixed(2) + 'px'; ls = 0; }
    deck.style.letterSpacing = ls.toFixed(2) + 'px';
    var hb = h1.getBoundingClientRect();
    deck.style.marginLeft = '0px';
    var d0 = box(t, 0, 1);
    // keep clear of the q's descender foot, which reaches under the start of the u
    var iq = q.data.indexOf('q'), qb = iq >= 0 ? box(q, iq, iq + 1) : null;
    var qInk = qb ? qb.left + metrics(h1, 'q').actualBoundingBoxRight : u.left;
    var start = Math.max(u.left, qInk + .035 * hfs);
    deck.style.marginLeft = (start - d0.left).toFixed(2) + 'px';
    // vertical: nestle under the baseline of "ueen r" (no descenders there): ink top = baseline + 0.10em of the wordmark
    var hm = metrics(h1, 'queen'), hlh = parseFloat(getComputedStyle(h1).lineHeight) || hfs;
    var baseline = hb.top + (hlh - (hm.fontBoundingBoxAscent + hm.fontBoundingBoxDescent)) / 2 + hm.fontBoundingBoxAscent;
    var dfs = parseFloat(getComputedStyle(deck).fontSize), dm = metrics(deck, t.data), dlh = parseFloat(getComputedStyle(deck).lineHeight) || dfs * 1.1;
    var db = deck.getBoundingClientRect();
    var dBase = db.top + (dlh - (dm.fontBoundingBoxAscent + dm.fontBoundingBoxDescent)) / 2 + dm.fontBoundingBoxAscent;
    var inkTop = dBase - dm.actualBoundingBoxAscent;
    var mt = parseFloat(getComputedStyle(deck).marginTop) || 0;
    deck.style.marginTop = (mt + (baseline + .10 * hfs) - inkTop).toFixed(2) + 'px';
    var tb = box(t, 0, n);
    deck.dataset.fit = JSON.stringify({size: +size.toFixed(1), ls: +ls.toFixed(2), lsEm: +(ls / size).toFixed(3), start: Math.round(tb.left - hb.left), end: Math.round(tb.right - ls - hb.left), aRight: Math.round(a.right - hb.left), gLeft: g ? Math.round(g.left - hb.left) : null, gapBelowBaseline: +(.10 * hfs).toFixed(1)});
    deck.dataset.span = Math.round(u.left - hb.left) + '-' + Math.round(a.right - hb.left) + 'px (' + Math.round(want) + 'px)';
  }
  var raf = 0; function later() { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); }
  document.addEventListener('DOMContentLoaded', function () {
    fit();
    // the hero "rise" entrance moves both lines while it runs; re-measure once they've landed
    document.querySelectorAll('.hero h1.wordmark, .hero .deck').forEach(function (el) { el.addEventListener('animationend', later); });
  });
  window.addEventListener('load', function () { later(); setTimeout(later, 1600); });
  window.addEventListener('resize', later);
  if (document.fonts) { document.fonts.ready.then(fit); document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', later); }
})();
