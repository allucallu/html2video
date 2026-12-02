# Brief Seri Animasi Microstock: Creator & Media-Tool Micro-Interactions

## Tahap 1: Tema / Niche
- **Tema Terpilih:** Creator & Media-Tool Micro-Interactions (*Elemen Interaksi Alat Produksi Kreatif, Editing, & Audio*)
- **Target Pembeli:** Kreator video esai (film, musik, desain), kanal YouTube *creator economy* & tutorial editing, promo podcast/kursus online, serta agensi komersial yang membutuhkan metafora visual untuk *trimming*, *fine-tuning*, sinkronisasi, dan kontrol studio.
- **Keunggulan Teknis:** Bebas merek nyata & bebas teks berbahasa spesifik (*evergreen* dan aman lisensi Adobe Stock), garis skala setipis rambut 100% tajam pada resolusi 4K tanpa artefak *screen recording*, dan deterministik.

## Tahap 2: Style Visual
- **Arah Visual:** Tactile Studio Hardware & Swiss Control (*Dieter Rams / Braun Atelier*, *Teenage Engineering OP-1 / TX-6*, *Ableton* minimalis — vektor datar-taktil super bersih, anti-AI slop)
- **Komposit:** Background solid `#00FF00` (**Chroma Key**) agar bodi modul terang solid & garis gelap pekat tetap 100% tajam saat dikomposit di atas *footage* terang maupun gelap.
- **Palet Warna Utama:**
  - Background Komposit: `#00FF00` (Chroma Key Green)
  - Permukaan Modul Primer: Warm Alabaster `#F4F3EE`
  - Permukaan Modul Sekunder / Recess: Matte Stone `#E5E3DC`
  - Garis, Ikon & Tipografi Primer: Deep Charcoal `#18181A`
  - Skala, Label & Sub-metrik: Warm Slate `#6E6D68`
  - Aksen Aktif (*Playhead / Record / Peak*): Signal Vermilion `#E63B2E`
  - Aksen Status Sekunder (*Snap / Solo / Handle*): Cobalt Precision `#2563EB`
- **Tipografi & Garis:** *Swiss grotesque* (`Inter`) dipadu *tabular monospace* (`IBM Plex Mono`) untuk timecode, dB, dan metrik; garis vektor presisi `2px–3px`, sudut *squircle* rapi, LED status datar, tanpa efek *glow* neon murahan atau *hard offset shadow* neobrutalist.
- **Nuansa Gerak:** Mekanis-taktil (*tactile detent*) — kurva *cubic-bezier* cepat (`cubic-bezier(0.23, 1, 0.32, 1)` untuk respons UI, `cubic-bezier(0.77, 0, 0.175, 1)` untuk gerak antar-posisi), *spring* terkendali pada *detent*, serta *magnetic snap* yang tegas.
- **Spesifikasi Kanvas:** Ruang desain logis 2K (`2560×1440`) yang dirender ke *backing buffer* 4K (`3840×2160`, skala `1.5×`) dengan *safe margin* lebar agar setiap modul mudah di-*crop*, di-*scale*, dan ditempatkan di mana saja di timeline editor.

## Tahap 3: 5 Konsep Aset (1 Seri / Bundle)

| No | Judul Aset | Nama File | Fungsi di Timeline Editor | Durasi Loop |
|---|---|---|---|---|
| 1 | Magnetic Timeline Trim & Playhead Snap | `animations/creator-ui-timeline-trim-snap.html` | *Lower-third / B-roll overlay* proses potong (*trim*), *magnetic snap*, & *ripple close* | 10s |
| 2 | Tactile Rotary Detent & Parameter Dial | `animations/creator-ui-rotary-detent-dial.html` | *Corner widget / callout* kalibrasi & penyesuaian level parameter (`dB`) | 8s |
| 3 | Keyframe Bezier Curve & Easing Handle | `animations/creator-ui-keyframe-bezier-curve.html` | *Explainer graphic / centerpiece* visualisasi kurva *easing* & tuas tangen | 12s |
| 4 | Studio Channel Strip — Fader, Mute & Solo | `animations/creator-ui-audio-channel-strip.html` | *Side-panel overlay* mixer 3-kanal (*fader*, meteran level, tombol `S`/`M`) | 10s |
| 5 | Transport Control Bar & Recording Pulse | `animations/creator-ui-transport-rec-bar.html` | *Top/bottom HUD bar* kontrol rekam/playback + *mini-waveform* tersingkap | 8s |

---

### Detail Koreografi & Seamless Loop per Konsep

1. **Magnetic Timeline Trim & Playhead Snap (`creator-ui-timeline-trim-snap.html`, 10s)**
   - **Komposisi:** Modul konsol timeline horizontal terpusat berisi *ruler* skala rapat, 2 blok klip bersebelahan dengan *trim handle* taktil, jarum *playhead* Vermilion `#E63B2E`, dan *timecode* `00:04:12:08` (*tabular numbers*).
   - **Koreografi:** *Playhead* meluncur (*Translate* + *Asymmetric easing*) lalu mengunci (*magnetic snap*) ke titik potong dengan *Follow-through* halus; *trim handle* kanan ditarik masuk (*Drag* + *Rubber-banding* tipis) sehingga klip pertama memendek (*Continuity transition*) dan klip kedua merapat otomatis (*Layout animation*).
   - **Seamless Loop:** Maju `0–5.5s`, jeda baca `5.5–6.5s`, *reset/undo* presisi `6.5–10s` dengan *Ease-in-out* kembali ke koordinat & *timecode* `t = 0`.

2. **Tactile Rotary Detent & Parameter Dial (`creator-ui-rotary-detent-dial.html`, 8s)**
   - **Komposisi:** Modul *squircle* terpusat berisi kenop *rotary encoder*, cincin 24 *tick mark*, busur progres Cobalt `#2563EB` / Vermilion `#E63B2E`, LED datar, dan angka `-6.0` sampai `+6.0 dB`.
   - **Koreografi:** *Rotate* memakai *Stepped animation* + *Spring* (*high stiffness, controlled damping*) di tiap *detent*, memicu *Number ticker* sinkron, *Line drawing* busur progres, dan *Pop in* LED puncak.
   - **Seamless Loop:** Naik 5 *detent* (`0–4.5s`), tahan (`4.5–5.5s`), balik mulus (*Alternate / yoyo*, `5.5–8s`) tepat ke kondisi `t = 0`.

3. **Keyframe Bezier Curve & Easing Handle (`creator-ui-keyframe-bezier-curve.html`, 12s)**
   - **Komposisi:** Panel *graph editor* terpusat dengan grid kalibrasi `#E5E3DC`, kurva *cubic-bezier* `#18181A`, tuas tangen Cobalt `#2563EB`, ikon *keyframe* wajik, dan rel pratinjau bola Vermilion `#E63B2E`.
   - **Koreografi:** *Morph* melalui 3 profil (*Linear → Ease-out snappy → S-curve Ease-in-out*) via *Interpolation / Tween*, disertai *Press / Tap feedback* pada wajik dan gerak bola pratinjau real-time.
   - **Seamless Loop:** 3 siklus × 4s kembali tepat ke *Linear* pada `t = 12s`.

4. **Studio Channel Strip — Fader, Mute & Solo (`creator-ui-audio-channel-strip.html`, 10s)**
   - **Komposisi:** Modul *mixer* 3-kanal (`01`, `02`, `03`) dengan *vertical fader*, meteran 16-bar, serta tombol fisik `S` (`#2563EB`) dan `M` (`#E63B2E`).
   - **Koreografi:** *Stagger* halus pada meteran sinus periodik; *fader* `02` naik (*Ease-out*), tombol `S` ditekan (*Press / Tap feedback* + *Crossfade* redup pada kanal lain), lalu tombol `M` singkat sebelum kembali seimbang.
   - **Seamless Loop:** Semua frekuensi gelombang kelipatan bulat `2π / 10s`; posisi *fader* & status `S/M` kembali ke awal pada `8.5–10s`.

5. **Transport Control Bar & Recording Pulse (`creator-ui-transport-rec-bar.html`, 8s)**
   - **Komposisi:** Kapsul (*pill bar*) horizontal dengan 4 tombol (*Rewind, Play/Pause, Stop, Rec*), titik rekam Vermilion `#E63B2E`, *timecode* `00:00:00:00`, dan jendela *mini-waveform*.
   - **Koreografi:** Tombol *Rec* menerima *Press / Tap feedback*, kapsul melebar (*Continuity transition*) membuka *mini-waveform* lewat *Reveal* (*Clip-path*), titik rekam *Pulse* 1Hz, *timecode* maju (*Stepped animation*), lalu tombol *Stop* menutup kembali (*Accordion / Collapse*).
   - **Seamless Loop:** *Pulse* tepat 1Hz (8 ketukan), fase gelombang kelipatan `2π`, dan dimensi/status kembali tepat ke `t = 0`.
