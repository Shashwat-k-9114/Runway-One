/* store/local.js · default backend. One interface for every backend:
     ready() → Promise            list(table) → array (from cache)       get(table,id)
     put(table,obj) → Promise      remove(table,id) → Promise             settings() / saveSettings(patch)
     on(fn) change listener        reset() → Promise (re-seed)
   Reads come from an in-memory cache; writes persist. Data is kept in this browser (localStorage),
   so the public site and the Ops dashboard see the same bookings with zero setup.
   For a shared, multi-device back office switch config.adapters.store to "supabase". */
(function (RW) {
  const KEY = "rw1.db.v1";
  const TABLES = ["bookings", "units", "drivers", "corporate", "enquiries", "invoices", "outbox", "audit", "maintenance", "manifests", "requests"];
  let db = null; const subs = [];
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* storage unavailable: keep working in memory */ } subs.forEach(f => { try { f(); } catch (e) { console.error(e); } }); };
  const load = () => { try { const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; } };

  RW.localStore = {
    kind: "local",
    ready() {
      db = load();
      if (!db || db.v !== 1) { db = { v: 1, settings: {} }; TABLES.forEach(t => db[t] = []); RW.seed(db); persist(); }
      TABLES.forEach(t => db[t] = db[t] || []);
      window.addEventListener("storage", e => { if (e.key === KEY) { db = load() || db; subs.forEach(f => f()); } });
      return Promise.resolve();
    },
    list(t) { return db[t] || []; },
    get(t, id) { return (db[t] || []).find(x => x.id === id) || null; },
    put(t, obj) { const a = db[t]; const i = a.findIndex(x => x.id === obj.id); if (i >= 0) a[i] = obj; else a.push(obj); persist(); return Promise.resolve(obj); },
    remove(t, id) { db[t] = db[t].filter(x => x.id !== id); persist(); return Promise.resolve(); },
    settings() { return db ? db.settings : {}; },
    saveSettings(patch) { db.settings = Object.assign({}, db.settings, patch); persist(); return Promise.resolve(db.settings); },
    on(f) { subs.push(f); },
    reset() { try { localStorage.removeItem(KEY); } catch (e) {} db = null; return this.ready().then(() => subs.forEach(f => f())); }
  };
})(window.RW);
