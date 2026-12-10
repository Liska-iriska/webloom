/* ==========================================================
   WEBLOOM — main script (vanilla JS, no dependencies)
   ========================================================== */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ---------- Header: glass bar after scroll + mobile menu ---------- */
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  const menu = document.getElementById("navMenu");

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
    burger.addEventListener("click", () => {
      const open = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    });

    menu.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) closeMenu();
    });
  }

  /* ---------- Smooth anchor scroll (#top, #about, ...) ---------- */
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const id = link.getAttribute("href");
    if (id.length < 2) return;

    e.preventDefault();
    closeMenu();

    if (id === "#top") {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    } else {
      const target = document.querySelector(id);
      if (target) {
        target.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    }
  });

  /* ---------- Modal (white box, black text) ---------- */
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="modal__box">
      <p class="modal__text" id="modalText"></p>
      <button class="btn btn--outline modal__close" type="button">Close</button>
    </div>
  `;
  document.body.appendChild(modal);

  const modalText = modal.querySelector("#modalText");
  const modalClose = modal.querySelector(".modal__close");
  let lastFocus = null;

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

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-modal]");
    if (btn) {
      closeMenu();
      openModal(btn.getAttribute("data-modal"));
    }
  });

  modalClose.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeMenu();
    }
  });

  /* ---------- FAQ accordion (smooth, top → bottom) ---------- */
  const acc = document.getElementById("acc");
  if (acc) {
    acc.addEventListener("click", (e) => {
      const q = e.target.closest(".acc__q");
      if (!q) return;

      const item = q.parentElement;
      const willOpen = !item.classList.contains("is-open");

      acc.querySelectorAll(".acc__item.is-open").forEach((it) => {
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
    const end = parseFloat(el.getAttribute("data-count"));
    if (reduceMotion) {
      el.textContent = end;
      return;
    }

    const start = performance.now();
    const dur = 1500;
    const run = (el._run || 0) + 1;
    el._run = run;

    function tick(now) {
      if (el._run !== run) return;
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased);
      if (p < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function resetCount(el) {
    el._run = (el._run || 0) + 1;
    el.textContent = "0";
  }

  document.querySelectorAll("[data-gauge]").forEach((g) => {
    g.style.setProperty("--v", g.getAttribute("data-gauge"));
  });

  const animated = document.querySelectorAll(".reveal");
  const meters = document.querySelectorAll(".gauge, .metric");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );

    animated.forEach((el) => {
      io.observe(el);
    });

    if (!reduceMotion) {
      meters.forEach((el) => {
        el.querySelectorAll("[data-count]").forEach(resetCount);
      });
    }

    const meterIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          const nums = el.querySelectorAll("[data-count]");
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

    meters.forEach((el) => {
      meterIo.observe(el);
    });
  } else {
    animated.forEach((el) => {
      el.classList.add("in");
    });
    meters.forEach((el) => {
      el.classList.add("in");
      el.querySelectorAll("[data-count]").forEach(countUp);
    });
  }

  /* ---------- Scroll effects: header + hero parallax ---------- */
  const heroImg = document.querySelector(".hero__img");
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    if (nav) nav.classList.toggle("is-scrolled", y > 60);
    if (heroImg && !reduceMotion && y < window.innerHeight * 1.2) {
      heroImg.style.transform = `translate3d(0,${(y * 0.18).toFixed(1)}px,0) scale(1.08)`;
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true },
  );

  onScroll();
})();
