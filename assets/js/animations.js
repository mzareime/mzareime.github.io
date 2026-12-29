/* ============================================================
   REVEAL-ON-SCROLL ANIMATIONS
   Marks elements that are BELOW the current viewport with
   .pending-reveal (hidden state, see animations.css). When the
   user scrolls and an element enters the viewport, the observer
   removes .pending-reveal → the CSS transition plays.

   Elements already in or above the viewport are NOT touched —
   they render visible from the first paint, so no flicker happens
   on page load / refresh / scroll restoration.

   FALLBACKS:
   - No IntersectionObserver support → return without touching
     anything (everything stays visible).
   - prefers-reduced-motion → return (everything stays visible,
     CSS also disables transitions).

   USAGE:
   - Add class="reveal" to any element you want animated.
   - main.js calls window.initAnimations() on boot.
   ============================================================ */
   (function () {

    window.initAnimations = function initAnimations() {
  
      const elements = document.querySelectorAll(".reveal");
      if (elements.length === 0) return;
  
      /* ----------------------------------------------------------
         Bail out for browsers without IntersectionObserver.
         Without this API we cannot detect scroll-into-view, so
         simply leave every element visible.
         ---------------------------------------------------------- */
      if (!("IntersectionObserver" in window)) return;
  
      /* ----------------------------------------------------------
         Bail out for users who prefer reduced motion.
         The CSS also forces visibility, but skipping the observer
         avoids wasted work and prevents any pending-reveal class
         from being applied in the first place.
         ---------------------------------------------------------- */
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  
      /* ----------------------------------------------------------
         OBSERVER: when an element enters the viewport, remove its
         .pending-reveal class → transition animates it into place.
         Each element is unobserved after its first reveal.
         ---------------------------------------------------------- */
      const observer = new IntersectionObserver(
        (entries, currentObserver) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove("pending-reveal");
              currentObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
  
      /* ----------------------------------------------------------
         Mark only elements strictly BELOW the viewport as pending.
         Everything in or above the viewport stays visible.
  
         getBoundingClientRect() gives position relative to the
         current viewport (respects scroll position). An element is
         "below viewport" when its top edge is at or past the
         viewport's bottom edge.
         ---------------------------------------------------------- */
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;
  
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const isBelowViewport = rect.top >= viewportHeight;
  
        if (isBelowViewport) {
          element.classList.add("pending-reveal");
          observer.observe(element);
        }
      });
  
    };
  
  })();