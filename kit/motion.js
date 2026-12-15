/* Domora scroll interactions: GSAP ScrollTrigger. Separate from kit.js's
   IntersectionObserver fade-ups — this file owns the three things that need
   real scroll-scrubbing: hero parallax, property-photo focus, and the
   count-up stats. Skipped entirely under prefers-reduced-motion. */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  /* hero: the photo drifts slower than the page for a sense of depth */
  var heroImg = document.querySelector('.hero-photo img');
  if (heroImg) {
    gsap.to(heroImg, {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
  }

  /* property-type photos settle into focus as each card arrives */
  gsap.utils.toArray('.ptype-grid img').forEach(function (img) {
    gsap.fromTo(img, { scale: 1.12 }, {
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger: img, start: 'top bottom', end: 'top 55%', scrub: true }
    });
  });

  /* stat strip counts up once, the first time each number is reached */
  document.querySelectorAll('.pull-stat strong, .chip strong').forEach(function (el) {
    var m = el.textContent.match(/^(\d+)(.*)$/);
    if (!m) return;
    var target = parseInt(m[1], 10), suffix = m[2], obj = { n: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: function () {
        gsap.to(obj, {
          n: target,
          duration: 1.4,
          ease: 'power2.out',
          onUpdate: function () { el.textContent = Math.round(obj.n) + suffix; }
        });
      }
    });
  });
})();
