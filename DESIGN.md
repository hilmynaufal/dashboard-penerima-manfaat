# Design System — Satgas MBG (Kab. Bandung)

Diekstrak dari `landing-mbg.html`. Dokumen ini adalah referensi desain yang bisa ditempelkan ke AI mana pun ("ikuti DESIGN.md ini") saat membuat landing page atau dashboard baru untuk program MBG Kab. Bandung, supaya hasilnya konsisten dengan yang sudah ada.

## Register

**Brand / landing page**, bukan dashboard internal — halaman ini adalah muka publik (pemerintah, tapi tidak kaku), jadi lebih banyak citra/animasi/copywriting dibanding dashboard kerja (`dashboard-satgas-mbg.html`, `portal-mbgv2.html` yang lebih fungsional/padat data). Kalau target barunya adalah dashboard kerja, pola *data & loading* di bagian 8 tetap berlaku, tapi kepadatan visual boleh lebih tinggi dan animasi lebih sedikit.

---

## 1. Stack & Dependencies

Semua halaman dalam proyek ini adalah **satu file HTML mandiri** (no build step, no framework). Selalu load lewat CDN:

```html
<script src="https://cdn.tailwindcss.com"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<script src="https://unpkg.com/@phosphor-icons/web"></script>
<!-- Kalau butuh peta -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
```

- **CSS**: Tailwind via CDN + `tailwind.config` inline (lihat §2) + satu blok `<style>` untuk utilitas custom yang tidak bisa dibuat lewat Tailwind config (glass blur, shimmer, dsb).
- **Font**: Plus Jakarta Sans, weight 400–800.
- **Ikon**: Phosphor Icons (`ph-fill`, `ph-duotone`, `ph-bold` — pilih varian sesuai konteks, lihat §9).
- **Peta**: Leaflet + tile CARTO light (`https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png`), bukan default OSM tile — lebih soft/matching palet.
- **JS**: vanilla, tanpa dependency selain di atas.

---

## 2. Design Tokens

### Warna

```js
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'sans-serif'] },
      colors: {
        brand: {
          50: '#f4fbf0', 100: '#e5f6db', 200: '#cbeebd', 300: '#a5e090',
          400: '#7bc85f', // <- hijau utama, dipakai untuk aksen/ikon/CTA sekunder
          500: '#5ab03c', // <- hijau aksi (tombol aktif, progress bar "baik")
          600: '#438a2a', // <- hijau teks (link, angka penting)
          700: '#346d23', 800: '#2b561f', 900: '#24471b', 950: '#11290d',
        },
        surface: { 50: '#ffffff', 100: '#f8fafc', 200: '#f1f5f9' },
        dark: { 800: '#1e2532', 900: '#151a23' }, // <- kartu gelap kontras (bukan dark mode)
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(145deg, #e4fbcc 0%, #b2e87a 100%)',
        'glass-gradient': 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 100%)',
        'green-gradient': 'linear-gradient(135deg, #7bc85f 0%, #5ab03c 100%)',
      },
      boxShadow: {
        'soft': '0 20px 40px -15px rgba(0,0,0,0.03)',
        'softer': '0 10px 25px -5px rgba(0,0,0,0.02)',
        'glow': '0 10px 40px -10px rgba(123,200,95,0.5)',
        'mockup': '0 40px 80px -20px rgba(0,0,0,0.12), 0 20px 40px -10px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,1)',
        'card': '0 4px 20px -2px rgba(0,0,0,0.03), 0 2px 4px -2px rgba(0,0,0,0.02)',
        'card-hover': '0 20px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.01)',
      }
    }
  }
}
```

**Warna semantik** (dipakai langsung dari palet default Tailwind, bukan token custom — konsisten dipakai untuk arti yang sama di semua halaman):

| Arti | Warna |
|---|---|
| Baik / sesuai / beroperasi / capaian tinggi (≥90%) | `brand-500`/`brand-600` (hijau) |
| Peringatan / sebagian / capaian menengah (70–89%) | `orange-400`/`amber-500` |
| Bermasalah / berhenti / capaian rendah (<70%) | `red-500`/`red-600` |
| Tahap persiapan / belum operasional | `violet-400` (`#a78bfa`) |
| Info netral / sekunder | `blue-500`/`blue-600` |
| Teks utama | `gray-900` |
| Teks sekunder/label | `gray-500` / `gray-400` |
| Garis/border kartu | `gray-100` / `gray-200` |

**Aturan**: jangan bikin skala warna baru per halaman. Kalau butuh warna ke-4/ke-5 untuk kategori (mis. jenis kelompok penerima manfaat), pakai warna Tailwind default yang belum kepakai (pink, teal, indigo) — bukan bikin custom hex baru.

### Tipografi

- Font tunggal: **Plus Jakarta Sans** untuk semua teks (termasuk angka).
- Heading section: `text-3xl md:text-5xl font-extrabold text-gray-900 leading-[1.15] tracking-tight`.
- Heading hero: `text-4xl md:text-6xl lg:text-[4.5rem] font-extrabold leading-[1.1] tracking-tight`.
- Body/description: `text-base leading-relaxed font-medium text-gray-600`.
- Label kecil (eyebrow, uppercase tag): `text-xs font-bold uppercase tracking-wide`.
- Angka statistik besar: `text-2xl md:text-3xl font-extrabold` (KPI card) sampai `text-3xl md:text-4xl font-black` (angka hero/total).

### Radius

Skala radius dipakai konsisten sesuai ukuran elemen:

| Elemen | Radius |
|---|---|
| Pill (badge, tombol, tab, input) | `rounded-full` |
| Ikon chip kecil (32–40px) | `rounded-xl` |
| Kartu kecil/menengah | `rounded-2xl` |
| Kartu besar/section card | `rounded-[1.75rem]` s.d. `rounded-[2rem]` |
| Blok hero / modal besar | `rounded-[2.5rem]` s.d. `rounded-[3.5rem]` |

### Shadow

`shadow-card` (kartu biasa) → `shadow-card-hover` (saat hover) → `shadow-mockup` (kartu besar/mengambang, mis. peta) → `shadow-glow` (aksen hijau di belokan CTA/logo) → `shadow-soft`/`shadow-softer` (blok hero besar).

---

## 3. CSS Utilitas Custom (blok `<style>`)

Class ini **tidak bisa** dibuat lewat Tailwind utility biasa, selalu disalin apa adanya ke halaman baru yang butuh:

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

/* Skeleton shimmer — WAJIB dipakai untuk semua loading state, lihat §8 */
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

---

## 4. Anatomi Halaman

```
<header>            fixed, glass-panel pill navbar, floating (bukan full-width bar)
<main>
  <hero>            blok gradient besar + mockup/ilustrasi mengambang, overlap ke bawah
  <section #1..N>   alternating bg: transparent → transparent → white → hijau muda (#f4fbf0) → white ...
</main>
<footer>             bg-surface-100, logo + nav + copyright
```

### Header (navbar pill mengambang)

```html
<header class="fixed top-6 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 flex justify-center pointer-events-none">
    <div class="glass-panel rounded-full px-3 py-2.5 flex items-center justify-between w-full max-w-6xl shadow-soft pointer-events-auto">
        <a href="#" class="flex items-center gap-2.5 group pl-2">
            <img src="{URL_LOGO}" alt="Logo" class="w-10 h-10 rounded-full object-cover shadow-glow group-hover:scale-105 transition-transform duration-300">
            <span class="font-bold text-[1.1rem] tracking-tight text-gray-900">Nama<span class="text-brand-600">Brand</span></span>
        </a>
        <nav class="hidden lg:flex items-center bg-gray-100/50 rounded-full p-1 border border-white/60">
            <a href="#section-aktif" class="px-5 py-2 rounded-full bg-white shadow-sm text-gray-900 text-sm font-bold">Aktif</a>
            <a href="#section-lain" class="px-5 py-2 rounded-full text-gray-600 hover:text-gray-900 hover:bg-white/50 text-sm font-semibold transition-all">Lain</a>
        </nav>
        <div class="hidden sm:flex items-center gap-2 pr-1">
            <a href="#" class="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2">
                Aksi Utama <i class="ph-bold ph-download-simple"></i>
            </a>
        </div>
    </div>
</header>
```

Catatan: nav item aktif = `bg-white shadow-sm text-gray-900 font-bold`, non-aktif = `text-gray-600 hover:bg-white/50`. Tombol utama header selalu `bg-gray-900` (bukan hijau) — hijau dipakai untuk aksen/data, hitam/gelap untuk aksi & CTA supaya lebih tegas.

### Anatomi section (dipakai di SETIAP section konten)

```html
<section class="py-20 md:py-28 {bg-varian} relative overflow-hidden" id="slug-section">
    <!-- opsional: dot/stripe pattern dekoratif -->
    <div class="absolute inset-0 bg-[radial-gradient(#cbeebd_1px,transparent_1px)] [background-size:20px_20px] opacity-20"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 gap-6">
            <div class="max-w-2xl">
                <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-{warna}-50 text-{warna}-700 text-xs font-bold rounded-full mb-6 tracking-wide uppercase border border-{warna}-100">
                    <i class="ph-fill ph-{ikon}"></i> Label Kategori
                </div>
                <h2 class="text-3xl md:text-5xl font-extrabold text-gray-900 leading-[1.15] mb-4 tracking-tight">
                    Judul Section yang Deskriptif.
                </h2>
                <p class="text-gray-600 text-base leading-relaxed font-medium">Deskripsi singkat 1-2 kalimat, jelaskan apa yang dilihat & kenapa penting.</p>
            </div>
            <!-- opsional: tab switcher / CTA di kanan, lihat §5 -->
        </div>
        <!-- konten section -->
    </div>
</section>
```

**Setiap section punya "eyebrow badge" dengan warna berbeda** (bukan selalu hijau) untuk membedakan kategori section secara visual — lihat pemetaan yang sudah dipakai:

| Section | Warna eyebrow | Ikon |
|---|---|---|
| Fitur/Ekosistem | `brand` | `ph-fill` sesuai konteks |
| Data SPPG / peta | `blue` | `ph-storefront` |
| Target Realisasi | `sky`/`blue` | `ph-target` |
| Menu & Gizi | `orange` | `ph-apple-logo` |
| Laporan Harian / Transparansi | `red` | `ph-camera` |

Urutan warna latar section berselang-seling: `bg-transparent` → `bg-white border-y` → `bg-[#f4fbf0]` (hijau sangat muda, custom hex bukan token karena dipakai sebagai bg besar) → ulang. Tujuannya memberi ritme visual saat scroll tanpa perlu garis pemisah tegas.

---

## 5. Komponen

### KPI Stat Card

```html
<div class="bg-white border border-gray-100 rounded-2xl p-5 shadow-card hover-lift">
    <div class="w-10 h-10 rounded-xl bg-{warna}-50 text-{warna}-600 flex items-center justify-center mb-4">
        <i class="ph-duotone ph-{ikon} text-lg"></i>
    </div>
    <div class="text-2xl md:text-3xl font-extrabold text-gray-900 leading-none mb-1 skeleton" id="stat-x">158</div>
    <div class="text-xs font-bold text-gray-500 leading-snug">Label Stat</div>
    <div class="text-[11px] text-gray-400 font-medium mt-1 skeleton" id="stat-x-sub">31 kecamatan</div>
</div>
```

Varian gelap untuk 1 kartu "penutup" di ujung grid (biasanya metrik paling penting, mis. capaian %):

```html
<div class="bg-dark-900 rounded-2xl p-5 shadow-card relative overflow-hidden">
    <div class="absolute top-0 right-0 w-20 h-20 bg-brand-500 rounded-full blur-[30px] opacity-30 -mr-6 -mt-6"></div>
    <div class="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center mb-4 relative z-10">
        <i class="ph-duotone ph-target text-lg"></i>
    </div>
    <div class="text-2xl md:text-3xl font-extrabold text-white leading-none mb-1 relative z-10 skeleton" id="stat-capaian">94.6%</div>
    <div class="text-xs font-bold text-gray-300 relative z-10">Capaian Target</div>
</div>
```

### Tab Switcher (pill)

```html
<div class="inline-flex items-center bg-gray-100 rounded-full p-1 border border-gray-200" id="x-tabs">
    <button type="button" class="x-tab-btn active px-5 py-2 rounded-full text-sm font-bold transition-all" data-x-tab="a">
        <i class="ph-bold ph-map-trifold mr-1.5"></i>Tab A
    </button>
    <button type="button" class="x-tab-btn px-5 py-2 rounded-full text-sm font-bold transition-all text-gray-600 hover:text-gray-900" data-x-tab="b">Tab B</button>
</div>
```
```css
.x-tab-btn.active { background: #fff; color: #111827; box-shadow: 0 1px 2px rgba(0,0,0,0.06); }
.x-tab-btn:not(.active) { color: #4b5563; }
```
Varian "tab hijau solid" (dipakai saat konten TIDAK berupa peta/list, tapi data hijau/capaian, mis. Target Realisasi): `.active { background: #5ab03c; color: #fff; }`.

### Search + Filter Toolbar

```html
<div class="flex flex-col sm:flex-row gap-3 mb-6">
    <div class="flex-1 flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2.5 shadow-sm focus-within:border-brand-300 transition-colors">
        <i class="ph-bold ph-magnifying-glass text-gray-400"></i>
        <input type="text" placeholder="Cari..." class="flex-1 bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none">
    </div>
    <select class="bg-white border border-gray-200 rounded-full px-4 py-2.5 shadow-sm text-sm font-semibold text-gray-700 focus:outline-none focus:border-brand-300 transition-colors">
        <option value="">Semua Kecamatan</option>
    </select>
</div>
```

### Kartu daftar item (list row, mis. daftar SPPG / penerima manfaat)

Pola "avatar ikon kiri + nama bold + subjudul abu + pill kecil" — dipakai berulang untuk semua daftar item:

```html
<div class="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-3.5 transition hover:border-brand-200 hover:bg-brand-50/30">
    <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
        <i class="ph-fill ph-{ikon} text-lg"></i>
    </span>
    <div class="min-w-0 flex-1">
        <p class="text-sm font-bold text-gray-900 truncate">Nama Item</p>
        <p class="mt-0.5 text-xs text-gray-500 truncate">Sub-label / kategori</p>
        <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-500">
            <span class="rounded-md bg-gray-100 px-2 py-0.5 font-bold text-gray-600">TAG</span>
            <span class="inline-flex items-center gap-1 font-semibold text-gray-600"><i class="ph-fill ph-users text-xs"></i>123 penerima</span>
        </div>
    </div>
</div>
```

### Progress bar capaian (dengan warna berdasar rasio)

```js
function ratioColor(ratio) {
    if (ratio >= 0.9) return { bar: '#5ab03c', text: 'text-brand-700', bg: 'bg-brand-50' };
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
<span class="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-brand-50 text-brand-700">Diterima Sesuai</span>
<span class="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-orange-50 text-orange-700">Diterima Sebagian</span>
<span class="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-red-50 text-red-700">Ada Kendala</span>
```

### Modal Detail (besar, di tengah, sticky header)

Dipakai untuk detail item yang datanya banyak (bukan modal konfirmasi kecil). **Selalu besar & di tengah**, bukan drawer kecil di pinggir — permintaan eksplisit dari pemilik produk karena datanya bisa panjang.

```html
<div class="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[100] hidden items-stretch md:items-center justify-center p-0 md:p-6" id="x-detail-overlay">
    <div class="bg-white w-full max-w-3xl h-full md:h-auto md:max-h-[90vh] md:rounded-[2rem] overflow-y-auto hide-scrollbar shadow-2xl relative flex flex-col">
        <div class="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-6 md:px-8 py-5 flex items-start justify-between gap-4 flex-shrink-0">
            <div class="min-w-0">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-2">Badge Status</span>
                <h3 class="text-xl md:text-2xl font-extrabold text-gray-900 leading-tight">Judul</h3>
                <p class="text-sm text-gray-500 font-semibold mt-0.5">Sub judul</p>
            </div>
            <button class="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 flex-shrink-0"><i class="ph-bold ph-x"></i></button>
        </div>
        <div class="p-6 md:p-8">
            <!-- Sub-blok pakai "kartu berjudul" di bawah ini untuk tiap kelompok informasi -->
        </div>
    </div>
</div>
```

### Kartu berjudul (dalam modal atau section padat data)

Header dengan ikon + judul + count di kanan, lalu isi (list/grid) di bawah — dipola dari referensi `mbg.sumedangkab.go.id`:

```html
<div class="rounded-2xl border border-gray-100 overflow-hidden mb-6">
    <div class="flex items-center justify-between border-b border-gray-100 bg-surface-100 px-4 py-3 sm:px-5">
        <div class="flex items-center gap-2.5 min-w-0">
            <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-700 flex-shrink-0"><i class="ph-fill ph-users-three text-sm"></i></span>
            <p class="text-sm font-extrabold text-gray-900 truncate">Judul Blok</p>
        </div>
        <p class="text-[11px] font-bold text-gray-400 flex-shrink-0">123 item</p>
    </div>
    <div class="p-4 sm:p-5">
        <div class="space-y-2.5 max-h-96 overflow-y-auto hide-scrollbar pr-1"><!-- list row items --></div>
    </div>
</div>
```

### Accordion (per kategori)

```css
.kec-item.open .kec-caret { transform: rotate(180deg); }
.kec-item.open .kec-body { max-height: 200px; padding-top: 0.75rem; }
.kec-body { max-height: 0; overflow: hidden; transition: max-height 0.3s ease, padding 0.3s ease; }
```
```html
<div class="kec-item bg-white border border-gray-100 rounded-2xl overflow-hidden" onclick="this.classList.toggle('open')">
    <button class="w-full flex items-center justify-between p-4 text-left">
        <span class="font-bold text-sm text-gray-900">Nama Kategori</span>
        <i class="ph-bold ph-caret-down text-gray-400 kec-caret transition-transform"></i>
    </button>
    <div class="kec-body px-4"><!-- detail --></div>
</div>
```

### Auto-scrolling slider (feed foto/kartu)

Container: `flex overflow-x-auto snap-x snap-mandatory gap-5 hide-scrollbar py-2 scroll-smooth`, tiap item: `w-[260px] snap-start flex-shrink-0`. JS auto-scroll + drag manual + pause-on-hover — lihat fungsi `setupAutoSlider(sliderId, speed)` di `landing-mbg.html` baris ~1160, salin apa adanya (generik, tidak spesifik ke satu section).

### Lightbox foto

Modal fullscreen-center standar (`fixed inset-0 bg-black/70 ... items-center justify-center`), gambar di atas (`h-56 sm:h-64`), detail teks di bawah dengan scroll sendiri (`overflow-y-auto`) kalau kontennya panjang.

### Tombol

| Jenis | Class |
|---|---|
| Primer (CTA utama, di atas hijau/gambar) | `bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-1` |
| Sekunder (di atas gelap/hijau) | `bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-full font-bold shadow-card hover:shadow-card-hover border border-white` |
| Kecil/inline (retry, toggle) | `px-5 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-full text-xs font-bold` |

Tombol **tidak pernah** pakai hijau solid sebagai warna utama tombol — hijau dipakai untuk data/state positif, hitam (`gray-900`) untuk aksi.

---

## 6. Motion

- Elemen masuk saat scroll: `animate-fade-in` + `delay-100/200/300/400` berjenjang (staggered) untuk grup elemen yang muncul bersamaan.
- Hover kartu: `hover-lift` (translateY -6px, easing overshoot ringan) — dipakai untuk kartu yang bisa diklik/punya makna interaktif, bukan semua kartu.
- Hover tombol besar: `hover:-translate-y-0.5` atau `hover:-translate-y-1` + shadow naik satu tingkat.
- Live/real-time indicator: dot hijau dengan `animate-ping` di belakang dot solid (pola "notifikasi hidup"), dipakai untuk menandakan data yang terus diperbarui.
- **Jangan** animasikan properti layout (width/height) langsung tanpa transition; selalu pasang `transition-all duration-300` atau spesifik.
- Skeleton shimmer 1.4s infinite ease — satu-satunya animasi "loading", jangan pakai spinner/spinner-icon untuk loading data section (spinner boleh untuk aksi sesaat seperti submit form).

---

## 7. Ikon (Phosphor)

- `ph-fill` → ikon solid, dipakai di badge/eyebrow, avatar kecil berwarna, status.
- `ph-duotone` → ikon 2 warna, dipakai di KPI card icon chip (kesan lebih "premium"/lembut).
- `ph-bold` → ikon di tombol/navigasi (garis tebal, netral).
- Ukuran ikon ikut konteks: `text-sm`/`text-base` di dalam badge kecil, `text-lg`/`text-xl` di icon chip 32-40px, `text-3xl`+ di kartu besar/empty state.

---

## 8. Konvensi Data & Loading (WAJIB untuk halaman yang fetch API)

Halaman-halaman ini mengambil data langsung dari API pemerintah (`api.bandungkab.go.id`, `aplikasi.bandungkab.go.id`) yang **lambat** (beberapa endpoint 60-90 detik) dan **kadang down**. Tiga aturan tidak bisa ditawar:

1. **Tidak ada data palsu/placeholder yang pernah tampil ke pengguna.** Section mulai kosong, tampilkan skeleton (`class="skeleton"` pada elemen teks/blok, bukan spinner) sampai data asli datang.
2. **Loading awal dibatasi ~10 detik.** Jangan biarkan seluruh halaman (atau satu section) menunggu endpoint TERLAMBAT. Pakai `Promise.race([Promise.allSettled(tasks), timeout10s])` untuk keputusan render pertama; endpoint yang belum selesai tetap skeleton dan menyusul sendiri begitu resolve (lihat `loadState` + `fetchAndTrack`/`fetchAndHandle` pattern di ketiga file: `landing-mbg.html`, `portal-mbgv2.html`, `dashboard-satgas-mbg.html`).
3. **Kalau API gagal, tampilkan error+retry per bagian** (`errorStateHtml(message, retryFnName)` — ikon `ph-wifi-slash` + pesan + tombol "Coba Lagi"), **bukan** seluruh halaman. Satu endpoint down tidak boleh membuat section lain (yang datanya sudah ada) ikut hilang.

Pola state per-resource (dipakai di semua 3 file):
```js
const loadState = { korwil: 'loading', target: 'loading', /* ... */ }; // 'loading' | 'done' | 'error'
```
Setiap render function memeriksa `loadState.xxx` sebelum memutuskan: skeleton / data asli / error+retry.

**Data cadangan (fallback statis)**: kalau memang terpaksa (API benar-benar tidak bisa diperbaiki dalam waktu dekat) dan pemilik produk secara eksplisit menyediakan angka cadangan, itu boleh dipakai — tapi ini keputusan pemilik produk per kasus, bukan default. Kalau dipakai, tanyakan dulu apakah perlu diberi label "data cadangan" atau ditampilkan seolah data biasa (kedua preferensi pernah dipakai di proyek ini tergantung konteks).

---

## 9. Tone Konten

- Bahasa Indonesia, formal-ramah (bukan bahasa birokrasi kaku, bukan juga bahasa startup yang terlalu playful).
- Angka selalu format `id-ID` (`.toLocaleString('id-ID')` → titik sebagai pemisah ribuan).
- Judul section: pernyataan singkat yang menonjolkan manfaat/hasil ("Sebaran & Daftar SPPG Kabupaten Bandung"), bukan judul generik ("Data SPPG").
- Hindari jargon teknis di UI publik (mis. "capaian" bukan "ratio", "belum dilaporkan" bukan "null"/"N/A").
- Untuk data yang tidak lengkap/tidak match antar sumber, selalu jujur ke pengguna (contoh nyata: laporan lapangan yang tidak match nama SPPG resmi ditampilkan sebagai "Laporan dari Kecamatan X" bukan dipaksakan seolah cocok).

---

## 10. Checklist Cepat Sebelum Selesai

- [ ] Section punya eyebrow badge + heading + description (§4)?
- [ ] Warna eyebrow section ini beda dari section sebelum/sesudahnya?
- [ ] Semua kartu pakai radius sesuai ukurannya (§2)?
- [ ] Tombol CTA utama `bg-gray-900`, bukan hijau?
- [ ] Kalau ada fetch API: skeleton dulu, timeout 10 detik, error+retry per bagian (§8)?
- [ ] Tidak ada angka/nama contoh yang bisa disalahartikan sebagai data asli?
- [ ] Ikon Phosphor konsisten (`ph-fill` badge, `ph-duotone` KPI, `ph-bold` tombol)?
- [ ] Font Plus Jakarta Sans, tidak ada font lain nyelip?

---

## 11. Prompt Starter untuk AI

Tempel ini di awal permintaan ke AI saat membuat halaman baru:

> Buatkan [landing page / dashboard] baru untuk program MBG Kab. Bandung sebagai satu file HTML mandiri (Tailwind CDN + Phosphor Icons + Plus Jakarta Sans, tanpa build step). Ikuti `DESIGN.md` di project ini untuk semua token warna, tipografi, radius, shadow, dan pola komponen (section header, KPI card, tab switcher, list row, modal detail, badge status). Kalau halaman ini fetch data dari API `bandungkab.go.id`, WAJIB ikuti pola loading di §8 DESIGN.md: skeleton dari awal (tanpa data palsu), loading awal dibatasi ~10 detik pakai `Promise.race`, dan error+retry per section — jangan blokir seluruh halaman menunggu endpoint paling lambat.
