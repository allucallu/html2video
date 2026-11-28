# Seri Aset Microstock 4K: `thermal-dither-ledger`

## Tahap 1 — Tema / Niche
- **Tema:** Mikrostruktur Pasar & Aliran Kuantitatif (*Market Microstructure & Quantitative Flow*)
- **Target Pembeli:** Kreator video esai ekonomi, bisnis, dan geopolitik, dokumenter investigasi, kanal berita finansial, serta konten komersial *fintech* dan teknologi finansial.
- **Keunggulan Produksi Prosedural (HTML/Canvas/SVG):** Presisi matematis 4K tanpa artefak kompresi, tekstur *1-bit Bayer dithering* murni yang mustahil didapat dari stock footage kamera biasa, bebas angka/emiten/mata uang spesifik sehingga laku global, serta *seamless loop* deterministik.

---

## Tahap 2 — Style Visual Terkunci
- **Nama Style:** *1-Bit Thermal Ticker & Dithered Ledger*
- **Referensi Estetika:** Pita *ticker tape* bursa klasik, kertas struk cetak termal transaksi berkecepatan tinggi, dan grafis *1-bit ordered dithering* (risograph monokrom / MacPaint) yang tajam dan anti-*AI slop*.
- **Palet Warna Terkunci:**
  - **Crisp Ivory (Utama):** `#F5F5F0` — pola *1-bit Bayer dithering*, garis *stipple/dashed*, dan tipografi teknis.
  - **Signal Crimson (Aksen Tunggal):** `#FF3B30` — penanda tunggal lonjakan volatilitas, sapuan likuiditas (*liquidity sweeps*), dan jalur kritis.
  - **Mid-Gray Dither (Tonal):** Dirender murni melalui kerapatan titik *1-bit Bayer dithering* `#F5F5F0` di atas `#000000` (tanpa gradasi abu-abu halus atau *blur*).
- **Background Komposit:** `#000000` (*Luma Matte / Screen / Add*) — digunakan seragam di seluruh 5 aset agar pola titik *dither* dan garis vektor langsung menyatu mulus sebagai lapisan komposit di atas *B-roll* editor.
- **Karakteristik Garis, Tipografi & Gerak:**
  - Nol gradasi murahan dan nol *neon glow*; kedalaman data diwakili kerapatan titik *Bayer ordered dithering* dan garis *stipple/dashed*.
  - Tipografi monospaced/teknis super bersih dengan *Tabular numbers*.
  - Gerak berirama *quantized/stepped* (seperti detak motor *stepper* printer termal dan *tick* bursa) yang kontras dengan pergeseran arus data kontinyu.

### Spesifikasi Teknis Wajib (Semua File)
- **Format:** Single-file standalone HTML (`animations/thermal-dither-ledger-01.html` s/d `05.html`) tanpa bundler/npm.
- **Resolusi Kanvas:** Terkunci `3840x2160` (4K 16:9), `margin: 0; padding: 0; overflow: hidden;`.
- **Bersih dari UI:** Tanpa tombol, slider, teks debug, FPS counter, watermark, atau scrollbar.
- **Determinisme:** Seluruh animasi digerakkan oleh fungsi waktu deterministik (`window.renderAtTime(t)`), tanpa `Math.random()` mentah, sehingga frame awal ($t = 0$) identik mutlak dengan frame akhir durasi loop.

---

## Tahap 3 — 5 Konsep Video Animasi (1 Seri / Bundle)

### 01. Dithered Liquidity Heatmap Waterfall
- **File:** `animations/thermal-dither-ledger-01.html`
- **Fungsi di Timeline:** *Ambient analytical background loop* / *Screen-mode overlay* bertekstur di atas *B-roll* gedung bursa, ruang server, atau latar narasi dokumenter investigasi.
- **Elemen Visual & Komposisi 4K:** Hamparan luas di pusat kanvas 4K berbingkai garis putus-putus, *tick marks*, dan lubang perforasi *tractor-feed* printer termal di sisi kiri-kanan. Peta panas kedalaman likuiditas bergulir vertikal ke atas menggunakan *1-bit Bayer ordered dithering* `#F5F5F0` di atas `#000000`, dibelah kurva *stepped mid-price* `#F5F5F0` dan 4 klaster sapuan likuiditas `#FF3B30`.
- **Koreografi Gerak:** *Marquee* vertikal (*Translate* Y ke atas dengan *Stepped animation* halus seperti tarikan rol printer termal), *Line drawing* pada jejak *mid-price*, serta *Pulse* singkat pada klaster `#FF3B30` saat melewati garis datum pemindai tengah.
- **Durasi & Seamless Loop:** **12 detik**. Medan kepadatan *heatmap* dan lubang perforasi menempuh tepat 1 periode spasial penuh dalam 12 detik sehingga $t = 0\text{s}$ dan $t = 12\text{s}$ identik mutlak.

### 02. Thermal Receipt Ledger Feed
- **File:** `animations/thermal-dither-ledger-02.html`
- **Fungsi di Timeline:** *Side-column overlay* vertikal (sisi kanan/kiri layar via *Screen/Add*) untuk memvisualisasikan audit transaksi, aliran dana, atau catatan buku besar (*ledger*) di samping subjek wawancara.
- **Elemen Visual & Komposisi 4K:** Satu pita kolom vertikal ramping bergaya struk cetak termal di sisi kanan-tengah kanvas dengan tepi perforasi mikro dan garis putus-putus `#F5F5F0`. Memuat deretan baris audit abstrak (*Tabular numbers*, kode kanal, lot, dan *1-bit stipple bar*) serta baris anomali `#FF3B30`.
- **Koreografi Gerak:** Baris demi baris dicetak naik menggunakan *Stepped animation* ala motor *stepper* printer termal (*Ease-out* tajam `cubic-bezier(0.23, 1, 0.32, 1)`), dengan *Typewriter* mikro dan *Reveal* berbasis *Clip-path* pada baris terbaru.
- **Durasi & Seamless Loop:** **10 detik**. Daftar deterministik 20 baris dicetak tepat 2 baris/detik sehingga berputar 1 siklus penuh dan identik di $t = 0\text{s}$ dan $t = 10\text{s}$.

### 03. Cross-Market Correlation Node Web
- **File:** `animations/thermal-dither-ledger-03.html`
- **Fungsi di Timeline:** Elemen infografis / *overlay* konseptual untuk menjelaskan jaringan antar-pasar, efek domino krisis, arbitrase, atau perpindahan modal lintas-sektor (*capital routing*).
- **Elemen Visual & Komposisi 4K:** Komposisi jaringan asimetris di pusat kanvas berisi 7 simpul pasar *1-bit dithered* `#F5F5F0` (`N-01` s/d `N-07`) yang terhubung oleh jalur vektor *stipple/dashed*, paket piksel mengalir, dan jalur rambatan kritis `#FF3B30`.
- **Koreografi Gerak:** Paket data meluncur lewat *Translate* *Linear* terkuantisasi (*Stepped animation*), memicu *Ripple* kotak 1-bit dan *Scale* mikro (*Origin-aware animation*) di simpul tujuan secara berantai (*Stagger* & *Orchestration*).
- **Durasi & Seamless Loop:** **12 detik**. Setiap jalur paket memiliki periode pembagi bulat dari 12 detik (`2s`, `3s`, `4s`, `6s`), dan gelombang `#FF3B30` menyelesaikan tepat 2 siklus penuh.

### 04. Radial Market Cycle & Liquidity Clock
- **File:** `animations/thermal-dither-ledger-04.html`
- **Fungsi di Timeline:** *Centerpiece* / *HUD overlay* dokumenter untuk memvisualisasikan siklus sesi pasar global, rotasi likuiditas 24 jam, atau fase ekspansi-kontraksi ekonomi.
- **Elemen Visual & Komposisi 4K:** Instrumen dial melingkar presisi berisi tiga cincin konsentris bertekstur *1-bit Bayer dither* `#F5F5F0` (12 sektor sudut), *tick marks* derajat, jarum sapuan `#FF3B30`, dan kotak pembacaan *Tabular numbers* di kanan dial.
- **Koreografi Gerak:** Jarum `#FF3B30` berputar *Linear* (*Rotate* konstan 1 putaran penuh), memicu *Pulse* kepadatan titik (*Stepped animation*) yang meluruh perlahan (*Follow-through*), cincin luar berputar berlawanan arah, dan angka berganti lewat *Number ticker*.
- **Durasi & Seamless Loop:** **12 detik**. Jarum utama tepat $360^\circ$, cincin luar tepat $-30^\circ$ (simetri 12 sektor), dan fungsi kepadatan radial periodik murni terhadap $\theta = 2\pi(t/12)$.

### 05. 1-Bit Bayer Dither Dissolve Wipe
- **File:** `animations/thermal-dither-ledger-05.html`
- **Fungsi di Timeline:** *Full-frame Luma Matte / Screen transition wipe* bergaya cetak termal 1-bit untuk berpindah antar-klip atau antar-bab di timeline editor.
- **Elemen Visual & Komposisi 4K:** Kanvas penuh 4K yang bermula `#000000`, lalu sapuan gelombang matriks *Bayer 8×8 ordered dithering* `#F5F5F0` merambat dari kiri ke kanan (dipimpin garis pemindai `#FF3B30`) hingga menutup 100% bidang solid `#F5F5F0` di pertengahan durasi, lalu terurai kembali ke `#000000`.
- **Koreografi Gerak:** Ambang batas *Bayer dithering* menyapu horizontal lewat *Reveal* dengan *Asymmetric easing* terkuantisasi 16 tingkat (*Stepped animation*) dan garis `#FF3B30` melesat (*Translate* X).
- **Durasi & Seamless Loop:** **8 detik**. Kosong `#000000` pada `0–0.4s`, menutup 100% `#F5F5F0` pada `3.7–4.3s` (titik *cut* tepat di `t = 4.0s`), lalu terurai kembali ke `#000000` pada `7.6–8.0s`.
