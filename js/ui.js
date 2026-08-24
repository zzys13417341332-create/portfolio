/* UI helpers: reveal, count-up, nav scroll state, escape, marquee */
(function () {
  "use strict";

  window.UI = {
    esc: function (s) {
      return String(s == null ? "" : s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    },

    /* scroll reveal via IntersectionObserver */
    initReveal: function (root) {
      var els = (root || document).querySelectorAll(".reveal:not(.in)");
      if (!("IntersectionObserver" in window)) {
        els.forEach(function (el) { el.classList.add("in"); });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      els.forEach(function (el) { io.observe(el); });
    },

    /* animated number count-up */
    initCountUp: function (root) {
      var els = (root || document).querySelectorAll("[data-count]");
      if (!els.length) return;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target;
          io.unobserve(el);
          var target = parseFloat(el.getAttribute("data-count"));
          var dur = 1100;
          var t0 = null;
          function frame(ts) {
            if (!t0) t0 = ts;
            var p = Math.min((ts - t0) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased).toLocaleString();
            if (p < 1) requestAnimationFrame(frame);
            else el.textContent = Math.round(target).toLocaleString();
          }
          requestAnimationFrame(frame);
        });
      }, { threshold: 0.4 });
      els.forEach(function (el) { io.observe(el); });
    },

    /* nav scrolled state + active link on scroll (home anchors) */
    initNavState: function () {
      var nav = document.querySelector(".nav");
      var onScroll = function () {
        if (nav) nav.classList.toggle("scrolled", window.scrollY > 10);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    },

    /* duplicate marquee content so it loops seamlessly */
    setupMarquee: function () {
      var tracks = document.querySelectorAll(".marquee-track");
      tracks.forEach(function (t) {
        if (t.getAttribute("data-ready")) return;
        t.innerHTML += t.innerHTML;
        t.setAttribute("data-ready", "1");
      });
    },

    /* hamburger menu */
    initBurger: function () {
      var burger = document.getElementById("burger");
      var menu = document.getElementById("mobileMenu");
      if (!burger || !menu) return;
      burger.addEventListener("click", function () {
        var open = menu.classList.toggle("open");
        burger.classList.toggle("open", open);
        document.body.style.overflow = open ? "hidden" : "";
      });
      menu.addEventListener("click", function (e) {
        if (e.target.closest("a")) {
          menu.classList.remove("open");
          burger.classList.remove("open");
          document.body.style.overflow = "";
        }
      });
    }
  };
})();
