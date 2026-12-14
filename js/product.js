// VYNTRO product page: size picker, favourite, accordion, size guide modal.

const SIZE_GUIDE = {
  tops: {
    label: "Tops",
    desc: "T-shirts, oversized tees, long sleeves and casual shirts.",
    head: ["Size", "Chest", "Shoulder", "Length", "Sleeve"],
    rows: [
      ["XS", "96 cm", "42 cm", "66 cm", "19 cm"],
      ["S", "102 cm", "44 cm", "69 cm", "20 cm"],
      ["M", "108 cm", "46 cm", "72 cm", "21 cm"],
      ["L", "114 cm", "48 cm", "75 cm", "22 cm"],
      ["XL", "120 cm", "50 cm", "78 cm", "23 cm"],
      ["XXL", "126 cm", "52 cm", "81 cm", "24 cm"],
    ],
  },
  bottoms: {
    label: "Bottoms",
    desc: "Jeans, trousers, cargo pants, joggers and shorts.",
    head: ["Size", "Waist", "Hips", "Inseam"],
    rows: [
      ["XS", "71 cm", "94 cm", "74 cm"],
      ["S", "76 cm", "99 cm", "76 cm"],
      ["M", "81 cm", "104 cm", "78 cm"],
      ["L", "86 cm", "109 cm", "80 cm"],
      ["XL", "91 cm", "114 cm", "82 cm"],
      ["XXL", "96 cm", "119 cm", "84 cm"],
    ],
  },
  sweatshirts: {
    label: "Sweatshirts",
    desc: "Crewnecks, hoodies, oversized sweatshirts and zip-up hoodies.",
    head: ["Size", "Chest", "Shoulder", "Length", "Sleeve"],
    rows: [
      ["XS", "104 cm", "46 cm", "65 cm", "59 cm"],
      ["S", "110 cm", "48 cm", "68 cm", "61 cm"],
      ["M", "116 cm", "50 cm", "71 cm", "63 cm"],
      ["L", "122 cm", "52 cm", "74 cm", "65 cm"],
      ["XL", "128 cm", "54 cm", "77 cm", "67 cm"],
      ["XXL", "134 cm", "56 cm", "80 cm", "69 cm"],
    ],
  },
  jackets: {
    label: "Jackets",
    desc: "Bomber jackets, denim jackets, windbreakers and outerwear.",
    head: ["Size", "Chest", "Shoulder", "Length", "Sleeve"],
    rows: [
      ["XS", "106 cm", "45 cm", "64 cm", "60 cm"],
      ["S", "112 cm", "47 cm", "67 cm", "62 cm"],
      ["M", "118 cm", "49 cm", "70 cm", "64 cm"],
      ["L", "124 cm", "51 cm", "73 cm", "66 cm"],
      ["XL", "130 cm", "53 cm", "76 cm", "68 cm"],
      ["XXL", "136 cm", "55 cm", "79 cm", "70 cm"],
    ],
  },
  shoes: {
    label: "Shoes",
    desc: "Sneakers, casual shoes and boots.",
    head: ["US Men's", "US Women's", "EU", "Foot Length"],
    rows: [
      ["5", "6.5", "37.5", "23.5 cm"],
      ["6", "7.5", "38.5", "24.1 cm"],
      ["7", "8.5", "40", "24.8 cm"],
      ["8", "9.5", "41", "25.4 cm"],
      ["9", "10.5", "42.5", "26.0 cm"],
      ["10", "11.5", "44", "26.7 cm"],
      ["11", "12.5", "45", "27.3 cm"],
      ["12", "13.5", "46", "27.9 cm"],
      ["13", "14.5", "47.5", "28.6 cm"],
    ],
  },
};


function buildModal() {
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.id = "size-guide";
  modal.hidden = true;
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Size guide");

  const options = Object.entries(SIZE_GUIDE)
    .map(([key, cat]) => `<option value="${key}">${cat.label}</option>`)
    .join("");

  const panels = Object.entries(SIZE_GUIDE)
    .map(([key, cat]) => `
      <section class="panel" id="panel-${key}" aria-label="${cat.label}" hidden>
        <h3>${cat.label}</h3>
        <p class="cat-desc">${cat.desc}</p>
        <table>
          <thead><tr>${cat.head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
          <tbody>${cat.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
      </section>`)
    .join("");

  modal.innerHTML = `
    <div class="modal-card">
      <div class="modal-bar">
        <button class="modal-close" type="button" aria-label="Close size guide"><img src="assets/close.png" alt=""></button>
      </div>
      <div class="guide">
        <div class="dropdown">
          <select aria-label="Size chart category">${options}</select>
        </div>
        <h2>SIZE GUIDE</h2>
        <p class="intro">Find your perfect fit. Use the measurements below as a reference when choosing your size. All measurements are approximate.</p>
        ${panels}
      </div>
    </div>`;

  document.body.appendChild(modal);
  return modal;
}

function selectCategory(modal, key) {
  modal.querySelector(".dropdown select").value = key;
  modal.querySelectorAll(".panel").forEach((p) => {
    p.hidden = p.id !== `panel-${key}`;
  });
}

// Categories sold without sizes: no size buttons and no Size Guide.
const NO_SIZE_CATEGORIES = ["bags", "accessories"];

document.addEventListener("DOMContentLoaded", () => {
  // Category this product was opened from (?cat=…, set by the shop page)
  const cat = (new URLSearchParams(location.search).get("cat") || "").toLowerCase();
  if (NO_SIZE_CATEGORIES.includes(cat)) document.body.classList.add("no-sizes");
  const back = document.querySelector(".back-link");
  if (back && cat) back.href = `${back.getAttribute("href").split("?")[0]}?cat=${cat}`;

  // Phones: category dropdown opens the shop page on that category
  const catSelect = document.querySelector(".cat-select select");
  catSelect.addEventListener("change", () => vyntroGo(`shop.html?cat=${catSelect.value}`));
  window.addEventListener("pageshow", () => { catSelect.value = ""; }); // also after the Back button

  // Size picker
  document.querySelectorAll(".size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".size-btn").forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
    });
  });

  // Favourite: the heart saves this product to My Account > Favorites (js/favorites.js)
  const fav = document.querySelector(".fav-btn");
  const params = new URLSearchParams(location.search);
  const page = location.pathname.split("/").pop() || "product.html";
  const product = {
    id: `${page}|${cat || "all"}|${params.get("id") || "1"}`,
    title: document.querySelector(".product-title")?.textContent.trim() || "Product",
    href: page + location.search,
  };
  const showFav = (on) => {
    fav.setAttribute("aria-pressed", String(on));
    fav.setAttribute("aria-label", on ? "Remove from favourites" : "Add to favourites");
  };
  if (fav) {
    showFav(VyntroFavorites.has(product.id));
    fav.addEventListener("click", () => {
      // Favourites live in My Account, so guests are asked to log in first
      if (!VyntroSession.isLoggedIn()) { vyntroGo("login.html"); return; }
      if (VyntroFavorites.has(product.id)) VyntroFavorites.remove(product.id);
      else VyntroFavorites.add({ ...product, saved: VyntroFavorites.today() });
      showFav(VyntroFavorites.has(product.id));
    });
  }

  // Thumbnails swap the main image with a fade (js/fade.js)
  const main = document.querySelector(".main-image");
  let shown = 0;
  document.querySelectorAll(".thumbs button").forEach((t, i) => {
    t.addEventListener("click", () => {
      if (i === shown) return;   // already showing this one
      shown = i;
      vyntroFade(main, () => { main.src = t.querySelector("img").src; });
    });
  });

  // Accordion
  document.querySelectorAll(".acc-head").forEach((head) => {
    head.addEventListener("click", () => {
      const body = document.getElementById(head.getAttribute("aria-controls"));
      const open = head.getAttribute("aria-expanded") === "true";
      head.setAttribute("aria-expanded", String(!open));
      head.querySelector(".sign").textContent = open ? "+" : "-";
      body.hidden = open;
    });
  });

  // Size guide modal
  const modal = buildModal();
  const opener = document.querySelector(".size-guide-btn");
  // Opens on the product's own category (e.g. Jackets) when it has one in the guide.
  const defaultCategory = SIZE_GUIDE[cat] ? cat : document.body.dataset.guide || "tops";

  const open = () => {
    selectCategory(modal, defaultCategory);
    modal.hidden = false;
    modal.querySelector(".guide").scrollTop = 0;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
  };
  const close = () => {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    opener.focus();
  };

  opener.addEventListener("click", open);
  modal.querySelector(".modal-close").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); }); // click outside the card
  modal.querySelector(".dropdown select").addEventListener("change", (e) => selectCategory(modal, e.target.value));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) close(); });
});

// Small product images: touch screens swipe the row natively (css/style.css);
// this adds the same with a mouse, by dragging, when the row is wider than the screen.
document.addEventListener("DOMContentLoaded", () => {
  const row = document.querySelector(".thumbs");
  if (!row) return;
  const update = () => row.classList.toggle("can-drag", row.scrollWidth > row.clientWidth + 1 && getComputedStyle(row).overflowX === "auto");
  new ResizeObserver(update).observe(row);
  update();

  let startX = null, startScroll = 0, moved = false;
  row.addEventListener("pointerdown", (e) => {
    moved = false;
    if (e.pointerType !== "mouse" || e.button || !row.classList.contains("can-drag")) return;
    startX = e.clientX;
    startScroll = row.scrollLeft;
  });
  window.addEventListener("pointermove", (e) => {
    if (startX === null) return;
    if (Math.abs(e.clientX - startX) > 5) { moved = true; row.classList.add("dragging"); }
    if (moved) row.scrollLeft = startScroll - (e.clientX - startX);
  });
  const stop = () => { startX = null; row.classList.remove("dragging"); };
  window.addEventListener("pointerup", stop);
  window.addEventListener("pointercancel", stop);
  row.addEventListener("dragstart", (e) => e.preventDefault());           // don't drag the picture itself
  row.addEventListener("click", (e) => {                                   // a drag isn't a click
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
  }, true);
});
