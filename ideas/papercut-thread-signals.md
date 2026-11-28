# Seri Aset Microstock 4K: `papercut-thread-signals`

## Tahap 1 — Tema / Niche
- **Tema:** Anonymous Thread, Chat & Notification Signals *(Percabangan utas/thread balasan, indikator mengetik, dan aliran notifikasi abstrak tanpa logo platform nyata)*
- **Target Pembeli:** Editor video esai investigasi daring / *internet culture*, *video podcast*, konten *storytelling* YouTube, dan iklan aplikasi komunikasi/komunitas.
- **Keunggulan Produksi Prosedural (HTML/Canvas/SVG):** Struktur utas bercabang, dialog anonim, dan ritme sinyal notifikasi berbasis vektor 4K jauh lebih rapi untuk dikomposit di atas video narasumber tanpa risiko penolakan *trademark* seperti *screen recording* aplikasi nyata.

---

## Tahap 2 — Style Visual Terkunci
- **Nama Style:** *Tactile Paper-Cut & Archival Collage Stack (Neo-Brutalist Editorial)*
- **Referensi Estetika:** *Paper-cut zine* editorial, estetika kartu indeks Neo-Brutalist, dan kolase majalah cetak kontemporer (*Bloomberg Businessweek*, *Monocle*).
- **Palet Warna Terkunci:**
  - **Warm Newsprint Paper (Kartu Utama):** `#F2EFE9` — bidang kartu utama solid.
  - **Carbon Ink (Bingkai & Tinta):** `#141414` — bingkai tegas, garis percabangan utas, avatar geometris, bayangan blok solid Neo-Brutalist.
  - **Editorial Persimmon (Aksen Tunggal):** `#E85D2A` — sorotan eskalasi, lencana notifikasi, sinyal aktif.
  - **Warm Archival Gray (Kedalaman):** `#C9C4B8` — lapisan kartu balasan/latar untuk hierarki kedalaman.
- **Background Komposit:** `#00FF00` (*Hijau Solid — Chroma Key*) — seragam di seluruh 5 aset agar kartu kertas solid terang dan tinta hitam pekat tetap 100% *opaque* saat dikomposit di atas *footage* terang maupun gelap.

### Spesifikasi Teknis Wajib (Semua File)
- **Format:** Single-file standalone HTML tanpa bundler/`npm install`.
- **Resolusi Kanvas:** Sistem koordinat logis 2K (`2560x1440`, 16:9) yang otomatis menskalakan *backing resolution* ke 4K (`3840x2160`) saat dirender ke video 4K, dengan `margin: 0; padding: 0; overflow: hidden;`.
- **Bersih dari UI:** Tanpa tombol, slider, teks debug, FPS counter, watermark, atau scrollbar.
- **Determinisme:** 100% deterministik tanpa `Math.random()` mentah, sehingga frame awal ($t = 0$) identik mutlak dengan akhir durasi loop.

---

## Tahap 3 — 5 Konsep Video Animasi (1 Seri / Bundle)

### 01. Nested Reply Thread Cascade
- **File:** `animations/nested-reply-thread.html`
- **Fungsi di Timeline:** *Storytelling / video-essay overlay* untuk memvisualisasikan percakapan forum atau utas balasan (*reply thread*) yang bercabang dan memanas.
- **Elemen Visual & Komposisi:** Kolom vertikal utas percakapan di pusat kanvas terdiri dari 1 kartu induk (`#F2EFE9`, bingkai `#141414` tebal) dan 4 kartu balasan (*nested replies*) yang menjorok ke kanan secara bertingkat, dihubungkan garis siku `#141414` tegas. Kartu dilengkapi avatar geometris anonim, baris teks abstrak, dan kode indeks `#01–#05`, dengan kartu puncak terakhir disorot aksen `#E85D2A`.
- **Koreografi Gerak:** *Stagger* bertingkat dari atas ke bawah: kartu induk masuk lewat *Slide in* + *Scale in* (`0.94 → 1.0`, *Ease-out* tajam), diikuti *Line drawing* garis cabang siku sebelum memicu *Pop in* kartu balasan berikutnya. Di puncak siklus, kartu aksen melakukan *Pulse* singkat lalu seluruh pohon utas menyusut keluar (*Exit*) dengan *Stagger* terbalik.
- **Durasi & Seamless Loop:** **12 detik**. Siklus deterministik: *Staggered Branch Enter* (`0.4–6.6s`) → *Hold & Accent Pulse* (`6.6–8.6s`) → *Reverse Collapse Exit* (`8.6–11.6s`), kembali ke kanvas `#00FF00` bersih identik di $t = 0\text{s}$ dan $t = 12\text{s}$.

### 02. Anonymous Chat Exchange & Typing Pulse
- **File:** `animations/anonymous-chat-exchange.html`
- **Fungsi di Timeline:** *Dialogue / podcast overlay* untuk reka ulang percakapan anonim di samping narasumber tanpa melanggar hak cipta UI aplikasi chat nyata.
- **Elemen Visual & Komposisi:** Bingkai kartu percakapan arsip vertikal di pusat kanvas dengan 1 lembar kertas latar `#C9C4B8` miring tipis. Di dalamnya mengalir blok pesan persegi tegas bergantian kiri (`#C9C4B8`, avatar lingkaran) dan kanan (`#F2EFE9` beraksen `#E85D2A`, avatar kotak), disertai *typing indicator* 3 titik geometris dan stempel waktu *Tabular numbers* (`00:01–00:04`).
- **Koreografi Gerak:** *Orchestration* ritmis dialog: *typing indicator* muncul lebih dulu dengan *Stagger* pantulan 3 titik, lalu bertransisi (*Crossfade* + *Scale in* `0.92 → 1.0`) menjadi blok pesan baru sambil mendorong pesan lama naik mulus (*Translate* memakai *Ease-out* kuat dan *Follow-through* halus).
- **Durasi & Seamless Loop:** **12 detik** (4 giliran pesan × `3.0s`, pola kiri–kanan–kiri–kanan). Aliran blok pesan bergulir modular sejauh tepat 4 pesan penuh sehingga $t = 12\text{s}$ menyambung mulus dengan $t = 0\text{s}$.

### 03. Notification Burst & Ping Stack
- **File:** `animations/notification-burst-stack.html`
- **Fungsi di Timeline:** *Upper-right / side alert overlay* untuk momen banjir notifikasi atau *breaking alert* tanpa menutup wajah narasumber di tengah–kiri layar.
- **Elemen Visual & Komposisi:** Tumpukan 4 kartu notifikasi pita horizontal solid (`#F2EFE9` & `#C9C4B8`, bingkai `#141414`, bayangan blok tegas) tertata rapi di sisi kanan-atas kanvas. Setiap pita membawa lencana sinyal geometris `#E85D2A`, baris *placeholder* abstrak, dan penghitung *Tabular numbers* (`+01` hingga `+04`).
- **Koreografi Gerak:** *Stagger* masuk cepat dari kanan (*Slide in* horizontal + *Pop in* mikro dengan *Ease-out* tajam); setiap pita baru menggeser pita sebelumnya turun satu slot (*Layout animation* / *Translate* sinkron) disertai *Pulse* pada titik sinyal `#E85D2A`, lalu seluruh pita keluar berurutan lewat *Swipe to dismiss* ke kanan.
- **Durasi & Seamless Loop:** **10 detik**. Siklus deterministik: *Staggered Ping Enter* (`0.4–5.2s`) → *Hold & Beacon Pulse* (`5.2–7.0s`) → *Staggered Swipe Exit* (`7.0–9.5s`), kembali ke kanvas `#00FF00` bersih identik di $t = 0\text{s}$ dan $t = 10\text{s}$.

### 04. Viral Discussion Branching Map
- **File:** `animations/discussion-branch-map.html`
- **Fungsi di Timeline:** *Hero infographic / B-roll konseptual* untuk menjelaskan bagaimana satu unggahan anonim bercabang menjadi banyak sub-diskusi dan kutipan ulang.
- **Elemen Visual & Komposisi:** Diagram pohon horizontal bergaya kliping kertas di tengah kanvas: 1 kartu pemicu `#E85D2A` di kiri-tengah, bercabang lewat garis siku `#141414` tebal menuju 2 kartu sub-utas `#F2EFE9` di tengah, lalu bercabang lagi ke 4 kartu respon `#C9C4B8` di kanan—masing-masing dengan avatar geometris dan *Number ticker* penghitung respon.
- **Koreografi Gerak:** *Line drawing* jalur percabangan merambat dari kiri ke kanan dalam 3 gelombang *Stagger*. Setiap kartu muncul lewat *Origin-aware animation* (*Scale in* `0.90 → 1.0` + *Rotate* mikro, *Ease-out* tajam). Saat diagram penuh, sinyal `#E85D2A` mengalir cepat di sepanjang cabang sebelum seluruh pohon menyusut mundur (*Exit*) dari kanan ke kiri.
- **Durasi & Seamless Loop:** **12 detik**. Siklus deterministik: *Branch Growth* (`0.4–6.6s`) → *Signal Pulse Across Tree* (`6.6–8.8s`) → *Reverse Prune Exit* (`8.8–11.6s`), kembali ke kanvas `#00FF00` bersih identik di $t = 0\text{s}$ dan $t = 12\text{s}$.

### 05. Speech-Card Collage Wipe Transition
- **File:** `animations/speech-card-wipe.html`
- **Fungsi di Timeline:** *Full-frame transition wipe* untuk menyambung dua klip video wawancara, *podcast*, atau video esai (*Chroma Key* pada `#00FF00`).
- **Elemen Visual & Komposisi:** Tujuh pita kartu pesan horizontal raksasa bertumpuk dari atas ke bawah (`#F2EFE9`, `#C9C4B8`, bingkai `#141414`, serta 2 pita aksen `#E85D2A` di tengah) yang meluncur masuk bergantian dari kiri dan kanan hingga menutup 100% kanvas pada pertengahan durasi (*full-coverage cut point*).
- **Koreografi Gerak:** *Stagger* 7 pita pesan meluncur horizontal berlawanan arah (*kiri ↔ kanan*) memakai *Asymmetric easing*, berhenti sejenak di titik *cut* penuh dengan *Parallax* mikro, lalu melesat keluar ke sisi berlawanan dengan *Follow-through* berlapis.
- **Durasi & Seamless Loop:** **8 detik**. Kanvas kosong `#00FF00` pada `0–0.4s`, menutup 100% layar tepat di `t = 4.0s`, lalu tersingkap keluar hingga kembali kosong `#00FF00` pada `7.6–8.0s` sehingga $t = 0\text{s}$ dan $t = 8\text{s}$ identik.
