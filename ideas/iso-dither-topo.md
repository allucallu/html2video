# Seri Aset Microstock 4K: `iso-dither-topo`

## Tahap 1 — Tema / Niche
- **Tema:** Kartografi Topografi & Navigasi Spasial (*Topographic Cartography & Spatial Navigation*)
- **Target Pembeli:** Editor video esai geopolitik/sejarah (gaya Vox/Johnny Harris), dokumenter investigasi, kreator ekspedisi/perjalanan, dan presentasi komersial/infrastruktur.
- **Keunggulan Produksi Prosedural (HTML/Canvas/SVG):** Presisi matematis 4K tanpa artefak kompresi, pola *1-bit dithering* dan garis vektor 1-piksel yang tajam sempurna, serta *seamless loop* deterministik berbasis fungsi periodik.

---

## Tahap 2 — Style Visual Terkunci *(Hybrid)*
- **Nama Style:** *2.5D Isometric Dithered Survey Print* (perpaduan **2.5D Isometric Terrain Architecture** + **1-Bit Dithered Survey Print**)
- **Referensi Estetika:** Maket topografi arsitektural aksonometrik, peta cetak *risograph*, teknik *1-bit Bayer/stippling dithering* untuk bayangan lereng, serta bingkai editorial Neo-Brutalis yang bersih dan anti-*AI slop*.
- **Palet Warna Terkunci:**
  - **Hitam Tinta (Utama):** `#111111` — garis tepi vektor tegas, bingkai kartu, dan pola *1-bit dithering*.
  - **Putih Kertas Gading (Permukaan):** `#F5F2EB` — bidang kontur solid, piringan instrumen, dan panel label.
  - **Merah Sinyal / Vermilion (Aksen Tunggal):** `#FF3B1D` — rute navigasi, bidang pemindai, jarum kompas, *pin* elevasi, dan pita aksen puncak.
- **Background Komposit:** `#00FF00` (*Chroma Key*) — digunakan seragam di seluruh 5 aset agar bidang putih gading dan tinta hitam pekat tetap 100% opak saat dikomposit di timeline editor.
- **Karakteristik Garis, Tipografi & Gerak:**
  - Garis *monoline* arsitektural tegas dengan *occlusion* (penutupan lapisan belakang secara solid) dan arsiran *1-bit dithering* yang kepadatannya mengikuti kemiringan/kedalaman.
  - Tipografi monospace / sans-serif geometris dengan *Tabular numbers* khusus angka koordinat, elevasi, dan derajat azimuth (bebas teks bahasa spesifik agar laku secara global).
  - Nuansa gerak presisi, berbobot, dan deterministik (*seamless loop* murni berbasis waktu $t$, tanpa `Math.random()` mentah).

### Spesifikasi Teknis Wajib (Semua File)
- **Format:** Single-file standalone HTML (`animations/iso-dither-topo-01.html` s/d `05.html`) tanpa bundler/npm.
- **Resolusi Kanvas:** Terkunci `3840x2160` (4K 16:9), `margin: 0; padding: 0; overflow: hidden;`.
- **Bersih dari UI:** Tanpa tombol, slider, teks debug, FPS counter, watermark, atau scrollbar.
- **Determinisme:** Seluruh animasi digerakkan oleh fungsi waktu deterministik & *seeded PRNG* (jika perlu), sehingga frame awal ($t = 0$) identik mutlak dengan frame akhir durasi loop.

---

## Tahap 3 — 5 Konsep Video Animasi (1 Seri / Bundle)

### 01. Isometric Dithered Relief Terrain
- **File:** `animations/iso-dither-topo-01.html`
- **Fungsi di Timeline:** *Hero B-roll* / *background loop* konseptual untuk pembuka segmen, latar *voice-over* dokumenter, atau latar *title card*.
- **Elemen Visual & Komposisi 4K:** Satu lempeng maket topografi isometrik 2.5D berskala besar di pusat kanvas 4K (dengan margin aman di tepi). Terdiri dari 10–12 lapisan teras elevasi bertumpuk berwarna `#F5F2EB` bergaris `#111111` dengan dinding vertikal/lereng berpola *1-bit dithering* yang makin rapat di sisi bayangan. Tiga *pin* elevasi vertikal tipis berujung `#FF3B1D` melayang di atas puncak, disertai grid koordinat dasar dan label elevasi (*Tabular numbers*).
- **Koreografi Gerak:** *Orchestration* gelombang elevasi periodik (*Float* dan *Morph* halus pada kontur) dengan *Stagger* antar-lapisan teras sehingga relief terasa "bernapas" secara mekanis-organik. Kepadatan pola *dithering* bergeser dengan *Stepped animation* ringan, sementara *pin* merah mengikuti puncak dengan *Follow-through* lembut dan *Number ticker* pada angka elevasi.
- **Durasi & Seamless Loop:** **12 detik**. Medan elevasi dihitung dari kombinasi fungsi trigonometri periodik berbasis sudut fase $\theta = 2\pi(t / 12)$ dengan kelipatan frekuensi bilangan bulat, sehingga kondisi pada $t = 12\text{s}$ identik mutlak dengan $t = 0\text{s}$.

### 02. Isometric Route & Waypoint Tracer
- **File:** `animations/iso-dither-topo-02.html`
- **Fungsi di Timeline:** Elemen infografis/overlay untuk memvisualisasikan rute perjalanan, rantai pasok, jalur ekspedisi, atau perpindahan lokasi.
- **Elemen Visual & Komposisi 4K:** Hamparan lempeng grid isometrik memanjang diagonal di kanvas 4K, berisi 3 gundukan relief topografi bertingkat bertekstur *1-bit dithering* dan 4 prisma *waypoint* berbingkai `#111111`. Rute tebal `#FF3B1D` (dengan bayangan garis putus-putus di permukaan medan) merayap melewati lekukan kontur menghubungkan 4 *waypoint*, masing-masing dilengkapi label koordinat numerik ringkas.
- **Koreografi Gerak:** Rute tergambar lewat *Line drawing* dari titik A → D menggunakan *Asymmetric easing* (meluncur cepat di jalur lurus, melambat presisi saat mendekati titik). Tiap *waypoint* yang tersentuh aktif dengan *Pop in* (*Origin-aware animation* dari pangkal titik), diikuti *Ripple* belah ketupat isometrik dan *Reveal* kartu koordinat. Di paruh akhir, rute dan titik mundur rapi (*Exit*) dengan *Stagger* terbalik.
- **Durasi & Seamless Loop:** **10 detik**. Siklus deterministik: *Enter & Trace* (`0–5.5s`) → *Pulse* aktif (`5.5–7s`) → *Reverse Exit* (`7–10s`), kembali ke hamparan medan bersih yang identik di $t = 0\text{s}$ dan $t = 10\text{s}$.

### 03. Cross-Section Elevation Scanner
- **File:** `animations/iso-dither-topo-03.html`
- **Fungsi di Timeline:** Elemen infografis teknis / *overlay* analisis profil ketinggian dan pemindaian data spasial.
- **Elemen Visual & Komposisi 4K:** Komposisi asimetris dua panel terhubung: di sisi kiri-tengah berdiri blok topografi isometrik 2.5D berarsir *1-bit dithering* yang diiris bidang pemindai vertikal `#FF3B1D`; di sisi kanan-bawah tertata kotak grafik penampang melintang (*elevation profile*) 2D berbingkai `#111111` dengan isian *dithering* di bawah kurva dan skala metrik.
- **Koreografi Gerak:** Bidang pemindai menyapu blok isometrik bolak-balik menggunakan *Alternate (yoyo)* dengan *Ease-in-out* yang berbobot. Secara sinkron (*Continuity transition*), kurva penampang 2D di kanan melakukan *Morph* secara *real-time* mencerminkan irisan kontur tepat di posisi bidang pemindai, disertai *Number ticker* (*Tabular numbers*) yang terkuantisasi (*Stepped animation*) untuk jarak & elevasi maksimum.
- **Durasi & Seamless Loop:** **8 detik**. Posisi bidang pemindai dikendalikan fungsi $p(t) = 0.5 - 0.5\cos(2\pi t / 8)$, sehingga pada $t = 0\text{s}$ dan $t = 8\text{s}$ pemindai berhenti halus (*zero velocity*) di posisi awal yang identik.

### 04. Isometric Compass Rose & Spatial Radar
- **File:** `animations/iso-dither-topo-04.html`
- **Fungsi di Timeline:** *Corner HUD* / overlay navigasi, penanda orientasi arah di atas *drone footage*, atau elemen transisi bab dokumenter.
- **Elemen Visual & Komposisi 4K:** Instrumen kompas kartografi bertingkat dalam proyeksi isometrik 2.5D di tengah kanvas: piringan skala derajat bertumpuk `#F5F2EB` bergaris `#111111`, *tick marks* presisi, sektor sapuan bayangan *1-bit dithering*, dan jarum penunjuk utama `#FF3B1D` yang melayang dengan bayangan proyeksi di bawahnya. Empat penanda mata angin (`N`, `E`, `S`, `W`) dan indikator derajat azimuth mengapit di sumbu luar.
- **Koreografi Gerak:** Cincin luar berputar mekanis konstan (*Linear* *Rotate*), sementara jarum `#FF3B1D` berpindah mengunci 4 sudut target secara bergantian memakai *Cubic-bezier* (*Ease-out* tajam dengan *Anticipation* tipis sebelum mengunci arah). Sektor *dithering* menyapu piringan secara *Orbit* kontinu, memicu *Pulse* singkat pada titik koordinat tiap kali tersapu.
- **Durasi & Seamless Loop:** **12 detik**. Cincin luar menyelesaikan tepat 1 putaran penuh ($360^\circ$), sektor *dithering* tepat 2 putaran penuh ($720^\circ$), dan siklus penguncian 4 sudut jarum kembali persis ke sudut awal pada $t = 12\text{s}$.

### 05. Topographic Stratum Wipe Transition
- **File:** `animations/iso-dither-topo-05.html`
- **Fungsi di Timeline:** *Full-frame transition wipe* untuk menghubungkan dua klip video di timeline (*Chroma Key* pada `#00FF00`).
- **Elemen Visual & Komposisi 4K:** Tujuh lapisan kontur topografi isometrik berskala raksasa yang tersusun dari bidang kertas `#F5F2EB`, garis tebal `#111111`, dinding bayangan *1-bit dithering*, dan satu pita aksen `#FF3B1D` di lapisan puncak. Lapisan-lapisan ini menyapu diagonal dari sudut kiri-bawah menuju kanan-atas hingga menutup 100% kanvas 4K pada pertengahan durasi (*full-coverage cut point*).
- **Koreografi Gerak:** *Stagger* 7 lapisan kontur masuk melalui *Translate* dan *Reveal* diagonal menggunakan *Asymmetric easing* (melaju cepat saat menutup layar, lalu melambat lembut dengan *Follow-through* berlapis saat tersingkap keluar). Perbedaan kecepatan antar-lapisan menghasilkan efek *Parallax* 2.5D yang kuat.
- **Durasi & Seamless Loop:** **8 detik**. Kanvas kosong `#00FF00` pada `0–0.5s`, menyapu menutup 100% layar tepat di `t = 4.0s` (titik *cut* video), lalu tersingkap keluar hingga kembali kosong bersih `#00FF00` pada `7.5–8.0s` sehingga $t = 0\text{s}$ dan $t = 8\text{s}$ identik.
