# Seri Aset Microstock 4K: `papercut-feed-stack`

## Tahap 1 — Tema / Niche
- **Tema:** Infinite Feed & Attention Economy Loops *(Aliran scroll tak berujung, tumpukan kartu konten abstrak, dan ritme konsumsi layar di era doomscrolling)*
- **Target Pembeli:** Dokumenter kesehatan mental digital & *attention economy*, video esai budaya internet (*ColdFusion*, *PolyMatter*, *Vox*), iklan aplikasi *digital wellbeing*, dan *B-roll* editorial modern.
- **Keunggulan Produksi Prosedural (HTML/Canvas/SVG):** Aliran *infinite scroll* dan tumpukan kartu konten yang bergerak kontinu tanpa menampilkan foto/video berhak cipta milik orang lain maupun logo platform nyata, menghasilkan *seamless loop* tajam di 4K yang 100% aman dari penolakan *trademark*.

---

## Tahap 2 — Style Visual Terkunci
- **Nama Style:** *Tactile Paper-Cut & Archival Collage Stack (Neo-Brutalist Editorial)*
- **Referensi Estetika:** *Paper-cut zine* editorial, estetika kartu indeks Neo-Brutalist, dan kolase majalah cetak kontemporer (*Bloomberg Businessweek*, *Monocle*).
- **Palet Warna Terkunci:**
  - **Warm Newsprint Paper (Kartu Utama):** `#F2EFE9` — bidang kartu feed solid.
  - **Carbon Ink (Bingkai & Tinta):** `#141414` — bingkai tegas, garis pemisah, blok *placeholder* geometris, bayangan blok solid Neo-Brutalist.
  - **Editorial Persimmon (Aksen Tunggal):** `#E85D2A` — sorotan kartu aktif, pemicu perhatian, penanda fokus.
  - **Warm Archival Gray (Kedalaman):** `#C9C4B8` — lapisan kartu latar untuk kedalaman tumpukan (*occlusion*).
- **Background Komposit:** `#00FF00` (*Hijau Solid — Chroma Key*) — seragam di seluruh 5 aset agar kartu kertas solid terang dan tinta hitam pekat tetap 100% *opaque* saat dikomposit di atas *footage* terang maupun gelap.
- **Karakteristik Garis, Tipografi & Gerak:**
  - *Garis:* Bingkai kotak tebal tegas (`3px–5px`), blok geometris bersih tanpa gradasi, bayangan blok solid tanpa *blur*, dan *occlusion* tumpukan yang jelas.
  - *Tipografi:* Sans-serif *bold condensed* untuk indeks dominan berpasangan dengan monospace teknis (*Tabular numbers*), bebas teks kalimat bahasa spesifik.
  - *Gerak:* Ritmis dan *stepped* (*card-flick* cepat dengan *Anticipation* tipis, *Ease-out* tajam, dan *Follow-through* tumpukan).

### Spesifikasi Teknis Wajib (Semua File)
- **Format:** Single-file standalone HTML tanpa bundler/`npm install`.
- **Resolusi Kanvas:** Sistem koordinat logis 2K (`2560x1440`, 16:9) yang otomatis menskalakan *backing resolution* ke 4K (`3840x2160`) saat dirender ke video 4K, dengan `margin: 0; padding: 0; overflow: hidden;`.
- **Bersih dari UI:** Tanpa tombol, slider, teks debug, FPS counter, watermark, atau scrollbar.
- **Determinisme:** 100% deterministik tanpa `Math.random()` mentah, sehingga frame awal ($t = 0$) identik mutlak dengan akhir durasi loop.

---

## Tahap 3 — 5 Konsep Video Animasi (1 Seri / Bundle)

### 01. Endless Vertical Feed Reel
- **File:** `animations/papercut-vertical-feed-reel.html`
- **Fungsi di Timeline:** *Hero centerpiece overlay* / elemen *B-roll* vertikal untuk menggambarkan *doomscrolling* di samping atau di atas *footage* narasumber.
- **Elemen Visual & Komposisi:** Satu kolom rel *feed* vertikal bergaya kliping zine berdiri di pusat kanvas dengan 2 lapisan bayangan tumpukan `#C9C4B8` di belakangnya. Di dalam rel mengalir 4 kartu konten solid `#F2EFE9` berbingkai `#141414` tebal (berisi komposisi blok visual geometris, garis *placeholder* teks, dan kode indeks `01–04`), disertai pita aksen `#E85D2A` yang menyala saat kartu berhenti di zona fokus tengah.
- **Koreografi Gerak:** *Stepped animation* berirama *card-flick*: setiap `3.0s`, rel kartu menyentak naik dengan *Asymmetric easing* (*Anticipation* tarikan turun tipis lalu *Ease-out* tajam), berhenti tegas di zona fokus, memicu *Pop in* pada lencana perhatian `#E85D2A` dan *Follow-through* lembut pada tumpukan kartu bayangan `#C9C4B8`.
- **Durasi & Seamless Loop:** **12 detik** (4 kartu × `3.0s`). Aliran kartu bergulir tepat sejauh 4 kartu modular (`01 → 02 → 03 → 04 → 01`) sehingga posisi, blok grafis, dan angka pada $t = 12\text{s}$ identik mutlak dengan $t = 0\text{s}$.

### 02. Attention Overload Card Cascade
- **File:** `animations/attention-overload-cascade.html`
- **Fungsi di Timeline:** *Storytelling / analytical overlay* untuk memvisualisasikan banjir informasi, *notification overload*, dan tumpukan konten yang saling menimpa.
- **Elemen Visual & Komposisi:** Enam kartu kliping kertas `#F2EFE9` dan `#C9C4B8` berbagai proporsi yang menumpuk asimetris (*occlusion* tegas) di tengah kanvas dengan sudut miring mikro (`-3°` hingga `+3°`), bingkai `#141414`, bayangan blok Neo-Brutalist, serta 2 kartu teratas beraksen `#E85D2A` dan *Number ticker* penghitung tumpukan.
- **Koreografi Gerak:** *Stagger* masuk cepat 6 kartu melalui *Slide in* + *Rotate* mikro + *Scale in* (`0.92 → 1.0`) memakai *Ease-out* tajam. Di tengah siklus, kartu puncak melakukan *Pulse* singkat, lalu seluruh tumpukan tersapu keluar (*Exit*) dengan *Stagger* terbalik yang bersih.
- **Durasi & Seamless Loop:** **10 detik**. Siklus deterministik: *Staggered Enter* (`0.4–5.6s`) → *Hold & Accent Pulse* (`5.6–7.2s`) → *Staggered Exit* (`7.2–9.6s`), kembali ke kanvas `#00FF00` bersih identik di $t = 0\text{s}$ dan $t = 10\text{s}$.

### 03. Multi-Column Doomscroll Wall
- **File:** `animations/multi-column-doomscroll-wall.html`
- **Fungsi di Timeline:** *Full-frame background loop* / *B-roll* latar untuk pembuka segmen dokumenter, *title card*, atau *voice-over* tentang *attention economy*.
- **Elemen Visual & Komposisi:** Tiga kolom aliran *feed* vertikal berdampingan memenuhi area aman kanvas: kolom kiri & kanan bernuansa kertas latar `#C9C4B8`, sedangkan kolom tengah dominan `#F2EFE9` berbingkai `#141414` tebal. Satu penanda pita atensi horizontal `#E85D2A` di garis tengah layar menyorot kartu yang sedang melintas di titik fokus.
- **Koreografi Gerak:** *Marquee* kontinu berlapis dengan *Parallax* berlawanan arah: kolom kiri dan kanan meluncur turun dengan kecepatan *Linear* stabil, sementara kolom tengah meluncur naik dua kali lebih cepat. Kartu yang melewati zona atensi tengah mendapat *Highlight* aksen `#E85D2A` dan *Scale* mikro halus (*Continuity transition*).
- **Durasi & Seamless Loop:** **12 detik**. Jarak tempuh setiap kolom dikunci tepat sebesar kelipatan bilangan bulat dari tinggi pola kartu modularnya (kolom samping 1 siklus penuh ke bawah, kolom tengah 2 siklus penuh ke atas), sehingga $t = 12\text{s}$ menyambung mulus dengan $t = 0\text{s}$.

### 04. Swipe-to-Dismiss Attention Deck
- **File:** `animations/swipe-attention-deck.html`
- **Fungsi di Timeline:** *Centerpiece storytelling overlay* untuk menggambarkan pola konsumsi konten cepat (*swipe*, *skip*, *next*) pada video pendek dan algoritma rekomendasi.
- **Elemen Visual & Komposisi:** Tumpukan 4 kartu kertas editorial berjajar ke belakang (*stacked depth deck*) di pusat kanvas: kartu terdepan `#F2EFE9` berukuran dominan dengan bingkai `#141414` tebal, *layout* konten abstrak, dan bilah progres atas; 3 kartu di belakangnya (`#C9C4B8`) tampak mengecil dan bergeser turun bertingkat. Penanda arah *swipe* geometris `#E85D2A` mengapit sisi kiri dan kanan.
- **Koreografi Gerak:** *Orchestration* lemparan *Swipe to dismiss*: kartu terdepan melakukan *Anticipation* miring tipis (`2°`), lalu meluncur cepat (*Translate* + *Rotate*) keluar bergantian ke kanan dan kiri dengan *Asymmetric easing*. Bersamaan dengan itu, kartu di belakangnya maju ke posisi terdepan lewat *Scale* + *Translate* (*Continuity transition*) dan *Follow-through* lembut, disertai *Stepped animation* pada indeks kartu (`01 → 02 → 03 → 04`).
- **Durasi & Seamless Loop:** **12 detik** (4 lemparan × `3.0s`: kanan, kiri, kanan, kiri). Setelah kartu ke-4 terlempar, kartu ke-1 kembali menempati posisi terdepan secara modular sehingga $t = 12\text{s}$ identik mutlak dengan $t = 0\text{s}$.

### 05. Paper-Cut Feed Strip Wipe Transition
- **File:** `animations/papercut-feed-wipe.html`
- **Fungsi di Timeline:** *Full-frame transition wipe* untuk menyambung dua klip video di timeline (*Chroma Key* pada `#00FF00`).
- **Elemen Visual & Komposisi:** Lima pita kolom *feed* kertas berskala penuh (`#F2EFE9`, `#C9C4B8`, bingkai `#141414`, dan satu kolom aksen `#E85D2A` di tengah) yang menyapu vertikal secara bergantian hingga menutup 100% kanvas tepat di pertengahan durasi (*full-coverage cut point*).
- **Koreografi Gerak:** *Stagger* 5 kolom masuk dari arah berlawanan (atas & bawah) melalui *Translate* cepat memakai *Asymmetric easing* (melaju kencang saat menutup layar, berhenti sejenak di titik *cut* penuh, lalu meluncur keluar dengan *Follow-through* dan *Parallax* kecepatan antar-kolom).
- **Durasi & Seamless Loop:** **8 detik**. Kanvas kosong `#00FF00` pada `0–0.4s`, menutup 100% layar tepat di `t = 4.0s` (titik *cut* video), lalu tersingkap keluar hingga kembali kosong bersih `#00FF00` pada `7.6–8.0s` sehingga $t = 0\text{s}$ dan $t = 8\text{s}$ identik.
