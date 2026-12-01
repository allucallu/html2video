# Brief Seri Animasi Microstock: Grafik Rekap Tahunan & Linimasa (*Year-in-Review & Annual Timeline*)

## Tahap 1: Tema / Niche
- **Tema Terpilih:** Grafik Rekap Tahunan & Linimasa (*Year-in-Review & Annual Timeline*)
- **Target Pembeli:** Editor video YouTube (*Year in Review*, video esai), rumah produksi dokumenter & berita kilas balik akhir tahun, serta tim komunikasi korporasi (*annual report*).
- **Keunggulan Teknis:** Bersifat geometris, deterministik, *evergreen* (tidak terpaku pada satu angka tahun tertentu), dan tajam di resolusi 4K sebagai *overlay* di atas footage narasi maupun B-roll.

## Tahap 2: Style Visual
- **Arah Visual:** Swiss Editorial Broadcast & Financial Data
- **Referensi Estetika:** Infografis dokumenter *Vox*, *Financial Times*, dan *The Economist*, dipadukan dengan disiplin grid tipografi Swiss (*International Typographic Style*).
- **Palet Warna:**
  - Background Komposit: `#000000` (Hitam Pekat — *Blending Mode Screen / Add / Luma Matte*)
  - Primer (Struktur & Label Aktif): Warm Off-White `#F4F3EE`
  - Sekunder (Data Tercatat): Cool Silver `#9A9E9F`
  - Struktur Grid & Elemen Pasif: Muted Slate `#4A525A`
  - Aksen Utama (*Milestone* & Indikator Aktif): International Vermilion `#E63926`
- **Tipografi & Garis:**
  - Neo-grotesque bersih (`Inter` / `Helvetica Neue`) untuk label bulan/kuartal, dipadukan angka *tabular monospace* (`IBM Plex Mono`) untuk hari & persentase agar bebas pergeseran horizontal.
  - Garis *hairline* presisi (`1.5px–2.5px`), *tick marks* terukur, dan gerak *asymmetric ease-out* yang tegas.

## Tahap 3: 5 Konsep Aset (1 Seri / Bundle)

| No | Judul Aset | Nama File | Fungsi di Timeline Editor | Durasi Loop |
|---|---|---|---|---|
| 1 | Horizontal Annual Timeline Scrubber | `animations/horizontal-annual-timeline-scrubber.html` | *Lower-third / horizontal overlay* kronologi bulan (`JAN`–`DEC`) | 12s |
| 2 | Radial 365-Day Cycle & Quarter Dial | `animations/radial-365-day-cycle-dial.html` | Elemen infografis *centerpiece* / *side-panel* siklus 365 hari | 12s |
| 3 | Quarterly Performance & Monthly Bar Chart | `animations/quarterly-performance-bar-chart.html` | Infografis data pertumbuhan bulanan & tren kuartal (`Q1`–`Q4`) | 10s |
| 4 | 52-Week Annual Calendar Matrix | `animations/52-week-annual-calendar-matrix.html` | *Background loop* / *full-screen overlay* matriks 52×7 hari | 12s |
| 5 | Editorial Quarter & Year-End Wipe Transition | `animations/editorial-year-end-wipe-transition.html` | *Transition overlay* / *chapter divider* antar segmen bulan/tahun | 8s |

---

### Detail Konsep #1: Horizontal Annual Timeline Scrubber
- **File:** `animations/horizontal-annual-timeline-scrubber.html`
- **Komposisi:** *Lower-third broadcast overlay* dengan *safe margin* ketat (`160px` kiri/kanan pada ruang logis 2K `2560×1440`, di-render pada *backing buffer* native 4K `3840×2160`).
- **Elemen:** Baris header editorial (badge kuartal `Q1`–`Q4`, nama bulan aktif, *number ticker* `DAY 001 / 365` & persentase `00.0%`), rel linimasa 12 bulan dengan *tick marks* mingguan, jarum indikator *vermilion* (`#E63926`), serta braket kuartal bawah.
- **Koreografi & Seamless Loop (12s):**
  - `0.0s–10.8s`: Sapuan 12 bulan (`0.9s`/bulan) dengan ritme editorial asimetris (`0.3 * u + 0.7 * easeOutQuart(u)`).
  - `10.8s–11.2s`: *Hold* singkat dan *completion pulse* di `DAY 365 / 365` (`100.0%`).
  - `11.2s–12.0s`: *Continuity reset wipe* (`easeInOutQuart` / `easeInOutQuint`) yang menyapu garis progres keluar ke kanan sekaligus mengembalikan jarum mulus ke `JAN`, memastikan `t = 0s` dan `t = 12s` identik 100%.
