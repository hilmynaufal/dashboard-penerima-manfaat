# Mapping Jenis Kelompok Penerima Manfaat
## SPPG (Realisasi) → Target Wilayah

> Mapping antara field `jenis_kelompok_penerima_manfaat` dari form input SPPG
> ke kolom target penerima manfaat per wilayah.

---

## Tabel Mapping Lengkap

| Kode Form SPPG | Label di Form | Kolom Target | Keterangan |
|---|---|---|---|
| `Pendidikan Anak Usia Dini` | Pendidikan Anak Usia Dini | `PAUD` | |
| `Taman Kanak-Kanak` | Taman Kanak-Kanak | `TK` | |
| `Raudhatul Athfal` | Raudhatul Athfal | `RA` | |
| `Sekolah Dasar (Kelas 1–3)` | SD Kelas 1–3 | `SD` | Digabung dengan SD 4–6 |
| `Sekolah Dasar (Kelas 4–6)` | SD Kelas 4–6 | `SD` | Digabung dengan SD 1–3 |
| `Madrasah Ibtidaiyah (Kelas 1–3)` | MI Kelas 1–3 | `MI` | Digabung dengan MI 4–6 |
| `Madrasah Ibtidaiyah (Kelas 4–6)` | MI Kelas 4–6 | `MI` | Digabung dengan MI 1–3 |
| `Sekolah Menengah Pertama` | SMP | `SMP` | |
| `Madrasah Tsanawiyah` | MTs | `MTs` | |
| `Sekolah Menengah Atas` | SMA | `SMA` | |
| `Madrasah Aliyah` | MA | `MA` | |
| `Sekolah Menengah Kejuruan` | SMK | `SMK` | |
| `Madrasah Aliyah Kejuruan` | MAK | `MA` | Digabung ke MA (tidak ada kolom MAK di target) |
| `Sekolah Luar Biasa` | SLB | `SLB` | |
| `Pusat Kegiatan Belajar Masyarakat` | PKBM | `PKBM` | |
| `Pondok Pesantren` | Pesantren | `PESANTREN` | |
| `Bawah Lima Tahun` | Balita | `BALITA` | |
| `Bawah Tiga Tahun` | Batita | `BALITA` | Digabung ke BALITA (tidak ada kolom BATITA di target) |
| `Ibu Hamil` | Bumil | `BUMIL` | |
| `Ibu Menyusui` | Busui | `BUSUI` | |
| `Sekolah Rakyat Setara SD Kelas 1–3` | SR-SD 1–3 | `SD` | Disetarakan ke SD |
| `Sekolah Rakyat Setara SD Kelas 4–6` | SR-SD 4–6 | `SD` | Disetarakan ke SD |
| `Sekolah Rakyat Setara SMP` | SR-SMP | `SMP` | Disetarakan ke SMP |
| `Sekolah Rakyat Setara SMA` | SR-SMA | `SMA` | Disetarakan ke SMA |
| `Anak Usia Sekolah Tidak Sekolah` | AUS | *(diabaikan)* | Tidak ada padanan di target |
| `Pendidikan Seminari` | Seminari | *(diabaikan)* | Tidak ada padanan di target |

---

## Kolom Target Tanpa Padanan Langsung di Form

| Kolom Target | Keterangan |
|---|---|
| `KB` (Kelompok Bermain) | Masuk via form sebagai "Pendidikan Anak Usia Dini" → `PAUD` |
| `TPA` (Taman Penitipan Anak) | Masuk via form sebagai "Pendidikan Anak Usia Dini" → `PAUD` |
| `SPS` (Satuan PAUD Sejenis) | Masuk via form sebagai "Pendidikan Anak Usia Dini" → `PAUD` |

> **Catatan:** KB, TPA, dan SPS tidak dapat dibedakan dari form SPPG karena
> ketiganya masuk sebagai satu pilihan "Pendidikan Anak Usia Dini".
> Realisasi PAUD dari form mencakup gabungan KB + TPA + SPS + PAUD umum.

---

## Ringkasan Pengelompokan

### Ibu dan Anak Usia Dini
- `Ibu Hamil` → **BUMIL**
- `Ibu Menyusui` → **BUSUI**
- `Bawah Tiga Tahun` → **BALITA**
- `Bawah Lima Tahun` → **BALITA**

### PAUD
- `Pendidikan Anak Usia Dini` → **PAUD** *(termasuk KB, TPA, SPS)*
- `Taman Kanak-Kanak` → **TK**
- `Raudhatul Athfal` → **RA**

### Pendidikan Dasar
- `Sekolah Dasar (Kelas 1–3)` → **SD**
- `Sekolah Dasar (Kelas 4–6)` → **SD**
- `Sekolah Rakyat Setara SD Kelas 1–3` → **SD**
- `Sekolah Rakyat Setara SD Kelas 4–6` → **SD**
- `Madrasah Ibtidaiyah (Kelas 1–3)` → **MI**
- `Madrasah Ibtidaiyah (Kelas 4–6)` → **MI**

### Pendidikan Menengah
- `Sekolah Menengah Pertama` → **SMP**
- `Sekolah Rakyat Setara SMP` → **SMP**
- `Madrasah Tsanawiyah` → **MTs**
- `Sekolah Menengah Atas` → **SMA**
- `Sekolah Rakyat Setara SMA` → **SMA**
- `Madrasah Aliyah` → **MA**
- `Madrasah Aliyah Kejuruan` → **MA**
- `Sekolah Menengah Kejuruan` → **SMK**

### Pendidikan Khusus & Nonformal
- `Sekolah Luar Biasa` → **SLB**
- `Pusat Kegiatan Belajar Masyarakat` → **PKBM**
- `Pondok Pesantren` → **PESANTREN**

### Diabaikan (Tidak Ada Padanan)
- `Anak Usia Sekolah Tidak Sekolah` (AUS)
- `Pendidikan Seminari`

---

*Dibuat: 2026-06-26*
