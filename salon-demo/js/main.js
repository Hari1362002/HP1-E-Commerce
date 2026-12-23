/* Aura Beauty Studio — site behaviour.
   Everything here is progressive enhancement: the page is complete and
   readable with this file blocked. Nothing is ever sent anywhere. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile nav ----------
     A disclosure menu has to close on every exit a person expects: the
     burger, a link, a tap outside, Escape, back/forward, and growing past
     the breakpoint where the panel no longer exists. */
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');

  if (burger && nav) {
    var isOpen = function () {
      return nav.classList.contains('is-open');
    };

    var setNav = function (open) {
      if (open === isOpen()) return;
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.documentElement.classList.toggle('is-nav-open', open);
    };

    var close = function (returnFocus) {
      if (!isOpen()) return;
      setNav(false);
      if (returnFocus) burger.focus();
    };

    burger.addEventListener('click', function () {
      setNav(!isOpen());
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) close(false);
    });

    // pointerdown, not click: on iOS a click on a non-interactive element
    // does not reliably reach a document-level listener.
    document.addEventListener('pointerdown', function (e) {
      if (!isOpen()) return;
      if (nav.contains(e.target) || burger.contains(e.target)) return;
      close(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close(true);
    });

    // Resizing past the breakpoint reveals the desktop nav; leaving
    // is-nav-open set there would scroll-lock a page with no visible way to
    // unlock it. Test the burger's own computed display so this check can
    // never drift from the stylesheet's breakpoint.
    var closeIfDesktop = function () {
      if (isOpen() && getComputedStyle(burger).display === 'none') close(false);
    };

    var resizeTimer;
    var scheduleCheck = function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(closeIfDesktop, 120);
    };

    if (window.ResizeObserver) {
      new ResizeObserver(scheduleCheck).observe(document.documentElement);
    }
    window.addEventListener('resize', scheduleCheck);
    window.addEventListener('orientationchange', scheduleCheck);
    window.addEventListener('pageshow', function () { close(false); });
  }

  /* ---------- header background on scroll ---------- */
  var head = document.querySelector('.head');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-stuck', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- reveal on scroll ---------- */
  var revealables = document.querySelectorAll('.reveal');
  if (revealables.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px' });
      revealables.forEach(function (el) { io.observe(el); });

      // Safety net: if the observer never fires, show everything rather
      // than leave the page blank.
      window.setTimeout(function () {
        revealables.forEach(function (el) { el.classList.add('is-in'); });
      }, 4000);
    } else {
      revealables.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* ---------- animated counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var run = function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var suffix = el.getAttribute('data-suffix') || '';
      if (reduced) { el.textContent = target.toLocaleString('en-IN') + suffix; return; }

      var started = null;
      var dur = 1400;
      var step = function (now) {
        if (!started) started = now;
        var p = Math.min((now - started) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { run(entry.target); co.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { co.observe(el); });
  }

  /* ---------- marquee ----------
     The row is duplicated in the markup so the -50% keyframe loops
     seamlessly. Pause on hover, stand still under reduced motion. */
  var ticker = document.querySelector('.ticker__row');
  if (ticker) {
    if (reduced) {
      ticker.style.animation = 'none';
    } else {
      ticker.parentElement.addEventListener('mouseenter', function () {
        ticker.style.animationPlayState = 'paused';
      });
      ticker.parentElement.addEventListener('mouseleave', function () {
        ticker.style.animationPlayState = 'running';
      });
    }
  }

  /* ---------- service category filter ----------
     Every service is already in the markup; this only hides rows. */
  var filterBar = document.querySelector('[data-filters]');
  if (filterBar) {
    var items = document.querySelectorAll(filterBar.getAttribute('data-filters') + ' [data-cat]');
    var empty = document.querySelector('[data-empty]');
    var tally = document.querySelector('[data-tally]');

    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-filter]');
      if (!btn) return;

      var val = btn.getAttribute('data-filter');
      filterBar.querySelectorAll('button').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });

      var shown = 0;
      items.forEach(function (item) {
        var match = val === 'all' || item.getAttribute('data-cat') === val;
        item.hidden = !match;
        if (match) shown++;
      });

      if (empty) empty.hidden = shown !== 0;
      if (tally) {
        tally.textContent = shown + (shown === 1 ? ' service' : ' services') +
          (val === 'all' ? ' on the price list' : ' under ' + btn.textContent.trim().toLowerCase());
      }
    });
  }

  /* ---------- book a named service ----------
     The buttons on the price list carry the service name. Clicking one
     selects it in the appointment form and sends you there, so nobody has
     to scroll back up to remember what it was called. */
  var serviceSelect = document.querySelector('[name="service"]');
  document.querySelectorAll('[data-book]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var want = btn.getAttribute('data-book');
      if (serviceSelect) {
        var hit = false;
        Array.prototype.forEach.call(serviceSelect.options, function (opt) {
          if (opt.value === want) { serviceSelect.value = want; hit = true; }
        });
        if (!hit) serviceSelect.selectedIndex = 0;
      }
      var form = document.getElementById('book');
      if (form) form.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ---------- demo-only actions ---------- */
  var notice = document.querySelector('[data-notice]');
  var noticeTimer;

  var sayDemo = function (text) {
    if (!notice) { window.alert('Demo form: nothing is sent'); return; }
    notice.textContent = text;
    notice.classList.add('is-on');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () { notice.classList.remove('is-on'); }, 5200);
  };

  document.querySelectorAll('[data-demo]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      sayDemo(el.getAttribute('data-demo') || 'Demo form: nothing is sent');
    });
  });

  /* ---------- appointment form (front-end demo, nothing is sent) ----------
     preventDefault on submit, no fetch, no action attribute, no storage. */
  document.querySelectorAll('[data-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var ok = form.querySelector('.form__ok');
      var nameField = form.querySelector('input[name="name"]');
      var service = form.querySelector('[name="service"]');
      var date = form.querySelector('[name="date"]');
      var first = ((nameField && nameField.value) || 'there').trim().split(' ')[0];
      var chosen = service && service.options[service.selectedIndex]
        ? service.options[service.selectedIndex].text
        : '';

      if (ok) {
        ok.textContent =
          'Demo form: nothing is sent. On a real site this would put ' + first +
          (chosen ? ' down for ' + chosen : ' down for an appointment') +
          (date && date.value ? ' on ' + date.value : '') +
          ' — and the studio would confirm the slot by phone.';
        ok.classList.add('is-on');
        ok.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      }
      form.reset();
    });
  });

  /* ---------- date floor ----------
     An appointment in the past helps nobody; today is the minimum. */
  document.querySelectorAll('input[type="date"]').forEach(function (el) {
    if (!el.min) el.min = new Date().toISOString().slice(0, 10);
  });

  /* ---------- current year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
