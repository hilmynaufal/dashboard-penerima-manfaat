/* app.jsx — Dashboard Monitoring Penerima Manfaat MBG (Kabupaten Bandung) */
const { useState, useEffect, useMemo, useRef } = React;
const Auth = window.MBGAuth;
const fmtN = (n) => (n || 0).toLocaleString("id-ID");
const SJ = window.MBGData.shortJenis;

/* ---------- small inline icons ---------- */
const Icon = {
  doc: <path d="M6 2h7l5 5v15H6z M13 2v5h5" />,
  check: <path d="M4 12l5 5L20 6" />,
  clock: <g><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></g>,
  users: <g><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M16 5.2A3.2 3.2 0 0 1 16 14M21 20c0-2.6-1.6-4.9-3.9-5.7" /></g>,
  pin: <g><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.6" /></g>,
  search: <g><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></g>,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  chevron: <path d="M9 6l6 6-6 6" />,
  sort: <path d="M8 9l4-4 4 4M8 15l4 4 4-4" />,
  download: <g><path d="M12 3v12M7 10l5 5 5-5" /><path d="M5 21h14" /></g>,
  refresh: <g><path d="M21 12a9 9 0 1 1-2.6-6.3" /><path d="M21 4v5h-5" /></g>,
  filter: <path d="M3 5h18l-7 8v6l-4-2v-4z" />,
  logout: <g><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></g>,
  lock: <g><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></g>,
  user: <g><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></g>,
  eye: <g><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></g>,
  eyeOff: <g><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></g>,
  wifi: <g><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.56 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/></g>,
};
function Svg({ d, sw = 1.7, ...p }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...p}>{d}</svg>;
}

/* ---------- header ---------- */
function Crest() {
  return (
    <div className="crest" aria-hidden="true">
      <img src="https://aplikasi.bandungkab.go.id/frontend/assets/images/new/logo-bedas.png" alt="Logo BEDAS Kabupaten Bandung" width="44" height="44" style={{objectFit:"contain"}} />
    </div>
  );
}

function SourceBadge({ source, error, onRetry }) {
  const live = source === "live";
  return (
    <div className={"src-badge " + (live ? "src-live" : "src-fallback")} title={error || ""}>
      <span className="src-dot" />
      <div className="src-text">
        <strong>{live ? "Data Live" : "Data Contoh"}</strong>
        <span>{live ? "Tersambung ke API bandungkab.go.id" : "API tidak terjangkau · menampilkan data representatif"}</span>
      </div>
      <button className="src-retry" onClick={onRetry} title="Muat ulang"><Svg d={Icon.refresh} width="15" height="15" /></button>
    </div>
  );
}

/* ---------- metric (editorial strip cell) ---------- */
function Stat({ icon, label, value, sub, accent, bar, barColor, barSplit }) {
  const splitTotal = barSplit ? barSplit.a + barSplit.b : 0;
  const aPct = splitTotal ? Math.round((barSplit.a / splitTotal) * 100) : 0;
  return (
    <div className={"metric" + (accent ? " metric--" + accent : "")}>
      <div className="metric-bg-icon" aria-hidden="true">
        <Svg d={icon} width="90" height="90" />
      </div>
      <div className="metric-top">
        <div className="metric-ic-wrap">
          <Svg d={icon} width="15" height="15" />
        </div>
        <span className="metric-label">{label}</span>
      </div>
      <div className="metric-num">{value}</div>
      {bar != null && (
        <div className="metric-bar">
          <div className="metric-bar-track">
            <div className="metric-bar-fill" style={{ width: bar + "%", ...(barColor ? { background: barColor } : {}) }} />
          </div>
          <span className="metric-bar-pct" style={barColor ? { color: barColor } : {}}>{bar}%</span>
        </div>
      )}
      {barSplit && (
        <div className="metric-bar">
          <div className="metric-bar-track" style={{ display: "flex", gap: "2px" }}>
            <div style={{ height: "100%", flex: barSplit.a, background: "var(--green)", transition: "flex .7s cubic-bezier(.4,0,.2,1)" }} />
            <div style={{ height: "100%", flex: barSplit.b, background: "var(--amber)", transition: "flex .7s cubic-bezier(.4,0,.2,1)" }} />
          </div>
          <span className="metric-bar-pct">{aPct}%</span>
        </div>
      )}
      <div className="metric-foot">{sub}</div>
    </div>
  );
}

/* ---------- panel ---------- */
function Panel({ title, sub, right, children, className }) {
  return (
    <section className={"panel " + (className || "")}>
      <header className="panel-head">
        <div>
          <h3>{title}</h3>
          {sub && <p>{sub}</p>}
        </div>
        {right}
      </header>
      <div className="panel-body">{children}</div>
    </section>
  );
}

/* ---------- board column (chart cell in the unified board) ---------- */
function BoardCol({ title, sub, children, className }) {
  return (
    <div className={"board-col " + (className || "")}>
      <div className="board-head">
        <h3>{title}</h3>
        {sub && <p>{sub}</p>}
      </div>
      <div className="board-body">{children}</div>
    </div>
  );
}

/* ---------- filter select ---------- */
function Select({ label, value, onChange, options, allLabel = "Semua" }) {
  return (
    <label className="fld">
      <span className="fld-lab">{label}</span>
      <div className="fld-sel">
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">{allLabel}</option>
          {options.map((o) => (
            <option key={o.v} value={o.v}>{o.l}</option>
          ))}
        </select>
        <Svg d={Icon.chevron} width="15" height="15" className="fld-caret" />
      </div>
    </label>
  );
}

/* ============================ LOGIN ============================ */
function LoginPage({ onLogin, authSource }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const session = Auth.login(username.trim(), password);
      setLoading(false);
      if (session) { onLogin(session); }
      else { setError("Username atau password salah."); }
    }, 400);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <Crest />
          <div className="login-header-txt">
            <div className="brand-kicker">Pemerintah Kabupaten Bandung</div>
            <h1>Dashboard Monitoring<br />Penerima Manfaat MBG</h1>
            <div className="login-scope-tag">oleh Sekolah</div>
          </div>
        </div>

        {authSource === "fallback" && (
          <div className="login-notice">
            <Svg d={Icon.wifi} width="13" height="13" />
            <span>Server akun tidak terjangkau — menggunakan data akun lokal</span>
          </div>
        )}

        <form className="login-form" onSubmit={handleSubmit} autoComplete="off">
          <div className="login-field">
            <label>Username</label>
            <div className="login-input-wrap">
              <Svg d={Icon.user} width="16" height="16" className="login-input-icon" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                autoFocus
                required
              />
            </div>
          </div>
          <div className="login-field">
            <label>Password</label>
            <div className="login-input-wrap">
              <Svg d={Icon.lock} width="16" height="16" className="login-input-icon" />
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                required
              />
              <button type="button" className="login-eye" onClick={() => setShowPass(s => !s)} title={showPass ? "Sembunyikan password" : "Lihat password"}>
                <Svg d={showPass ? Icon.eyeOff : Icon.eye} width="16" height="16" />
              </button>
            </div>
          </div>
          {error && <div className="login-error">{error}</div>}
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? <span className="login-spinner" /> : null}
            {loading ? "Memverifikasi…" : "Masuk"}
          </button>
        </form>

      </div>
    </div>
  );
}

/* ============================ MAIN ============================ */
function Dashboard({ session, onLogout }) {
  const [state, setState] = useState({ status: "loading", rows: [], source: "", total: 0, meta: {} });
  const [q, setQ] = useState("");
  const [fKec, setFKec] = useState("");
  const [fJenis, setFJenis] = useState("");
  const [fStatus, setFStatus] = useState("");
  const [fSppg, setFSppg] = useState("");
  const [dFrom, setDFrom] = useState("");
  const [dTo, setDTo] = useState("");
  const [sort, setSort] = useState({ key: "tanggal_laporan", dir: "desc" });
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(12);
  const [detail, setDetail] = useState(null);

  const fetchData = () => {
    setState((s) => ({ ...s, status: "loading" }));
    window.MBGData.load().then((r) =>
      setState({ status: "ready", rows: r.rows, source: r.source, total: r.total, meta: r.meta || {}, error: r.error })
    );
  };
  useEffect(fetchData, []);

  const rows = useMemo(() => Auth.filterByRole(state.rows, session.role), [state.rows, session.role]);

  // distinct option lists
  const opts = useMemo(() => {
    const kec = [...new Set(rows.map((r) => r.kecamatan))].sort();
    const jenis = [...new Set(rows.map((r) => r.jenis))].sort();
    const sppg = [...new Set(rows.map((r) => r.sppg).filter(Boolean))].sort();
    return {
      kec: kec.map((v) => ({ v, l: v.charAt(0) + v.slice(1).toLowerCase() })),
      jenis: jenis.map((v) => ({ v, l: v })),
      sppg: sppg.map((v) => ({ v, l: v })),
    };
  }, [rows]);

  // filtering
  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (fKec && r.kecamatan !== fKec) return false;
      if (fJenis && r.jenis !== fJenis) return false;
      if (fStatus && r.status !== fStatus) return false;
      if (fSppg && r.sppg !== fSppg) return false;
      if (dFrom && r.tanggal_laporan < dFrom) return false;
      if (dTo && r.tanggal_laporan > dTo) return false;
      if (qq) {
        const hay = (r.nama + " " + r.kecamatan + " " + r.desa + " " + r.nama_pelapor + " " + r.kode).toLowerCase();
        if (!hay.includes(qq)) return false;
      }
      return true;
    });
  }, [rows, q, fKec, fJenis, fStatus, fSppg, dFrom, dTo]);

  // stats on filtered set
  const stats = useMemo(() => {
    const total = filtered.length;
    const sudah = filtered.filter((r) => r.status === "Sudah").length;
    const murid = filtered.reduce((s, r) => s + r.murid, 0);
    const sudahRows = filtered.filter((r) => r.status === "Sudah");
    const muridSudah = sudahRows.reduce((s, r) => s + r.murid, 0);
    const ptk = filtered.reduce((s, r) => s + r.ptk, 0);
    const ptkSudah = sudahRows.reduce((s, r) => s + r.ptk, 0);
    const kecCount = new Set(filtered.map((r) => r.kecamatan)).size;
    const kelompok = new Set(filtered.map((r) => r.nama)).size;
    return { total, sudah, belum: total - sudah, murid, muridSudah, muridBelum: murid - muridSudah, ptk, ptkSudah, ptkBelum: ptk - ptkSudah, kecCount, kelompok, pct: total ? Math.round((sudah / total) * 100) : 0 };
  }, [filtered]);

  // distributions
  const byKec = useMemo(() => {
    const m = {};
    filtered.forEach((r) => { m[r.kecamatan] = (m[r.kecamatan] || 0) + 1; });
    return Object.entries(m).map(([k, v]) => ({ key: k, label: k.charAt(0) + k.slice(1).toLowerCase(), value: v }))
      .sort((a, b) => b.value - a.value);
  }, [filtered]);

  const byJenis = useMemo(() => {
    const m = {};
    filtered.forEach((r) => {
      if (!m[r.jenis]) m[r.jenis] = { sudah: 0, belum: 0 };
      m[r.jenis][r.status === "Sudah" ? "sudah" : "belum"]++;
    });
    const order = ["Pendidikan Anak Usia Dini", "Taman Kanak-Kanak", "Sekolah Dasar", "Madrasah Ibtidaiyah", "Sekolah Menengah Pertama", "Sekolah Menengah Atas", "Sekolah Menengah Kejuruan"];
    return Object.entries(m)
      .map(([k, v]) => ({ key: k, label: SJ(k), sudah: v.sudah, belum: v.belum }))
      .sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
  }, [filtered]);

  // sorting
  const sorted = useMemo(() => {
    const arr = [...filtered];
    const { key, dir } = sort;
    arr.sort((a, b) => {
      let av = a[key], bv = b[key];
      if (typeof av === "string") { av = av.toLowerCase(); bv = String(bv).toLowerCase(); }
      if (av < bv) return dir === "asc" ? -1 : 1;
      if (av > bv) return dir === "asc" ? 1 : -1;
      return 0;
    });
    return arr;
  }, [filtered, sort]);

  // pagination
  const pageCount = Math.max(1, Math.ceil(sorted.length / perPage));
  const curPage = Math.min(page, pageCount);
  const pageRows = sorted.slice((curPage - 1) * perPage, curPage * perPage);
  useEffect(() => { setPage(1); }, [q, fKec, fJenis, fStatus, fSppg, dFrom, dTo, perPage]);

  const activeFilters = [fKec, fJenis, fStatus, fSppg, dFrom, dTo, q].filter(Boolean).length;
  const resetFilters = () => { setQ(""); setFKec(""); setFJenis(""); setFStatus(""); setFSppg(""); setDFrom(""); setDTo(""); };

  const sortBtn = (key, label, cls) => {
    const active = sort.key === key;
    return (
      <th className={cls} onClick={() => setSort((s) => ({ key, dir: s.key === key && s.dir === "asc" ? "desc" : "asc" }))}>
        <span className="th-inner">{label}
          <span className={"th-sort" + (active ? " on" : "")}>
            {active ? (sort.dir === "asc" ? "▲" : "▼") : <Svg d={Icon.sort} width="12" height="12" />}
          </span>
        </span>
      </th>
    );
  };

  const exportCSV = () => {
    const cols = ["tanggal_laporan", "nama", "jenis", "kecamatan", "desa", "murid", "ptk", "status", "sppg", "nama_pelapor", "no_hp"];
    const head = ["Tanggal", "Nama Penerima Manfaat", "Jenis", "Kecamatan", "Desa", "Murid", "PTK", "Status MBG", "SPPG", "Pelapor", "No HP"];
    const esc = (v) => '"' + String(v).replace(/"/g, '""') + '"';
    const lines = [head.map(esc).join(",")].concat(sorted.map((r) => cols.map((c) => esc(r[c])).join(",")));
    const blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "monitoring-mbg-kab-bandung.csv";
    a.click();
  };

  if (state.status === "loading") {
    return (
      <div className="loading">
        <div className="spinner" />
        <p>Memuat data survei penerima manfaat…</p>
      </div>
    );
  }

  return (
    <div className="app">
      {/* ---------- top bar ---------- */}
      <header className="topbar">
        <div className="brand">
          <Crest />
          <div className="brand-txt">
            <div className="brand-kicker">Pemerintah Kabupaten Bandung · Program Makan Bergizi Gratis</div>
            <h1>Dashboard Monitoring Penerima Manfaat <span className="brand-scope">oleh Sekolah</span></h1>
          </div>
        </div>
        <div className="topbar-right">
          <SourceBadge source={state.source} error={state.error} onRetry={fetchData} />
          <div className="user-badge">
            <div className="user-badge-icon"><Svg d={Icon.user} width="14" height="14" /></div>
            <div className="user-badge-txt">
              <strong>{session.name}</strong>
              <span>{Auth.ROLE_LABELS[session.role] || session.role}</span>
            </div>
            <button className="user-logout" onClick={onLogout} title="Keluar">
              <Svg d={Icon.logout} width="15" height="15" />
            </button>
          </div>
        </div>
      </header>

      <div className="wrap">
        {/* ---------- metrics strip ---------- */}
        <div className="metrics">
          <Stat icon={Icon.doc} label="Total Laporan Masuk" value={fmtN(stats.total)}
            sub={`dari ${fmtN(state.total)} target survei`} />
          <Stat icon={Icon.check} accent="green" label="Sudah Menerima MBG" value={fmtN(stats.sudah)}
            bar={stats.pct} sub={<><span style={{color:"var(--green-d)"}}>{fmtN(stats.muridSudah)} murid terlayani</span><br /><span style={{color:"var(--green-d)"}}>{fmtN(stats.ptkSudah)} pendidik terlayani</span></>} />
          <Stat icon={Icon.clock} accent="amber" label="Belum Menerima MBG" value={fmtN(stats.belum)}
            bar={stats.total ? 100 - stats.pct : 0} barColor="var(--amber)"
            sub={<><span style={{color:"var(--amber)"}}>{fmtN(stats.muridBelum)} murid belum terlayani</span><br /><span style={{color:"var(--amber)"}}>{fmtN(stats.ptkBelum)} pendidik belum terlayani</span></>} />
          <Stat icon={Icon.users} label="Total Penerima Manfaat" value={fmtN(stats.murid + stats.ptk)}
            barSplit={{ a: stats.muridSudah + stats.ptkSudah, b: stats.muridBelum + stats.ptkBelum }}
            sub={<><span style={{color:"var(--green-d)"}}>Murid: {fmtN(stats.murid)}</span><br /><span style={{color:"var(--blue)"}}>Pendidik: {fmtN(stats.ptk)}</span></>} />
          <Stat icon={Icon.users} label="Jumlah Siswa" value={fmtN(stats.murid)}
            barSplit={{ a: stats.muridSudah, b: stats.muridBelum }}
            sub={<><span style={{color:"var(--green-d)"}}>{fmtN(stats.muridSudah)} sudah menerima</span><br /><span style={{color:"var(--amber)"}}>{fmtN(stats.muridBelum)} belum menerima</span></>} />
          <Stat icon={Icon.user} label="Jumlah Pendidik" value={fmtN(stats.ptk)}
            barSplit={{ a: stats.ptkSudah, b: stats.ptkBelum }}
            sub={<><span style={{color:"var(--green-d)"}}>{fmtN(stats.ptkSudah)} sudah menerima</span><br /><span style={{color:"var(--amber)"}}>{fmtN(stats.ptkBelum)} belum menerima</span></>} />
          <Stat icon={Icon.pin} label="Kecamatan Terjangkau" value={fmtN(stats.kecCount)}
            sub="dari 31 kecamatan di Kab. Bandung" />
        </div>

        {/* ---------- charts board ---------- */}
        <div className="board">
          <BoardCol title="Status Penyaluran MBG" sub="Proporsi laporan yang sudah & belum menerima layanan" className="p-donut">
            <div className="donut-block">
              <DonutChart
                data={[
                  { value: stats.sudah, color: "var(--green)" },
                  { value: stats.belum, color: "var(--amber)" },
                ]}
                centerLabel={stats.pct + "%"}
                centerSub="Sudah menerima"
              />
              <div className="legend">
                <div className="leg-item">
                  <span className="leg-dot" style={{ background: "var(--green)" }} />
                  <div><strong>{fmtN(stats.sudah)}</strong><span>Sudah Menerima</span></div>
                </div>
                <div className="leg-item">
                  <span className="leg-dot" style={{ background: "var(--amber)" }} />
                  <div><strong>{fmtN(stats.belum)}</strong><span>Belum Menerima</span></div>
                </div>
              </div>
            </div>
          </BoardCol>

          <BoardCol title="Sebaran per Jenis Sekolah" sub="Penerima manfaat berdasarkan jenjang pendidikan" className="p-jenis">
            <StackedBars data={byJenis} fmt={fmtN} />
            <div className="stacked-legend">
              <span><i className="dot sudah" /> Sudah menerima</span>
              <span><i className="dot belum" /> Belum menerima</span>
            </div>
          </BoardCol>
        </div>

        {/* ---------- kecamatan panel ---------- */}
        <section className="panel kec-panel">
          <header className="panel-head">
            <div>
              <h3>Sebaran per Kecamatan</h3>
              <p>Jumlah laporan penerima manfaat · klik untuk memfilter</p>
            </div>
            {fKec && (
              <button className="reset-btn" onClick={() => setFKec("")}>
                <Svg d={Icon.x} width="13" height="13" /> {fKec.charAt(0) + fKec.slice(1).toLowerCase()}
              </button>
            )}
          </header>
          <div className="panel-body kec-grid">
            <BarList data={byKec} valueFmt={fmtN} onPick={(k) => setFKec((c) => (c === k ? "" : k))} activeKey={fKec} />
          </div>
        </section>

        {/* ---------- filters ---------- */}
        <section className="filters">
          <div className="filters-head">
            <div className="filters-title"><Svg d={Icon.filter} width="16" height="16" /> Filter Data</div>
            {activeFilters > 0 && (
              <button className="reset-btn" onClick={resetFilters}>
                <Svg d={Icon.x} width="13" height="13" /> Reset {activeFilters} filter
              </button>
            )}
          </div>
          <div className="filters-grid">
            <label className="fld fld--search">
              <span className="fld-lab">Pencarian</span>
              <div className="fld-search">
                <Svg d={Icon.search} width="16" height="16" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama sekolah, desa, pelapor…" />
                {q && <button onClick={() => setQ("")} className="fld-clear"><Svg d={Icon.x} width="13" height="13" /></button>}
              </div>
            </label>
            <Select label="Kecamatan" value={fKec} onChange={setFKec} options={opts.kec} allLabel="Semua Kecamatan" />
            <Select label="Jenis Kelompok" value={fJenis} onChange={setFJenis} options={opts.jenis} allLabel="Semua Jenis" />
            <Select label="Status MBG" value={fStatus} onChange={setFStatus} options={[{ v: "Sudah", l: "Sudah Menerima" }, { v: "Belum", l: "Belum Menerima" }]} allLabel="Semua Status" />
            <Select label="Nama SPPG" value={fSppg} onChange={setFSppg} options={opts.sppg} allLabel="Semua SPPG" />
            <label className="fld">
              <span className="fld-lab">Tanggal Laporan</span>
              <div className="fld-date">
                <input type="date" value={dFrom} onChange={(e) => setDFrom(e.target.value)} />
                <span>—</span>
                <input type="date" value={dTo} onChange={(e) => setDTo(e.target.value)} />
              </div>
            </label>
          </div>
        </section>

        {/* ---------- table ---------- */}
        <Panel
          title="Daftar Laporan Penerima Manfaat"
          sub={`Menampilkan ${fmtN(pageRows.length)} dari ${fmtN(sorted.length)} laporan terfilter`}
          className="p-table"
          right={
            <button className="export-btn" onClick={exportCSV}>
              <Svg d={Icon.download} width="15" height="15" /> Ekspor CSV
            </button>
          }
        >
          <div className="table-scroll">
            <table className="tbl">
              <thead>
                <tr>
                  {sortBtn("tanggal_laporan", "Tanggal", "c-date")}
                  {sortBtn("nama", "Nama Penerima Manfaat", "c-name")}
                  {sortBtn("jenis", "Jenis", "c-jenis")}
                  {sortBtn("kecamatan", "Kecamatan", "c-kec")}
                  {sortBtn("murid", "Murid", "c-num")}
                  {sortBtn("ptk", "PTK", "c-num")}
                  {sortBtn("status", "Status MBG", "c-status")}
                  <th className="c-act"></th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((r) => (
                  <tr key={r.id} onClick={() => setDetail(r)}>
                    <td className="c-date">{r.tanggal_laporan || "—"}</td>
                    <td className="c-name">
                      <div className="cell-name">{r.nama}</div>
                      <div className="cell-sub">{r.desa.charAt(0) + r.desa.slice(1).toLowerCase()} · {r.nama_pelapor}</div>
                    </td>
                    <td className="c-jenis"><span className="chip-jenis">{SJ(r.jenis)}</span></td>
                    <td className="c-kec">{r.kecamatan.charAt(0) + r.kecamatan.slice(1).toLowerCase()}</td>
                    <td className="c-num">{fmtN(r.murid)}</td>
                    <td className="c-num">{fmtN(r.ptk)}</td>
                    <td className="c-status">
                      <span className={"badge " + (r.status === "Sudah" ? "badge-ok" : "badge-wait")}>
                        <span className="badge-dot" />{r.status}
                      </span>
                    </td>
                    <td className="c-act"><Svg d={Icon.chevron} width="16" height="16" /></td>
                  </tr>
                ))}
                {!pageRows.length && (
                  <tr className="tbl-empty"><td colSpan="8">Tidak ada laporan yang cocok dengan filter.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="pager">
            <div className="pager-info">
              <label>Baris per halaman
                <select value={perPage} onChange={(e) => setPerPage(+e.target.value)}>
                  {[12, 25, 50].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
            </div>
            <div className="pager-ctrl">
              <button disabled={curPage <= 1} onClick={() => setPage(curPage - 1)}>
                <Svg d={Icon.chevron} width="15" height="15" style={{ transform: "rotate(180deg)" }} /> Sebelumnya
              </button>
              <span className="pager-pos">Halaman <strong>{curPage}</strong> / {pageCount}</span>
              <button disabled={curPage >= pageCount} onClick={() => setPage(curPage + 1)}>
                Berikutnya <Svg d={Icon.chevron} width="15" height="15" />
              </button>
            </div>
          </div>
        </Panel>

        <footer className="foot">
          <span>Sumber data: Survei Penerima Manfaat MBG oleh Sekolah · API bandungkab.go.id</span>
          <span>Diperbarui otomatis saat halaman dimuat</span>
        </footer>
      </div>

      {detail && <DetailDrawer row={detail} onClose={() => setDetail(null)} />}
    </div>
  );
}

/* ---------- detail drawer ---------- */
function DetailDrawer({ row, onClose }) {
  useEffect(() => {
    const h = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  const Row = ({ k, v }) => (
    <div className="dr-row"><span className="dr-k">{k}</span><span className="dr-v">{v || "—"}</span></div>
  );
  const cap = (s) => s ? s.charAt(0) + s.slice(1).toLowerCase() : "—";
  const ok = row.status === "Sudah";
  return (
    <div className="drawer-scrim" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <header className={"dr-head " + (ok ? "dr-head--ok" : "dr-head--wait")}>
          <div className="dr-hero-bg" aria-hidden="true">
            <Svg d={Icon.doc} width="150" height="150" />
          </div>
          <div className="dr-head-inner">
            <div>
              <span className={"badge " + (ok ? "badge-ok" : "badge-wait")}>
                <span className="badge-dot" />{row.status} Menerima MBG
              </span>
              <h2>{row.nama}</h2>
              <p>{SJ(row.jenis)} · Kode {row.kode}</p>
            </div>
            <button className="dr-close" onClick={onClose}><Svg d={Icon.x} width="18" height="18" /></button>
          </div>
        </header>

        <div className="dr-metrics">
          <div className="dr-metric">
            <div className="dr-metric-icon dr-metric-icon--green">
              <Svg d={Icon.users} width="15" height="15" />
            </div>
            <span>{fmtN(row.murid)}</span>
            <label>Total Murid</label>
          </div>
          <div className="dr-metric">
            <div className="dr-metric-icon dr-metric-icon--blue">
              <Svg d={Icon.users} width="15" height="15" />
            </div>
            <span>{fmtN(row.murid_l)}<small>/</small>{fmtN(row.murid_p)}</span>
            <label>Laki / Perempuan</label>
          </div>
          <div className="dr-metric">
            <div className="dr-metric-icon dr-metric-icon--violet">
              <Svg d={Icon.doc} width="15" height="15" />
            </div>
            <span>{fmtN(row.ptk)}</span>
            <label>Pendidik & Tendik</label>
          </div>
        </div>

        <div className="dr-section">
          <h4><Svg d={Icon.pin} width="11" height="11" />Informasi Lembaga</h4>
          <Row k="Jenis Kelompok" v={row.jenis} />
          <Row k="Alamat" v={row.alamat} />
          <Row k="Desa / Kelurahan" v={cap(row.desa)} />
          <Row k="Kecamatan" v={cap(row.kecamatan)} />
          <Row k="Kode Pos" v={row.kode_pos} />
        </div>

        <div className="dr-section">
          <h4><Svg d={Icon.check} width="11" height="11" />Layanan MBG</h4>
          <div className={"dr-status-banner " + (ok ? "dr-status-banner--ok" : "dr-status-banner--wait")}>
            <Svg d={ok ? Icon.check : Icon.clock} width="16" height="16" />
            <span>{ok ? "Sudah menerima layanan MBG" : "Belum menerima layanan MBG"}</span>
          </div>
          {row.sppg && <Row k="Nama SPPG" v={row.sppg} />}
          {row.keterangan && <Row k="Keterangan" v={row.keterangan} />}
        </div>

        <div className="dr-section">
          <h4><Svg d={Icon.users} width="11" height="11" />Pelapor</h4>
          <Row k="Nama Pelapor" v={row.nama_pelapor} />
          <Row k="Jabatan" v={row.jabatan} />
          <Row k="No. WhatsApp" v={row.no_hp} />
          <Row k="Tanggal Laporan" v={row.tanggal_laporan} />
          {row.koordinat && row.koordinat !== "0,0" && <Row k="Koordinat" v={row.koordinat} />}
        </div>

        {row.koordinat && row.koordinat !== "0,0" && (
          <a className="dr-maplink" href={`https://maps.google.com/?q=${row.koordinat}`} target="_blank" rel="noopener">
            <Svg d={Icon.pin} width="15" height="15" /> Lihat lokasi di peta
          </a>
        )}
      </aside>
    </div>
  );
}

function App() {
  const [session, setSession] = useState(() => Auth.getSession());
  const [authReady, setAuthReady] = useState(false);
  const [authSource, setAuthSource] = useState("api");
  const [authStatus, setAuthStatus] = useState("Menghubungkan ke server akun…");

  useEffect(() => {
    if (session) { setAuthReady(true); return; }
    Auth.init().then(({ ok, source }) => {
      setAuthSource(source);
      setAuthReady(true);
    });
  }, []);

  const handleLogin = (s) => setSession(s);
  const handleLogout = () => { Auth.logout(); setSession(null); Auth.init().then(({ source }) => setAuthSource(source)); };

  if (!authReady) {
    return (
      <div className="loading">
        <div className="spinner" />
        <p>{authStatus}</p>
      </div>
    );
  }

  if (!session) return <LoginPage onLogin={handleLogin} authSource={authSource} />;
  return <Dashboard session={session} onLogout={handleLogout} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
