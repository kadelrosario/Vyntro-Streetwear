// VYNTRO shop page: selected category (?cat=…), page dots.
document.addEventListener("DOMContentLoaded", () => {
  const catOf = (url) => (new URL(url, location.href).searchParams.get("cat") || "all").toLowerCase();
  const grid = document.querySelector(".grid");
  const tiles = [...grid.querySelectorAll("a")];
  const dots = [...document.querySelectorAll(".pager .dot")];
  const sideLinks = [...document.querySelectorAll(".side-nav a")];
  const catSelect = document.querySelector(".cat-select select"); // phones: dropdown instead of the side menu
  let cat = catOf(location.href);
  let current = 0;

  // Highlight the selected category in the side menu and name it in the tab title.
  const showCategory = () => {
    sideLinks.forEach((a) => (catOf(a.href) === cat ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    catSelect.value = cat;
    const active = sideLinks.find((a) => catOf(a.href) === cat);
    document.title = `${active ? active.textContent : "Shop"} — VYNTRO`;
  };
  const showDot = () =>
    dots.forEach((d, n) => (n === current ? d.setAttribute("aria-current", "page") : d.removeAttribute("aria-current")));

  // Each tile opens its own product: ?cat=…&id=<number>, so favourites can tell products apart.
  // Shoes open the shoes product page; everything else opens the clothing page.
  const setLinks = () => {
    tiles.forEach((a, n) => {
      const id = current * tiles.length + n + 1;
      a.href = `${cat === "shoes" ? "product-shoes.html" : "product.html"}?cat=${cat}&id=${id}`;
      a.setAttribute("aria-label", `Product ${id}`);
    });
  };
  showCategory();
  setLinks();

  // Page dots: fade to the next page in place (js/fade.js); the page doesn't scroll
  dots.forEach((d, i) => d.addEventListener("click", () => {
    if (i === current) return;
    current = i;
    showDot();
    vyntroFade(grid, setLinks);
  }));

  // Categories: same fade, without reloading the page. Starts at page 1 of the new category.
  const changeCategory = (next) => {
    if (next === cat) return;
    cat = next;
    current = 0;
    showCategory();
    showDot();
    vyntroFade(grid, setLinks);
  };
  const pick = (next) => {
    if (next === cat) return;
    history.pushState(null, "", `shop.html?cat=${next}`);
    changeCategory(next);
  };
  document.querySelectorAll('.side-nav a, .topbar a[href^="shop.html"]').forEach((a) => a.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; // let "open in new tab" work
    e.preventDefault();
    pick(catOf(a.href));
  }));
  catSelect.addEventListener("change", () => pick(catSelect.value));
  // Browser Back / Forward between categories
  window.addEventListener("popstate", () => changeCategory(catOf(location.href)));
});
