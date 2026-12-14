// My Account > Favorites: lists the products saved with the heart button, 6 per page.
// Clicking a heart here removes that product from favourites.
document.addEventListener("DOMContentLoaded", () => {
  const PER_PAGE = 6;
  const list = document.getElementById("fav-list");
  const empty = document.getElementById("fav-empty");
  const pager = document.getElementById("fav-pager");
  let page = 0;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  function render() {
    const items = VyntroFavorites.list();
    const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
    page = Math.min(page, pages - 1);

    empty.hidden = items.length > 0;
    list.hidden = items.length === 0;
    list.innerHTML = items
      .slice(page * PER_PAGE, (page + 1) * PER_PAGE)
      .map((f) => `
        <article class="order">
          <p class="date">${esc(f.saved)}</p>
          <a class="thumb" href="${esc(f.href)}" aria-label="${esc(f.title)}"><img src="assets/product.webp" alt=""></a>
          <button type="button" class="fav-toggle" data-id="${esc(f.id)}" aria-pressed="true" aria-label="Remove from favourites"><img src="assets/heart.png" alt=""></button>
        </article>`)
      .join("");

    // Page dots only when there's more than one page
    pager.hidden = pages < 2;
    pager.innerHTML = pages < 2 ? "" :
      `<button type="button" class="chev prev" data-go="${page - 1}" aria-label="Previous page"${page === 0 ? ' style="visibility:hidden"' : ""}>&lsaquo;</button>` +
      Array.from({ length: pages }, (_, i) =>
        `<button type="button" class="dot" data-go="${i}" aria-label="Page ${i + 1}"${i === page ? ' aria-current="page"' : ""}></button>`).join("") +
      `<button type="button" class="chev next" data-go="${page + 1}" aria-label="Next page"${page === pages - 1 ? ' style="visibility:hidden"' : ""}>&rsaquo;</button>`;
  }

  list.addEventListener("click", (e) => {
    const heart = e.target.closest(".fav-toggle");
    if (!heart) return;
    VyntroFavorites.remove(heart.dataset.id);
    render();
  });

  pager.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (!b) return;
    const pages = Math.ceil(VyntroFavorites.list().length / PER_PAGE);
    const next = (Number(b.dataset.go) + pages) % pages;
    if (next === page) return;
    page = next;
    // Highlight the new dot now; fade the favourites out, show the next page, fade in (js/fade.js)
    pager.querySelectorAll(".dot").forEach((d, i) =>
      i === page ? d.setAttribute("aria-current", "page") : d.removeAttribute("aria-current"));
    pager.querySelector(".prev").style.visibility = page === 0 ? "hidden" : ""; // no "previous" on the first page
    pager.querySelector(".next").style.visibility = page === pages - 1 ? "hidden" : ""; // no "next" on the last page
    vyntroFade(list, render);
  });

  render();
  // Coming back with the Back button shows the latest favourites
  window.addEventListener("pageshow", (e) => { if (e.persisted) render(); });
});
