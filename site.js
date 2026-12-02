/* joemichalowski.com · small progressive enhancements. The page works without this file. */
(function () {
  'use strict';

  /* footer year */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- nav: hairline once scrolled ---------- */
  var nav = document.querySelector('[data-nav]');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- nav: mobile menu ---------- */
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.getElementById('site-menu');
  if (toggle && menu) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---------- hero video: poster + mint play button, native controls once playing ---------- */
  document.querySelectorAll('[data-video]').forEach(function (box) {
    var video = box.querySelector('video'), btn = box.querySelector('.hero__play');
    if (!video || !btn) return;
    video.controls = false;
    btn.hidden = false;
    function start() {
      btn.hidden = true;
      video.controls = true;
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
    btn.addEventListener('click', start);
    video.addEventListener('play', function () { btn.hidden = true; video.controls = true; });
  });

  /* ---------- pencil connector: highlighted phrase -> margin note ---------- */
  function drawConnectors() {
    document.querySelectorAll('[data-connector]').forEach(function (box) {
      var from = box.querySelector('[data-connector-from]');
      var to = box.querySelector('[data-connector-to]');
      var svg = box.querySelector('svg');
      if (!from || !to || !svg) return;
      var b = box.getBoundingClientRect();
      var rects = from.getClientRects();
      var f = rects[rects.length - 1];              // last line of the highlighted phrase
      var t = to.getBoundingClientRect();
      var title = box.querySelector('h2').getBoundingClientRect();

      // start just past the phrase (clears the full stop), mid-line
      var sx = f.right - b.left + 20;
      var sy = f.top - b.top + f.height * 0.55;
      // swing out past the widest headline line, but stay on screen
      var maxX = document.documentElement.clientWidth - b.left - 6;
      var ox = Math.min(title.right - b.left + 24, maxX);
      var ex, ey;
      if (t.left > title.right) {
        // note sits in the margin: land on its top-left
        ex = t.left - b.left + 14;
        ey = t.top - b.top - 6;
      } else if (t.right - b.left < ox - 24) {
        // narrow screens: come down the right edge and into the end of the note
        ex = t.right - b.left + 6;
        ey = t.top - b.top + t.height * 0.5;
      } else {
        // note sits under the headline: land on top of it, toward its right end
        ex = Math.min(t.right - b.left - 28, ox - 12);
        ey = t.top - b.top - 6;
      }

      var side = ex > ox - 30 ? 0 : 1; // 1 = arriving from the right
      var c2x = side ? ox : Math.max(ox, ex) + 6;
      var c2y = side ? ey : ey - 36;
      // end with a short straight run along the final direction so the arrowhead sits square on the line
      var dx = ex - c2x, dy = ey - c2y, dl = Math.sqrt(dx * dx + dy * dy) || 1, run = 14;
      var bx = ex - dx / dl * run, by = ey - dy / dl * run;
      var d = 'M' + sx + ' ' + sy +
              ' C' + (ox) + ' ' + (sy - 4) + ', ' + c2x + ' ' + c2y + ', ' + bx + ' ' + by +
              ' L' + ex + ' ' + ey;
      svg.querySelector('.c-line').setAttribute('d', d);


    });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawConnectors); else drawConnectors();
  window.addEventListener('resize', drawConnectors);
  window.addEventListener('load', drawConnectors);

  /* ---------- process: pencil loop from the last step back to the first ---------- */
  function drawLoops() {
    document.querySelectorAll('[data-loop]').forEach(function (box) {
      var svg = box.querySelector('.process__loop');
      var from = box.querySelector('[data-loop-start]');
      var to = box.querySelector('[data-loop-end]');
      if (!svg || !from || !to || getComputedStyle(svg).display === 'none') return;
      var b = box.getBoundingClientRect(), f = from.getBoundingClientRect(), t = to.getBoundingClientRect();
      var sx = f.left - b.left + f.width * 0.5, sy = f.bottom - b.top + 10;
      var ex = t.left - b.left + t.width * 0.5, ey = t.bottom - b.top + 12;
      var dip = 80;
      // curve, then a short straight run into the tip so the arrowhead sits square on the line
      var run = 16;
      var d = 'M' + sx + ' ' + sy +
              ' C' + sx + ' ' + (sy + dip) + ', ' + ex + ' ' + (ey + dip) + ', ' + ex + ' ' + (ey + run) +
              ' L' + ex + ' ' + ey;
      svg.querySelector('.c-line').setAttribute('d', d);
    });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawLoops); else drawLoops();
  window.addEventListener('resize', drawLoops);
  window.addEventListener('load', drawLoops);

  /* ---------- testimonials: an endless row you can swipe, drag or step through ----------
     The set is rendered three times; when you drift into the first or last copy,
     the row jumps silently by one set width, so it never runs out. */
  document.querySelectorAll('[data-carousel]').forEach(function (list) {
    var controls = list.parentElement.querySelector('[data-carousel-controls]');
    var originals = Array.prototype.slice.call(list.children);
    function addCopy(where) {
      originals.forEach(function (li) {
        var c = li.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        c.setAttribute('data-clone', '');
        if (where === 'before') list.insertBefore(c, list.firstChild); else list.appendChild(c);
      });
    }
    // copies before (in order) and after
    var frag = document.createDocumentFragment();
    originals.forEach(function (li) { var c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.setAttribute('data-clone', ''); frag.appendChild(c); });
    list.insertBefore(frag, list.firstChild);
    addCopy('after');

    function step() {
      var a = list.children[0], b = list.children[1];
      return b.offsetLeft - a.offsetLeft;
    }
    function setWidth() { return step() * originals.length; }
    function home() {
      // first real card lines up with the content column; neighbours fill both sides
      var pad = parseFloat(getComputedStyle(list).scrollPaddingLeft) || 0;
      list.scrollLeft = originals[0].offsetLeft - list.offsetLeft - pad;
    }
    function wrap() {
      var w = setWidth(), x = list.scrollLeft, startReal = originals[0].offsetLeft - list.offsetLeft;
      var pad = parseFloat(getComputedStyle(list).scrollPaddingLeft) || 0;
      var pos = x + pad - startReal; // 0 = first real card at the snap line
      if (pos < -w / 2 || pos >= w * 1.5 - step() / 2) {
        var shift = pos < 0 ? w : -w;
        list.style.scrollSnapType = 'none';
        list.scrollLeft = x + shift;
        requestAnimationFrame(function () { list.style.scrollSnapType = ''; });
      }
    }
    var t;
    function onSettle() { clearTimeout(t); t = setTimeout(wrap, 120); }
    list.addEventListener('scroll', onSettle, { passive: true });
    if ('onscrollend' in window) list.addEventListener('scrollend', wrap);

    function go(dir) {
      list.scrollBy({ left: dir * step(), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    if (controls) controls.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-dir]');
      if (btn) go(Number(btn.dataset.dir));
    });
    list.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });

    // mouse drag on desktop (touch already swipes natively)
    var down = false, startX = 0, startLeft = 0, moved = false;
    list.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; startX = e.clientX; startLeft = list.scrollLeft;
      list.style.scrollSnapType = 'none'; list.style.cursor = 'grabbing';
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX; if (Math.abs(dx) > 4) moved = true;
      list.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false; list.style.cursor = '';
      var x = list.scrollLeft; list.style.scrollSnapType = '';
      list.scrollLeft = x; // let snap settle on the nearest card
      onSettle();
    });
    list.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);

    var r;
    window.addEventListener('resize', function () { clearTimeout(r); r = setTimeout(home, 150); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(home); else home();
    home();
  });

  /* ---------- logo strip: slow scroll, only when motion is allowed ---------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var rows = Array.prototype.slice.call(document.querySelectorAll('[data-marquee]'));
  var SPEED = 30; // px per second: slow enough to read

  rows.forEach(function (row) {
    var track = row.querySelector('.logos__track');
    row._originals = Array.prototype.slice.call(track.children);
  });

  function reset(row) {
    var track = row.querySelector('.logos__track');
    track.querySelectorAll('[data-clone]').forEach(function (n) { n.remove(); });
    row.classList.remove('is-scrolling');
  }

  function build(row) {
    reset(row);
    if (reduceMotion.matches) return;
    var track = row.querySelector('.logos__track');
    row.classList.add('is-scrolling');

    function addSet() {
      row._originals.forEach(function (li) {
        var c = li.cloneNode(true);
        c.setAttribute('data-clone', '');
        c.setAttribute('aria-hidden', 'true');
        track.appendChild(c);
      });
    }
    // Repeat the set until one "half" is wider than the row, then double it for a seamless loop.
    var setWidth = track.scrollWidth;
    var half = setWidth;
    var guard = 0;
    while (half < row.clientWidth && guard++ < 10) { addSet(); half += setWidth; }
    var copies = Math.round(half / setWidth);
    for (var i = 0; i < copies; i++) addSet();
    track.style.setProperty('--marquee-duration', (half / SPEED) + 's');
  }

  function buildAll() { rows.forEach(build); }

  if (rows.length) {
    var start = function () { buildAll(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else start();
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(buildAll, 200); });
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', buildAll);
  }
})();
