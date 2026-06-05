/* =========================================================================
   data.js — Data layer for Dashboard Monitoring Penerima Manfaat MBG
   - Live fetch from API with graceful fallback
   - Deterministic representative sample dataset (Kabupaten Bandung)
   - Normalizer to flatten the API "detail" shape
   ========================================================================= */
(function () {
  "use strict";

  const API_URL =
    "https://api.bandungkab.go.id/api/data/survey-penerima-manfaat-mbg-oleh-sekolah";

  // ---- Real records pulled verbatim from the API sample (the 4 provided) ----
  const REAL_SAMPLE = [
    {
      id: 187141, created_at: "2026-05-08 17:36:02",
      tanggal_laporan: "2026-05-08", nama_pelapor: "Erli Suryana",
      no_hp_whatsapp_aktif: "8996065783", jabatan: "Humas",
      jenis_kelompok_penerima_manfaat: "Sekolah Menengah Pertama",
      kode_kelompok_penerima_manfaat: "20229810",
      nama_kelompok_penerima_manfaat: "SMPN 3 PANGALENGAN",
      alamat_lengkap: "Jl Raya Pasir Malang KM 10", kode_pos: "40378",
      kecamatan: "PANGALENGAN", desa: "MARGALUYU",
      jumlah_murid: 617, jumlah_murid_lakilaki: 327, jumlah_murid_perempuan: 290,
      jumlah_pendidik_dan_tenaga_kependidikan: 36,
      jumlah_pendidik_dan_tenaga_kependidikan_lakilaki: 19,
      jumlah_pendidik_dan_tenaga_kependidikan_perempuan: 17,
      sudah_menerima_mbg_atau_belum: "Sudah",
      nama_sppg_jika_sudah_menerima_layanan_mbg: "SPPG Bandung Pangalengan Pulosari",
      keterangan: "", lokasi_koordinat: "-7.2251564587475,107.54485219245",
    },
    {
      id: 187143, created_at: "2026-05-08 17:58:47",
      tanggal_laporan: "2026-01-01", nama_pelapor: "Eneng Rohaeni",
      no_hp_whatsapp_aktif: "82312850202", jabatan: "Guru",
      jenis_kelompok_penerima_manfaat: "Pendidikan Anak Usia Dini",
      kode_kelompok_penerima_manfaat: "69907784",
      nama_kelompok_penerima_manfaat: "POS PAUD AL IKHLAS",
      alamat_lengkap: "Jl Ciapus kp Girang Deukeut Rt 01 Rw 09 Desa Banjaran",
      kode_pos: "40377", kecamatan: "BANJARAN", desa: "BANJARAN KULON",
      jumlah_murid: 31, jumlah_murid_lakilaki: 19, jumlah_murid_perempuan: 12,
      jumlah_pendidik_dan_tenaga_kependidikan: 3,
      jumlah_pendidik_dan_tenaga_kependidikan_lakilaki: 0,
      jumlah_pendidik_dan_tenaga_kependidikan_perempuan: 4,
      sudah_menerima_mbg_atau_belum: "Belum",
      nama_sppg_jika_sudah_menerima_layanan_mbg: "",
      keterangan: "", lokasi_koordinat: "-7.0545650979598,107.59038581684",
    },
    {
      id: 187145, created_at: "2026-05-08 18:10:34",
      tanggal_laporan: "2026-05-08", nama_pelapor: "Yani Mulyani, S. Sos. I",
      no_hp_whatsapp_aktif: "8156141481", jabatan: "Kepala Sekolah",
      jenis_kelompok_penerima_manfaat: "Sekolah Menengah Pertama",
      kode_kelompok_penerima_manfaat: "20227724",
      nama_kelompok_penerima_manfaat: "SMP PGRI CIBARIBIS BANJARAN",
      alamat_lengkap: "Jl. Cibaribis, rt. 01/rw.18 desa mekarjaya, kecamatan banjaran",
      kode_pos: "40377", kecamatan: "BANJARAN", desa: "MEKARJAYA",
      jumlah_murid: 365, jumlah_murid_lakilaki: 205, jumlah_murid_perempuan: 160,
      jumlah_pendidik_dan_tenaga_kependidikan: 32,
      jumlah_pendidik_dan_tenaga_kependidikan_lakilaki: 16,
      jumlah_pendidik_dan_tenaga_kependidikan_perempuan: 16,
      sudah_menerima_mbg_atau_belum: "Sudah",
      nama_sppg_jika_sudah_menerima_layanan_mbg: "SPPG Bandung Banjaran Ciapus",
      keterangan: "", lokasi_koordinat: "-7.0833027,107.5853831",
    },
    {
      id: 187146, created_at: "2026-05-08 18:42:13",
      tanggal_laporan: "2026-05-08", nama_pelapor: "Popon Kurniasih",
      no_hp_whatsapp_aktif: "8132284152", jabatan: "Kepala Sekolah",
      jenis_kelompok_penerima_manfaat: "Pendidikan Anak Usia Dini",
      kode_kelompok_penerima_manfaat: "—",
      nama_kelompok_penerima_manfaat: "POS PAUD ALBAROKAH",
      alamat_lengkap: "Kp Kamasan Rt05/08 Desa Kamasan Kecamatan Banjaran",
      kode_pos: "40377", kecamatan: "BANJARAN", desa: "KAMASAN",
      jumlah_murid: 36, jumlah_murid_lakilaki: 20, jumlah_murid_perempuan: 16,
      jumlah_pendidik_dan_tenaga_kependidikan: 6,
      jumlah_pendidik_dan_tenaga_kependidikan_lakilaki: 2,
      jumlah_pendidik_dan_tenaga_kependidikan_perempuan: 4,
      sudah_menerima_mbg_atau_belum: "Belum",
      nama_sppg_jika_sudah_menerima_layanan_mbg: "",
      keterangan: "Mohon agar segera mendapatkan MBG", lokasi_koordinat: "0,0",
    },
  ];

  // ---- Reference values for generating representative records ----
  const KECAMATAN = [
    "PANGALENGAN", "BANJARAN", "SOREANG", "CIWIDEY", "PASIRJAMBU", "CIMAUNG",
    "ARJASARI", "CANGKUANG", "BALEENDAH", "DAYEUHKOLOT", "BOJONGSOANG",
    "MARGAASIH", "MARGAHAYU", "KATAPANG", "KUTAWARINGIN", "RANCAEKEK",
    "CICALENGKA", "NAGREG", "CIKANCUNG", "CILEUNYI", "CIMENYAN", "CILENGKRANG",
    "IBUN", "PASEH", "SOLOKANJERUK", "MAJALAYA", "CIPARAY", "PACET",
    "KERTASARI", "PAMEUNGPEUK", "RANCABALI",
  ];

  const JENIS = [
    { nama: "Pendidikan Anak Usia Dini", w: 28, murid: [15, 60], ptk: [2, 8] },
    { nama: "Taman Kanak-Kanak", w: 14, murid: [25, 110], ptk: [3, 12] },
    { nama: "Sekolah Dasar", w: 30, murid: [120, 720], ptk: [8, 36] },
    { nama: "Madrasah Ibtidaiyah", w: 8, murid: [80, 350], ptk: [6, 22] },
    { nama: "Sekolah Menengah Pertama", w: 12, murid: [200, 900], ptk: [16, 55] },
    { nama: "Sekolah Menengah Atas", w: 4, murid: [300, 1100], ptk: [22, 70] },
    { nama: "Sekolah Menengah Kejuruan", w: 4, murid: [250, 1200], ptk: [20, 75] },
  ];

  const SPPG = [
    "SPPG Bandung Pangalengan Pulosari", "SPPG Bandung Banjaran Ciapus",
    "SPPG Bandung Soreang Cingcin", "SPPG Bandung Ciwidey", "SPPG Bandung Baleendah",
    "SPPG Bandung Majalaya", "SPPG Bandung Rancaekek", "SPPG Bandung Cileunyi",
    "SPPG Bandung Ciparay", "SPPG Bandung Katapang", "SPPG Bandung Margaasih",
    "SPPG Bandung Dayeuhkolot",
  ];

  const JABATAN = ["Kepala Sekolah", "Guru", "Operator", "Humas", "Wakil Kepala Sekolah", "Tata Usaha"];
  const FIRST = ["Eneng", "Yani", "Popon", "Erli", "Dewi", "Siti", "Asep", "Dadang", "Nia", "Rina", "Wawan", "Euis", "Iis", "Tatang", "Cucu", "Lilis", "Agus", "Yuyun", "Endang", "Imas"];
  const LAST = ["Suryana", "Mulyani", "Rohaeni", "Kurniasih", "Hidayat", "Nurhasanah", "Setiawan", "Wijaya", "Permana", "Sukmawati", "Gunawan", "Maelani", "Sopiah", "Ramdani"];

  // Deterministic PRNG (mulberry32) so the fallback set is stable across reloads
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function weightedPick(rng, arr) {
    const total = arr.reduce((s, x) => s + x.w, 0);
    let r = rng() * total;
    for (const x of arr) { if ((r -= x.w) <= 0) return x; }
    return arr[arr.length - 1];
  }
  function randInt(rng, [lo, hi]) { return Math.floor(lo + rng() * (hi - lo + 1)); }
  function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }

  function pad(n) { return String(n).padStart(2, "0"); }

  function genSample(n) {
    const rng = mulberry32(20260124);
    const out = [];
    for (let i = 0; i < n; i++) {
      const jenis = weightedPick(rng, JENIS);
      const murid = randInt(rng, jenis.murid);
      const ml = Math.round(murid * (0.45 + rng() * 0.12));
      const ptk = randInt(rng, jenis.ptk);
      const pl = Math.round(ptk * (0.25 + rng() * 0.4));
      const kec = pick(rng, KECAMATAN);
      // ~62% sudah menerima
      const sudah = rng() < 0.62;
      const sppg = sudah ? pick(rng, SPPG) : "";
      const month = pick(rng, [1, 1, 1, 2, 3, 4, 5, 5]);
      const day = randInt(rng, [1, 28]);
      const prefixMap = {
        "Pendidikan Anak Usia Dini": ["POS PAUD", "PAUD", "KOBER"],
        "Taman Kanak-Kanak": ["TK", "TK ISLAM", "RA"],
        "Sekolah Dasar": ["SDN", "SD", "SDIT"],
        "Madrasah Ibtidaiyah": ["MI", "MIS"],
        "Sekolah Menengah Pertama": ["SMPN", "SMP", "SMP PGRI", "MTs"],
        "Sekolah Menengah Atas": ["SMAN", "SMA", "MA"],
        "Sekolah Menengah Kejuruan": ["SMKN", "SMK"],
      };
      const namaTokens = ["NUSA INDAH", "AL IKHLAS", "MELATI", "HARAPAN", "BINA BANGSA", "MEKAR", "TUNAS", "CEMPAKA", "AL HIDAYAH", "PELITA", "MANDIRI", "CERDAS", "BAITURRAHMAN", "PERTIWI", "KARTINI", "MERDEKA"];
      const namaPm = pick(rng, prefixMap[jenis.nama]) + " " +
        (rng() < 0.4 ? pick(rng, namaTokens) : kec.charAt(0) + kec.slice(1).toLowerCase()) +
        (rng() < 0.3 ? " " + randInt(rng, [1, 9]) : "");
      out.push({
        id: 188000 + i,
        created_at: `2026-0${month}-${pad(day)} ${pad(randInt(rng, [7, 20]))}:${pad(randInt(rng, [0, 59]))}:00`,
        tanggal_laporan: `2026-0${month}-${pad(day)}`,
        nama_pelapor: `${pick(rng, FIRST)} ${pick(rng, LAST)}`,
        no_hp_whatsapp_aktif: "8" + randInt(rng, [1000000000, 1999999999]),
        jabatan: pick(rng, JABATAN),
        jenis_kelompok_penerima_manfaat: jenis.nama,
        kode_kelompok_penerima_manfaat: String(randInt(rng, [20000000, 69999999])),
        nama_kelompok_penerima_manfaat: namaPm,
        alamat_lengkap: `Jl. ${pick(rng, namaTokens)} No. ${randInt(rng, [1, 99])}, Desa ${kec.charAt(0) + kec.slice(1).toLowerCase()}`,
        kode_pos: String(randInt(rng, [40200, 40399])),
        kecamatan: kec,
        desa: kec.charAt(0) + kec.slice(1).toLowerCase() + (rng() < 0.5 ? " Wetan" : " Kulon"),
        jumlah_murid: murid,
        jumlah_murid_lakilaki: ml,
        jumlah_murid_perempuan: murid - ml,
        jumlah_pendidik_dan_tenaga_kependidikan: ptk,
        jumlah_pendidik_dan_tenaga_kependidikan_lakilaki: pl,
        jumlah_pendidik_dan_tenaga_kependidikan_perempuan: ptk - pl,
        sudah_menerima_mbg_atau_belum: sudah ? "Sudah" : "Belum",
        nama_sppg_jika_sudah_menerima_layanan_mbg: sppg,
        keterangan: !sudah && rng() < 0.25 ? "Mohon segera mendapatkan layanan MBG" : "",
        lokasi_koordinat: (-7 - rng() * 0.4).toFixed(6) + "," + (107.4 + rng() * 0.4).toFixed(6),
      });
    }
    return out;
  }

  function toNum(v) {
    if (v === null || v === undefined || v === "") return 0;
    const n = typeof v === "number" ? v : parseInt(String(v).replace(/[^\d-]/g, ""), 10);
    return isNaN(n) ? 0 : n;
  }

  // Normalize either the live API shape ({id, detail:{...}}) or a flat record.
  function normalize(rec) {
    const d = rec.detail ? rec.detail : rec;
    const status = String(d.sudah_menerima_mbg_atau_belum || "").trim();
    return {
      id: rec.id,
      created_at: rec.created_at || d.tanggal_laporan || "",
      tanggal_laporan: d.tanggal_laporan || "",
      nama_pelapor: d.nama_pelapor || "—",
      no_hp: String(d.no_hp_whatsapp_aktif || "—"),
      jabatan: d.jabatan || "—",
      jenis: d.jenis_kelompok_penerima_manfaat || "Lainnya",
      kode: String(d.kode_kelompok_penerima_manfaat || "—"),
      nama: d.nama_kelompok_penerima_manfaat || "—",
      alamat: d.alamat_lengkap || "—",
      kode_pos: String(d.kode_pos || "—"),
      kecamatan: (d.kecamatan || "—").toUpperCase().trim(),
      desa: d.desa || "—",
      murid: toNum(d.jumlah_murid),
      murid_l: toNum(d.jumlah_murid_lakilaki),
      murid_p: toNum(d.jumlah_murid_perempuan),
      ptk: toNum(d.jumlah_pendidik_dan_tenaga_kependidikan),
      ptk_l: toNum(d.jumlah_pendidik_dan_tenaga_kependidikan_lakilaki),
      ptk_p: toNum(d.jumlah_pendidik_dan_tenaga_kependidikan_perempuan),
      status: /sudah/i.test(status) ? "Sudah" : "Belum",
      sppg: d.nama_sppg_jika_sudah_menerima_layanan_mbg || "",
      keterangan: d.keterangan || "",
      koordinat: d.lokasi_koordinat || "",
    };
  }

  // Short jenis label for compact display
  const JENIS_SHORT = {
    "Pendidikan Anak Usia Dini": "PAUD",
    "Taman Kanak-Kanak": "TK",
    "Sekolah Dasar": "SD",
    "Madrasah Ibtidaiyah": "MI",
    "Sekolah Menengah Pertama": "SMP",
    "Sekolah Menengah Atas": "SMA",
    "Sekolah Menengah Kejuruan": "SMK",
  };
  function shortJenis(j) { return JENIS_SHORT[j] || j; }

  async function load() {
    // Build the fallback first so we always have something to show.
    const fallback = [...REAL_SAMPLE, ...genSample(146)].map(normalize);
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 10000);
      const res = await fetch(API_URL, { signal: ctrl.signal, headers: { Accept: "application/json" } });
      clearTimeout(t);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const json = await res.json();
      const arr = Array.isArray(json.data) ? json.data : [];
      if (!arr.length) throw new Error("empty");
      return {
        rows: arr.map(normalize),
        source: "live",
        total: json.total || arr.length,
        meta: { title: json.title, description: json.description },
      };
    } catch (err) {
      return {
        rows: fallback,
        source: "fallback",
        total: fallback.length,
        error: String(err && err.message || err),
        meta: {
          title: "Survey Penerima Manfaat MBG oleh Sekolah",
          description:
            "Selamat datang di Survei Penerima Manfaat di Kabupaten Bandung oleh SPPG. Mohon isi formulir ini dengan informasi yang akurat dan lengkap.",
        },
      };
    }
  }

  window.MBGData = { load, shortJenis, API_URL };
})();

/* =========================================================================
   Auth layer — API users & role-based data filter
   ========================================================================= */
(function () {
  "use strict";

  const USERS_API_URL =
    "https://api.bandungkab.go.id/api/data/akun-monitoring-penerima-manfaat-q280s";

  /* Hardcoded fallback — digunakan jika API tidak dapat dijangkau */
  const FALLBACK_USERS = [
    { name: "Administrator",    username: "admin",   password: "554a59d8b23f694a85fc41c065938840", role: "admin",   is_active: "1" },
    { name: "Dinas Pendidikan", username: "disdik",  password: "50f4b7ddfd9d76cf09367678e377d20e", role: "disdik",  is_active: "1" },
    { name: "Kementerian Agama",username: "kemenag", password: "e5e8676fdc9d0f30e6ebd0b38fd7ce9c", role: "kemenag", is_active: "1" },
    { name: "KCD Wilayah VIII", username: "kcd8",    password: "1b2a2d2912284894bf6baebf580bd912", role: "kcd8",    is_active: "1" },
  ];

  /* Fetch & normalize users from API. Each record's detail.password is MD5. */
  async function loadUsers() {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 8000);
      const res = await fetch(USERS_API_URL, { signal: ctrl.signal, headers: { Accept: "application/json" } });
      clearTimeout(t);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const json = await res.json();
      const arr = Array.isArray(json.data) ? json.data : [];
      const users = arr
        .map((r) => r.detail)
        .filter((d) => d && d.username && d.password && String(d.is_active) === "1"
          && d.password.length === 32); // pastikan MD5 (32 hex chars)
      if (!users.length) throw new Error("no valid users");
      return { users, source: "api" };
    } catch (e) {
      console.warn("MBGAuth: API gagal, pakai fallback —", e.message);
      return { users: FALLBACK_USERS, source: "fallback" };
    }
  }

  /* users cache — populated by App before render */
  let _users = [];
  let _userSource = "fallback";

  const ROLE_JENIS = {
    disdik: [
      "Pendidikan Anak Usia Dini",
      "Taman Kanak-Kanak",
      "Sekolah Dasar (Kelas 1–3)",
      "Sekolah Dasar (Kelas 4–6)",
      "Sekolah Menengah Pertama",
      "Sekolah Luar Biasa",
      "Pusat Kegiatan Belajar Masyarakat",
      "Sekolah Rakyat Setara SD Kelas 1–3",
      "Sekolah Rakyat Setara SD Kelas 4–6",
      "Sekolah Rakyat Setara SMP",
      "Anak Usia Sekolah Tidak Sekolah",
    ],
    kemenag: [
      "Raudhatul Athfal",
      "Madrasah Ibtidaiyah (Kelas 1–3)",
      "Madrasah Ibtidaiyah (Kelas 4–6)",
      "Madrasah Tsanawiyah",
      "Madrasah Aliyah",
      "Madrasah Aliyah Kejuruan",
      "Pondok Pesantren",
      "Pendidikan Seminari",
    ],
    kcd8: [
      "Sekolah Menengah Atas",
      "Sekolah Menengah Kejuruan",
      "Sekolah Rakyat Setara SMA",
    ],
  };

  const ROLE_LABELS = {
    admin:   "Administrator",
    disdik:  "Dinas Pendidikan",
    kemenag: "Kementerian Agama",
    kcd8:    "KCD Wilayah VIII",
  };

  const SESSION_KEY = "mbg_session";

  /* Called by App on startup — populates _users cache */
  async function init() {
    const result = await loadUsers();
    _users = result.users;
    _userSource = result.source;
    return { ok: _users.length > 0, source: _userSource };
  }

  /* password: plaintext — hashed with MD5 then compared against stored hash */
  function login(username, password) {
    const hashed = md5(password); // md5() from blueimp-md5 CDN
    const user = _users.find(
      (u) => u.username === username && u.password === hashed
    );
    if (!user) return null;
    const session = { name: user.name || username, username: user.username, role: user.role };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  }

  function getSession() {
    try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); } catch { return null; }
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  function filterByRole(rows, role) {
    if (role === "admin") return rows;
    const allowed = ROLE_JENIS[role];
    if (!allowed) return [];
    return rows.filter((r) => allowed.includes(r.jenis));
  }

  window.MBGAuth = { init, login, getSession, logout, filterByRole, ROLE_LABELS, ROLE_JENIS, getUserSource: () => _userSource };
})();
