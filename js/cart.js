// VYNTRO cart + checkout: quantity steppers, remove, live order summary.
// Prices are placeholders from the Figma design ($10 / $20 / $30, $10 delivery).
const DELIVERY = 10;
const TAX_RATE = 1 / 12; // $5 tax on the $60 design subtotal

// Demo card shown on the checkout page (a well-known test number, not a real card)
const DEMO_CARD = { "card-number": "4242 4242 4242 4242", exp: "12/34", cvc: "123" };
const digits = (text) => text.replace(/\D/g, "");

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

  // Checkout form: a design mock-up, so nothing is sent anywhere. A submitted order goes to the Thank You page.
  document.querySelector(".checkout-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!document.querySelector(".cart-item")) {
      document.querySelector(".form-note").textContent = "Your cart is empty.";
      return;
    }
    // Only the demo card works, so nobody tries this with a real one
    const wrong = Object.keys(DEMO_CARD).map((id) => document.getElementById(id))
      .filter((input) => digits(input.value) !== digits(DEMO_CARD[input.id]));
    Object.keys(DEMO_CARD).forEach((id) => {
      const input = document.getElementById(id);
      input.setAttribute("aria-invalid", String(wrong.includes(input)));
    });
    document.getElementById("card-error").textContent = wrong.length ? "Please use the demo card details shown above." : "";
    if (wrong.length) {
      wrong[0].focus({ preventScroll: true });
      document.querySelector(".demo-card").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    vyntroGo("thank-you.html");
  });

  // "Use demo card" fills in the card details
  document.getElementById("use-demo-card")?.addEventListener("click", () => {
    Object.entries(DEMO_CARD).forEach(([id, value]) => {
      const input = document.getElementById(id);
      input.value = value;
      input.removeAttribute("aria-invalid");
    });
    document.getElementById("card-error").textContent = "";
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
