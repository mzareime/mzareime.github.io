/* ============================================================
   REVEAL-ON-SCROLL ANIMATIONS
   Adds the .is-visible class to every .reveal element when it
   enters the viewport. The visual transition is defined in
   assets/css/animations.css.

   FALLBACK:
   If IntersectionObserver is not supported (very old browsers),
   all .reveal elements are made visible immediately — content
   is never hidden.

   USAGE:
   - Add class="reveal" to any element you want animated.
   - No further setup needed; main.js calls window.initAnimations().
   ============================================================ */
   (function () {

    window.initAnimations = function initAnimations() {
      const elements = document.querySelectorAll(".reveal");
  
      if (elements.length === 0) return;
  
      /* ----------------------------------------------------------
         FALLBACK: browser does not support IntersectionObserver
         Make every element visible right away.
         ---------------------------------------------------------- */
      if (!("IntersectionObserver" in window)) {
        elements.forEach((element) => element.classList.add("is-visible"));
        return;
      }
  
      /* ----------------------------------------------------------
         OBSERVER: reveal elements as they enter the viewport
         threshold: 0.12 → fires when 12% of the element is visible.
         Once revealed, the element is unobserved (fires once).
         ---------------------------------------------------------- */
      const observer = new IntersectionObserver(
        (entries, currentObserver) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              currentObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
  
      elements.forEach((element) => observer.observe(element));
    };
  
  })();