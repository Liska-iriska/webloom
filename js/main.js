/* ==========================================================
   WEBLOOM — main script (vanilla JS, no dependencies)
   ========================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ---------- Header: glass bar after scroll + mobile menu ---------- */
  var nav = document.getElementById("nav");
  var burger = document.getElementById("burger");
  var menu = document.getElementById("navMenu");

  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("is-open");
    if (burger) {
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Open menu");
    }
    document.body.style.overflow = "";
  }

  if (burger && menu) {
    burger.addEventListener("click", function () {
      var open = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a, button")) closeMenu();
    });
  }

  /* ---------- Smooth anchor scroll (#top, #about, ...) ---------- */
  document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;
    var id = link.getAttribute("href");
    if (id.length < 2) return;
    e.preventDefault();
    closeMenu();
    if (id === "#top") {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    } else {
      var target = document.querySelector(id);
      if (target)
        target.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
    }
  });

  /* ---------- Modal (white box, black text) ---------- */
  var modal = document.createElement("div");
  modal.className = "modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML =
    '<div class="modal__box">' +
    '<p class="modal__text" id="modalText"></p>' +
    '<button class="btn btn--outline modal__close" type="button">Close</button>' +
    "</div>";
  document.body.appendChild(modal);

  var modalText = modal.querySelector("#modalText");
  var modalClose = modal.querySelector(".modal__close");
  var lastFocus = null;

  function openModal(text) {
    lastFocus = document.activeElement;
    modalText.textContent = text;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    modalClose.focus();
  }
  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-modal]");
    if (btn) {
      closeMenu();
      openModal(btn.getAttribute("data-modal"));
    }
  });
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeModal();
      closeMenu();
    }
  });

  /* ---------- FAQ accordion (smooth, top → bottom) ---------- */
  var acc = document.getElementById("acc");
  if (acc) {
    acc.addEventListener("click", function (e) {
      var q = e.target.closest(".acc__q");
      if (!q) return;
      var item = q.parentElement;
      var willOpen = !item.classList.contains("is-open");
      acc.querySelectorAll(".acc__item.is-open").forEach(function (it) {
        it.classList.remove("is-open");
        it.querySelector(".acc__q").setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("is-open");
        q.setAttribute("aria-expanded", "true");
      }
    });
  }

  /* ---------- Reveal on scroll + gauges + counters ---------- */
  function countUp(el) {
    var end = parseFloat(el.getAttribute("data-count"));
    if (reduceMotion) {
      el.textContent = end;
      return;
    }
    var start = performance.now(),
      dur = 1500;
    var run = (el._run = (el._run || 0) + 1);
    (function tick(now) {
      if (el._run !== run) return;
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased);
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }

  function resetCount(el) {
    el._run = (el._run || 0) + 1;
    el.textContent = "0";
  }

  document.querySelectorAll("[data-gauge]").forEach(function (g) {
    g.style.setProperty("--v", g.getAttribute("data-gauge"));
  });

  var animated = document.querySelectorAll(".reveal");
  var meters = document.querySelectorAll(".gauge, .metric");

  if ("IntersectionObserver" in window) {
    // Поява блоків — один раз
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    animated.forEach(function (el) {
      io.observe(el);
    });

    if (!reduceMotion) {
      meters.forEach(function (el) {
        el.querySelectorAll("[data-count]").forEach(resetCount);
      });
    }
    var meterIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var el = entry.target;
          var nums = el.querySelectorAll("[data-count]");
          if (entry.isIntersecting) {
            el.classList.add("in");
            nums.forEach(countUp);
          } else {
            el.classList.remove("in");
            if (!reduceMotion) nums.forEach(resetCount);
          }
        });
      },
      { threshold: 0.6 },
    );
    meters.forEach(function (el) {
      meterIo.observe(el);
    });
  } else {
    animated.forEach(function (el) {
      el.classList.add("in");
    });
    meters.forEach(function (el) {
      el.classList.add("in");
      el.querySelectorAll("[data-count]").forEach(countUp);
    });
  }

  /* ---------- Scroll effects: header + hero parallax ---------- */
  var heroImg = document.querySelector(".hero__img");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    if (nav) nav.classList.toggle("is-scrolled", y > 60);
    if (heroImg && !reduceMotion && y < window.innerHeight * 1.2) {
      heroImg.style.transform =
        "translate3d(0," + (y * 0.18).toFixed(1) + "px,0) scale(1.08)";
    }
    ticking = false;
  }
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true },
  );
  onScroll();
})();
