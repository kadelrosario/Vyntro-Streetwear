// VYNTRO fade: fades the products out, swaps them, fades them back in.
// 1s in total (0.5s out + 0.5s in, set by .carousel-fade in css/style.css).
// Used by the page dots (Shop, Purchase History, Favorites), the shop categories and the product thumbnails.
window.vyntroFade = (() => {
  const HALF = 500; // ms, must match the CSS transition
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const waiting = new WeakMap(); // element being faded → latest swap still to run (or null)

  const run = (el) => {
    el.classList.add("carousel-fade", "is-out");
    setTimeout(() => {
      const swap = waiting.get(el);
      waiting.set(el, null);
      swap();
      requestAnimationFrame(() => el.classList.remove("is-out"));
      // Clicked again while fading in? Fade once more to the latest choice.
      setTimeout(() => (waiting.get(el) ? run(el) : waiting.delete(el)), HALF);
    }, HALF);
  };

  // fade(el, swap): el is the element holding the products; swap() changes them while hidden
  return (el, swap) => {
    if (!el || reduced()) { swap(); return; }
    const busy = waiting.has(el);
    waiting.set(el, swap);
    if (!busy) run(el);
  };
})();
