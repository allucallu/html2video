# Brief Seri Elemen Tunggal Modular: AI Model Telemetry Elements

## Tahap 1 & 2: Tema & Style Visual
- **Tema:** AI Model Telemetry, Token & Inference Monitors (versi **elemen tunggal modular / *insertable elements***, bukan HUD penuh layar)
- **Style Visual:** Precision Lab Telemetry & Industrial Instrumentation (Braun / Teenage Engineering / Tektronix)
- **Komposit:** Background solid `#000000` (*Screen / Add / Luma Matte*), elemen tunggal terisolasi di pusat kanvas 2K/4K agar mudah di-*scale*, di-*crop*, dan ditaruh di posisi mana saja oleh editor video.
- **Palet:** Instrument Chalk `#ECECE6`, Technical Pewter `#8A9094`, Slate Graphite `#3A3F45`, Dim Graphite `#202428`, Industrial Safety Orange `#FF5C1A`, Muted Sage `#5FA896`.

## Tahap 3: 5 Konsep Elemen Tunggal (1 Seri / Bundle)

| No | Judul Elemen | Nama File | Fungsi di Timeline Editor | Durasi Loop |
|---|---|---|---|---|
| 1 | Standalone Token Velocity Counter Widget | `animations/ai-element-token-velocity-counter.html` | *Single metric callout* kecepatan token (`TOK/S`) | 8s |
| 2 | Isolated Neural Inference Waveform Strip | `animations/ai-element-inference-waveform.html` | Pita sinyal spektrum 64-batang *"AI processing"* | 8s |
| 3 | Single Precision Reasoning & Processing Ring | `animations/ai-element-reasoning-ring.html` | Ikon indikator bebas teks *"AI Thinking / Loading"* | 8s |
| 4 | Standalone 8×8 Attention Matrix Heatmap Block | `animations/ai-element-attention-matrix-block.html` | Blok matriks 8×8 representasi *neural attention* | 8s |
| 5 | Single Optical Callout Pin & Latency Pointer | `animations/ai-element-callout-pin.html` | *Pointer annotation* penunjuk objek + latensi (`MS`) | 8s |
