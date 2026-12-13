// VYNTRO Login / Register: design preview only. Nothing is checked against or sent to a server;
// a filled-in form logs you in (js/session.js) and takes you to the homepage.
document.addEventListener("DOMContentLoaded", () => {
  const wire = (id, check) => {
    const form = document.getElementById(id);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = form.querySelector(".auth-msg");
      const values = Object.fromEntries(new FormData(form));
      const error = Object.values(values).some((v) => !v.trim()) ? "Please fill in every field." : check(values);
      if (error) { msg.textContent = error; return; }
      VyntroSession.login(values.username.trim());
      location.href = "index.html";
    });
  };
  wire("login-form", () => "");
  wire("register-form", (v) => (v.password !== v.verify ? "The passwords don't match." : ""));
});
