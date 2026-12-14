// VYNTRO fade between pages: 0.5s out, then 0.5s in on the next page (styles in css/style.css).
// Loaded in every page's <head> so the next page starts hidden instead of flashing.
// Links are handled automatically; scripts that change page call vyntroGo(url).
window.vyntroGo = (() => {
  const HALF = 500; // ms, must match the CSS animations
  const KEY = "vyntro-from";
  const root = document.documentElement;
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Pages of the same kind share a frame that can stay still while the rest fades
  const kindOf = (url) => {
    const page = new URL(url, location.href).pathname.split("/").pop() || "index.html";
    if (["index.html", "login.html"].includes(page)) return "red";
    if (["purchase-history.html", "favorites.html", "my-details.html"].includes(page)) return "account";
    return "store";
  };
  const here = kindOf(location.href);

  // Arriving (also with Back / Forward)
  const fadeIn = () => {
    root.classList.remove("fade-out", "fade-in", "fade-frame");
    if (reduced()) return;
    void root.offsetWidth; // restart the animation
    root.classList.toggle("fade-frame", sessionStorage.getItem(KEY) === here);
    root.classList.add("fade-in");
    root.style.setProperty("--write-delay", ".8s"); // homepage signature waits for the fade
    setTimeout(() => root.classList.remove("fade-in", "fade-frame"), HALF + 100);
  };
  fadeIn();
  window.addEventListener("pageshow", (e) => { if (e.persisted) fadeIn(); });

  // Leaving: remember the kind of page. Scrolled down, the shared frame is off screen, so everything fades.
  window.addEventListener("pagehide", () => sessionStorage.setItem(KEY, scrollY > 0 ? "" : here));

  let target = null;
  const go = (url) => {
    if (reduced()) { location.href = url; return; }
    const leaving = target !== null;
    target = url; // clicking another link mid-fade goes to the latest one
    if (leaving) return;
    root.classList.remove("fade-in");
    root.classList.toggle("fade-frame", kindOf(url) === here && scrollY === 0);
    root.classList.add("fade-out");
    setTimeout(() => {
      location.href = target;
      target = null;
      // Page change cancelled or failed: show this page again
      setTimeout(() => root.classList.remove("fade-out", "fade-frame"), 4000);
    }, HALF);
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== "_self" || a.hasAttribute("download") || a.origin !== location.origin) return;
    if (a.hash && a.pathname === location.pathname && a.search === location.search) return; // jump within this page
    e.preventDefault();
    go(a.href);
  });
  return go;
})();
