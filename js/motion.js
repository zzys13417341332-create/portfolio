/* =========================================================
   Motion layer (GSAP + ScrollTrigger)
   Restrained, editorial, honors prefers-reduced-motion.
   ========================================================= */
(function () {
  "use strict";
  if (typeof gsap === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  function init() {
    var mm = gsap.matchMedia();
    mm.add(
      {
        reduce: "(prefers-reduced-motion: reduce)",
        desktop: "(min-width: 901px)"
      },
      function (ctx) {
        var reduce = ctx.conditions.reduce;

        /* reduced motion: everything visible, no animation */
        if (reduce) {
          gsap.set(".reveal", { autoAlpha: 1, y: 0 });
          return;
        }

        /* --- hero entrance (storytelling sequence) --- */
        var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-title .line span", { yPercent: 110, duration: 1, stagger: 0.12 })
          .from(".hero-title-en", { autoAlpha: 0, y: 18, duration: 0.6 }, "-=0.55")
          .from(".hero-role span", { autoAlpha: 0, y: 10, duration: 0.4, stagger: 0.05 }, "-=0.4")
          .from(".hero-meta", { autoAlpha: 0, duration: 0.45 }, "-=0.2")
          .from(".hero-right", { autoAlpha: 0, y: 26, duration: 0.8 }, "-=0.45")
          .fromTo(".hero-collage .collage-tape", { autoAlpha: 0, scaleX: 0.2 }, { autoAlpha: 1, scaleX: 1, duration: 0.5, ease: "power3.out" }, "-=0.45")
          .fromTo(".hero-collage .sticker-star", { scale: 0, rotation: -34, autoAlpha: 0 }, { scale: 1, rotation: 12, autoAlpha: 1, duration: 0.6, ease: "back.out(2.2)" }, "-=0.35")
          .fromTo(".hero-collage .sticker-round", { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.55, ease: "back.out(2)" }, "-=0.35")
          .fromTo(".hero-collage .paper-note", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.3")
          .fromTo(".hero-collage .folder-tab", { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" }, "-=0.2");

        /* --- scroll reveals (hierarchy on entry) --- */
        gsap.utils.toArray(".reveal").forEach(function (el) {
          if (el.closest(".hero")) return;           /* handled by entrance timeline */
          if (el.offsetParent === null) return;       /* hidden (e.g. filtered gallery) -> IO fallback */
          el.style.transition = "none";
          gsap.fromTo(el,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 87%", once: true }
            }
          );
        });

        /* --- section titles: editorial mask reveal --- */
        gsap.utils.toArray(".section-title").forEach(function (el) {
          el.style.transition = "none";
          gsap.fromTo(el,
            { clipPath: "inset(0% 0% 100% 0%)", yPercent: 12, rotation: -1.4 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              yPercent: 0,
              rotation: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true }
            }
          );
        });

        /* --- collage stickers: pop in with a little overshoot --- */
        gsap.utils.toArray(".sticker-round, .sticker-star, .paper-note, .polaroid").forEach(function (el) {
          if (el.closest(".hero")) return;      /* hero handles its own entrance */
          if (el.offsetParent === null) return;
          var rot = parseFloat(gsap.getProperty(el, "rotation")) || 0;
          var targetOp = parseFloat(gsap.getProperty(el, "opacity"));
          if (isNaN(targetOp)) targetOp = 1;
          gsap.fromTo(el,
            { opacity: 0, scale: 0.55, y: 18, rotation: rot - 11 },
            {
              opacity: targetOp,
              scale: 1,
              y: 0,
              rotation: rot,
              duration: 0.75,
              ease: "back.out(1.8)",
              scrollTrigger: { trigger: el, start: "top 93%", once: true }
            }
          );
        });

        /* --- kickers: slide in --- */
        gsap.utils.toArray(".kicker").forEach(function (el) {
          el.style.transition = "none";
          gsap.fromTo(el,
            { autoAlpha: 0, x: -14 },
            {
              autoAlpha: 1,
              x: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true }
            }
          );
        });

        /* --- work images: gentle settle from slight zoom --- */
        gsap.utils.toArray(".ai-gallery-item img, .work-module .imgs img").forEach(function (img) {
          gsap.fromTo(img,
            { scale: 1.05 },
            {
              scale: 1,
              duration: 1.1,
              ease: "power2.out",
              scrollTrigger: { trigger: img, start: "top 92%", once: true }
            }
          );
        });

        /* --- visual gallery: subtle parallax drift (desktop only) --- */
        if (ctx.conditions.desktop) {
          gsap.utils.toArray("#visual .tile img").forEach(function (img) {
            gsap.fromTo(img,
              { yPercent: 4 },
              {
                yPercent: -4,
                ease: "none",
                scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: 0.6 }
              }
            );
          });
        }

        /* --- hero image: subtle parallax (restrained) --- */
        gsap.to(".hero-right .collage-main", {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
        });

        /* --- paper notes: gentle drift while scrolling (desktop) --- */
        if (ctx.conditions.desktop) {
          gsap.utils.toArray(".paper-note").forEach(function (el) {
            gsap.to(el, {
              yPercent: -10,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 }
            });
          });

          /* --- hero portrait: light pointer tilt --- */
          var heroCol = document.querySelector(".hero-collage");
          var heroMain = heroCol ? heroCol.querySelector(".collage-main") : null;
          if (heroCol && heroMain) {
            gsap.set(heroMain, { transformPerspective: 900 });
            var tiltX = gsap.quickTo(heroMain, "rotationX", { duration: 0.6, ease: "power3.out" });
            var tiltY = gsap.quickTo(heroMain, "rotationY", { duration: 0.6, ease: "power3.out" });
            heroCol.addEventListener("mousemove", function (e) {
              var r = heroCol.getBoundingClientRect();
              var nx = (e.clientX - r.left) / r.width - 0.5;
              var ny = (e.clientY - r.top) / r.height - 0.5;
              tiltX(-ny * 7);
              tiltY(nx * 9);
            });
            heroCol.addEventListener("mouseleave", function () {
              tiltX(0);
              tiltY(0);
            });
          }
        }

      }
    );

    /* recalc positions after images/probes swap in */
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
    setTimeout(function () { ScrollTrigger.refresh(); }, 1200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
