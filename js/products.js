/* ==========================================================
   WEBLOOM — /products: фільтри, сортування, кількість у ряд
   (vanilla JS; header, FAQ, модалки — у main.js)
   ========================================================== */
(() => {
  "use strict";

  const grid = document.getElementById("grid");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll(".pcard"));
  const filters = document.getElementById("filters");
  const count = document.getElementById("count");
  const loadMoreBtn =
    document.querySelector("[data-load-more]") ||
    document.getElementById("loadMore") ||
    document.querySelector(".pshop__more .btn");

  const TOTAL_LABEL = "12 products";
  const MOBILE_STEP_1 = 3;
  const MOBILE_STEP_2 = 4;

  const mqMobile = window.matchMedia("(min-width: 390px)");
  const mqTablet = window.matchMedia("(min-width: 768px)");
  const mqDesktop = window.matchMedia("(min-width: 1440px)");

  const state = {
    filter: "all",
    sort: "featured",
    cols: 1,
    mobileLimit: MOBILE_STEP_1,
  };

  function isMobile() {
    return !mqTablet.matches;
  }

  function getMobileStep() {
    return isMobile() && state.cols === 2 ? MOBILE_STEP_2 : MOBILE_STEP_1;
  }

  /* ---------- Фільтр + мобільний ліміт (3 при 1 в ряд, 4 при 2 в ряд) ---------- */
  function applyFilter() {
    const matched = cards.filter((card) => {
      const cats = (card.getAttribute("data-cat") || "").split(" ");
      return state.filter === "all" || cats.includes(state.filter);
    });

    const limit = isMobile() ? state.mobileLimit : matched.length;
    let shownCount = 0;

    cards.forEach((card) => {
      const isMatch = matched.includes(card);
      if (!isMatch) {
        card.hidden = true;
        return;
      }

      const show = shownCount < limit;
      card.hidden = !show;
      if (show) shownCount++;
    });

    if (count) {
      count.textContent =
        state.filter === "all"
          ? TOTAL_LABEL
          : `${matched.length} ${matched.length === 1 ? "product" : "products"}`;
    }

    if (loadMoreBtn) {
      const hasMore = isMobile() && shownCount < matched.length;
      loadMoreBtn.hidden = !hasMore;
      const moreWrap = loadMoreBtn.closest(".pshop__more");
      if (moreWrap) {
        moreWrap.hidden = !hasMore;
      }
    }
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      state.mobileLimit += getMobileStep();
      applyFilter();
    });
  }

  if (filters) {
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;

      state.filter = btn.getAttribute("data-filter");
      state.mobileLimit = getMobileStep();

      filters.querySelectorAll("[data-filter]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });

      applyFilter();
    });
  }

  /* ---------- Сортування (власний dropdown) ---------- */
  const sortBtn = document.getElementById("sortBtn");
  const sortList = document.getElementById("sortList");
  const sortValue = document.getElementById("sortValue");

  function setSortOpen(open) {
    if (!sortBtn || !sortList) return;
    sortList.classList.toggle("is-open", open);
    sortBtn.setAttribute("aria-expanded", String(open));
  }

  function applySort() {
    const sorted = [...cards].sort((a, b) => {
      const pa = parseFloat(a.getAttribute("data-price"));
      const pb = parseFloat(b.getAttribute("data-price"));
      const oa = Number(a.getAttribute("data-order"));
      const ob = Number(b.getAttribute("data-order"));

      if (state.sort === "price-asc") return pa - pb || oa - ob;
      if (state.sort === "price-desc") return pb - pa || oa - ob;
      if (state.sort === "name") {
        return (
          a
            .getAttribute("data-name")
            .localeCompare(b.getAttribute("data-name")) || oa - ob
        );
      }
      return oa - ob;
    });

    sorted.forEach((card) => {
      grid.appendChild(card);
    });

    applyFilter();
  }

  if (sortBtn && sortList && sortValue) {
    sortBtn.addEventListener("click", () => {
      setSortOpen(!sortList.classList.contains("is-open"));
    });

    sortList.addEventListener("click", (e) => {
      const opt = e.target.closest("[data-sort]");
      if (!opt) return;

      state.sort = opt.getAttribute("data-sort");
      sortList.querySelectorAll("[data-sort]").forEach((o) => {
        o.setAttribute("aria-selected", String(o === opt));
      });

      sortValue.textContent = opt.textContent;
      setSortOpen(false);
      applySort();
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#sort")) setSortOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setSortOpen(false);
    });
  }

  /* ---------- Кількість карток у ряд (mobile first: 320+ / 390+ / 768+ / 1440+) ----------
     < 768px (включно 320px+ і 390px+): 1 або 2 (за замовч. 1 -> 3 картки; при 2 в ряд -> 4 картки)
     768px .. 1439px                   : 2 або 3 (за замовч. 3)
     1440px+                           : 3 або 4 (за замовч. 4) */
  const viewBtns = document.querySelectorAll(".pview__btn");

  function allowed() {
    if (mqDesktop.matches) return { def: 4, list: [3, 4] };
    if (mqTablet.matches) return { def: 3, list: [2, 3] };
    if (mqMobile.matches) return { def: 1, list: [1, 2] };
    return { def: 1, list: [1, 2] };
  }

  function setCols(n, syncLimit = true) {
    const cfg = allowed();
    let cols = Number(n);
    if (!cfg.list.includes(cols)) cols = cfg.def;

    const prevCols = state.cols;
    state.cols = cols;

    grid.style.setProperty("--cols", cols);
    grid.setAttribute("data-cols", cols);

    viewBtns.forEach((b) => {
      const isSelected = Number(b.getAttribute("data-cols")) === cols;
      b.setAttribute("aria-pressed", String(isSelected));
      b.classList.toggle("is-active", isSelected);
    });

    if (syncLimit && isMobile() && prevCols !== cols) {
      state.mobileLimit = getMobileStep();
      applyFilter();
    }
  }

  viewBtns.forEach((b) => {
    b.addEventListener("click", () => {
      setCols(b.getAttribute("data-cols"), true);
    });
  });

  function handleBreakpointChange() {
    const defCols = allowed().def;
    state.cols = defCols;
    state.mobileLimit = defCols === 2 ? MOBILE_STEP_2 : MOBILE_STEP_1;
    setCols(defCols, false);
    applyFilter();
  }

  [mqMobile, mqTablet, mqDesktop].forEach((mq) => {
    mq.addEventListener("change", handleBreakpointChange);
  });

  const initialCols = allowed().def;
  state.cols = initialCols;
  state.mobileLimit = initialCols === 2 ? MOBILE_STEP_2 : MOBILE_STEP_1;
  setCols(initialCols, false);
  applyFilter();
})();
