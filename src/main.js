/* main.js · boot: open the store (seeds sample data on first run), then route */
(function (RW) {
  const boot = async () => {
    try { await RW.store.ready(); }
    catch (e) { console.error(e); RW.store = RW.localStore; await RW.store.ready(); RW.toast("Live database unavailable; running in local preview mode.", "bad"); }
    RW.initFloating();
    window.addEventListener("hashchange", () => RW.router.render());
    RW.router.render();
    const l = document.getElementById("boot"); l && l.remove();
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", boot) : boot();
})(window.RW);
