// VYNTRO account pages: Purchase History page dots, My Details edit/save.
// (Favorites has its own script: js/favorites-page.js.)
// My Details isn't saved to a server: changes only last until the page is reloaded.
document.addEventListener("DOMContentLoaded", () => {
  // Page dots + chevrons (Purchase History)
  const pager = document.querySelector(".pager-flow:not(#fav-pager)");
  const dots = pager ? [...pager.querySelectorAll(".dot")] : [];
  let current = 0;
  // No "previous" on the first page, no "next" on the last page
  const showArrows = () => {
    const prev = pager?.querySelector(".prev"), next = pager?.querySelector(".next");
    if (prev) prev.style.visibility = current === 0 ? "hidden" : "";
    if (next) next.style.visibility = current === dots.length - 1 ? "hidden" : "";
  };
  showArrows();
  const orders = document.querySelector(".orders");
  const go = (i) => {
    const next = (i + dots.length) % dots.length;
    if (next === current) return;
    current = next;
    dots.forEach((d, n) => (n === current ? d.setAttribute("aria-current", "page") : d.removeAttribute("aria-current")));
    showArrows();
    vyntroFade(orders, () => {}); // fade the orders out and back in (js/fade.js)
  };
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  pager?.querySelector(".prev")?.addEventListener("click", () => go(current - 1));
  pager?.querySelector(".next")?.addEventListener("click", () => go(current + 1));

  // Receipts and refunds aren't connected yet
  document.querySelectorAll(".receipt, .refund").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));

  // My Details: Edit -> form, Save -> back to the values (only filled-in fields change)
  document.querySelectorAll(".details-col").forEach((col) => {
    const msg = col.querySelector(".msg");
    const val = (name) => col.elements[name]?.value.trim() || "";
    const show = (key, text) => { if (text) col.querySelector(`[data-show="${key}"]`).textContent = text; };

    col.querySelector('[data-action="edit"]').addEventListener("click", () => {
      col.classList.add("editing");
      msg.textContent = "";
      col.querySelector("input").focus();
    });

    col.addEventListener("submit", (e) => {
      e.preventDefault();
      if (col.dataset.col === "personal") {
        show("name", [val("first"), val("last")].filter(Boolean).join(" "));
        const place = [val("city"), val("province"), val("country")].filter(Boolean).join(", ");
        show("address", [[val("street"), val("apt")].filter(Boolean).join(" "), place].filter(Boolean).join(", "));
        show("email", val("email"));
        show("phone", val("phone"));
      } else {
        if (val("password") !== val("verify")) {
          msg.textContent = "The passwords don't match.";
          return;
        }
        show("username", val("username"));
      }
      col.reset();
      col.classList.remove("editing");
      msg.textContent = "Saved.";
    });
  });
});
