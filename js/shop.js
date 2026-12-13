// VYNTRO shop page: selected category (?cat=…), page dots / chevrons.
document.addEventListener("DOMContentLoaded", () => {
  const cat = (new URLSearchParams(location.search).get("cat") || "all").toLowerCase();

  // Highlight the selected category in the side menu and name it in the tab title.
  const active = [...document.querySelectorAll(".side-nav a")].find(
    (a) => new URL(a.href, location.href).searchParams.get("cat") === cat
  );
  if (active) {
    active.setAttribute("aria-current", "page");
    document.title = `${active.textContent} — VYNTRO`;
  }

  // Each tile opens its own product: ?cat=…&id=<number>, so favourites can tell products apart.
  // Shoes open the shoes product page; everything else opens the clothing page.
  const tiles = [...document.querySelectorAll(".grid a")];
  const setLinks = (page) => {
    tiles.forEach((a, n) => {
      const id = page * tiles.length + n + 1;
      a.href = `${cat === "shoes" ? "product-shoes.html" : "product.html"}?cat=${cat}&id=${id}`;
      a.setAttribute("aria-label", `Product ${id}`);
    });
  };
  setLinks(0);

  // Pagination
  const dots = [...document.querySelectorAll(".pager .dot")];
  let current = 0;
  const go = (i) => {
    current = (i + dots.length) % dots.length;
    dots.forEach((d, n) => {
      if (n === current) d.setAttribute("aria-current", "page");
      else d.removeAttribute("aria-current");
    });
    setLinks(current);
    window.scrollTo({ top: 433, behavior: "smooth" });
  };
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  document.querySelector(".chev.prev")?.addEventListener("click", () => go(current - 1));
  document.querySelector(".chev.next")?.addEventListener("click", () => go(current + 1));
});
