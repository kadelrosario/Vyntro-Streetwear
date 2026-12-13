// VYNTRO favourites, saved in this browser (localStorage) so they carry across pages and visits.
// Starts empty. Used by the product pages (heart button) and the Favorites tab in My Account.
window.VyntroFavorites = (() => {
  const KEY = "vyntro-favorites";

  const list = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch { return []; }
  };
  const save = (items) => localStorage.setItem(KEY, JSON.stringify(items));

  const has = (id) => list().some((f) => f.id === id);
  const add = (item) => { if (!has(item.id)) save([item, ...list()]); }; // newest first
  const remove = (id) => save(list().filter((f) => f.id !== id));

  // MM/DD/YY, as in the design
  const today = () => {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${p(d.getMonth() + 1)}/${p(d.getDate())}/${String(d.getFullYear()).slice(2)}`;
  };

  return { list, has, add, remove, today };
})();
