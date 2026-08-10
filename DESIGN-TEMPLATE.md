# Design System — Template Umum (Landing Page & Dashboard Instansi/Pemerintah)

Versi generik dari `DESIGN.md` (yang khusus program Satgas MBG Kab. Bandung). Dokumen ini **tidak terikat ke satu program/instansi tertentu** — dipakai sebagai titik awal setiap kali membuat landing page atau dashboard data baru (instansi apa pun, program apa pun), lalu disesuaikan di titik-titik yang ditandai **GANTI:**.

Tempelkan dokumen ini ke AI apa pun ("ikuti DESIGN-TEMPLATE.md ini, ganti bagian yang ditandai GANTI:") saat mulai proyek baru.

---

## 0. Cara Pakai Dokumen Ini

1. Isi §1 (identitas): nama instansi/program, warna utama, logo.
2. Tentukan apakah proyek ini **brand** (landing page publik — lebih banyak citra/animasi/copywriting) atau **product** (dashboard kerja internal — lebih padat data, animasi minim, prioritas kecepatan baca).
3. Salin token & komponen di §2–§6 apa adanya — strukturnya (skala radius, shadow, pola kartu, pola modal) domain-agnostic, tidak perlu diubah.
4. Kalau halaman fetch data dari API pihak ketiga (terutama API pemerintah yang sering lambat/tidak stabil), §8 **wajib** diikuti — ini bagian yang paling sering dilupakan dan paling merusak pengalaman pengguna kalau diabaikan.

---

## 1. Identitas Proyek — GANTI: sesuai proyek

| Item | Isi |
|---|---|
| Nama instansi/program | `{NAMA_PROGRAM}` |
| Warna utama (hex) | `{HEX_WARNA_UTAMA}` — lihat §2 cara generate skala 50–950 dari 1 hex |
| Logo | `{URL_LOGO}` (PNG transparan, idealnya persegi, lihat pemakaian di §4) |
| Register | Brand (landing publik) / Product (dashboard kerja) — pilih salah satu, lihat §0.2 |
| Bahasa & tone | Default: Bahasa Indonesia formal-ramah (lihat §9) — ganti kalau proyek butuh bahasa/tone lain |

---

## 2. Stack & Dependencies (tidak berubah antar proyek)

Satu file HTML mandiri (tanpa build step, tanpa framework) — semua lewat CDN:

```html
<script src="https://cdn.tailwindcss.com"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<script src="https://unpkg.com/@phosphor-icons/web"></script>
<!-- Hanya jika ada peta -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
```

- **Font**: Plus Jakarta Sans, weight 400–800. Boleh diganti per proyek, tapi tetap satu font-family untuk seluruh halaman (jangan campur 2 font sans).
- **Ikon**: Phosphor Icons — kaya varian (`fill`/`duotone`/`bold`/`regular`), gratis, konsisten secara visual di semua ukuran.
- **Peta** (kalau perlu): Leaflet + tile CARTO light (`https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png`) — lebih soft dibanding tile OSM default, cocok untuk latar dashboard terang.
- **JS**: vanilla, tanpa dependency tambahan. Kalau proyek butuh charting kompleks, pertimbangkan tambahan minimal (mis. Chart.js via CDN) — tapi untuk progress bar/stat sederhana, HTML+CSS manual (lihat §5) lebih ringan dan lebih mudah di-style konsisten.

---

## 3. Design Tokens

### Warna — GANTI: skala `brand` sesuai warna instansi

```js
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'sans-serif'] },
      colors: {
        brand: {
          // GANTI seluruh skala ini. Cara cepat: ambil 1 hex warna utama instansi,
          // generate skala 50 (paling terang, utk bg) s.d. 950 (paling gelap, utk teks-di-atas-terang)
          // pakai tool seperti https://uicolors.app/create atau Tailwind's built-in shade generator.
          50: '#f4fbf0', 100: '#e5f6db', 200: '#cbeebd', 300: '#a5e090',
          400: '#7bc85f', // <- warna utama biasanya taruh di 400 atau 500
          500: '#5ab03c', // <- dipakai untuk state "aktif/positif" (progress bar baik, tombol aktif)
          600: '#438a2a', // <- dipakai untuk teks/link/angka penting di atas bg terang
          700: '#346d23', 800: '#2b561f', 900: '#24471b', 950: '#11290d',
        },
        surface: { 50: '#ffffff', 100: '#f8fafc', 200: '#f1f5f9' }, // netral, jarang perlu diganti
        dark: { 800: '#1e2532', 900: '#151a23' }, // kartu gelap kontras (BUKAN dark mode toggle)
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(145deg, {warna-50} 0%, {warna-300} 100%)', // GANTI ke warna brand
        'glass-gradient': 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 100%)',
        'green-gradient': 'linear-gradient(135deg, {warna-400} 0%, {warna-500} 100%)', // GANTI
      },
      boxShadow: {
        'soft': '0 20px 40px -15px rgba(0,0,0,0.03)',
        'softer': '0 10px 25px -5px rgba(0,0,0,0.02)',
        'glow': '0 10px 40px -10px rgba({rgb-warna-400}, 0.5)', // GANTI ke rgb warna brand
        'mockup': '0 40px 80px -20px rgba(0,0,0,0.12), 0 20px 40px -10px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,1)',
        'card': '0 4px 20px -2px rgba(0,0,0,0.03), 0 2px 4px -2px rgba(0,0,0,0.02)',
        'card-hover': '0 20px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.01)',
      }
    }
  }
}
```

**Warna semantik — konvensi umum, TIDAK perlu diganti** (dipakai untuk arti yang sama di dashboard apa pun, terlepas dari warna brand-nya):

| Arti | Warna | Kapan dipakai |
|---|---|---|
| Baik / sesuai / capaian tinggi (≥90%) | `brand-500`/`brand-600` (warna utama instansi) | status positif, progress bar tinggi |
| Peringatan / capaian menengah (70–89%) | `orange-400`/`amber-500` | butuh perhatian tapi belum kritis |
| Bermasalah / gagal / capaian rendah (<70%) | `red-500`/`red-600` | status negatif, error |
| Belum diproses / tahap persiapan / pending | `violet-400` (`#a78bfa`) | status netral-menunggu, beda dari "bermasalah" |
| Info netral / kategori sekunder | `blue-500`/`blue-600` | badge kategori, bukan status kualitas |
| Teks utama | `gray-900` | judul, angka penting |
| Teks sekunder/label | `gray-500` / `gray-400` | deskripsi, sub-label, placeholder |
| Border kartu | `gray-100` / `gray-200` | pembatas antar elemen, jangan lebih gelap |

**Aturan warna**: satu palet brand + status semantik di atas sudah cukup untuk hampir semua dashboard. Kalau butuh kategori ke-5/ke-6 (mis. jenis produk, jenis wilayah), pakai warna default Tailwind yang belum kepakai (pink, teal, indigo) — jangan generate hex custom baru per kategori.

### Tipografi (struktur tidak berubah, ukuran boleh disesuaikan skala halaman)

- Satu font untuk semua teks termasuk angka.
- Heading section: `text-3xl md:text-5xl font-extrabold text-gray-900 leading-[1.15] tracking-tight`.
- Heading hero (khusus landing/brand): `text-4xl md:text-6xl lg:text-[4.5rem] font-extrabold leading-[1.1] tracking-tight`.
- Body/description: `text-base leading-relaxed font-medium text-gray-600`.
- Label kecil (eyebrow, tag uppercase): `text-xs font-bold uppercase tracking-wide`.
- Angka statistik: `text-2xl md:text-3xl font-extrabold` (kartu KPI biasa) s.d. `font-black` untuk angka hero/total besar.

### Radius (skala tetap, konsisten di semua proyek)

| Elemen | Radius |
|---|---|
| Pill (badge, tombol, tab, input) | `rounded-full` |
| Ikon chip kecil (32–40px) | `rounded-xl` |
| Kartu kecil/menengah | `rounded-2xl` |
| Kartu besar/section card | `rounded-[1.75rem]` s.d. `rounded-[2rem]` |
| Blok hero / modal besar | `rounded-[2.5rem]` s.d. `rounded-[3.5rem]` |

### Shadow (tetap)

`shadow-card` → `shadow-card-hover` (hover) → `shadow-mockup` (kartu besar/mengambang) → `shadow-glow` (aksen warna brand) → `shadow-soft`/`shadow-softer` (blok besar).

---

## 4. CSS Utilitas Custom (salin apa adanya)

```css
.glass-panel {
    background: rgba(255, 255, 255, 0.75);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.5);
}

.hide-scrollbar::-webkit-scrollbar { display: none; }
.hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; cursor: grab; }
.hide-scrollbar:active { cursor: grabbing; }

.hover-lift { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
.hover-lift:hover { transform: translateY(-6px); }

@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
.delay-100 { animation-delay: 0.1s; } /* ...200/300/400 */

/* Skeleton shimmer — WAJIB untuk semua loading state, lihat §8 */
.skeleton {
    color: transparent !important;
    background: linear-gradient(90deg, #eef1f4 25%, #e4e8ec 37%, #eef1f4 63%);
    background-size: 400% 100%;
    animation: skeleton-shimmer 1.4s ease infinite;
    border-radius: 0.5rem;
    pointer-events: none;
}
.skeleton * { visibility: hidden; }
@keyframes skeleton-shimmer { 0% { background-position: 100% 50%; } 100% { background-position: 0 50%; } }
```

Kalau ada tab switcher / status chip, tambahkan pola berikut (generik, ganti nama class prefix sesuai fitur):

```css
.x-tab-btn.active { background: #fff; color: #111827; box-shadow: 0 1px 2px rgba(0,0,0,0.06); }
.x-tab-btn:not(.active) { color: #4b5563; }

.x-status-chip { background: #fff; border-color: #e5e7eb; color: #4b5563; }
.x-status-chip.active { background: #151a23; border-color: #151a23; color: #fff; }
```

---

## 5. Anatomi Halaman

```
<header>            fixed, glass-panel pill navbar, floating (bukan full-width bar solid)
<main>
  <hero>            (khusus register=brand) blok gradient besar + ilustrasi/mockup mengambang
  <section #1..N>   alternating bg: transparent → white(border-y) → {warna-brand}-50-ish → ulang
</main>
<footer>             bg-surface-100, logo + nav + copyright
```

### Header (navbar pill mengambang)

```html
<header class="fixed top-6 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 flex justify-center pointer-events-none">
    <div class="glass-panel rounded-full px-3 py-2.5 flex items-center justify-between w-full max-w-6xl shadow-soft pointer-events-auto">
        <a href="#" class="flex items-center gap-2.5 group pl-2">
            <img src="{URL_LOGO}" alt="Logo {NAMA_PROGRAM}" class="w-10 h-10 rounded-full object-cover shadow-glow group-hover:scale-105 transition-transform duration-300">
            <span class="font-bold text-[1.1rem] tracking-tight text-gray-900">{NamaDepan}<span class="text-brand-600">{NamaBelakang}</span></span>
        </a>
        <nav class="hidden lg:flex items-center bg-gray-100/50 rounded-full p-1 border border-white/60">
            <a href="#section-aktif" class="px-5 py-2 rounded-full bg-white shadow-sm text-gray-900 text-sm font-bold">Aktif</a>
            <a href="#section-lain" class="px-5 py-2 rounded-full text-gray-600 hover:text-gray-900 hover:bg-white/50 text-sm font-semibold transition-all">Lain</a>
        </nav>
        <div class="hidden sm:flex items-center gap-2 pr-1">
            <a href="#" class="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2">
                {Aksi Utama} <i class="ph-bold ph-{ikon}"></i>
            </a>
        </div>
    </div>
</header>
```

Nav item aktif = `bg-white shadow-sm text-gray-900 font-bold`, non-aktif = `text-gray-600 hover:bg-white/50`. Tombol utama header selalu `bg-gray-900` (bukan warna brand) — warna brand dipakai untuk data/aksen, hitam/gelap untuk aksi & CTA supaya tetap tegas terlepas dari warna brand instansi.

### Anatomi section (dipakai di SETIAP section konten)

```html
<section class="py-20 md:py-28 {bg-varian} relative overflow-hidden" id="{slug-section}">
    <!-- opsional: dot/stripe pattern dekoratif, warna ikut brand-200 -->
    <div class="absolute inset-0 bg-[radial-gradient(theme(colors.brand.200)_1px,transparent_1px)] [background-size:20px_20px] opacity-20"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 gap-6">
            <div class="max-w-2xl">
                <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-{warna}-50 text-{warna}-700 text-xs font-bold rounded-full mb-6 tracking-wide uppercase border border-{warna}-100">
                    <i class="ph-fill ph-{ikon}"></i> {Label Kategori}
                </div>
                <h2 class="text-3xl md:text-5xl font-extrabold text-gray-900 leading-[1.15] mb-4 tracking-tight">
                    {Judul section yang deskriptif dan menonjolkan manfaat/hasil}.
                </h2>
                <p class="text-gray-600 text-base leading-relaxed font-medium">{Deskripsi 1-2 kalimat: apa yang dilihat & kenapa penting}.</p>
            </div>
            <!-- opsional: tab switcher / CTA di kanan, lihat §6 -->
        </div>
        <!-- konten section -->
    </div>
</section>
```

**Tiap section pakai warna eyebrow berbeda** dari section sebelum/sesudahnya, supaya ada penanda visual saat scroll — bukan semua section pakai warna brand yang sama. Contoh pemetaan generik (sesuaikan jumlah/urutan section per proyek):

| Jenis konten section | Warna eyebrow |
|---|---|
| Fitur / value proposition | warna brand |
| Data utama / peta sebaran | `blue` |
| Capaian / target vs realisasi | `sky` |
| Kategori sekunder (mis. jadwal, katalog) | `orange` |
| Transparansi / laporan / aktivitas | `red` |

Urutan latar section berselang-seling: `bg-transparent` → `bg-white border-y` → `bg-{warna-brand}-50` (bisa custom hex sangat muda) → ulang. Tujuannya ritme visual tanpa garis pemisah tegas.

---

## 6. Komponen (struktur generik, isi konten sesuai domain proyek)

### KPI Stat Card

```html
<div class="bg-white border border-gray-100 rounded-2xl p-5 shadow-card hover-lift">
    <div class="w-10 h-10 rounded-xl bg-{warna}-50 text-{warna}-600 flex items-center justify-center mb-4">
        <i class="ph-duotone ph-{ikon} text-lg"></i>
    </div>
    <div class="text-2xl md:text-3xl font-extrabold text-gray-900 leading-none mb-1 skeleton" id="stat-x">0</div>
    <div class="text-xs font-bold text-gray-500 leading-snug">{Label Stat}</div>
    <div class="text-[11px] text-gray-400 font-medium mt-1 skeleton" id="stat-x-sub">{sub-label}</div>
</div>
```

Varian gelap untuk 1 kartu "penutup" grid (biasanya metrik paling penting, mis. capaian keseluruhan):

```html
<div class="bg-dark-900 rounded-2xl p-5 shadow-card relative overflow-hidden">
    <div class="absolute top-0 right-0 w-20 h-20 bg-brand-500 rounded-full blur-[30px] opacity-30 -mr-6 -mt-6"></div>
    <div class="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center mb-4 relative z-10">
        <i class="ph-duotone ph-{ikon} text-lg"></i>
    </div>
    <div class="text-2xl md:text-3xl font-extrabold text-white leading-none mb-1 relative z-10 skeleton" id="stat-utama">0%</div>
    <div class="text-xs font-bold text-gray-300 relative z-10">{Label Metrik Utama}</div>
</div>
```

### Tab Switcher (pill)

```html
<div class="inline-flex items-center bg-gray-100 rounded-full p-1 border border-gray-200" id="x-tabs">
    <button type="button" class="x-tab-btn active px-5 py-2 rounded-full text-sm font-bold transition-all" data-x-tab="a">
        <i class="ph-bold ph-{ikon} mr-1.5"></i>{Tab A}
    </button>
    <button type="button" class="x-tab-btn px-5 py-2 rounded-full text-sm font-bold transition-all text-gray-600 hover:text-gray-900" data-x-tab="b">{Tab B}</button>
</div>
```
Varian "tab warna brand solid" (kalau konten bukan peta/list tapi data capaian): `.active { background: {brand-500}; color: #fff; }`.

### Search + Filter Toolbar

```html
<div class="flex flex-col sm:flex-row gap-3 mb-6">
    <div class="flex-1 flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2.5 shadow-sm focus-within:border-brand-300 transition-colors">
        <i class="ph-bold ph-magnifying-glass text-gray-400"></i>
        <input type="text" placeholder="Cari..." class="flex-1 bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none">
    </div>
    <select class="bg-white border border-gray-200 rounded-full px-4 py-2.5 shadow-sm text-sm font-semibold text-gray-700 focus:outline-none focus:border-brand-300 transition-colors">
        <option value="">{Semua Kategori}</option>
    </select>
</div>
```

### Kartu daftar item (list row)

Pola "avatar ikon kiri + nama bold + subjudul abu + pill kecil" — dipakai untuk daftar item apa pun (produk, lokasi, orang, laporan):

```html
<div class="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-3.5 transition hover:border-brand-200 hover:bg-brand-50/30">
    <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
        <i class="ph-fill ph-{ikon} text-lg"></i>
    </span>
    <div class="min-w-0 flex-1">
        <p class="text-sm font-bold text-gray-900 truncate">{Nama Item}</p>
        <p class="mt-0.5 text-xs text-gray-500 truncate">{Sub-label / kategori}</p>
        <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-500">
            <span class="rounded-md bg-gray-100 px-2 py-0.5 font-bold text-gray-600">{TAG}</span>
            <span class="inline-flex items-center gap-1 font-semibold text-gray-600"><i class="ph-fill ph-{ikon} text-xs"></i>{nilai}</span>
        </div>
    </div>
</div>
```

### Progress bar dengan warna berdasar rasio

```js
function ratioColor(ratio) {
    if (ratio >= 0.9) return { bar: '#5ab03c', text: 'text-brand-700', bg: 'bg-brand-50' }; // GANTI hex ke brand-500
    if (ratio >= 0.7) return { bar: '#f59e0b', text: 'text-orange-700', bg: 'bg-orange-50' };
    return { bar: '#ef4444', text: 'text-red-700', bg: 'bg-red-50' };
}
```
```html
<div class="w-full bg-gray-100 rounded-full h-2">
    <div class="h-full rounded-full" style="width:{pct}%;background:{color.bar};"></div>
</div>
```

### Badge status (kategori tunggal, warna solid tipis)

```html
<span class="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-brand-50 text-brand-700">{Status Positif}</span>
<span class="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-orange-50 text-orange-700">{Status Peringatan}</span>
<span class="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-red-50 text-red-700">{Status Negatif}</span>
```

### Modal Detail (besar, di tengah, sticky header)

Untuk detail item dengan data banyak — **selalu besar & di tengah**, bukan drawer kecil di pinggir:

```html
<div class="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[100] hidden items-stretch md:items-center justify-center p-0 md:p-6" id="x-detail-overlay">
    <div class="bg-white w-full max-w-3xl h-full md:h-auto md:max-h-[90vh] md:rounded-[2rem] overflow-y-auto hide-scrollbar shadow-2xl relative flex flex-col">
        <div class="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-6 md:px-8 py-5 flex items-start justify-between gap-4 flex-shrink-0">
            <div class="min-w-0">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-2">{Badge Status}</span>
                <h3 class="text-xl md:text-2xl font-extrabold text-gray-900 leading-tight">{Judul}</h3>
                <p class="text-sm text-gray-500 font-semibold mt-0.5">{Sub judul}</p>
            </div>
            <button class="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 flex-shrink-0"><i class="ph-bold ph-x"></i></button>
        </div>
        <div class="p-6 md:p-8">
            <!-- pakai "kartu berjudul" di bawah untuk tiap kelompok informasi -->
        </div>
    </div>
</div>
```

### Kartu berjudul (dalam modal atau section padat data)

Header ikon + judul + count di kanan, isi (list/grid) di bawah:

```html
<div class="rounded-2xl border border-gray-100 overflow-hidden mb-6">
    <div class="flex items-center justify-between border-b border-gray-100 bg-surface-100 px-4 py-3 sm:px-5">
        <div class="flex items-center gap-2.5 min-w-0">
            <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-700 flex-shrink-0"><i class="ph-fill ph-{ikon} text-sm"></i></span>
            <p class="text-sm font-extrabold text-gray-900 truncate">{Judul Blok}</p>
        </div>
        <p class="text-[11px] font-bold text-gray-400 flex-shrink-0">{jumlah} item</p>
    </div>
    <div class="p-4 sm:p-5">
        <div class="space-y-2.5 max-h-96 overflow-y-auto hide-scrollbar pr-1"><!-- list row items --></div>
    </div>
</div>
```

### Accordion

```css
.x-item.open .x-caret { transform: rotate(180deg); }
.x-item.open .x-body { max-height: 200px; padding-top: 0.75rem; }
.x-body { max-height: 0; overflow: hidden; transition: max-height 0.3s ease, padding 0.3s ease; }
```
```html
<div class="x-item bg-white border border-gray-100 rounded-2xl overflow-hidden" onclick="this.classList.toggle('open')">
    <button class="w-full flex items-center justify-between p-4 text-left">
        <span class="font-bold text-sm text-gray-900">{Nama Kategori}</span>
        <i class="ph-bold ph-caret-down text-gray-400 x-caret transition-transform"></i>
    </button>
    <div class="x-body px-4"><!-- detail --></div>
</div>
```

### Auto-scrolling slider (khusus register=brand, feed foto/kartu)

Container: `flex overflow-x-auto snap-x snap-mandatory gap-5 hide-scrollbar py-2 scroll-smooth`, tiap item: `w-[260px] snap-start flex-shrink-0`. JS: auto-scroll interval + drag manual + pause-on-hover, fungsi generik `setupAutoSlider(sliderId, speed)` — tidak spesifik domain, salin apa adanya.

### Tombol

| Jenis | Class |
|---|---|
| Primer (CTA utama) | `bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-1` |
| Sekunder (di atas warna brand/gambar) | `bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-full font-bold shadow-card hover:shadow-card-hover border border-white` |
| Kecil/inline (retry, toggle) | `px-5 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-full text-xs font-bold` |

Tombol **tidak pernah** pakai warna brand solid sebagai warna utama tombol — warna brand untuk data/state positif, hitam (`gray-900`) untuk aksi. Ini berlaku apa pun warna brand-nya (biar tetap kontras & tegas).

---

## 7. Motion

- Elemen masuk saat scroll: `animate-fade-in` + `delay-100/200/300/400` berjenjang untuk grup elemen yang muncul bersamaan.
- Hover kartu interaktif: `hover-lift` (translateY -6px, easing overshoot ringan) — jangan pasang di SEMUA kartu, hanya yang benar-benar bisa diklik/berarti.
- Hover tombol besar: `hover:-translate-y-0.5`/`hover:-translate-y-1` + shadow naik satu tingkat.
- Indikator live/real-time: dot warna brand dengan `animate-ping` di belakang dot solid.
- Jangan animasikan properti layout (width/height) tanpa `transition`.
- Skeleton shimmer 1.4s infinite ease adalah **satu-satunya** animasi loading untuk data section (spinner boleh untuk aksi sesaat seperti submit form, bukan untuk memuat data section).

---

## 8. Konvensi Data & Loading (WAJIB untuk halaman yang fetch API — berlaku universal)

Kalau halaman ini mengambil data dari API pihak ketiga (khususnya API pemerintah yang cenderung lambat dan kadang tidak stabil), tiga aturan berikut tidak bisa ditawar, terlepas dari domain proyeknya:

1. **Tidak ada data palsu/placeholder yang pernah tampil ke pengguna.** Section mulai kosong, tampilkan skeleton (`class="skeleton"`, bukan spinner) sampai data asli datang. Jangan render angka contoh "seolah-olah" data asli, walau sebentar.
2. **Loading awal dibatasi ~10 detik.** Jangan biarkan seluruh halaman (atau satu section) menunggu endpoint yang paling lambat. Pakai `Promise.race([Promise.allSettled(tasks), timeout10detik])` untuk keputusan render pertama; endpoint yang belum selesai tetap skeleton dan menyusul sendiri begitu resolve.
3. **Kalau satu API gagal, tampilkan error+retry per bagian yang terdampak saja** — bukan seluruh halaman. Satu endpoint down tidak boleh menyembunyikan section lain yang datanya sudah berhasil dimuat.

Pola kode generik (nama variabel/fungsi bisa dipakai apa adanya, isi resource-nya sesuai proyek):

```js
// Per-resource load state — 'loading' | 'done' | 'error'
const loadState = { resourceA: 'loading', resourceB: 'loading' /* ... */ };

async function fetchJSON(url, timeoutMs = 100000) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
        const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
        clearTimeout(t);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return await res.json();
    } catch (e) { clearTimeout(t); throw e; }
}

function fetchAndTrack(key, url, assign, errors) {
    return fetchJSON(url)
        .then(j => { assign(j); loadState[key] = 'done'; })
        .catch(() => { loadState[key] = 'error'; if (errors) errors.push(key); });
}

async function loadAll() {
    const errors = [];
    const tasks = [
        fetchAndTrack('resourceA', API.resourceA, j => { raw.resourceA = normalizeA(j.data || []); }, errors),
        // ...resource lain
    ];

    function renderCycle() { renderAll(); updateErrorBanner(errors); }

    renderCycle(); // skeleton dulu
    tasks.forEach(p => p.then(renderCycle)); // tiap resource selesai langsung upgrade sendiri

    const allSettled = Promise.allSettled(tasks);
    await Promise.race([allSettled, new Promise(r => setTimeout(r, 10000))]);
    renderCycle(); // loading awal dibatasi 10 detik, sisanya lanjut di background

    await allSettled;
    renderCycle(); // siklus lengkap
}
```

Setiap render function memeriksa `loadState.xxx` sebelum memutuskan: skeleton (masih loading) / data asli (done) / error+retry (error) — jangan cuma cek "array kosong atau tidak", karena array kosong bisa berarti "belum selesai fetch" ATAU "sudah selesai, hasilnya memang kosong" ATAU "gagal" — tiga makna berbeda yang butuh tampilan berbeda.

**Error state (pola generik):**
```html
<div class="col-span-full text-center py-10 px-4">
    <i class="ph-duotone ph-wifi-slash text-3xl text-gray-300 block mb-2"></i>
    <p class="text-sm text-gray-500 font-medium mb-4">{Pesan error yang jelas, bukan "Error 500"}</p>
    <button type="button" onclick="{retryFnName}()" class="px-5 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-full text-xs font-bold transition-all">Coba Lagi</button>
</div>
```

**Data cadangan (fallback statis)**: kalau API benar-benar tidak bisa diperbaiki dalam waktu dekat dan ada angka cadangan yang sah dari pemilik data, itu boleh dipakai sebagai fallback — tapi ini keputusan pemilik produk per proyek, bukan default otomatis. Selalu tanyakan dulu apakah cadangan ini perlu diberi label "data cadangan/terakhir diperbarui" atau ditampilkan seolah data biasa — jangan asumsikan sendiri.

---

## 9. Tone Konten — GANTI: bahasa/nada sesuai audiens proyek

Default (portal pemerintah Indonesia):
- Bahasa Indonesia, formal-ramah (bukan bahasa birokrasi kaku, bukan juga bahasa startup yang terlalu playful).
- Angka selalu format `id-ID` (`.toLocaleString('id-ID')` → titik sebagai pemisah ribuan).
- Judul section: pernyataan singkat yang menonjolkan manfaat/hasil, bukan judul generik.
- Hindari jargon teknis di UI publik (mis. "capaian" bukan "ratio", "belum dilaporkan" bukan "null"/"N/A").
- Untuk data yang tidak lengkap/tidak cocok antar sumber, selalu jujur ke pengguna — jangan paksakan tampilan seolah data lengkap/cocok padahal tidak.

---

## 10. Checklist Cepat

- [ ] Section punya eyebrow badge + heading + description (§5)?
- [ ] Warna eyebrow section ini beda dari section sebelum/sesudahnya?
- [ ] Semua kartu pakai radius sesuai ukurannya (§3)?
- [ ] Tombol CTA utama `bg-gray-900`, bukan warna brand solid?
- [ ] Kalau ada fetch API: skeleton dulu, timeout 10 detik, error+retry per bagian (§8)?
- [ ] Tidak ada angka/nama contoh yang bisa disalahartikan sebagai data asli?
- [ ] Ikon Phosphor konsisten (`ph-fill` badge, `ph-duotone` KPI, `ph-bold` tombol)?
- [ ] Satu font untuk seluruh halaman, tidak ada font lain nyelip?
- [ ] Warna brand sudah diganti sesuai instansi (bukan hijau MBG bawaan template)?

---

## 11. Prompt Starter untuk AI

> Buatkan [landing page / dashboard] baru untuk [nama instansi/program] sebagai satu file HTML mandiri (Tailwind CDN + Phosphor Icons + Plus Jakarta Sans, tanpa build step). Ikuti `DESIGN-TEMPLATE.md` di project ini untuk semua token warna (ganti skala `brand` ke [warna instansi]), tipografi, radius, shadow, dan pola komponen (section header, KPI card, tab switcher, list row, modal detail, badge status). Kalau halaman ini fetch data dari API eksternal, WAJIB ikuti pola loading di §8: skeleton dari awal (tanpa data palsu), loading awal dibatasi ~10 detik pakai `Promise.race`, dan error+retry per section — jangan blokir seluruh halaman menunggu endpoint paling lambat.

---

## Referensi

Dokumen ini digeneralisasi dari `DESIGN.md` (proyek Satgas MBG Kab. Bandung) dan implementasi nyata di `landing-mbg.html`, `portal-mbgv2.html`, `dashboard-satgas-mbg.html`. Kalau butuh contoh konkret non-generik (nama variabel asli, contoh section MBG), lihat `DESIGN.md`.
