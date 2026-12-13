// VYNTRO cart + checkout: quantity steppers, remove, live order summary.
// Prices are placeholders from the Figma design ($10 / $20 / $30, $10 delivery).
const DELIVERY = 10;
const TAX_RATE = 1 / 12; // $5 tax on the $60 design subtotal

const money = (n) => `$${Math.round(n)}`;

function updateSummary() {
  const items = [...document.querySelectorAll(".cart-item")];
  let subtotal = 0;
  items.forEach((item) => {
    const qty = Number(item.querySelector("output").value);
    const line = Number(item.dataset.price) * qty;
    item.querySelector(".qty").textContent = `Qty: ${qty}`;
    item.querySelector(".line-price").textContent = money(line);
    subtotal += line;
  });

  const empty = items.length === 0;
  const delivery = empty ? 0 : DELIVERY;
  const tax = Math.round(subtotal * TAX_RATE); // round first so the rows always add up to the total
  const set = (key, val) => { document.querySelector(`[data-sum="${key}"]`).textContent = money(val); };
  set("subtotal", subtotal);
  set("discount", 0);
  set("delivery", delivery);
  set("tax", tax);
  set("total", subtotal + delivery + tax);

  document.querySelector(".cart-empty").hidden = !empty;
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".cart-item").forEach((item) => {
    const out = item.querySelector("output");
    item.querySelector("[data-step='-1']").addEventListener("click", () => {
      out.value = Math.max(1, Number(out.value) - 1);
      updateSummary();
    });
    item.querySelector("[data-step='1']").addEventListener("click", () => {
      out.value = Number(out.value) + 1;
      updateSummary();
    });
    item.querySelector(".remove-btn").addEventListener("click", () => {
      item.remove();
      updateSummary();
    });
  });

  // Promo codes aren't connected to anything yet.
  document.querySelector(".promo button")?.addEventListener("click", () => {
    const code = document.querySelector(".promo input").value.trim();
    document.querySelector(".promo-msg").textContent = code ? "This promo code isn't valid." : "Enter a promo code.";
  });

  // Checkout form: a design mock-up, so nothing is sent anywhere.
  document.querySelector(".checkout-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    document.querySelector(".form-note").textContent = "Design preview only: no order was placed and no details were sent.";
  });

  updateSummary();
});

// Checkout: "Ship to a different address?" slides the shipping form open / closed
document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("ship-different");
  const panel = document.getElementById("ship-panel");
  if (!box || !panel) return;
  const sync = () => {
    panel.classList.toggle("open", box.checked);
    panel.inert = !box.checked; // closed form can't be tabbed into
    box.setAttribute("aria-expanded", String(box.checked));
  };
  box.addEventListener("change", () => {
    sync();
    if (box.checked) document.getElementById("ship-first-name").focus({ preventScroll: true });
  });
  sync(); // e.g. box still ticked after Back
});
