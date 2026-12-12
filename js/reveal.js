/* Gentle reveal on scroll.
   Sections below the fold fade up once as they come into view.
   Anything already on screen is never hidden, the homepage hero is
   skipped, and nothing moves for people who prefer reduced motion. */
(function () {
  if (!('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var selector =
    '.v2-meet-grid > *, .v2-reads, .course-grid > *, .boxes .hcards, .v2-offer-grid > *, .letter-inner, ' +
    '.book-row-inner > *, .article-list, .about-grid > *, .who-grid > *, .inc-list, .offer-grid > *, ' +
    '.lp-cta .container, .lp-body .container, .coach-story .container, .lp-split > *, .af-layout > *, .articles-subscribe .container';

  var fired = false;
  var hidden = [];
  var observer = new IntersectionObserver(function (entries) {
    fired = true;
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  /* safety: if the observer never runs, show everything */
  setTimeout(function () {
    if (!fired) hidden.forEach(function (el) { el.classList.add('is-in'); });
  }, 2500);

  document.querySelectorAll(selector).forEach(function (el) {
    if (el.closest('.hero')) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    hidden.push(el);
    var i = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty('--v2-delay', (Math.min(i, 3) * 0.12) + 's');
    el.classList.add('v2-reveal');
    observer.observe(el);
  });
})();
