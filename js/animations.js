(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = document.querySelectorAll(".reveal");

  if (!items.length) return;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  // Auto-stagger siblings inside common grids for a senior cascade feel
  document.querySelectorAll(".teaser-grid, .skills-grid, .services-grid, .projects-grid").forEach(function (grid) {
    const children = grid.querySelectorAll(":scope > .reveal");
    children.forEach(function (child, index) {
      if (child.className.indexOf("reveal-delay-") !== -1) return;
      const step = Math.min(index, 4);
      if (step > 0) child.classList.add("reveal-delay-" + step);
    });
  });

  const observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  items.forEach(function (el) {
    observer.observe(el);
  });
})();
