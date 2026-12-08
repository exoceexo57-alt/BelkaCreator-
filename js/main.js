(function () {
  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initIcons);
  } else {
    initIcons();
  }

  // Lucide CDN script is deferred; retry once it loads
  window.addEventListener("load", initIcons);

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    function syncBackToTop() {
      const show = window.scrollY > 420;
      backToTop.classList.toggle("is-visible", show);
    }

    window.addEventListener("scroll", syncBackToTop, { passive: true });
    syncBackToTop();

    backToTop.addEventListener("click", function () {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  // Smooth in-page anchors (if any)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    const id = anchor.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;

    anchor.addEventListener("click", function (event) {
      event.preventDefault();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  });
})();
