/* ============================================================
   Lavanyagowri — Portfolio · interactions
   ============================================================ */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if (isTouch) document.body.classList.add('is-touch');

  var lerp = function (a, b, n) { return a + (b - a) * n; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* ---------------- loader ---------------- */
  (function loader() {
    var el = document.getElementById('loader');
    if (!el) return;
    var num = document.getElementById('loaderNum');
    var bar = el.querySelector('.loader__bar i');
    var start = performance.now();
    var dur = reduced ? 300 : 1500;
    var finished = false;

    function finish() {
      if (finished) return;
      finished = true;
      num.textContent = '100';
      bar.style.width = '100%';
      el.classList.add('is-done');
      document.body.classList.add('is-ready');
      setTimeout(function () { if (el.parentNode) el.remove(); }, 1100);
    }

    function tick(now) {
      if (finished) return;
      var p = clamp((now - start) / dur, 0, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var v = Math.round(eased * 100);
      num.textContent = v < 10 ? '0' + v : String(v);
      bar.style.width = (eased * 100) + '%';
      if (p < 1) { requestAnimationFrame(tick); return; }
      setTimeout(finish, 160);
    }
    requestAnimationFrame(tick);
    // rAF is throttled in background tabs — never leave the curtain stuck
    setTimeout(finish, reduced ? 600 : 3200);
  })();

  /* ---------------- split text ---------------- */
  (function split() {
    var nodes = document.querySelectorAll('[data-split]');
    Array.prototype.forEach.call(nodes, function (node) {
      var words = (node.textContent || '').trim().split(/\s+/);
      node.textContent = '';
      var i = 0;
      words.forEach(function (word, w) {
        var wrap = document.createElement('span');
        wrap.className = 'split-word';
        word.split('').forEach(function (ch) {
          var c = document.createElement('span');
          c.className = 'split-char';
          c.textContent = ch;
          c.style.transitionDelay = (i * 0.022) + 's';
          wrap.appendChild(c);
          i++;
        });
        node.appendChild(wrap);
        if (w < words.length - 1) node.appendChild(document.createTextNode(' '));
      });
    });
  })();

  /* ---------------- reveal on scroll ---------------- */
  (function reveal() {
    var targets = document.querySelectorAll('.r-up, .r-img, [data-split], .contact__word');
    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(targets, function (t) { t.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    Array.prototype.forEach.call(targets, function (t) { io.observe(t); });

    // anything already on the first screen reveals as the loader lifts
    setTimeout(function () {
      Array.prototype.forEach.call(targets, function (t) {
        if (t.classList.contains('is-in')) return;
        var r = t.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) { t.classList.add('is-in'); io.unobserve(t); }
      });
    }, reduced ? 60 : 1500);
  })();

  /* ---------------- number counters ---------------- */
  (function counters() {
    var nodes = document.querySelectorAll('[data-count]');
    if (!nodes.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);
        var target = parseInt(el.getAttribute('data-count'), 10) || 0;
        if (reduced) { el.textContent = target < 10 ? '0' + target : target; return; }
        var t0 = performance.now(), d = 900;
        (function run(now) {
          var p = clamp((now - t0) / d, 0, 1);
          var v = Math.round((1 - Math.pow(1 - p, 3)) * target);
          el.textContent = v < 10 ? '0' + v : String(v);
          if (p < 1) requestAnimationFrame(run);
        })(t0);
      });
    }, { threshold: 0.5 });
    Array.prototype.forEach.call(nodes, function (n) { io.observe(n); });
  })();

  /* ---------------- marquee ---------------- */
  var marquee = (function () {
    var track = document.getElementById('marqueeTrack');
    if (!track) return { update: function () {} };
    var set = track.querySelector('.marquee__set');
    var setW = 0, x = 0, speed = 0.55, boost = 0;

    function build() {
      while (track.children.length > 1) track.removeChild(track.lastChild);
      setW = set.getBoundingClientRect().width;
      if (!setW) return;
      var need = Math.ceil((window.innerWidth * 2) / setW) + 1;
      for (var i = 0; i < need; i++) track.appendChild(set.cloneNode(true));
    }
    build();
    window.addEventListener('resize', build);

    return {
      update: function (vel) {
        if (reduced || !setW) return;
        boost = lerp(boost, clamp(vel * 0.09, -9, 9), 0.08);
        x -= speed + boost;
        if (x <= -setW) x += setW;
        if (x > 0) x -= setW;
        track.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      }
    };
  })();

  /* ---------------- parallax ---------------- */
  var parallax = (function () {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-par]'));
    if (!items.length || reduced) return { update: function () {} };
    return {
      update: function () {
        var vh = window.innerHeight;
        items.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          var f = parseFloat(el.getAttribute('data-par')) || 0;
          var center = r.top + r.height / 2 - vh / 2;
          el.style.setProperty('--py', (center * f).toFixed(2) + 'px');
        });
      }
    };
  })();

  /* ---------------- nav + progress ---------------- */
  var chrome = (function () {
    var nav = document.getElementById('nav');
    var bar = document.getElementById('progressBar');
    var last = 0;
    return {
      update: function (y) {
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        if (bar) bar.style.width = (max > 0 ? clamp(y / max, 0, 1) * 100 : 0) + '%';
        if (nav) {
          nav.classList.toggle('is-stuck', y > 40);
          nav.classList.toggle('is-hidden', y > 400 && y > last + 4);
        }
        last = y;
      }
    };
  })();

  /* ---------------- master scroll loop ---------------- */
  (function loop() {
    var lastY = window.scrollY || 0, vel = 0;
    function frame() {
      var y = window.scrollY || 0;
      vel = y - lastY;
      lastY = y;
      chrome.update(y);
      parallax.update();
      marquee.update(vel);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  /* ---------------- custom cursor ---------------- */
  (function cursor() {
    if (isTouch || reduced) return;
    var root = document.querySelector('.cursor');
    if (!root) return;
    var dot = root.querySelector('.cursor__dot');
    var ring = root.querySelector('.cursor__ring');
    var label = root.querySelector('.cursor__label');
    var mx = window.innerWidth / 2, my = window.innerHeight / 2;
    var dx = mx, dy = my, rx = mx, ry = my;

    window.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });

    (function render() {
      dx = lerp(dx, mx, 0.6); dy = lerp(dy, my, 0.6);
      rx = lerp(rx, mx, 0.16); ry = lerp(ry, my, 0.16);
      dot.style.transform = 'translate(' + dx + 'px,' + dy + 'px) translate(-50%,-50%)';
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px) translate(-50%,-50%)';
      requestAnimationFrame(render);
    })();

    document.addEventListener('mouseover', function (e) {
      var big = e.target.closest('[data-cursor]');
      var link = e.target.closest('a,button');
      document.body.classList.toggle('cursor-hover', !!big);
      document.body.classList.toggle('cursor-link', !big && !!link);
      if (big) label.textContent = big.getAttribute('data-cursor');
    });
    document.addEventListener('mouseleave', function () {
      document.body.classList.remove('cursor-hover', 'cursor-link');
    });
  })();

  /* ---------------- magnetic ---------------- */
  (function magnetic() {
    if (isTouch || reduced) return;
    Array.prototype.forEach.call(document.querySelectorAll('[data-magnetic]'), function (el) {
      var raf = null, tx = 0, ty = 0, cx = 0, cy = 0;
      function render() {
        cx = lerp(cx, tx, 0.18); cy = lerp(cy, ty, 0.18);
        el.style.transform = 'translate(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px)';
        if (Math.abs(cx - tx) > 0.1 || Math.abs(cy - ty) > 0.1) { raf = requestAnimationFrame(render); }
        else { raf = null; el.style.transform = 'translate(' + tx + 'px,' + ty + 'px)'; }
      }
      function kick() { if (!raf) raf = requestAnimationFrame(render); }
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        tx = (e.clientX - (r.left + r.width / 2)) * 0.32;
        ty = (e.clientY - (r.top + r.height / 2)) * 0.42;
        kick();
      });
      el.addEventListener('mouseleave', function () { tx = 0; ty = 0; kick(); });
    });
  })();

  /* ---------------- smooth anchors ---------------- */
  (function anchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - (id === '#top' ? 0 : 70);
      window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
    });
  })();

  /* ---------------- case overlay ---------------- */
  (function cases() {
    var overlay = document.getElementById('case');
    var inner = document.getElementById('caseInner');
    var scroller = document.getElementById('caseScroll');
    var barTitle = document.getElementById('caseBarTitle');
    var closeBtn = document.getElementById('caseClose');
    if (!overlay || !inner) return;

    var savedY = 0, opener = null, open = false;

    function lock() {
      savedY = window.scrollY || 0;
      document.body.style.position = 'fixed';
      document.body.style.top = (-savedY) + 'px';
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
    }
    function unlock() {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      window.scrollTo(0, savedY);
    }

    function openCase(article, trigger) {
      var tpl = article.querySelector('.proj__case');
      if (!tpl) return;
      inner.innerHTML = '';
      inner.appendChild(tpl.content.cloneNode(true));
      var t = article.querySelector('.proj__title');
      var s = article.querySelector('.proj__sub');
      barTitle.textContent = (t ? t.textContent : '') + (s ? ' — ' + s.textContent : '');
      scroller.scrollTop = 0;
      lock();
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.classList.remove('cursor-hover', 'cursor-link');
      opener = trigger;
      open = true;
      setTimeout(function () { closeBtn.focus(); }, 500);
    }

    function closeCase() {
      if (!open) return;
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      unlock();
      open = false;
      if (opener) opener.focus({ preventScroll: true });
      setTimeout(function () { if (!open) inner.innerHTML = ''; }, 950);
    }

    Array.prototype.forEach.call(document.querySelectorAll('.proj'), function (article) {
      var trigger = article.querySelector('.proj__trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function () { openCase(article, trigger); });
    });

    closeBtn.addEventListener('click', closeCase);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCase(); });
  })();

  /* ---------------- year ---------------- */
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
