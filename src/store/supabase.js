/* store/supabase.js · optional backend with the same interface as store/local.js.
   Enable: set config.adapters.store = "supabase", supabaseUrl and supabaseAnonKey (anon key only),
   run supabase/schema.sql, and add this script before the app:
   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>
   Rows are stored as { id, data jsonb, updated_at } per table so the front end keeps one shape.
   Row-level security in schema.sql decides who reads and writes what. */
(function (RW) {
  const TABLES = ["bookings", "units", "drivers", "corporate", "enquiries", "invoices", "outbox", "audit", "maintenance", "manifests", "requests"];
  const map = { units: "vehicles", corporate: "corporate_accounts", requests: "contracts", outbox: "audit_log" };
  let sb = null, cache = {}, settings = {}; const subs = [];
  const tbl = t => map[t] === "audit_log" ? "outbox" : (map[t] || t);
  RW.supabaseStore = {
    kind: "supabase",
    async ready() {
      const A = RW.cfg.adapters; if (!window.supabase) throw new Error("supabase-js not loaded");
      sb = window.supabase.createClient(A.supabaseUrl, A.supabaseAnonKey);
      await Promise.all(TABLES.map(async t => { const { data, error } = await sb.from(tbl(t)).select("id,data"); if (error) throw error; cache[t] = (data || []).map(r => r.data); }));
      const { data: s } = await sb.from("settings").select("data").eq("id", "global").maybeSingle(); settings = (s && s.data) || {};
      sb.channel("rw").on("postgres_changes", { event: "*", schema: "public" }, async () => { await this.ready(); subs.forEach(f => f()); }).subscribe();
    },
    list(t) { return cache[t] || []; },
    get(t, id) { return (cache[t] || []).find(x => x.id === id) || null; },
    async put(t, obj) { const { error } = await sb.from(tbl(t)).upsert({ id: obj.id, data: obj, updated_at: new Date().toISOString() }); if (error) throw error; const a = cache[t] = cache[t] || []; const i = a.findIndex(x => x.id === obj.id); i >= 0 ? a[i] = obj : a.push(obj); subs.forEach(f => f()); return obj; },
    async remove(t, id) { await sb.from(tbl(t)).delete().eq("id", id); cache[t] = (cache[t] || []).filter(x => x.id !== id); subs.forEach(f => f()); },
    settings() { return settings; },
    async saveSettings(patch) { settings = Object.assign({}, settings, patch); await sb.from("settings").upsert({ id: "global", data: settings }); subs.forEach(f => f()); return settings; },
    on(f) { subs.push(f); },
    async reset() { throw new Error("Reset is disabled for the live database."); }
  };
})(window.RW);
