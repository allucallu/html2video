# Seri Aset Microstock 4K: `splitflap-market-flow`

## Tahap 1 — Tema / Niche
- **Tema:** Mikrostruktur Pasar & Aliran Kuantitatif (*Market Microstructure & Quantitative Flow*)
- **Target Pembeli:** Kreator video esai ekonomi, bisnis, dan geopolitik, kanal berita finansial, dokumenter investigasi, serta presentasi/iklan perusahaan *fintech* dan investasi.
- **Keunggulan Produksi Prosedural (HTML/Canvas/SVG):** Presisi matematis tanpa klise *candlestick* 3D murahan, bebas angka/emiten/mata uang spesifik sehingga laku global, ketajaman garis vektor 1080p/4K sempurna, serta *seamless loop* deterministik.

---

## Tahap 2 — Style Visual Terkunci
- **Nama Style:** *Industrial Split-Flap & Neo-Brutalist Grid*
- **Referensi Estetika:** Papan *split-flap* mekanis lantai bursa Eropa (Solari Udine), desain instrumen industri Dieter Rams (Braun), dan arsitektur grid Neo-Brutalisme modern yang bersih dan anti-*AI slop*.
- **Palet Warna Terkunci:**
  - **Carbon Matte (Utama / Struktur Gelap):** `#141414` — bingkai *monoline*, sel *split-flap*, kontur tegas, dan bayangan solid arsitektural.
  - **Warm Bone (Permukaan Terang):** `#EAE7DF` — panel instrumen, bidang data solid, dan angka *split-flap* kontras tinggi.
  - **International Safety Orange (Aksen Tunggal):** `#FF4D00` — aliran likuiditas dominan, garis sumbu *spread*, ambang batas (*threshold*), dan indikator aktif.
- **Background Komposit:** `#00FF00` (*Chroma Key*) — digunakan seragam di seluruh 5 aset agar blok solid gelap/terang dan batas kontur tegas tetap 100% opak tanpa transparansi saat dikomposit di timeline editor (palet bebas unsur hijau).
- **Karakteristik Garis, Tipografi & Gerak:**
  - Garis bingkai *monoline* tegas dengan sudut tajam, *registration notches*, dan pembagian kompartemen asimetris yang rapi.
  - Tipografi *grotesk* geometris dan *monospace* dengan *Tabular numbers* khusus kode indeks abstrak dan metrik kuantitatif.
  - Gerak berbobot dan mekanis (*snappy* tanpa pantulan/*bounce*) seperti pergeseran *relay* atau papan *split-flap* yang terkunci pada grid.

### Spesifikasi Teknis Wajib (Semua File)
- **Format:** Single-file standalone HTML (`animations/splitflap-market-flow-01.html` s/d `05.html`) tanpa bundler/npm.
- **Resolusi Kanvas:** Landscape 16:9 (`1920x1080` default dengan penskalaan otomatis ke `3840x2160` 4K saat dirender di viewport 4K atau via `?res=4k` / `window.setResolution(3840, 2160)`), `margin: 0; padding: 0; overflow: hidden;`.
- **Bersih dari UI:** Tanpa tombol, slider, teks debug, FPS counter, watermark, atau scrollbar.
- **Determinisme:** Seluruh animasi digerakkan oleh fungsi waktu deterministik (`window.renderAtTime(t)`), tanpa `Math.random()` mentah, sehingga frame awal ($t = 0$) identik mutlak dengan frame akhir durasi loop.

---

## Tahap 3 — 5 Konsep Video Animasi (1 Seri / Bundle)

### 01. Split-Flap Order Book Matrix
- **File:** `animations/splitflap-market-flow-01.html`
- **Fungsi di Timeline:** *Hero B-roll* / *background loop* atau *centerpiece* infografis untuk pembuka segmen video esai ekonomi, dokumenter finansial, dan presentasi *fintech*.
- **Elemen Visual & Komposisi 4K:** Satu papan mekanis *split-flap* Neo-Brutalis berskala besar di pusat kanvas dengan margin aman di tepi `#00FF00`. Terbagi asimetris dalam bingkai `#141414` ber-notch sudut: sisi kiri berisi 8 baris sel *split-flap* `#141414` (4 sisi *Ask* `▼` + 4 sisi *Bid* `▲` dipisahkan rel *Mid-Spread*) dengan angka indeks abstrak `#EAE7DF` (*Tabular numbers*) dan engsel horizontal; sisi kanan berisi batang kedalaman likuiditas (*depth bars*) modular dengan baris blok dominan `#FF4D00`.
- **Koreografi Gerak:** *Orchestration* mekanis: baris sel angka membalik dengan *3D tilt / Flip* (rotasi sumbu X, *Ease-out* tajam tanpa pantulan) secara *Stagger* dari atas ke bawah. Bersamaan dengan setiap detak *flip*, batang kedalaman di kanan menyesuaikan panjangnya lewat *Continuity transition* (*Cubic-bezier* tegas) dan memicu *Pulse* singkat pada sel aksen `#FF4D00`.
- **Durasi & Seamless Loop:** **12 detik**. Empat *state* deterministik berganti setiap 3 detik dengan *stagger* 0.08 detik per baris; siklus terakhir membalik kembali persis ke *state* awal sehingga frame $t = 0\text{s}$ dan $t = 12\text{s}$ identik mutlak.

### 02. Liquidity Spread & Equilibrium Balance
- **File:** `animations/splitflap-market-flow-02.html`
- **Fungsi di Timeline:** Elemen infografis / *overlay* analitis untuk memvisualisasikan tarik-menarik suplai-permintaan, pelebaran *spread*, atau keseimbangan pasar di atas footage wawancara/dokumenter.
- **Elemen Visual & Komposisi 4K:** Modul horizontal lebar di pusat/bawah-tengah kanvas berbingkai `#141414` dengan dasar bidang `#EAE7DF`. Dua susunan blok likuiditas bertingkat saling mendorong dari kiri dan kanan menuju satu garis sumbu tengah (*mid-price divider*) `#FF4D00`. Dilengkapi *tick marks* presisi di sumbu atas-bawah serta dua kotak *split-flap* mini di kedua ujung untuk rasio keseimbangan (*Tabular numbers*).
- **Koreografi Gerak:** Garis sumbu `#FF4D00` bergeser bolak-balik secara *Alternate (yoyo)* dengan *Asymmetric easing*. Blok kedua sisi menyusut-memanjang lewat *Scale* yang terikat pada tepi (*Origin-aware animation*) dengan *Follow-through* berlapis (*Stagger* per tingkat), sementara kotak angka berdetak lewat *Number ticker* (*Stepped animation*).
- **Durasi & Seamless Loop:** **10 detik**. Posisi sumbu dikendalikan kombinasi harmonik periodik $x(t) = A\sin(2\pi t / 10) + B\sin(4\pi t / 10)$ sehingga posisi, kecepatan, dan pembacaan angka di $t = 0\text{s}$ dan $t = 10\text{s}$ identik sempurna.

### 03. High-Frequency Tick Tape & Execution Ribbon
- **File:** `animations/splitflap-market-flow-03.html`
- **Fungsi di Timeline:** *Lower-third* / *border overlay* untuk memberi nuansa aliran transaksi pasar aktif (*market tape*) tanpa menghalangi subjek utama di area tengah video.
- **Elemen Visual & Komposisi 4K:** Dua pita modular Neo-Brutalis bertumpuk di bagian bawah kanvas, seluruhnya berbingkai `#141414` dengan kompartemen kotak `#EAE7DF` dan blok eksekusi besar `#FF4D00`. Di ujung kiri terpasang modul kepala instrumen bergaya Dieter Rams dengan indikator kotak `#FF4D00` dan penanda indeks, sementara area kanan berisi rangkaian kartu kode abstrak (`A-04`, `B-19`, panah vektor, dan bar volume mikro).
- **Koreografi Gerak:** Deretan kartu transaksi meluncur ke kiri menggunakan *Marquee* (*Linear* konstan) yang dipadukan *Stepped animation* mikro (detak *ratchet* halus tiap melewati garis kompartemen). Setiap kali blok `#FF4D00` melintasi gerbang kiri, modul indikator memicu *Pulse* tajam dan satu kali *3D tilt / Flip* pada penghitung (*Tabular numbers*).
- **Durasi & Seamless Loop:** **8 detik**. Panjang total rangkaian kartu adalah kelipatan bilangan bulat dari lebar modul; kecepatan *Translate* X dikunci menempuh tepat 1 siklus pola penuh dalam 8 detik.

### 04. Quantitative Volatility & Spread Histogram
- **File:** `animations/splitflap-market-flow-04.html`
- **Fungsi di Timeline:** Elemen infografis / *side-panel HUD* untuk menampilkan lonjakan volatilitas, volume transaksi, atau dinamika siklus ekspansi-kontraksi pasar.
- **Elemen Visual & Komposisi 4K:** Panel instrumen asimetris berbingkai `#141414` di atas bidang `#EAE7DF`, memuat 24 kolom batang histogram modular yang tersusun dari segmen blok terpisah (*discrete stacked bricks* `#141414`). Satu garis ambang (*threshold line*) horizontal `#FF4D00` memotong bagian atas; setiap blok yang melampaui garis ini menyala `#FF4D00`. Dilengkapi *crosshair* pemindai vertikal, skala *tick marks* di kiri, dan pembacaan nilai puncak *split-flap* di sudut kanan atas.
- **Koreografi Gerak:** Gelombang amplitudo merambat melintasi 24 kolom dengan *Stagger* halus, namun tinggi kolom terkuantisasi ke kelipatan tinggi blok (*Stepped animation*). *Crosshair* menyapu kolom kiri ke kanan secara *Linear*, sementara pembacaan puncak di sudut kanan berganti lewat *Number ticker* (*Tabular numbers*, *Ease-out* cepat).
- **Durasi & Seamless Loop:** **12 detik**. Amplitudo tiap kolom memakai fungsi gelombang berjalan periodik berbasis fase $\theta = 2\pi(t / 12)$ dengan frekuensi bilangan bulat, dan *crosshair* menyelesaikan tepat 2 sapuan penuh.

### 05. Split-Flap Mechanical Shutter Wipe
- **File:** `animations/splitflap-market-flow-05.html`
- **Fungsi di Timeline:** *Full-frame transition wipe* untuk berpindah antar-klip atau antar-bab video di timeline editor (lewat *Chroma Key* `#00FF00`).
- **Elemen Visual & Komposisi 4K:** Grid penuh berisi 6×4 (24) bilah *split-flap* Neo-Brutalis raksasa berwarna `#141414` dan `#EAE7DF` dengan garis pemisah tegas, angka indeks mikro di sudut tiap bilah, serta satu jalur diagonal bilah aksen `#FF4D00`. Kanvas kosong `#00FF00` di awal dan akhir, lalu tertutup rapat 100% di pertengahan durasi sebagai titik *cut* editor.
- **Koreografi Gerak:** Ke-24 bilah masuk dengan *3D tilt / Flip* (berputar dari $90^\circ$ terbuka menuju $0^\circ$ tertutup rapat) memakai *Stagger* diagonal kiri-atas ke kanan-bawah dan *Asymmetric easing* (menutup cepat dan mantap dengan *Anticipation* tipis, tanpa *bounce*). Setelah menahan tertutup penuh selama 0.6 detik, seluruh bilah terlipat terbuka keluar hingga kanvas bersih kembali.
- **Durasi & Seamless Loop:** **8 detik**. Kanvas kosong `#00FF00` pada `0–0.5s`, tertutup rapat 100% pada `3.7–4.3s` (titik *cut* tepat di `t = 4.0s`), dan kembali kosong `#00FF00` pada `7.5–8.0s`.
