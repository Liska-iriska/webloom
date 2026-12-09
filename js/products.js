/* ==========================================================
   WEBLOOM — /products: фільтри, сортування, кількість у ряд
   (vanilla JS; header, FAQ, модалки — у main.js)
   ========================================================== */
(function () {
  "use strict";

  var grid = document.getElementById("grid");
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll(".pcard"));
  var filters = document.getElementById("filters");
  var count = document.getElementById("count");
  var TOTAL_LABEL = "12 products";

  var state = { filter: "all", sort: "featured" };

  /* ---------- Фільтр за категорією ---------- */
  function applyFilter() {
    var visible = 0;
    cards.forEach(function (card) {
      var cats = (card.getAttribute("data-cat") || "").split(" ");
      var show = state.filter === "all" || cats.indexOf(state.filter) !== -1;
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent =
      state.filter === "all"
        ? TOTAL_LABEL
        : visible + (visible === 1 ? " product" : " products");
  }

  if (filters) {
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      state.filter = btn.getAttribute("data-filter");
      filters.querySelectorAll("[data-filter]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      applyFilter();
    });
  }

  /* ---------- Сортування (власний dropdown) ---------- */
  var sortBtn = document.getElementById("sortBtn");
  var sortList = document.getElementById("sortList");
  var sortValue = document.getElementById("sortValue");

  function setSortOpen(open) {
    sortList.classList.toggle("is-open", open);
    sortBtn.setAttribute("aria-expanded", String(open));
  }

  function applySort() {
    var sorted = cards.slice().sort(function (a, b) {
      var pa = parseFloat(a.getAttribute("data-price"));
      var pb = parseFloat(b.getAttribute("data-price"));
      var oa = +a.getAttribute("data-order");
      var ob = +b.getAttribute("data-order");
      if (state.sort === "price-asc") return pa - pb || oa - ob;
      if (state.sort === "price-desc") return pb - pa || oa - ob;
      if (state.sort === "name")
        return (
          a
            .getAttribute("data-name")
            .localeCompare(b.getAttribute("data-name")) || oa - ob
        );
      return oa - ob;
    });
    sorted.forEach(function (card) {
      grid.appendChild(card);
    });
  }

  sortBtn.addEventListener("click", function () {
    setSortOpen(!sortList.classList.contains("is-open"));
  });
  sortList.addEventListener("click", function (e) {
    var opt = e.target.closest("[data-sort]");
    if (!opt) return;
    state.sort = opt.getAttribute("data-sort");
    sortList.querySelectorAll("[data-sort]").forEach(function (o) {
      o.setAttribute("aria-selected", String(o === opt));
    });
    sortValue.textContent = opt.textContent;
    setSortOpen(false);
    applySort();
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest("#sort")) setSortOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setSortOpen(false);
  });

  /* ---------- Кількість карток у ряд ----------
     десктоп: 3 / 4 (за замовч. 4) · планшет: 2 / 3 (3) · мобільна: 1 / 2 (1) */
  var viewBtns = document.querySelectorAll(".pview__btn");
  var mqTablet = window.matchMedia("(max-width: 1024px)");
  var mqMobile = window.matchMedia("(max-width: 768px)");
  var mqSmall = window.matchMedia("(max-width: 520px)");

  function allowed() {
    if (mqSmall.matches) return { def: 1, list: [1, 2] };
    if (mqMobile.matches) return { def: 2, list: [2, 3] };
    if (mqTablet.matches) return { def: 3, list: [2, 3] };
    return { def: 4, list: [3, 4] };
  }

  function setCols(n) {
    grid.style.setProperty("--cols", n);
    grid.setAttribute("data-cols", n);
    viewBtns.forEach(function (b) {
      b.setAttribute(
        "aria-pressed",
        String(+b.getAttribute("data-cols") === n),
      );
    });
  }

  viewBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      setCols(+b.getAttribute("data-cols"));
    });
  });

  function resetCols() {
    setCols(allowed().def);
  }
  [mqTablet, mqMobile, mqSmall].forEach(function (mq) {
    if (mq.addEventListener) mq.addEventListener("change", resetCols);
    else mq.addListener(resetCols);
  });

  resetCols();
  applyFilter();
})();
