
(function () {
  "use strict";

  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  window.cxPulse = function (el) {
    if (!el || reduce) return;
    el.classList.remove("pulse");
    void el.offsetWidth; // restart the animation
    el.classList.add("pulse");
  };

  if (reduce) return;

  document.addEventListener("DOMContentLoaded", function () {
   
    var targets = document.querySelectorAll(
      ".hero-content > *, .hero-card, .section-title, .feature-grid > *, .tech-grid > *, " +
      ".architecture > *, .feature-list-item, .faq-container details, .project-card"
    );

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });

      targets.forEach(function (el) {
        var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.style.setProperty("--d", Math.min(idx, 6) * 70 + "ms");
        el.classList.add("reveal");
        io.observe(el);
      });
    }

    if (!("MutationObserver" in window)) return;

    
    var pulseObs = new MutationObserver(function (list) {
      list.forEach(function (m) {
        var el = m.target.nodeType === 3 ? m.target.parentNode : m.target;
        window.cxPulse(el);
      });
    });
    document.querySelectorAll(".calc-stat strong, #resultText, #currencyResultText, #exchangeRateText, .preview-value")
      .forEach(function (el) { pulseObs.observe(el, { childList: true, characterData: true, subtree: true }); });

    
    ["totalConversions", "unitConversions", "currencyConversions", "totalFavorites"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var busy = false;
      var obs = new MutationObserver(function () {
        if (busy) return;
        var target = parseInt(el.textContent, 10);
        if (isNaN(target) || target < 2) return;
        busy = true;
        var start = performance.now(), dur = 700;
        (function step(t) {
          var p = Math.min((t - start) / dur, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) { requestAnimationFrame(step); return; }
          el.textContent = String(target);
          obs.takeRecords(); // ignore the changes we just made ourselves
          busy = false;
        })(start);
      });
      obs.observe(el, { childList: true, characterData: true, subtree: true });
    });
  });
})();
