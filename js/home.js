// Replays the script-logo writing animation every time this page is shown,
// including when the user comes back with the browser's Back button
// (the browser may restore the page from its cache without reloading it).
function writeLogo() {
  const svg = document.querySelector(".script");
  if (!svg) return;
  svg.classList.remove("writing");
  void svg.getBoundingClientRect(); // restart the CSS animation
  svg.classList.add("writing");
}
window.addEventListener("pageshow", writeLogo);
