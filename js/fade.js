// VYNTRO carousel fade: fades the products out, swaps the page, fades them back in.
// 1s in total (0.5s out + 0.5s in, set by .carousel-fade in css/style.css).
// Used by the shop page, Purchase History and Favorites page dots.
window.vyntroFade = (() => {
  const HALF = 500; // ms, must match the CSS transition
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const busy = new WeakSet();

  // fade(el, swap): el is the element holding the products; swap() changes the page while it's hidden
  return (el, swap) => {
    if (!el || reduced()) { swap(); return; }
    if (busy.has(el)) return;            // ignore extra clicks mid-fade
    busy.add(el);
    el.classList.add("carousel-fade", "is-out");
    setTimeout(() => {
      swap();
      requestAnimationFrame(() => el.classList.remove("is-out"));
      setTimeout(() => busy.delete(el), HALF);
    }, HALF);
  };
})();
