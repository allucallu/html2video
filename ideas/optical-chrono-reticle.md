# Seri Aset Microstock 4K: `optical-chrono-reticle`

## Tahap 1 — Tema / Niche
- **Tema:** Chronology & Editorial Timeline Trackers *(Penggaris waktu, penanda era/dekade, instrumen kronologi, dan indikator progres peristiwa)*
- **Target Pembeli:** Editor dokumenter sejarah, video esai geopolitik (gaya *Vox*, *Johnny Harris*, *National Geographic*), jurnalisme data, dan video *company milestone* komersial.
- **Keunggulan Produksi Prosedural (HTML/Canvas/SVG):** Skala pengukuran, *tick marks* presisi, dan pergerakan penunjuk waktu dengan kurva *easing* terkalibrasi menghasilkan garis vektor super tajam tanpa artefak kompresi, serta *seamless loop* deterministik yang mustahil dicapai dengan *stock footage* biasa.

---

## Tahap 2 — Style Visual Terkunci
- **Nama Style:** *Cartographic Reticle & Optical Lens*
- **Referensi Estetika:** *Viewfinder* kamera medium-format (Leica/Hasselblad), peta ekspedisi sejarah, dan grafis *storytelling* dokumenter editorial (*National Geographic* / *Johnny Harris*).
- **Palet Warna Terkunci:**
  - **Optical White (Utama):** `#E8F0F2` — *reticle*, garis waktu utama, angka periode hero.
  - **Surveyor Steel Blue (Sekunder):** `#7FA6B8` — garis bantu koordinat, skala *minor ticks*, metadata indeks.
  - **Amber Reticle (Aksen Tunggal):** `#E8B84B` — penanda posisi waktu aktif, jarum fokus, dan *waypoint* terkunci.
  - **Muted Slate (Sub-Grid):** `#3E5663` — garis *sub-grid* tipis dan tanda registrasi optik.
- **Background Komposit:** `#000000` (*Hitam Pekat — Screen / Add / Luma Matte*) — ideal sebagai *optical overlay* tipis di atas peta, *footage* udara, atau foto arsip tanpa menutupi visual utama di belakangnya.
- **Karakteristik Garis, Tipografi & Gerak:**
  - *Garis:* Garis putus-putus (*dashed*) terukur, kurung siku (*corner brackets*), *crosshair* optik, dan simpul lingkaran berongga (*hollow nodes*).
  - *Tipografi:* Perpaduan Serif editorial klasik untuk angka periode hero dengan *technical monospace* (*Tabular numbers*) untuk skala, derajat, dan kode indeks (bebas teks bahasa spesifik agar laku global).
  - *Gerak:* Geseran sinematik (*panning* & *parallax* halus) di mana *reticle* meluncur mengejar titik kronologi lalu melakukan *lock-on* presisi dengan *follow-through* lembut.

### Spesifikasi Teknis Wajib (Semua File)
- **Format:** Single-file standalone HTML tanpa bundler/`npm install`.
- **Resolusi Kanvas:** Sistem koordinat logis 2K (`2560x1440`, 16:9) yang otomatis menskalakan *backing resolution* hingga 4K (`3840x2160`) saat di-render ke video 4K, dengan `margin: 0; padding: 0; overflow: hidden;`.
- **Bersih dari UI:** Tanpa tombol, slider, teks debug, FPS counter, watermark, atau scrollbar.
- **Determinisme:** 100% deterministik tanpa `Math.random()` mentah, sehingga frame awal ($t = 0$) identik mutlak dengan akhir durasi loop.

---

## Tahap 3 — 5 Konsep Video Animasi (1 Seri / Bundle)

### 01. Horizontal Decade Ribbon & Tracking Reticle
- **File:** `animations/horizontal-decade-ribbon.html`
- **Fungsi di Timeline:** *Lower-third* / *horizontal timeline overlay* untuk menandai pergeseran tahun atau dekade saat narator membacakan alur sejarah dan geopolitik.
- **Elemen Visual & Komposisi 4K:** Pita penggaris kronologi membentang penuh di sepertiga bawah kanvas, diapit *corner brackets* viewfinder di margin aman. Terdiri dari *major/minor ticks* (`#E8F0F2` & `#7FA6B8`), *sub-grid* putus-putus (`#3E5663`), simpul lingkaran berongga (*hollow nodes*) di tiap interval, serta *optical crosshair reticle* (`#E8B84B`) di pusat bawah yang membingkai angka periode bergaya Serif klasik dan indeks *Tabular numbers*.
- **Koreografi Gerak:** *Marquee* horizontal dengan *Asymmetric easing*—pita meluncur cepat melintasi ruang kosong lalu melakukan *Ease-out* presisi untuk *lock-on* pada tiap *hollow node*. Setiap titik terkunci memicu *Pulse* lembut pada simpul, *Ripple* cincin optik, *Number ticker* (*Tabular numbers*), serta *Parallax* tipis antara *sub-grid* belakang dan skala utama.
- **Durasi & Seamless Loop:** **12 detik**. Pergeseran pita mencakup tepat 4 interval modular (`00 → 25 → 50 → 75 → 00` / kuadran `I → II → III → IV → I`) sehingga posisi, skala, dan angka pada $t = 12\text{s}$ identik mutlak dengan $t = 0\text{s}$.

### 02. Radial Chronology Dial & Optical Compass
- **File:** `animations/radial-chronology-dial.html`
- **Fungsi di Timeline:** *Hero centerpiece overlay* / pembuka bab dokumenter (*chapter opener*) atau penanda pergantian era di atas peta dan foto arsip.
- **Elemen Visual & Komposisi 4K:** Instrumen cincin kronologi konsentris berskala besar di pusat kanvas. Tersusun dari cincin derajat luar (`#7FA6B8`), lingkaran skala putus-putus (`#3E5663`), busur indikator progres aktif (`#E8B84B`), 4 *corner brackets* optik di kuadran luar, serta *crosshair* pusat `#E8F0F2` yang membingkai angka periode bergaya Serif.
- **Koreografi Gerak:** *Orchestration* tiga lapis: cincin luar melakukan *Rotate* konstan (*Linear*), cincin tengah berputar berlawanan arah secara stabil, sementara busur *reticle* `#E8B84B` mengunci 4 kuadran era secara bergantian memakai *Cubic-bezier* (*Ease-out* tajam dengan *Anticipation* tipis dan *Follow-through* pada *crosshair* mikro).
- **Durasi & Seamless Loop:** **12 detik**. Cincin luar menyelesaikan 1 putaran penuh ($360^\circ$), cincin sekunder 1 putaran berlawanan ($-360^\circ$), dan 4 siklus *lock-on* kuadran (masing-masing 3 detik) kembali presisi ke sudut awal di $t = 12\text{s}$.

### 03. Multi-Track Archival Era Comparison
- **File:** `animations/multi-track-era-comparison.html`
- **Fungsi di Timeline:** Elemen infografis analitis / *overlay* untuk membandingkan 3 jalur peristiwa paralel dalam rentang waktu yang sama.
- **Elemen Visual & Komposisi 4K:** Tiga jalur kronologi horizontal paralel di tengah kanvas dengan jarak vertikal lega, dibingkai garis koordinat tipis (`#3E5663`) dan nomor jalur (`01`, `02`, `03` dalam *Tabular numbers* `#7FA6B8`). Satu garis pemindai vertikal (*playhead*) `#E8B84B` dengan *optical loupe reticle* memotong ketiga jalur.
- **Koreografi Gerak:** Garis pemindai menyapu kiri–kanan secara *Alternate (yoyo)* dengan *Ease-in-out* berbobot. Saat melintasi simpul peristiwa, terjadi *Stagger* aktivasi: simpul menyala `#E8B84B` lewat *Pop in* mikro, garis konektor vertikal tergambar dengan *Line drawing*, dan indikator data melakukan *Reveal* (*Clip-path*) disertai *Number ticker* sinkron.
- **Durasi & Seamless Loop:** **10 detik**. Posisi horizontal pemindai dikendalikan kurva harmonik $p(t) = 0.5 - 0.5\cos(2\pi t / 10)$ sehingga pada $t = 0\text{s}$ dan $t = 10\text{s}$ pemindai berhenti halus (*zero velocity*) dengan seluruh status jalur identik.

### 04. Cartographic Waypoint & Chronology Path
- **File:** `animations/cartographic-waypoint-path.html`
- **Fungsi di Timeline:** *Map / archival footage overlay* untuk melacak urutan kronologis peristiwa yang berpindah lintas lokasi di atas peta sejarah atau foto udara.
- **Elemen Visual & Komposisi 4K:** *Grid* koordinat tipis (`#3E5663`) bertanda `+` registrasi di persimpangan, dengan jalur kurva geodesik halus yang menghubungkan 5 titik *waypoint* kronologis (*hollow nodes* bertingkat `#E8F0F2`) tersebar asimetris. Sebuah *tracking reticle* melingkar `#E8B84B` bergerak mengikuti jalur antar-titik, dilengkapi garis *callout* siku tipis dan angka indeks tahun (*Tabular numbers*).
- **Koreografi Gerak:** Jalur tergambar bertahap dari titik 1 → 5 melalui *Line drawing* dengan *Asymmetric easing*. *Tracking reticle* menyusuri ujung garis lewat *Continuity transition*, memicu *Ripple* cincin optik dan *Reveal* garis *callout* di setiap titik. Di akhir siklus, seluruh jalur menyusut rapi (*Exit*) dengan *Stagger* terbalik.
- **Durasi & Seamless Loop:** **12 detik**. Siklus deterministik: *Enter & Trace* (`0–7.5s`) → *Idle animation* & *Pulse* jaringan (`7.5–9.0s`) → *Reverse Exit* (`9.0–12.0s`), kembali ke *grid* optik bersih yang identik di $t = 0\text{s}$ dan $t = 12\text{s}$.

### 05. Optical Viewfinder & Era Focus Frame
- **File:** `animations/optical-viewfinder-focus-frame.html`
- **Fungsi di Timeline:** *Full-frame framing HUD* / *overlay* atmosferik di atas *B-roll* arsip atau penanda ritme pergantian segmen waktu (*beat marker*).
- **Elemen Visual & Komposisi 4K:** Bingkai *viewfinder* kamera medium-format di tepi luar kanvas (4 *corner brackets* tegas `#E8F0F2`, skala fokus vertikal tipis di sisi kiri–kanan `#7FA6B8`, dan pita indeks mikro di tepi atas–bawah `#3E5663`). Di pusat frame terdapat *split-prism reticle* tipis dengan dua busur kalibrasi `#E8B84B`, sementara area tengah tetap terbuka luas.
- **Koreografi Gerak:** Skala fokus kiri–kanan bergeser berlawanan arah membentuk *Parallax* halus. Di pusat frame, *split-prism reticle* menjalankan siklus *Scale* dan *Rotate* presisi seperti cincin fokus lensa yang mencari ketajaman lalu mengunci (*Ease-out* tajam + *Follow-through* lembut), memicu *Pulse* singkat pada *corner brackets* dan *Stepped animation* pada angka indikator frame/era.
- **Durasi & Seamless Loop:** **8 detik**. Dua siklus *focus lock-on* penuh berbasis fase $\theta = 2\pi(t/8)$, memastikan seluruh sudut busur, offset skala fokus, dan opasitas *reticle* kembali persis ke kondisi $t = 0\text{s}$ pada $t = 8\text{s}$.
