// VYNTRO login state (design preview: kept in this browser, no server).
// Loaded in every page's <head> so the right menu shows straight away:
//   <html class="logged-in"> → links marked .only-member show, .only-guest hide (see css/style.css)
// Pages that need an account load it with data-require-login; logged-out visitors go to the login page.
window.VyntroSession = (() => {
  const KEY = "vyntro-session";

  const user = () => localStorage.getItem(KEY);
  const isLoggedIn = () => Boolean(user());
  const login = (username) => localStorage.setItem(KEY, username || "member");
  const logout = () => localStorage.removeItem(KEY);

  const apply = () => document.documentElement.classList.toggle("logged-in", isLoggedIn());

  // Account pages: no account, no entry
  if (document.currentScript?.hasAttribute("data-require-login") && !isLoggedIn()) {
    location.replace("login.html");
  }
  apply();

  // Any link marked data-logout ends the session before following its link (to the login page)
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-logout]")) logout();
  });

  // Coming back with the Back button after logging in or out: refresh the menu
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    const guard = document.querySelector("script[data-require-login]");
    if (guard && !isLoggedIn()) location.replace("login.html");
    else apply();
  });

  return { user, isLoggedIn, login, logout };
})();
