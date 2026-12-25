/* Oat & Ember — small shared behaviours for subpages, footer and home footer. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Current year in the footer.
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Smooth "Back to top" when motion is allowed.
  document.querySelectorAll('a[href="#top"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (reduce) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Monthly letter signup: opens the visitor's mail app with a ready message.
  document.querySelectorAll('form[data-signup]').forEach(function (form) {
    var input = form.querySelector('input[type="email"]');
    var msg = form.querySelector('[data-signup-msg]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!input || !input.checkValidity()) {
        if (input) input.reportValidity();
        return;
      }
      var email = input.value.trim();
      var subject = encodeURIComponent('Monthly letter signup');
      var body = encodeURIComponent('Hello Oat & Ember,\n\nPlease add this email to the monthly letter:\n' + email + '\n');
      if (msg) msg.textContent = 'Opening your mail app to finish signup...';
      window.location.href = 'mailto:hello@oatandember.com?subject=' + subject + '&body=' + body;
    });
  });

  // Product filters.
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-tags]'));
  if (filterBtns.length && cards.length) {
    var count = document.querySelector('[data-count]');
    var apply = function (f, push) {
      var shown = 0;
      cards.forEach(function (card) {
        var tags = (card.getAttribute('data-tags') || '').split(/\s+/);
        var show = f === 'all' || tags.indexOf(f) !== -1;
        card.hidden = !show;
        if (show) shown++;
      });
      filterBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-filter') === f ? 'true' : 'false');
      });
      if (count) count.textContent = shown + (shown === 1 ? ' coffee' : ' coffees');
      if (push && window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        if (f === 'all') url.searchParams.delete('filter');
        else url.searchParams.set('filter', f);
        try { window.history.replaceState(null, '', url.pathname + (url.search || '') + (url.hash || '')); } catch (err) {}
      }
    };
    filterBtns.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-filter'), true); });
    });
    var initial = new URLSearchParams(window.location.search).get('filter');
    var valid = initial && filterBtns.some(function (b) { return b.getAttribute('data-filter') === initial; });
    apply(valid ? initial : 'all', false);
  }

  // Gentle reveal on scroll. Content is always visible without JS or with reduced motion.
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reveals.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            obs.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }
})();
