import fs from 'node:fs';
import path from 'node:path';

const METADATA_DIR = 'metadata';
if (!fs.existsSync(METADATA_DIR)) {
  fs.mkdirSync(METADATA_DIR, { recursive: true });
}

// 40 Concept definitions covering all assets
const assetMeta = [
  // --- KARTOGRAFI & NAVIGASI SPASIAL (ISO DITHER TOPO) ---
  {
    file: 'Isometric Dithered Relief Terrain.html',
    title: 'Isometric Dithered Relief Terrain',
    category: 'Cartography & Spatial Navigation',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '12s',
    hook: 'POV: You animate 4K Vox-style topography without 3D software 🗺️',
    caption: '4K Isometric Dithered Relief Terrain loop for documentary & video essay editors! Pure 1-bit dithered slope shading with smooth procedural elevation breathing. Chroma key green ready for Premiere Pro & CapCut. Save this for your next video project! 📌',
    keywords: 'vox map animation, topography overlay, 3d map after effects, green screen map, video essay broll, cartography motion graphics, premiere pro overlay',
    hashtags: '#videoediting #motiongraphics #chromakey #documentaryedit #premierepro #aftereffects #voxstyle #mapanimation',
    sound: 'Dark Ambient Documentary Drone / Sub-bass pulse'
  },
  {
    file: 'Isometric Route & Waypoint Tracer.html',
    title: 'Isometric Route & Waypoint Tracer',
    category: 'Cartography & Spatial Navigation',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '10s',
    hook: 'How documentary creators track travel routes in 4K 📍',
    caption: '4K Isometric Route & Waypoint Tracer. Clean line-drawing animation connecting 4 coordinates with coordinate pop-ins. Perfect for expedition, history, and supply chain video essays. Seamless loop on chroma key green. Link in bio for asset pack! 🚀',
    keywords: 'travel route animation, map waypoint tracer, journey map overlay, video editing pack, documentary motion graphics, green screen graphics, vox style map',
    hashtags: '#videoediting #filmmaking #broll #mapanimation #premierepro #capcut #documentary #motiondesign',
    sound: 'Crisp Tech Minimalist Tick / Synth Pulse'
  },
  {
    file: 'Cross-Section Elevation Scanner.html',
    title: 'Cross-Section Elevation Scanner',
    category: 'Cartography & Spatial Navigation',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '8s',
    hook: 'This scanner graphic makes any documentary look high budget 📊',
    caption: 'Dual-panel 4K Elevation Scanner: 2.5D topographic slice morphing with real-time 2D cross-section profile. 100% mathematical seamless loop on Chroma Key. Essential for geo-investigation & architectural video essays! Save this edit! 📌',
    keywords: 'elevation profile graphic, technical scanner overlay, data visualization, video essay graphics, documentary editor assets, green screen infographics',
    hashtags: '#videoediting #dataviz #infographics #motiongraphics #documentaryedit #aftereffects #filmmakersoftiktok',
    sound: 'Deep Sub Drone / High-Frequency Radar Ping'
  },
  {
    file: 'Isometric Compass Rose & Spatial Radar.html',
    title: 'Isometric Compass Rose & Spatial Radar',
    category: 'Cartography & Spatial Navigation',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '12s',
    hook: 'Upgrade your drone shots with this 4K isometric compass 🧭',
    caption: 'Mechanical Isometric Compass Rose & Spatial Radar in 4K UHD. Rotating azimuth degree ring with locking vermilion pointer. Instant corner HUD overlay on green screen for drone footage and travel documentaries. Double tap if you need this! ✨',
    keywords: 'compass overlay, drone footage hud, travel video graphics, navigation motion graphics, green screen compass, cinematic overlay 4k',
    hashtags: '#droneshots #videoediting #cinematic #huddesign #filmmaking #travelcreators #aftereffects #premierepro',
    sound: 'Futuristic Radar Sweep / Mechanical Click'
  },
  {
    file: 'Topographic Stratum Wipe Transition.html',
    title: 'Topographic Stratum Wipe Transition',
    category: 'Cartography & Spatial Navigation',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '8s',
    hook: 'Stop using boring push wipes! Use this topographic transition 🎬',
    caption: '7-Layered Isometric Topographic Wipe Transition in 4K 60FPS! Staggered stratum reveal with parallax depth. Full 100% screen coverage at t=4s for seamless video scene cuts. Chroma key ready. Save this for your editing timeline! 📌',
    keywords: 'wipe transition, video editing transition, topographic wipe, seamless transition premiere pro, motion graphics transition 4k, green screen transition',
    hashtags: '#videoediting #transitions #videoeditingtips #premierepro #capcuttutorial #filmmaker #motiongraphics',
    sound: 'Deep Cinematic Whoosh / Risograph Sweep'
  },

  // --- KRONOLOGI & TIMELINE EDITORIAL (OPTICAL CHRONO RETICLE) ---
  {
    file: 'Horizontal Decade Ribbon & Tracking Reticle.html',
    title: 'Horizontal Decade Ribbon & Tracking Reticle',
    category: 'Chronology & Timeline Trackers',
    bg: 'Luma Screen Black (#000000)',
    dur: '12s',
    hook: 'The secret to Johnny Harris & Vox historical timelines ⏳',
    caption: '4K Horizontal Decade Ribbon with tracking optical reticle! Smooth asymmetric easing lock-on with serif period typography and tabular indexing. Screen / Luma Matte overlay for historical documentaries and geopolitics. Save for your timeline! 📌',
    keywords: 'timeline animation, historical documentary overlay, lower third timeline, vox style timeline, johnny harris graphics, video editing overlay',
    hashtags: '#videoediting #timeline #historybuff #documentary #motiondesign #aftereffects #filmmaking #broll',
    sound: 'Tape Recorder Click / Warm Analogue Flutter'
  },
  {
    file: 'Radial Chronology Dial & Optical Compass.html',
    title: 'Radial Chronology Dial & Optical Compass',
    category: 'Chronology & Timeline Trackers',
    bg: 'Luma Screen Black (#000000)',
    dur: '12s',
    hook: 'Make your video chapter openers look like a Netflix documentary 🎯',
    caption: 'Concentric Radial Chronology Dial & Optical Compass. 3-tier counter-rotating rings with amber quadrant lock-on. Perfect centerpiece overlay for archival footage and milestone openers. Black luma-safe background. Double tap to save! 🔥',
    keywords: 'chapter opener animation, documentary title graphic, optical compass overlay, radial timer motion graphic, after effects overlay 4k',
    hashtags: '#motiongraphics #documentaryedit #videoeditors #aftereffects #graphicdesign #filmmakers #brollpack',
    sound: 'Film Projector Clatter / Sub Ambient Bass'
  },
  {
    file: 'Multi-Track Archival Era Comparison.html',
    title: 'Multi-Track Archival Era Comparison',
    category: 'Chronology & Timeline Trackers',
    bg: 'Luma Screen Black (#000000)',
    dur: '10s',
    hook: 'How to compare 3 historical events at once with motion graphics 📈',
    caption: 'Parallel 3-track era comparison timeline with vertical optical playhead scanner. Harmonic zero-velocity seamless loop. Ideal for data journalism and history breakdowns. Drop onto your footage with Screen mode! Save this resource! 📌',
    keywords: 'multi track timeline, event comparison graphic, data journalism overlay, history video editing, technical motion graphic 4k',
    hashtags: '#videoediting #datajournalism #historytok #motiongraphics #premierepro #educationalcontent',
    sound: 'Subtle High-Tech Scanner Hum / Optical Click'
  },
  {
    file: 'Cartographic Waypoint & Chronology Path.html',
    title: 'Cartographic Waypoint & Chronology Path',
    category: 'Cartography & Spatial Navigation',
    bg: 'Luma Screen Black (#000000)',
    dur: '12s',
    hook: 'Turn any historical map into a high-end documentary scene 🗺️',
    caption: '4K Cartographic Geodesic Waypoint Path with tracking loupe reticle. Line-drawing sequence across 5 historical milestone nodes with micro callout lines. Luma-safe pure black overlay. Perfect for aerial and archive B-roll! 🚀',
    keywords: 'map route animation, historical path overlay, documentary map tracking, archival footage overlay, motion design 4k',
    hashtags: '#mapanimation #documentary #videoediting #cinematic #motiondesign #aftereffects #filmmaker',
    sound: 'Historical Radio Frequency Static / Subtle Beeps'
  },
  {
    file: 'Optical Viewfinder & Era Focus Frame.html',
    title: 'Optical Viewfinder & Era Focus Frame',
    category: 'Chronology & Timeline Trackers',
    bg: 'Luma Screen Black (#000000)',
    dur: '8s',
    hook: 'Medium format viewfinder HUD overlay for cinematic B-roll 📷',
    caption: 'Hasselblad/Leica inspired Optical Viewfinder & Focus Frame in 4K UHD. Corner brackets, dual-focus vertical scales, and central split-prism reticle. Instantly gives archival footage a premium cinematic framing. Save this for your edits! 📌',
    keywords: 'camera viewfinder overlay, cinematic hud frame, leica viewfinder graphic, vintage camera overlay, video editing frame 4k',
    hashtags: '#cinematography #filmmaking #cameraoverlay #videoeditors #premierepro #aftereffects #aestheticvideo',
    sound: 'Camera Shutter Mechanical Click / Soft Lens Motor'
  },

  // --- ATTENTION ECONOMY & INFINITE FEED (PAPERCUT FEED STACK) ---
  {
    file: 'Endless Vertical Feed Reel.html',
    title: 'Endless Vertical Feed Reel',
    category: 'Attention Economy & Screen Culture',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '12s',
    hook: 'Visualizing TikTok addiction without showing real apps 📱',
    caption: '4K Endless Vertical Feed Reel in Neo-Brutalist paper-cut aesthetic. Stepped card-flick rhythm with editorial persimmon focus badges. Zero trademark issues! Chroma key green screen for digital wellbeing & tech video essays. Save this! 📌',
    keywords: 'doomscroll animation, infinite feed overlay, social media addiction graphic, attention economy broll, green screen phone feed',
    hashtags: '#attentioneconomy #doomscrolling #videoediting #techdocumentary #motiongraphics #chromakey #filmmaking',
    sound: 'Tactile Card Snap / Paper Shuffle Rhythmic Beat'
  },
  {
    file: 'Attention Overload Card Cascade.html',
    title: 'Attention Overload Card Cascade',
    category: 'Attention Economy & Screen Culture',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '10s',
    hook: 'How to show information overload in under 5 seconds 🧠💥',
    caption: 'Attention Overload Card Cascade: 6 staggered newsprint cards piling up with solid drop-shadows and alert pulse. Perfect for mental health, AI overwhelm, and internet culture video essays. 100% seamless chroma green loop! Save this edit! 📌',
    keywords: 'notification overload, information cascade, social media overwhelm broll, video essay motion graphics, neo brutalist graphics',
    hashtags: '#mentalhealth #internetlore #videoediting #aftereffects #motiondesign #contentcreator #broll',
    sound: 'Rising High-Frequency Alarm / Paper Thud'
  },
  {
    file: 'Multi-Column Doomscroll Wall.html',
    title: 'Multi-Column Doomscroll Wall',
    category: 'Attention Economy & Screen Culture',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '12s',
    hook: 'The ultimate video essay background for internet culture 🌐',
    caption: 'Multi-Column Doomscroll Wall: 3 asynchronous vertical feed streams moving with opposing parallax speed. Horizontal attention beam highlights passing cards. Full-frame 4K background loop on chroma key green. Link in bio! ⚡',
    keywords: 'doomscroll background loop, internet culture broll, social media wall overlay, video essay background 4k, chroma key motion graphic',
    hashtags: '#videoediting #motiongraphics #doomscroll #brollpack #backgroundloop #premierepro #videocreator',
    sound: 'Fast Minimalist Synth Arpeggio / Data Stream'
  },
  {
    file: 'Swipe-to-Dismiss Attention Deck.html',
    title: 'Swipe-to-Dismiss Attention Deck',
    category: 'Attention Economy & Screen Culture',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '12s',
    hook: 'Simulate TikTok & Tinder swipe gesture in your video edit 👆',
    caption: '4K Swipe-to-Dismiss Attention Deck: tactile paper-cut cards flicking left and right with anticipation tilt and depth follow-through. Abstract layout safe for commercial use. Green screen chroma key overlay. Double tap to save! 📌',
    keywords: 'swipe card animation, tinder swipe overlay, short form content graphic, video editing motion asset, green screen card deck',
    hashtags: '#videoediting #shortformcontent #filmmaking #motiondesign #aftereffects #capcut #creativetok',
    sound: 'Quick Card Whoosh / Tactile Pop'
  },
  {
    file: 'Paper-Cut Feed Strip Wipe Transition.html',
    title: 'Paper-Cut Feed Strip Wipe Transition',
    category: 'Attention Economy & Screen Culture',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '8s',
    hook: 'Upgrade your tech documentary cuts with this paper wipe ✂️',
    caption: '5-column vertical Paper-Cut Feed Strip Wipe in 4K 60FPS. Opposing vertical travel closes 100% of the screen at t=4.0s for an invisible scene transition. Chroma Key green ready. Bookmark this for your next video project! 📌',
    keywords: 'vertical strip wipe, papercut transition, video editing transition 4k, green screen transition, creative transition premiere',
    hashtags: '#videoediting #transitions #filmmaker #premierepro #capcutedits #motiongraphics #broll',
    sound: 'Fast Paper Slice / Heavy Editorial Snap'
  },

  // --- SOCIAL THREADS & DIALOGUE (PAPERCUT THREAD SIGNALS) ---
  {
    file: 'Nested Reply Thread Cascade.html',
    title: 'Nested Reply Thread Cascade',
    category: 'Social Threads & Anonymous Dialogue',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '12s',
    hook: 'How to show an internet argument without screenshotting Reddit 💬',
    caption: '4K Nested Reply Thread Cascade: parent post branching into 4 stepped reply cards with orthogonal elbow lines and escalation accents. 100% trademark-free vector graphics on chroma key green. Essential for online drama & forum video essays! 📌',
    keywords: 'reddit thread animation, comment section motion graphic, video essay comment tree, forum drama broll, green screen chat overlay',
    hashtags: '#internetdrama #videoessay #videoediting #motiongraphics #aftereffects #storytelling #contentcreator',
    sound: 'Keyboard Mechanical Click / Message Notification Ping'
  },
  {
    file: 'Anonymous Chat Exchange & Typing Pulse.html',
    title: 'Anonymous Chat Exchange & Typing Pulse',
    category: 'Social Threads & Anonymous Dialogue',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '12s',
    hook: 'Recreate text message drama in your podcast or video essay 📲',
    caption: '4K Anonymous Chat Exchange with bouncing 3-dot typing indicator and alternating left-right message bubbles. Geometric anonymous avatars avoid copyright strikes. Green screen chroma key ready. Save this for your editing toolbox! 📌',
    keywords: 'chat animation overlay, text message bubble graphic, typing indicator motion graphic, podcast chat overlay, green screen text messages',
    hashtags: '#videoediting #podcastclips #textingstory #motiondesign #premierepro #capcut #storytelling',
    sound: 'Typing Bubble Pop / Subtle Message Whoosh'
  },
  {
    file: 'Notification Burst & Ping Stack.html',
    title: 'Notification Burst & Ping Stack',
    category: 'Social Threads & Anonymous Dialogue',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '10s',
    hook: 'The cleanest notification pop-up overlay for your videos 🔔',
    caption: 'Notification Burst & Ping Stack: 4 horizontal alert cards sliding in with live counter tickers (+01 to +04) and signal pulses. Placed on top-right safe area without blocking speaker faces. Chroma key green screen 4K. Save this! 📌',
    keywords: 'notification pop up overlay, social media alert graphic, breaking news notification, video editing assets 4k, green screen alerts',
    hashtags: '#videoediting #creativetok #socialmediamarketing #motiongraphics #filmmaking #premierepro',
    sound: 'Crystal Chime Ping / Digital Haptic Click'
  },
  {
    file: 'Viral Discussion Branching Map.html',
    title: 'Viral Discussion Branching Map',
    category: 'Social Threads & Anonymous Dialogue',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '12s',
    hook: 'Explain how viral news spreads with this tree diagram 🌳',
    caption: '4K Viral Discussion Branching Map: 1 trigger post branching horizontally into 2 sub-threads and 4 quote responses with signal pulse waves. Clean Neo-Brutalist infographic for media analysis and journalism videos. Save for your timeline! 📌',
    keywords: 'mind map animation, viral post branching graphic, infographic motion graphic, data flow diagram, video essay motion assets',
    hashtags: '#dataviz #infographics #journalism #videoediting #motiondesign #aftereffects #educational',
    sound: 'Data Propagation Hum / Crisp High-Tech Beeps'
  },
  {
    file: 'Speech-Card Collage Wipe Transition.html',
    title: 'Speech-Card Collage Wipe Transition',
    category: 'Social Threads & Anonymous Dialogue',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '8s',
    hook: 'Best scene transition for video podcasts and interviews 🎙️',
    caption: '7 horizontal dialogue speech cards sliding from alternating directions to achieve 100% screen coverage at t=4s. Perfect for podcasts, debates, and interview cuts. Chroma key green screen 4K UHD. Bookmark this transition! 📌',
    keywords: 'interview transition, podcast video transition, horizontal card wipe, video editing transition 4k, green screen transition',
    hashtags: '#podcasting #videoediting #transitions #filmmakers #premierepro #capcut #contentcreation',
    sound: 'Stereo Card Slide / Heavy Stamp Cut'
  },

  // --- MIKROSTRUKTUR PASAR & FINTECH (SPLIT-FLAP MARKET FLOW) ---
  {
    file: 'Split-Flap Order Book Matrix.html',
    title: 'Split-Flap Order Book Matrix',
    category: 'Market Microstructure & FinTech',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '12s',
    hook: 'No more boring 3D stock charts! Use this split-flap order book 📉',
    caption: 'Industrial Neo-Brutalist Split-Flap Order Book Matrix in 4K UHD! 8 rows of Ask/Bid flaps flipping with mechanical 3D tilt and liquidity depth bars. Anti-AI slop aesthetic on chroma key green. The gold standard for financial video essays! 🚀',
    keywords: 'order book animation, split flap stock board, finance motion graphics, crypto trading overlay, bloomberg style graphics, video essay finance',
    hashtags: '#finance #trading #crypto #videoediting #motiongraphics #documentary #aftereffects #fintech',
    sound: 'Mechanical Split-Flap Clatter / Solari Board Ticks'
  },
  {
    file: 'Liquidity Spread & Equilibrium Balance.html',
    title: 'Liquidity Spread & Equilibrium Balance',
    category: 'Market Microstructure & FinTech',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '10s',
    hook: 'Visualize market supply and demand like a Wall Street quant ⚖️',
    caption: 'Liquidity Spread & Equilibrium Balance module. Dual-sided stepped liquidity blocks pushing toward a dynamic mid-price axis with tabular ratio counters. 100% deterministic seamless loop on Chroma Key. Save this for your finance breakdown! 📌',
    keywords: 'supply demand graphic, market liquidity animation, finance data visualization, economics video essay, trading broll 4k',
    hashtags: '#economics #stocks #trading #videoediting #dataviz #motiondesign #aftereffects #premierepro',
    sound: 'Precision Hydraulic Balance / Mechanical Servo'
  },
  {
    file: 'High-Frequency Tick Tape & Execution Ribbon.html',
    title: 'High-Frequency Tick Tape & Execution Ribbon',
    category: 'Market Microstructure & FinTech',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '8s',
    hook: 'The sleekest stock ticker lower-third for your finance videos 📊',
    caption: 'Dieter Rams-inspired High-Frequency Tick Tape Ribbon. Continuous marquee scrolling with ratchet ticks and safety orange execution blocks. Lower-third placement leaves screen center open for speaker. Chroma green 4K loop. Link in bio! ⚡',
    keywords: 'stock ticker overlay, finance lower third, market tape animation, trading ticker 4k, green screen stock ticker, business video graphics',
    hashtags: '#trading #stockmarket #finance #videoediting #lowerthird #aftereffects #premierepro #broll',
    sound: 'High-Speed Ticker Tape Churn / Digital Beep'
  },
  {
    file: 'Quantitative Volatility & Spread Histogram.html',
    title: 'Quantitative Volatility & Spread Histogram',
    category: 'Market Microstructure & FinTech',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '12s',
    hook: 'Explain market volatility like Bloomberg with this 4K histogram 📈',
    caption: '24-column discrete brick histogram with dynamic orange threshold triggers and split-flap peak readout. Mathematically quantized stepped motion on chroma key green. Perfect side-panel HUD for investment & economics documentaries! 📌',
    keywords: 'volatility histogram, market depth chart, quantitative finance graphic, economic data viz, finance motion graphic 4k',
    hashtags: '#finance #investing #quant #videoediting #dataviz #motiongraphics #aftereffects #bloomberg',
    sound: 'Modular Relay Switching / Ambient Sub Tone'
  },
  {
    file: 'Split-Flap Mechanical Shutter Wipe.html',
    title: 'Split-Flap Mechanical Shutter Wipe',
    category: 'Market Microstructure & FinTech',
    bg: 'Chroma Key Green (#00FF00)',
    dur: '8s',
    hook: 'A mechanical Solari split-flap shutter transition in 4K 🔄',
    caption: '24-flap split-flap shutter transition: staggered diagonal flip closes 100% of the frame at t=4.0s before snapping open. The most satisfying transition for business and tech content. Chroma Key green ready. Save this video! 📌',
    keywords: 'split flap transition, mechanical shutter wipe, video editing transition 4k, business video transition, chroma key transition',
    hashtags: '#videoediting #transitions #filmmaking #motiondesign #premierepro #capcut #contentcreation',
    sound: 'Massive Solari Split-Flap Cascade / Mechanical Clack'
  },

  // --- CETAK TERMAL & ORDER FLOW (THERMAL DITHER LEDGER) ---
  {
    file: 'Dithered Liquidity Heatmap Waterfall.html',
    title: 'Dithered Liquidity Heatmap Waterfall',
    category: 'Thermal Dither & Quantitative Order Flow',
    bg: 'Luma Screen Black (#000000)',
    dur: '12s',
    hook: '1-bit Bayer dither heatmap waterfall for high-end finance B-roll 🌊',
    caption: '4K Dithered Liquidity Heatmap Waterfall: vertical scrolling Bayer 8x8 ordered dithering with tractor-feed perforation margins and crimson sweep clusters. Zero gradient artifacts. Screen / Add mode overlay on pure black. Save this asset! 📌',
    keywords: 'order flow heatmap, 1-bit dither animation, finance broll overlay, crypto liquidity waterfall, screen mode motion graphic 4k',
    hashtags: '#finance #crypto #trading #videoediting #motiongraphics #aftereffects #aesthetic #broll',
    sound: 'Continuous Thermal Printhead Sizzle / Sub Drone'
  },
  {
    file: 'Thermal Receipt Ledger Feed.html',
    title: 'Thermal Receipt Ledger Feed',
    category: 'Thermal Dither & Quantitative Order Flow',
    bg: 'Luma Screen Black (#000000)',
    dur: '10s',
    hook: 'Visualize crypto audits & money flow like a receipt printer 🧾',
    caption: 'Thermal Receipt Ledger Feed: side-column vertical audit tape printing 20 deterministic transaction rows with stepper motor ease-out and anomaly alerts. Screen mode overlay on pure black. Essential for fraud & fintech investigations! 🚀',
    keywords: 'receipt printer animation, financial audit overlay, ledger feed graphic, crypto transaction broll, video essay graphics',
    hashtags: '#fintech #investigation #crypto #videoediting #motiondesign #documentary #aftereffects',
    sound: 'Stepper Motor Step / Thermal Paper Advance Buzz'
  },
  {
    file: 'Cross-Market Correlation Node Web.html',
    title: 'Cross-Market Correlation Node Web',
    category: 'Thermal Dither & Quantitative Order Flow',
    bg: 'Luma Screen Black (#000000)',
    dur: '12s',
    hook: 'How to visualize global financial contagion and bank contagion 🌐',
    caption: '7-node cross-market correlation network with stipple routing lines and quantized packet propagation. Demonstrates domino effects and arbitrage in 4K UHD. Screen mode on solid black. Save this for your geopolitical economics breakdown! 📌',
    keywords: 'network graph animation, market correlation web, contagion model graphic, systemic risk data viz, motion design 4k',
    hashtags: '#economics #geopolitics #finance #videoediting #dataviz #motiongraphics #educational',
    sound: 'Packet Transmission Chirps / Sub-bass Resonance'
  },
  {
    file: 'Radial Market Cycle & Liquidity Clock.html',
    title: 'Radial Market Cycle & Liquidity Clock',
    category: 'Thermal Dither & Quantitative Order Flow',
    bg: 'Luma Screen Black (#000000)',
    dur: '12s',
    hook: 'The 24-hour global market cycle visualized in one clock ⏰',
    caption: 'Radial Market Cycle & Liquidity Clock: 12-sector concentric 1-bit dithered rings with crimson sweep hand tracking global trading sessions. Pure black luma-safe background for documentary overlays. Double tap to save this asset! 🔥',
    keywords: 'market cycle clock, global trading sessions graphic, 24h market clock, finance hud overlay, motion graphics 4k',
    hashtags: '#forex #trading #stocks #videoediting #hud #aftereffects #filmmaker #broll',
    sound: 'Quartz Clockwork Pulse / Slow Ambient Sweep'
  },
  {
    file: '1-Bit Bayer Dither Dissolve Wipe.html',
    title: '1-Bit Bayer Dither Dissolve Wipe',
    category: 'Thermal Dither & Quantitative Order Flow',
    bg: 'Luma Screen Black (#000000)',
    dur: '8s',
    hook: 'Forget pixelate transitions! Use 1-bit Bayer dither dissolve 🖤',
    caption: '1-Bit Bayer Ordered Dithering Dissolve Wipe in 4K 60FPS. Quantized 16-level threshold wave sweeping horizontally to 100% solid ivory at t=4s before dissolving out. Luma Matte / Screen transition. Save this for your next video! 📌',
    keywords: 'dither dissolve transition, 1-bit bayer wipe, retro macintosh transition, risograph wipe 4k, video editing transitions',
    hashtags: '#videoediting #transitions #retroaesthetic #dithering #motiondesign #premierepro #filmmaking',
    sound: 'High-Density Pixel Grain Hiss / Analog Click'
  },

  // --- SERI VOL 01 & VOL 02 (SWISS EDITORIAL & INSTRUMEN ILMIAH) ---
  {
    file: '4D Noise Cartography.html',
    title: '4D Noise Cartography & Multi-Scale Topography',
    category: 'Scientific & Geodetic Instruments',
    bg: 'Luma Screen Black (#000000)',
    dur: '20s',
    hook: 'Hypnotic 4K topographic contour map moving seamlessly 🌊',
    caption: '4K Topographic & Bathymetric Isolines generated with 4D simplex noise. Crisp UTM grid and elevation labels on pure black. Perfect ambient background loop for documentary video essays and science channels. Save this sound! 📌',
    keywords: 'topographic map loop, contour lines animation, bathymetric map overlay, 4k background loop, vox style map',
    hashtags: '#cartography #topography #videoediting #motiongraphics #ambientloop #aftereffects #geography',
    sound: 'Deep Sub-Oceanic Drone / Ambient Resonant Tone'
  },
  {
    file: 'Celestial Meridian Rings.html',
    title: 'Planispheric Astrolabe & Celestial Meridian Rings',
    category: 'Scientific & Geodetic Instruments',
    bg: 'Luma Screen Black (#000000)',
    dur: '24s',
    hook: 'An ancient astrolabe animated in pure mathematical precision 🌌',
    caption: 'Planispheric Astrolabe with stereographic J2000 celestial projection, rotating rete star pointers, and counter-rotating rule. 4K 60FPS seamless astronomy loop on pure black. Save this for your astronomy & history videos! 📌',
    keywords: 'astrolabe animation, celestial sphere motion graphic, astronomy overlay, ancient instrument 4k, history documentary graphics',
    hashtags: '#astronomy #history #space #videoediting #motiondesign #aftereffects #documentary',
    sound: 'Ancient Clockwork Chime / Cosmic Drone'
  },
  {
    file: 'Earth-Venus Epicycle Orrery.html',
    title: 'Orbital Resonance 8:13 Earth-Venus Epicycle Orrery',
    category: 'Scientific & Geodetic Instruments',
    bg: 'Luma Screen Black (#000000)',
    dur: '32s',
    hook: 'The mathematical rose pattern of Earth and Venus orbiting the Sun 🌹',
    caption: 'The sacred 8:13 orbital resonance of Earth and Venus forming a 5-petal rose pattern in space! 4K mathematical orrery with AU polar grid and conjunction pings. 32s seamless loop. Share with a space lover! ✨',
    keywords: 'orbital resonance, earth venus rose pattern, solar system orrery animation, sacred geometry space, astronomy motion graphic',
    hashtags: '#space #astronomy #sacredgeometry #physics #videoediting #motiongraphics #scitok',
    sound: 'Celestial Harmonic Bell / Ethereal Synth Pad'
  },
  {
    file: 'Equirectangular Projection.html',
    title: 'Equirectangular Projection & Solar Terminator',
    category: 'Scientific & Geodetic Instruments',
    bg: 'Luma Screen Black (#000000)',
    dur: '14s',
    hook: 'Watch day and night sweep across the entire world in 14 seconds 🌍',
    caption: 'Equirectangular world map with smooth sinusoidal solar terminator, night city lights, and subsolar point tracking. Crisp Natural Earth coastline vectors on pure black. Downloadable 4K stock asset. Save this video! 📌',
    keywords: 'day night terminator map, equirectangular world map, solar terminator animation, earth lights from space, geography motion graphic',
    hashtags: '#geography #earth #dayandnight #videoediting #documentary #motiondesign #filmmakers',
    sound: 'Deep Space Drone / Satellite Telemetry Tones'
  },
  {
    file: 'Great Circle Arcs (Swiss Editorial).html',
    title: 'Orthographic Globe & Great Circle Flight Arcs',
    category: 'Scientific & Geodetic Instruments',
    bg: 'Luma Screen Black (#000000)',
    dur: '16s',
    hook: 'Visualizing global airline routes across a 3D rotating globe ✈️',
    caption: '3D Orthographic Globe with Great Circle flight corridors, airport hub pulse markers, and back-hemisphere X-ray depth. Swiss editorial cartography style in 4K 60FPS. Perfect for travel & geopolitics video essays! 📌',
    keywords: 'great circle arcs, flight route animation, rotating 3d globe overlay, aviation map motion graphics, geopolitics video assets',
    hashtags: '#aviation #travel #geopolitics #videoediting #motiongraphics #documentary #aftereffects',
    sound: 'Air Traffic Control Radio Static / Modern Minimalist Beat'
  },
  {
    file: 'Lissajous Phase Oscilloscope.html',
    title: 'Lissajous Phase Oscilloscope & CRT Vector Graticule',
    category: 'Scientific & Geodetic Instruments',
    bg: 'Luma Screen Black (#000000)',
    dur: '18s',
    hook: 'Vintage CRT oscilloscope Lissajous figure in 4K vector crispness ⚡',
    caption: '4K Lissajous Phase Oscilloscope with CRT phosphor glow, dual-channel strip waveform feeds, and circular phase vector dial. Zero pixelation. The ultimate retro-tech & physics video asset. Save for your edits! 📌',
    keywords: 'lissajous curve animation, crt oscilloscope overlay, vintage audio visualizer, vector oscilloscope 4k, physics motion graphics',
    hashtags: '#oscilloscope #audiovisualizer #physics #vintageelectronics #videoediting #motiondesign',
    sound: 'Analog Synth Sine Wave / Phosphor Hum'
  },
  {
    file: 'Logarithmic Spectrum Analyzer & Phase Interferometer.html',
    title: 'Logarithmic Spectrum Analyzer & Phase Interferometer',
    category: 'Scientific & Geodetic Instruments',
    bg: 'Luma Screen Black (#000000)',
    dur: '18s',
    hook: 'The audio visualizer that professional sound designers use 🎚️',
    caption: 'Precision Logarithmic Spectrum Analyzer (20 Hz - 20 kHz) with 3D waterfall spectrogram and polar phase interferometer. 4K 60FPS pure black screen mode overlay. Perfect for music production & tech videos! 🎧',
    keywords: 'spectrum analyzer animation, audio waterfall display, sound frequency visualizer, phase interferometer 4k, audio engineering broll',
    hashtags: '#musicproduction #sounddesign #audiovisualizer #audioengineer #videoediting #aftereffects',
    sound: 'Sweeping Low-Pass Filter / White Noise Pulse'
  },
  {
    file: 'Multi-Channel Seismograph & Telemetry Drum.html',
    title: 'Multi-Channel Seismograph & Rolling Drum',
    category: 'Scientific & Geodetic Instruments',
    bg: 'Luma Screen Black (#000000)',
    dur: '18s',
    hook: 'Visualize earthquakes & financial shocks with a rolling seismograph 🌋',
    caption: '4-channel Seismograph (Z, N-S, E-W, RMS) recording dynamic shockwave events on rolling millimeter grid paper. Mechanical stylus arms with live telemetry readouts. Luma-safe black overlay in 4K UHD. Save this asset! 📌',
    keywords: 'seismograph animation, earthquake waveform overlay, rolling chart recorder, seismic telemetry motion graphic, crisis broll 4k',
    hashtags: '#earthquake #science #geology #videoediting #motiongraphics #documentaryedit #aftereffects',
    sound: 'Mechanical Chart Paper Creak / Stylus Scratch'
  },
  {
    file: 'Optical Collimator & Lens Calibration Target.html',
    title: 'Optical Collimator & Lens Calibration Target',
    category: 'Scientific & Geodetic Instruments',
    bg: 'Luma Screen Black (#000000)',
    dur: '18s',
    hook: 'The test chart that cinema lens technicians use to calibrate focus 🔍',
    caption: 'Optical Collimator & Lens Calibration Target: 36-spoke Siemens star, rotating diopter focus ring, and USAF 1951 resolution test groups. 18s seamless calibration cycle in 4K 60FPS. Perfect for cinema & camera gear videos! 📌',
    keywords: 'siemens star target, lens calibration chart, optical collimator overlay, camera lens test 4k, filmmaking gear motion graphic',
    hashtags: '#cinematography #filmmaking #cameragear #lenscalibration #videoediting #motiongraphics',
    sound: 'Precision Focus Gear Whir / Optical Beep'
  },
  {
    file: 'Precision Vernier Caliper & Optical Micrometer.html',
    title: 'Precision Vernier Caliper & Optical Micrometer',
    category: 'Scientific & Geodetic Instruments',
    bg: 'Luma Screen Black (#000000)',
    dur: '16s',
    hook: 'The satisfying mechanical slide of a 0.02mm vernier caliper 📏',
    caption: 'High-precision Vernier Caliper & Optical Micrometer dial in 4K UHD. Dynamic dimensional span measurements with mechanical thumbscrew lock cycles. Pure black luma overlay. The ultimate asset for industrial design & engineering! 🚀',
    keywords: 'vernier caliper animation, micrometer measurement overlay, precision engineering graphics, industrial design broll, technical motion graphics 4k',
    hashtags: '#engineering #machining #industrialdesign #cad #videoediting #motiondesign #aftereffects',
    sound: 'Stainless Steel Sliding Friction / Micro Thumbscrew Click'
  }
];

// 1. Generate CSV
const csvHeaders = [
  'File Name',
  'Concept Title',
  'Category / Niche',
  'Background Type',
  'Duration',
  'TikTok Hook (On-Screen Text)',
  'TikTok Caption',
  'Primary Search Keywords',
  'Hashtags',
  'Recommended Sound / Music'
];

function escapeCsv(val) {
  if (val === undefined || val === null) return '""';
  const str = String(val).replace(/"/g, '""');
  return `"${str}"`;
}

const csvRows = [
  csvHeaders.join(','),
  ...assetMeta.map(m => [
    escapeCsv(m.file.replace('.html', '.mp4')),
    escapeCsv(m.title),
    escapeCsv(m.category),
    escapeCsv(m.bg),
    escapeCsv(m.dur),
    escapeCsv(m.hook),
    escapeCsv(m.caption),
    escapeCsv(m.keywords),
    escapeCsv(m.hashtags),
    escapeCsv(m.sound)
  ].join(','))
];

const csvPath = path.join(METADATA_DIR, 'tiktok_seo_metadata.csv');
fs.writeFileSync(csvPath, csvRows.join('\r\n'), 'utf8');
console.log(`Generated: ${csvPath} (${assetMeta.length} assets)`);

// 2. Generate Markdown Guide
let md = `# Panduan Lengkap TikTok SEO & Konten Kreator Video Editing (40 Aset 4K)

Dokumen ini berisi metadata SEO, pola Hook berkonversi tinggi, deskripsi optimal, dan strategi tagar (Hashtags) resmi untuk menaikkan performa pencarian TikTok Search pada seluruh 40 aset motion graphics 4K.

---

## 🎯 Strategi Algoritma TikTok Search 2026

1. **3 Detik Pertama (Visual & Audio Hook):**
   - Tampilkan teks hook besar di 1/3 bagian atas layar kanvas (misalnya: *"POV: You edit Vox-style maps without 3D software"*).
   - Gunakan audio suara gesekan mekanis/sub-bass yang sinkron dengan gerakan pertama aset.
2. **Penempatan Kata Kunci (Keyword Density):**
   - Masukkan kata kunci pencarian utama di 100 karakter pertama caption sebelum tombol *"See more"*.
   - TikTok mengindeks teks caption, teks di dalam video (OCR), dan audio percakapan/suara.
3. **Komposisi Tagar (#Hashtag Strategy):**
   - 2 Tagar General/Broad: \`#videoediting\`, \`#motiongraphics\`
   - 2 Tagar Niche/Overlay: \`#chromakey\`, \`#greencreen\` atau \`#overlaypack\`
   - 2 Tagar Topik/Tema: \`#documentaryedit\`, \`#finance\`, \`#mapanimation\`
   - 1-2 Tagar Software/Komunitas: \`#premierepro\`, \`#aftereffects\`, \`#capcut\`
4. **Call To Action (CTA):**
   - Selalu ajak penonton untuk *"Save this video for your next edit 📌"* karena metrik **Save / Bookmark** memiliki bobot tertinggi di algoritma TikTok modern.

---

## 📋 Katalog Lengkap 40 Aset & Metadata TikTok

`;

assetMeta.forEach((m, idx) => {
  md += `### ${idx + 1}. ${m.title}
- **Nama File Video:** \`${m.file.replace('.html', '.mp4')}\`
- **Kategori / Niche:** ${m.category}
- **Tipe Latar:** \`${m.bg}\` | **Durasi:** \`${m.dur}\`
- **On-Screen Hook:** > **"${m.hook}"**
- **TikTok Caption:**
  \`\`\`text
  ${m.caption}
  \`\`\`
- **Kata Kunci Pencarian (SEO Keywords):** \`${m.keywords}\`
- **Tagar:** \`${m.hashtags}\`
- **Rekomendasi Audio:** *${m.sound}*

---
`;
});

const mdPath = path.join(METADATA_DIR, 'tiktok_seo_guide.md');
fs.writeFileSync(mdPath, md, 'utf8');
console.log(`Generated: ${mdPath}`);
console.log('TikTok SEO metadata generation complete!');
