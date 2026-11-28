import fs from 'node:fs';
import path from 'node:path';

const ASSETS_DIR = 'assets';
const METADATA_DIR = 'metadata';

const FORBIDDEN_REGEX = /\b(alpha|transparent|green screen|greenscreen|chromakey|chroma key|apple|google|android|iphone|windows|samsung)\b/i;
const BG_COLOR_REGEX = /(black background|white background|cream background|dark background|green background|color background|plain background|solid background|dark mode|monochrome)/i;

function cleanKeywords(list) {
  const seen = new Set();
  const cleaned = [];
  for (const item of list) {
    const k = item.trim().toLowerCase();
    if (!k) continue;
    if (FORBIDDEN_REGEX.test(k)) {
      throw new Error(`Forbidden keyword detected: "${k}"`);
    }
    if (BG_COLOR_REGEX.test(k)) {
      throw new Error(`Background color keyword detected: "${k}"`);
    }
    if (!seen.has(k)) {
      seen.add(k);
      cleaned.push(k);
    }
  }
  return cleaned;
}

// Helper to ensure exactly 49 keywords per asset
function padTo49(baseKws, fallbackPool) {
  const cleaned = cleanKeywords(baseKws);
  for (const fb of fallbackPool) {
    if (cleaned.length >= 49) break;
    const lower = fb.toLowerCase().trim();
    if (!cleaned.includes(lower) && !FORBIDDEN_REGEX.test(lower) && !BG_COLOR_REGEX.test(lower)) {
      cleaned.push(lower);
    }
  }
  if (cleaned.length < 49) {
    throw new Error(`Could not pad to 49 keywords (currently ${cleaned.length})`);
  }
  return cleaned.slice(0, 49);
}

const generalFallbacks = [
  'motion graphics', 'canvas animation', '4k loop', 'seamless loop', 'graphic resources',
  'video overlay', 'screen blend', 'infographic asset', 'documentary visual', 'editorial graphic',
  'clean design', 'procedural animation', 'motion design', 'digital asset', 'creative broll',
  'commercial stock', 'video editing asset', 'broadcast design', 'modern visual', 'ultra hd'
];

const rawAssets = [
  // ==========================================
  // SERI 1: ISOMETRIC DITHERED TOPO (5 ASET)
  // ==========================================
  {
    filename: 'Isometric Dithered Relief Terrain.mp4',
    title: 'Isometric Dithered Relief Terrain Map and Elevation Model Loop',
    keywords: [
      'isometric terrain', 'topographic relief', 'dithered elevation', 'elevation model', 'contour map',
      'cartography loop', 'digital terrain', 'spatial navigation', 'architectural topography', 'vox style map',
      'vector cartography', 'relief map', '1-bit dither', 'contour terraces', 'geospatial data',
      'geography graphic', 'survey print', 'topography model', 'isometric landscape', 'elevation profile',
      'topographic contour', 'landform elevation', 'mapping asset', 'editorial cartography', 'documentary asset',
      'infographic animation', 'digital elevation', 'cartographic visual', 'geo investigation', 'procedural map',
      'spatial data', 'bayer dithering', 'terrain architecture', 'isometric map', 'cartographic model',
      'geology visual', 'topographic loop', 'contour elevation', '3d terrain map', 'digital landscape',
      'geographic model', 'cartographic survey', 'altitude model', 'terrain simulation', 'topography vector'
    ]
  },
  {
    filename: 'Isometric Route & Waypoint Tracer.mp4',
    title: 'Isometric Route and Waypoint Tracer Navigation Path Loop',
    keywords: [
      'waypoint tracer', 'isometric route', 'navigation path', 'journey tracer', 'travel route',
      'geospatial tracking', 'waypoint coordinates', 'line drawing map', 'supply chain map', 'expedition path',
      'cartographic route', 'isometric grid', 'route animation', 'coordinate markers', 'documentary path',
      'location tracking', 'mapping overlay', 'editorial navigation', 'spatial journey', 'geographic route',
      'vector path', 'topographic route', 'transit map', 'logistics tracking', 'travel video asset',
      'cartography motion', 'geo visualization', 'route tracer', 'map waypoint', 'isometric navigation',
      'explainer map', 'navigation trajectory', 'waypoint sequence', 'journey path', 'flight path map',
      'transit tracking', 'geographical path', 'route animation loop', 'expedition route', 'travel trajectory',
      'mapping animation', 'geographic navigation', 'route line drawing', 'interactive route', 'direction tracker'
    ]
  },
  {
    filename: 'Cross-Section Elevation Scanner.mp4',
    title: 'Cross-Section Elevation Scanner and Topographic Slice Loop',
    keywords: [
      'elevation scanner', 'cross section map', 'topographic slice', 'elevation profile', 'scanner graphic',
      'data visualization', 'cartography scanner', 'spatial analysis', 'contour profile', 'topographic chart',
      'isometric slice', 'dithered profile', 'elevation telemetry', 'geotechnical analysis', 'altitude profile',
      'metric scale', 'editorial infographic', 'survey graphic', 'technical scanner', 'digital elevation',
      'scientific cartography', 'radar scanner', 'topographic analysis', 'elevation metrics', 'terrain scanner',
      'geology chart', 'elevation graph', 'cross sectional data', 'subsurface profile', 'geophysical scanner',
      'contour slice', 'topography telemetry', 'spatial measurement', 'depth profile', 'altitude scanner',
      'topographic section', 'geological survey', 'terrain telemetry', 'elevation visualizer', 'spatial telemetry'
    ]
  },
  {
    filename: 'Isometric Compass Rose & Spatial Radar.mp4',
    title: 'Isometric Compass Rose and Spatial Radar Navigation Dial Loop',
    keywords: [
      'compass rose', 'spatial radar', 'isometric compass', 'navigation dial', 'azimuth ring',
      'direction indicator', 'cardinal points', 'radar sweep', 'orientation dial', 'cartographic compass',
      'drone hud overlay', 'navigation instrument', 'vector compass', 'topography indicator', 'survey compass',
      'editorial navigation', 'degree scale', 'travel overlay', 'tactical compass', 'geodetic compass',
      'hud element', 'documentary asset', 'infographic visual', 'cinematic overlay', 'navigation graphics',
      'radar motion', 'spatial compass', 'aerospace dial', 'cardinal direction', 'azimuth compass',
      'geographic compass', 'navigational dial', 'radar sweep loop', 'compass indicator', 'direction dial',
      'spatial orientation', 'cartographic dial', 'compass pointer', 'heading indicator', 'surveying instrument'
    ]
  },
  {
    filename: 'Topographic Stratum Wipe Transition.mp4',
    title: 'Topographic Stratum Wipe Transition and Contour Reveal Loop',
    keywords: [
      'stratum wipe', 'topographic transition', 'contour wipe', 'wipe transition', 'scene transition',
      'editorial wipe', 'diagonal wipe', 'staggered reveal', 'cartography transition', 'layer wipe',
      'parallax reveal', 'video transition', 'motion transition', 'cut transition', 'creative transition',
      'contour layers', 'dithered stratum', 'editorial transition', 'video cut asset', 'documentary transition',
      'screen transition', 'editing asset', 'content creator cut', 'modern transition', 'topographic reveal',
      'geometric transition', 'procedural wipe', 'cinematic transition', 'stratum layers', 'scene reveal',
      'diagonal cut', 'contour transition', 'full frame wipe', 'dynamic wipe', 'topographic cut',
      'parallax wipe', 'staggered transition', 'creative scene cut', 'editorial cut', 'video scene transition'
    ]
  },

  // ==========================================
  // SERI 2: CHRONOLOGY & RETICLE (5 ASET)
  // ==========================================
  {
    filename: 'Horizontal Decade Ribbon & Tracking Reticle.mp4',
    title: 'Horizontal Decade Ribbon and Tracking Reticle Timeline Loop',
    keywords: [
      'decade ribbon', 'tracking reticle', 'horizontal timeline', 'timeline overlay', 'chronology tracker',
      'historical timeline', 'editorial timeline', 'century scale', 'era indicator', 'optical reticle',
      'history graphic', 'vox style timeline', 'data journalism', 'viewfinder brackets', 'milestone tracker',
      'time ruler', 'decade tracker', 'documentary timeline', 'lower third timeline', 'geopolitical history',
      'historical documentary', 'infographic timeline', 'clean typography', 'tabular numbers', 'timeline motion',
      'event tracker', 'archival timeline', 'chronological scale', 'time indicator', 'temporal scale',
      'decade scale', 'history timeline', 'milestone sequence', 'chronology ruler', 'era timeline',
      'historical sequence', 'chronological sequence', 'period tracker', 'temporal ruler', 'milestone line'
    ]
  },
  {
    filename: 'Radial Chronology Dial & Optical Compass.mp4',
    title: 'Radial Chronology Dial and Optical Compass Era Tracker Loop',
    keywords: [
      'chronology dial', 'optical compass', 'radial timeline', 'era tracker', 'concentric rings',
      'chapter opener', 'documentary centerpiece', 'history dial', 'rotating timeline', 'quadrant reticle',
      'time instrument', 'archival overlay', 'chronological dial', 'astronomical dial', 'editorial graphic',
      'viewfinder dial', 'period tracker', 'temporal dial', 'historical chapter', 'circular timeline',
      'scientific dial', 'chronology graphic', 'radar timeline', 'optical reticle dial', 'timekeeper asset',
      'radial time', 'circular chronology', 'quadrant dial', 'historical compass', 'era indicator dial',
      'temporal clock', 'chronology wheel', 'history clock', 'milestone dial', 'concentric timeline',
      'optical time dial', 'period chronology', 'rotary timeline', 'circular era dial', 'chronology circle'
    ]
  },
  {
    filename: 'Multi-Track Archival Era Comparison.mp4',
    title: 'Multi-Track Archival Era Comparison and Scanner Timeline Loop',
    keywords: [
      'multi track timeline', 'era comparison', 'archival timeline', 'scanner playhead', 'parallel timelines',
      'historical comparison', 'event tracker', 'data journalism', 'timeline comparison', 'synchronous tracks',
      'chronological tracks', 'optical loupe', 'history analysis', 'documentary graphic', 'temporal analysis',
      'comparative timeline', 'milestone lines', 'archival data', 'editorial infographic', 'event timeline',
      'comparative analysis', 'history breakdown', 'event comparison', 'parallel history', 'data viz',
      'multi era timeline', 'parallel chronological', 'synchronous events', 'history comparison chart', 'track timeline',
      'comparative chronology', 'event correlation', 'parallel tracks', 'historical tracks', 'comparative history',
      'temporal tracks', 'era tracking timeline', 'synchronized timeline', 'historical correlation', 'multi era comparison'
    ]
  },
  {
    filename: 'Cartographic Waypoint & Chronology Path.mp4',
    title: 'Cartographic Waypoint and Chronology Path Geodesic Loop',
    keywords: [
      'cartographic waypoint', 'chronology path', 'geodesic route', 'historical route', 'tracking loupe',
      'archival map path', 'milestone sequence', 'chronological path', 'callout trajectory', 'geospatial path',
      'expedition route', 'historical journey', 'documentary map', 'aerial overlay', 'editorial trajectory',
      'map sequence', 'coordinate path', 'temporal route', 'history tracking', 'archival overlay',
      'waypoint trajectory', 'historical journey path', 'chronology trajectory', 'map timeline', 'travel path',
      'geodesic trajectory', 'historical waypoint', 'milestone route', 'chronological trajectory', 'expedition path loop',
      'archival trajectory', 'cartographic timeline', 'historical expedition', 'waypoint sequence loop', 'geospatial route',
      'journey timeline', 'geodesic waypoint', 'historical navigation route', 'map chronicle', 'timeline trajectory'
    ]
  },
  {
    filename: 'Optical Viewfinder & Era Focus Frame.mp4',
    title: 'Optical Viewfinder and Era Focus Frame Camera HUD Loop',
    keywords: [
      'optical viewfinder', 'focus frame', 'camera hud', 'viewfinder overlay', 'medium format frame',
      'corner brackets', 'split prism', 'camera reticle', 'cinematic framing', 'lens focus ring',
      'archival frame', 'cinematography hud', 'diopter scale', 'optical brackets', 'filmmaking overlay',
      'camera overlay', 'leica viewfinder', 'viewfinder markings', 'hasselblad inspired', 'editorial frame',
      'cinematic asset', 'documentary framing', 'camera framing', 'viewfinder graphic', 'focus calibration',
      'optical hud', 'b-roll overlay', 'split prism reticle', 'camera focus frame', 'lens calibration hud',
      'photographic frame', 'viewfinder reticle', 'cinematography frame', 'optical test frame', 'viewfinder border',
      'focus test reticle', 'optical focus ring', 'camera frame overlay', 'focus ring scale', 'viewfinder crosshair'
    ]
  },

  // ==========================================
  // SERI 3: ATTENTION ECONOMY & FEED (5 ASET)
  // ==========================================
  {
    filename: 'Endless Vertical Feed Reel.mp4',
    title: 'Endless Vertical Feed Reel and Content Card Scrolling Loop',
    keywords: [
      'vertical feed', 'endless scroll', 'content reel', 'card scrolling', 'attention economy',
      'doomscroll reel', 'social media feed', 'neo brutalist cards', 'mobile feed', 'content consumption',
      'card flick', 'digital wellbeing', 'screen time visual', 'stepped scrolling', 'editorial cards',
      'app feed concept', 'feed stream', 'social media broll', 'media consumption', 'abstract feed',
      'tech video graphic', 'internet culture', 'infinite scroll', 'social feed broll', 'content stream',
      'newsfeed loop', 'modern editorial', 'vertical reel', 'mobile stream', 'content feed',
      'card stream', 'feed scrolling', 'digital lifestyle asset', 'app scroll', 'feed reel loop',
      'social content stream', 'continuous feed', 'mobile card stream', 'attention stream', 'scrolling cards'
    ]
  },
  {
    filename: 'Attention Overload Card Cascade.mp4',
    title: 'Attention Overload Card Cascade and Notification Pile Loop',
    keywords: [
      'attention overload', 'card cascade', 'notification pile', 'information overload', 'staggered cards',
      'digital overwhelm', 'screen addiction', 'content stack', 'neo brutalist collage', 'alert cascade',
      'social media overload', 'digital anxiety', 'feed pile', 'stacked cards', 'mental health visual',
      'internet fatigue', 'information cascade', 'documentary broll', 'pop art stack', 'editorial collage',
      'social media commentary', 'tech documentary', 'notification stack', 'card pile', 'attention economy asset',
      'content overload', 'digital wellbeing', 'cascading cards', 'alert pile', 'information overwhelm',
      'digital distraction visual', 'staggered card pile', 'screen overload', 'digital clutter', 'card stacking',
      'notification cascade', 'content pile loop', 'digital stress visual', 'alert stack loop', 'media overload'
    ]
  },
  {
    filename: 'Multi-Column Doomscroll Wall.mp4',
    title: 'Multi-Column Doomscroll Wall and Social Stream Parallax Loop',
    keywords: [
      'doomscroll wall', 'multi column feed', 'social stream', 'infinite scrolling', 'attention economy',
      'content wall', 'parallax columns', 'social media broll', 'screen time culture', 'digital matrix',
      'internet culture', 'video essay background', 'newsfeed wall', 'opposing stream', 'editorial marquee',
      'media overload', 'digital distraction', 'algorithmic feed', 'full frame loop', 'tech background',
      'content creator broll', 'scrolling stream', 'social media background', 'digital lifestyle', 'infotainment broll',
      'modern feed', 'triple column feed', 'social wall loop', 'doomscroll background', 'content grid',
      'streaming columns', 'parallel feed wall', 'digital stream wall', 'algorithmic stream', 'social media matrix',
      'multi stream feed', 'content marquee wall', 'digital media wall', 'feed wall broll', 'continuous scroll wall'
    ]
  },
  {
    filename: 'Swipe-to-Dismiss Attention Deck.mp4',
    title: 'Swipe to Dismiss Attention Deck and Card Gestures Loop',
    keywords: [
      'swipe to dismiss', 'card deck', 'swipe gesture', 'attention deck', 'content cards',
      'short form video', 'tiktok style swipe', 'recommendation algorithm', 'tactile cards', 'editorial deck',
      'swipe animation', 'mobile gesture', 'card dismissal', 'feed swipe', 'decision cards',
      'micro content', 'rapid consumption', 'neo brutalist deck', 'screen gesture', 'digital habits',
      'tech documentary asset', 'social media visual', 'card gesture', 'content evaluation', 'fast media',
      'modern interaction', 'mobile broll', 'stacked card deck', 'swipe interaction', 'card flick gesture',
      'dismiss gesture', 'digital card stack', 'mobile card gesture', 'content dismissal', 'swipe deck loop',
      'mobile UI gesture', 'interactive cards', 'app gesture visual', 'card discard loop', 'feed card deck'
    ]
  },
  {
    filename: 'Paper-Cut Feed Strip Wipe Transition.mp4',
    title: 'Paper-Cut Feed Strip Wipe Transition and Vertical Cut Loop',
    keywords: [
      'feed strip wipe', 'paper cut transition', 'vertical strip transition', 'wipe transition', 'scene cut',
      'editorial wipe', 'opposing strips', 'staggered columns', 'content wipe', 'media transition',
      'full coverage cut', 'video transition', 'motion transition', 'clean transition', 'modern wipe',
      'paper texture', 'feed transition', 'tech video cut', 'creative transition', 'video editing asset',
      'content creator asset', 'documentary cut', 'column wipe', 'vertical transition', 'fast cut',
      'procedural wipe', 'cinematic transition', 'feed column wipe', 'staggered strip cut', 'editorial scene cut',
      'creative video transition', 'paper cut wipe', 'vertical scene wipe', 'opposing columns cut', 'clean video wipe',
      'media cut transition', 'feed reveal wipe', 'creative edit asset', 'modern scene wipe', 'dynamic column cut'
    ]
  },

  // ==========================================
  // SERI 4: SOCIAL THREADS & SIGNALS (5 ASET)
  // ==========================================
  {
    filename: 'Nested Reply Thread Cascade.mp4',
    title: 'Nested Reply Thread Cascade and Forum Conversation Loop',
    keywords: [
      'reply thread', 'nested comments', 'forum conversation', 'social thread', 'branching thread',
      'online debate', 'comment section', 'message hierarchy', 'discussion tree', 'social media comments',
      'internet forum', 'anonymous thread', 'editorial comments', 'conversation cascade', 'video essay visual',
      'comment tree', 'digital discussion', 'online discourse', 'neo brutalist thread', 'public forum',
      'internet culture asset', 'clean typography', 'infographic tree', 'comment chain', 'discussion branching',
      'social dialogue', 'forum debate', 'community thread', 'threaded replies', 'hierarchical comments',
      'forum discussion loop', 'online conversation', 'reply tree', 'social media dialogue', 'comment hierarchy',
      'message branch', 'digital thread loop', 'community discussion', 'forum reply tree', 'conversation branch'
    ]
  },
  {
    filename: 'Anonymous Chat Exchange & Typing Pulse.mp4',
    title: 'Anonymous Chat Exchange and Typing Pulse Message Bubble Loop',
    keywords: [
      'chat exchange', 'typing indicator', 'message bubbles', 'anonymous chat', 'texting dialogue',
      'conversation overlay', 'typing dots', 'chat simulation', 'podcast text overlay', 'dialogue recreation',
      'speech bubbles', 'instant messaging', 'anonymous dialogue', 'messaging app broll', 'editorial chat',
      'interview overlay', 'digital messaging', 'text conversation', 'chat feed', 'social interaction',
      'podcast visual', 'content creator asset', 'chat animation', 'text message broll', 'dialogue exchange',
      'messaging motion', 'mobile chat', 'chat bubble loop', 'typing pulse', 'message stream',
      'conversation simulation', 'anonymous message', 'text dialogue loop', 'digital chat broll', 'speech bubble exchange',
      'instant message loop', 'interview chat overlay', 'chat conversation', 'social messaging loop', 'texting animation'
    ]
  },
  {
    filename: 'Notification Burst & Ping Stack.mp4',
    title: 'Notification Burst and Ping Stack Alert Cards Loop',
    keywords: [
      'notification burst', 'ping stack', 'alert cards', 'notification pop up', 'social alerts',
      'incoming messages', 'breaking alert', 'push notification', 'activity feed', 'digital alerts',
      'counter ticker', 'haptic notification', 'app notifications', 'mobile alerts', 'alert banner',
      'news alert', 'notification stream', 'editorial alerts', 'social media ping', 'tech alert',
      'side alert', 'content creator overlay', 'app overlay', 'notification graphic', 'incoming alerts',
      'social media buzz', 'digital notifications', 'banner loop', 'stacked alerts', 'notification feed',
      'alert stream loop', 'push alert cards', 'mobile notification stack', 'activity alerts', 'haptic ping visual',
      'app banner alerts', 'social ping stream', 'digital alert stack', 'notification counter', 'alert popup loop'
    ]
  },
  {
    filename: 'Viral Discussion Branching Map.mp4',
    title: 'Viral Discussion Branching Map and Network Tree Loop',
    keywords: [
      'discussion map', 'branching tree', 'viral post map', 'network tree', 'information spread',
      'social network map', 'data flow diagram', 'viral contagion', 'meme propagation', 'media analysis',
      'horizontal tree', 'response tree', 'infographic diagram', 'social connectivity', 'viral growth',
      'information diffusion', 'network graph', 'retweet tree', 'digital journalism', 'mind map graphic',
      'dataviz asset', 'branching network', 'viral spread', 'social diffusion', 'tree diagram',
      'discourse analysis', 'viral discussion', 'response branch', 'social network tree', 'meme diffusion',
      'information cascade map', 'discussion graph', 'online propagation', 'media virality graphic', 'social discourse map',
      'viral tree diagram', 'quote tweet graph', 'discussion propagation', 'network diffusion', 'social map loop'
    ]
  },
  {
    filename: 'Speech-Card Collage Wipe Transition.mp4',
    title: 'Speech-Card Collage Wipe Transition and Dialogue Cut Loop',
    keywords: [
      'speech card wipe', 'dialogue wipe', 'collage transition', 'horizontal wipe', 'interview cut',
      'podcast transition', 'alternating cards', 'editorial transition', 'conversation wipe', 'scene cut',
      'video transition', 'motion transition', 'clean transition', 'creative cut', 'video editing asset',
      'dialogue cut', 'speech ribbon', 'content creator cut', 'documentary transition', 'full frame wipe',
      'podcast asset', 'interview tool', 'card wipe', 'horizontal cut', 'dynamic wipe',
      'procedural wipe', 'cinematic cut', 'speech bubble wipe', 'dialogue scene cut', 'horizontal card transition',
      'podcast scene cut', 'alternating card wipe', 'editorial conversation cut', 'creative wipe asset', 'interview transition',
      'speech card cut', 'full screen card wipe', 'dialogue transition loop', 'editorial scene transition', 'card cut'
    ]
  },

  // ==========================================
  // SERI 5: SPLIT-FLAP MARKET FLOW (5 ASET)
  // ==========================================
  {
    filename: 'Split-Flap Order Book Matrix.mp4',
    title: 'Split-Flap Order Book Matrix and Financial Market Depth Loop',
    keywords: [
      'order book', 'split flap', 'market depth', 'bid ask matrix', 'market microstructure',
      'financial exchange', 'stock order book', 'solari board', 'liquidity bars', 'trading terminal',
      'neo brutalist finance', 'stock ticker', 'crypto exchange', 'spread divider', 'dieter rams inspired',
      'algorithmic trading', 'market depth chart', 'quantitative finance', 'high frequency trading', 'wall street broll',
      'finance video essay', 'clean typography', 'tabular numbers', 'financial motion', 'bloomberg style',
      'exchange board', 'trading visualization', 'fintech asset', 'mechanical order book', 'split flap matrix',
      'bid ask depth', 'liquidity visualizer', 'solari order book', 'stock exchange board', 'financial depth chart',
      'quant order book', 'market terminal visual', 'trading matrix', 'crypto order book', 'depth of market'
    ]
  },
  {
    filename: 'Liquidity Spread & Equilibrium Balance.mp4',
    title: 'Liquidity Spread and Equilibrium Balance Supply Demand Loop',
    keywords: [
      'liquidity spread', 'equilibrium balance', 'supply and demand', 'market equilibrium', 'mid price axis',
      'bid ask spread', 'market liquidity', 'financial balance', 'order flow balance', 'economics graphic',
      'quantitative balance', 'market forces', 'price discovery', 'financial metrics', 'trading visualization',
      'macroeconomics visual', 'market balance', 'price dynamics', 'economic theory', 'liquidity dynamics',
      'finance documentary', 'infographic asset', 'data viz', 'economic model', 'trading analytics',
      'market spread', 'financial equilibrium', 'fintech broll', 'supply demand balance', 'market liquidity model',
      'equilibrium dynamics', 'liquidity visualizer', 'mid price balance', 'economic equilibrium visual', 'quant liquidity',
      'order book spread', 'financial forces', 'macroeconomic equilibrium', 'price balance loop', 'fintech data'
    ]
  },
  {
    filename: 'High-Frequency Tick Tape & Execution Ribbon.mp4',
    title: 'High-Frequency Tick Tape and Execution Ribbon Lower Third Loop',
    keywords: [
      'tick tape', 'execution ribbon', 'stock ticker', 'high frequency trading', 'market tape',
      'financial ticker', 'lower third ticker', 'trading executions', 'order stream', 'exchange tape',
      'continuous marquee', 'financial lower third', 'neo brutalist ribbon', 'market feed', 'trading desk',
      'wall street tape', 'ticker ribbon', 'financial broadcast', 'quantitative orders', 'fintech overlay',
      'lower third asset', 'finance broll', 'tabular numbers', 'stock stream', 'market updates',
      'financial stream', 'trading tape', 'business broadcast', 'hft ticker tape', 'market execution tape',
      'financial marquee', 'stock trading ticker', 'exchange tick tape', 'crypto ticker tape', 'trading lower third',
      'market ribbon loop', 'real time ticker tape', 'financial news ticker', 'quantitative tape', 'brokerage tape'
    ]
  },
  {
    filename: 'Quantitative Volatility & Spread Histogram.mp4',
    title: 'Quantitative Volatility and Spread Histogram Analytics Loop',
    keywords: [
      'volatility histogram', 'spread histogram', 'quantitative finance', 'market volatility', 'depth histogram',
      'discrete brick chart', 'threshold indicators', 'financial analytics', 'order flow distribution', 'quant trading',
      'risk metrics', 'market risk visual', 'frequency distribution', 'statistical chart', 'finance data viz',
      'trading indicators', 'volatility metrics', 'market dynamics', 'side panel hud', 'fintech chart',
      'finance documentary', 'infographic motion', 'tabular data', 'financial statistics', 'trading histogram',
      'risk model', 'quantitative asset', 'bloomberg broll', 'volatility distribution', 'market depth histogram',
      'financial risk chart', 'quant analytics chart', 'statistical histogram', 'volatility bar chart', 'trading telemetry',
      'spread distribution', 'risk analytics visual', 'market telemetry chart', 'financial histogram', 'quant histogram'
    ]
  },
  {
    filename: 'Split-Flap Mechanical Shutter Wipe.mp4',
    title: 'Split-Flap Mechanical Shutter Wipe Transition and Solari Cut Loop',
    keywords: [
      'split flap shutter', 'mechanical wipe', 'shutter transition', 'solari flap transition', 'scene wipe',
      'industrial wipe', 'mechanical flip', 'grid transition', 'business wipe', 'finance transition',
      'full coverage shutter', 'video transition', 'motion transition', 'clean transition', 'satisfying cut',
      'mechanical shutter', 'split flap cut', 'corporate transition', 'editorial wipe', 'editing asset',
      'editing tool', 'content creator cut', 'modern brutalism', 'solari board wipe', 'mechanical transition',
      'grid shutter', 'procedural wipe', 'cinematic cut', 'solari shutter cut', 'split flap scene wipe',
      'mechanical flap cut', 'industrial shutter transition', 'satisfying mechanical wipe', 'corporate scene cut', 'fintech wipe',
      'mechanical board cut', 'flap shutter wipe', 'split flap video cut', 'retro industrial wipe', 'mechanical scene transition'
    ]
  },

  // ==========================================
  // SERI 6: THERMAL DITHER LEDGER (5 ASET)
  // ==========================================
  {
    filename: 'Dithered Liquidity Heatmap Waterfall.mp4',
    title: 'Dithered Liquidity Heatmap Waterfall and Order Flow Loop',
    keywords: [
      'liquidity heatmap', 'heatmap waterfall', 'order flow waterfall', '1-bit dither', 'bayer dithering',
      'market depth heatmap', 'crypto liquidity', 'thermal printer style', 'tractor feed margins', 'stepped mid price',
      'financial waterfall', 'quantitative heatmap', 'trading book depth', 'algorithmic flow', 'macro order flow',
      'depth visualizer', 'liquidity sweeps', 'ordered dithering', 'finance background', 'ambient finance loop',
      'documentary broll', 'risograph style', 'order flow visual', 'financial matrix', 'depth waterfall',
      'liquidity tracking', 'fintech loop', 'order flow heatmap', 'crypto market depth', 'dithered waterfall',
      'thermal print depth', 'stepped price waterfall', 'financial depth map', 'liquidity depth waterfall', 'market heatmap',
      'quantitative depth flow', 'bayer dither heatmap', 'order flow telemetry', 'thermal order flow', 'macro liquidity'
    ]
  },
  {
    filename: 'Thermal Receipt Ledger Feed.mp4',
    title: 'Thermal Receipt Ledger Feed and Financial Audit Stream Loop',
    keywords: [
      'receipt ledger', 'thermal printer', 'audit feed', 'transaction ledger', 'financial audit',
      'side column overlay', 'stepper motor motion', 'crypto transactions', 'blockchain ledger', 'forensic finance',
      'audit trail', 'banking records', 'tape printout', 'tabular audit', 'anomaly alerts',
      'financial investigation', 'documentary ledger', 'paper receipt broll', 'money trail', 'fintech audit',
      'documentary visual', 'infographic feed', 'transaction feed', 'audit stream', 'financial broll',
      'forensic accounting', 'ledger loop', 'thermal receipt feed', 'blockchain audit stream', 'crypto audit trail',
      'stepper motor receipt', 'financial records feed', 'transaction tape', 'forensic financial trail', 'audit ledger loop',
      'thermal paper audit', 'money stream ledger', 'banking ledger visual', 'financial forensic tape', 'crypto ledger stream'
    ]
  },
  {
    filename: 'Cross-Market Correlation Node Web.mp4',
    title: 'Cross-Market Correlation Node Web and Systemic Risk Loop',
    keywords: [
      'correlation web', 'market network', 'node graph', 'systemic risk', 'cross market correlation',
      'financial contagion', 'arbitrage network', 'capital routing', 'stipple lines', 'packet propagation',
      'interconnected markets', 'domino effect visual', 'financial topology', 'banking network', 'macro risk model',
      'network graph', 'data flow network', 'economic contagion', 'global finance web', 'quant network',
      'documentary graphic', 'infographic asset', 'correlation model', 'market topology', 'financial network',
      'economic visual', 'fintech dataviz', 'cross market network', 'systemic contagion web', 'arbitrage graph',
      'capital routing network', 'financial node graph', 'market domino visual', 'macro contagion model', 'banking topology',
      'quant network graph', 'economic correlation web', 'interbank network', 'financial risk graph', 'systemic network'
    ]
  },
  {
    filename: 'Radial Market Cycle & Liquidity Clock.mp4',
    title: 'Radial Market Cycle and Liquidity Clock Trading Sessions Loop',
    keywords: [
      'market cycle clock', 'liquidity clock', 'trading sessions', '24h market clock', 'radial cycle',
      'forex sessions', 'global market hours', 'dithered dial', 'concentric rings', 'financial clockwork',
      'macroeconomic cycle', 'market rotation', 'session clock', 'economic phase', 'trading instrument',
      'market clock hud', 'liquidity rotation', 'business cycle', 'temporal market dial', 'finance hud',
      'documentary asset', 'infographic visual', 'trading clock', 'market sessions', 'financial dial',
      'global trading', 'fintech clock', 'forex market clock', 'global session dial', 'macro cycle clock',
      '24 hour trading clock', 'market hours visualizer', 'liquidity cycle dial', 'financial session clock', 'trading rotation',
      'economic cycle clock', 'market timekeeper', 'global forex dial', 'financial clock hud', 'liquidity phase dial'
    ]
  },
  {
    filename: '1-Bit Bayer Dither Dissolve Wipe.mp4',
    title: '1-Bit Bayer Dither Dissolve Wipe Transition and Pixel Fade Loop',
    keywords: [
      'dither dissolve', 'bayer wipe', '1-bit transition', 'pixel fade wipe', 'scene dissolve',
      'ordered dithering', 'risograph wipe', 'retro macintosh style', 'threshold sweep', 'stylized wipe',
      'video transition', 'motion transition', 'clean transition', 'creative wipe', 'editing transition',
      'grain dissolve', 'stepped transition', 'lo-fi wipe', 'digital dissolve', 'documentary transition',
      'editing asset', 'content creator cut', 'vintage digital', 'dither wipe', 'pixelate transition',
      'bitmap wipe', 'procedural transition', 'cinematic cut', 'bayer dither transition', '1 bit scene cut',
      'retro computer dissolve', 'ordered dither wipe', 'bitmap dissolve', 'digital grain transition', 'pixel threshold wipe',
      'lo fi scene dissolve', 'risograph transition', 'creative dither cut', 'stylized video dissolve', 'retro dither transition'
    ]
  },

  // ==========================================
  // SERI VOL 01 & VOL 02 (10 ASET)
  // ==========================================
  {
    filename: '4D Noise Cartography.mp4',
    title: '4D Noise Cartography and Multi-Scale Topography Contour Loop',
    keywords: [
      'noise cartography', 'topographic isolines', 'bathymetric map', 'simplex noise', 'elevation contour',
      'cartographic telemetry', 'utm grid', 'swiss editorial', 'geodesic isolines', 'terrain mapping',
      'ocean depth map', 'elevation topography', 'scientific cartography', 'contour lines', 'topographic map',
      'macro geography', 'digital elevation', 'geology visual', 'topographic flow', 'mapping loop',
      'ambient background', 'documentary visual', 'infographic map', 'hypnotic loop', 'terrain visualizer',
      'cartographic telemetry visual', 'earth science', '4d noise terrain', 'procedural topography', 'bathymetry visual',
      'isolines loop', 'geodetic map', 'topography telemetry', 'digital contour map', 'oceanic isolines',
      'topographic lines loop', 'cartography grid', 'geographic isolines', 'scientific map loop', 'terrain elevation map'
    ]
  },
  {
    filename: 'Celestial Meridian Rings.mp4',
    title: 'Planispheric Astrolabe and Celestial Meridian Rings Dial Loop',
    keywords: [
      'celestial meridian', 'astrolabe', 'armillary sphere', 'meridian rings', 'celestial coordinates',
      'astronomy graphic', 'celestial navigation', 'equatorial ring', 'astronomical instrument', 'spherical coordinate',
      'swiss editorial', 'scientific illustration', 'astronomical chart', 'stellar navigation', 'planetary sphere',
      'equator ring', 'latitude longitude', 'cartographic grid', 'astronomical ring', 'stereographic projection',
      'vintage astronomy', 'compass rose', 'celestial globe', 'cosmic geometry', 'scientific cartography',
      'stargazing instrument', 'horology wheel', 'geodesic ring', 'navigational tool', 'zenith ring',
      'technical drawing', 'infographic animation', 'documentary visual', 'cosmic mechanics', 'celestial sphere',
      'astronomy loop', 'academic visual', 'planispheric astrolabe', 'celestial meridian dial', 'armillary instrument',
      'astronomical coordinates', 'horological instrument', 'historical astrolabe', 'stellar coordinates', 'celestial mechanics loop'
    ]
  },
  {
    filename: 'Earth-Venus Epicycle Orrery.mp4',
    title: 'Orbital Resonance 8:13 Earth-Venus Epicycle Orrery Mandala Loop',
    keywords: [
      'orbital resonance', 'earth venus orrery', 'epicycle orrery', 'astronomical orrery', 'celestial mechanics',
      'orbital epicycle', 'planetary orbit', 'sacred geometry', 'celestial rose', 'pentagram orbit',
      'astronomy simulation', 'swiss editorial', 'mathematical orbit', 'planetary resonance', 'astronomical geometry',
      'solar system', 'celestial mathematics', 'cosmic harmony', 'orbit trace', 'astronomy motion',
      'gravitational dance', 'planetary motion', 'scientific visualization', 'orbital mechanics', 'astronomical diagram',
      'celestial motion', 'orbital period', 'keplerian orbit', 'physics simulation', 'astronomy graphics',
      'educational visual', 'documentary asset', 'infographic motion', 'harmonic orbit', 'geometric mandala',
      'scientific art', 'planet tracking', 'astrophysics visual', 'earth venus resonance', 'celestial mandala',
      'synodic epicycle', 'orbital dance', 'solar system model', 'planetary harmony', 'orbital flower'
    ]
  },
  {
    filename: 'Equirectangular Projection.mp4',
    title: 'Equirectangular World Map Projection and Solar Terminator Loop',
    keywords: [
      'equirectangular projection', 'world map', 'solar terminator', 'day night line', 'global map',
      'cartography map', 'city night lights', 'earth projection', 'subsolar point', 'geodesic grid',
      'cartographic telemetry', 'global geography', 'latitude longitude', 'world continents', 'natural earth',
      'swiss editorial', 'scientific cartography', 'earth illumination', 'global timezone', 'geographical map',
      'satellite map', 'international map', 'equirectangular grid', 'solar declination', 'night city lights',
      'geodesic telemetry', 'global monitoring', 'world atlas', 'country borders', 'cartography motion',
      'infographic map', 'documentary graphic', 'global intelligence', 'news broadcast', 'earth telemetry',
      'geographic data', 'cartography design', 'world overview', 'day night cycle map', 'solar terminator loop',
      'world illumination', 'global solar terminator', 'earth daylight map', 'subsolar tracking', 'world map telemetry'
    ]
  },
  {
    filename: 'Great Circle Arcs (Swiss Editorial).mp4',
    title: 'Great Circle Flight Arcs and 3D Orthographic Globe Loop',
    keywords: [
      'great circle arcs', 'rotating globe', 'orthographic projection', 'flight routes', 'global logistics',
      'geodesic arcs', 'airline routes', 'global connectivity', 'telemetry hud', 'worldwide network',
      'flight tracking', 'global shipping', 'aviation routes', 'hub cities', 'intercontinental flight',
      'orthographic globe', 'swiss editorial', 'scientific cartography', 'global transport', 'air cargo routes',
      'travel network', 'geodesic flight', 'world geography', 'earth rotation', 'continent outline',
      'air traffic control', 'flight paths', 'global navigation', 'radar protractor', 'international transit',
      'corporate logistics', 'infographic visual', 'news broadcast', 'supply chain tracking', 'telemetry display',
      'aviation graphics', 'business travel', 'earth network', 'great circle corridors', '3d globe flight routes',
      'global airline routes', 'orthographic earth loop', 'worldwide aviation', 'flight arc animation', 'geodesic globe'
    ]
  },
  {
    filename: 'Lissajous Phase Oscilloscope.mp4',
    title: 'Lissajous Phase Oscilloscope and CRT Vector Waveform Loop',
    keywords: [
      'lissajous curve', 'oscilloscope display', 'crt vector', 'phase oscilloscope', 'waveform display',
      'signal generator', 'harmonic motion', 'audio visualizer', 'phase vector', 'vector graticule',
      'electronic signal', 'oscilloscope graticule', 'frequency response', 'scientific instrument', 'laboratory oscilloscope',
      'physics demonstration', 'harmonic resonance', 'analog synthesizer', 'vintage electronics', 'telemetry monitor',
      'xy oscilloscope', 'sine wave display', 'voltage signal', 'precision electronics', 'electrical engineering',
      'scientific illustration', 'infographic asset', 'technical visual', 'audio visualizer loop', 'oscilloscope motion',
      'phosphor display', 'retro tech', 'lissajous figure', 'crt oscilloscope loop', 'phase vector dial',
      'harmonic waveform', 'electronic testing visual', 'laboratory waveform', 'analog signal loop', 'graticule monitor'
    ]
  },
  {
    filename: 'Logarithmic Spectrum Analyzer & Phase Interferometer.mp4',
    title: 'Logarithmic Spectrum Analyzer and Phase Interferometer Audio Loop',
    keywords: [
      'spectrum analyzer', 'logarithmic spectrum', 'phase interferometer', 'audio visualizer', 'frequency response',
      'waterfall display', 'spectrogram visualizer', 'audio spectrum', 'acoustic telemetry', 'sound analysis',
      'fourier transform', 'polar interferometer', 'harmonic spectrum', 'scientific measurement', 'audio engineering',
      'studio visualizer', 'frequency bands', 'signal processing', 'frequency spectrum', 'dsp analysis',
      'telemetry dashboard', 'precision acoustic', 'laboratory analyzer', 'decibel scale', 'polar correlation',
      'infographic asset', 'technical display', 'sound wave visual', 'frequency waterfall', 'audio telemetry',
      'phase analysis', 'music broll', 'audio frequency analyzer', 'logarithmic audio spectrum', 'polar phase display',
      'waterfall spectrogram loop', 'audio telemetry dashboard', 'fft visualizer', 'sound frequency bands', 'studio telemetry'
    ]
  },
  {
    filename: 'Multi-Channel Seismograph & Telemetry Drum.mp4',
    title: 'Multi-Channel Seismograph and Rolling Paper Telemetry Drum Loop',
    keywords: [
      'seismograph drum', 'multi channel seismograph', 'seismic telemetry', 'earthquake recorder', 'rolling chart paper',
      'seismic waves', 'geological instrument', 'stylus pen', 'millimeter paper', 'geophysics monitoring',
      'shockwave telemetry', 'seismogram record', 'tectonic monitoring', 'laboratory recorder', 'mechanical stylus',
      'geology equipment', 'earthquake detection', 'scientific telemetry', 'vibration monitoring', 'signal chart',
      'accelerometer chart', 'geophysics sensor', 'seismic trace', 'scientific measurement', 'earth science',
      'documentary visual', 'infographic graphic', 'technical visual', 'earthquake data', 'geology telemetry',
      'seismic waveform', 'instrument loop', 'rolling drum seismograph', 'seismograph chart recorder', 'tectonic telemetry',
      'multi channel seismic', 'stylus arm seismograph', 'geological monitoring loop', 'earthquake signal', 'seismometer drum'
    ]
  },
  {
    filename: 'Optical Collimator & Lens Calibration Target.mp4',
    title: 'Optical Collimator and Siemens Star Lens Calibration Target Loop',
    keywords: [
      'optical collimator', 'lens calibration', 'siemens star', 'focal target', 'resolution chart',
      'usaf 1951', 'diopter calibration', 'optical testing', 'camera lens test', 'sharpness calibration',
      'optical reticle', 'azimuth degree', 'cinematography gear', 'lens benchmark', 'precision optics',
      'optics laboratory', 'focus testing', 'optical bench', 'optical alignment', 'focal plane',
      'modulation transfer', 'mtf measurement', 'camera technician', 'scientific optical', 'lens tester',
      'technical drawing', 'infographic display', 'documentary asset', 'cinematography overlay', 'optics motion',
      'lens test target', 'focal test', 'siemens star calibration', 'optical target loop', 'diopter test ring',
      'resolution test chart', 'camera bench test', 'lens sharpness target', 'optical bench calibration', 'optics calibration'
    ]
  },
  {
    filename: 'Precision Vernier Caliper & Optical Micrometer.mp4',
    title: 'Precision Vernier Caliper and Optical Micrometer Tool Loop',
    keywords: [
      'vernier caliper', 'optical micrometer', 'precision measurement', 'machinist caliper', 'metrology tool',
      'sliding vernier', 'dial micrometer', 'mechanical caliper', 'engineering measurement', 'millimeter scale',
      'industrial metrology', 'precision jaw', 'dimension span', 'workshop tool', 'mechanical inspection',
      'technical drafting', 'scientific instrument', 'manufacturing quality', 'calibration tool', 'metric vernier',
      'metalworking tool', 'engineering inspection', 'dimensional gauge', 'caliper scale', 'laboratory tool',
      'technical visual', 'infographic animation', 'documentary asset', 'industrial graphic', 'precision engineering',
      'cad visualization', 'measurement loop', 'vernier caliper tool', 'dial micrometer measurement', 'precision metrology',
      'sliding jaw caliper', 'machining inspection', 'dimensional metrology', 'mechanical measurement loop', 'quality inspection tool'
    ]
  }
];

// Verify files exist in assets/ and pad keywords to exactly 49
const processedAssets = [];

for (const raw of rawAssets) {
  const htmlFile = raw.filename.replace('.mp4', '.html');
  const fullPath = path.join(ASSETS_DIR, htmlFile);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Asset HTML file not found: ${fullPath}`);
  }

  const kws49 = padTo49(raw.keywords, generalFallbacks);
  if (kws49.length !== 49) {
    throw new Error(`Asset ${raw.filename} has ${kws49.length} keywords instead of 49!`);
  }

  // Validate title
  if (raw.title.includes(',')) {
    throw new Error(`Title contains forbidden comma: "${raw.title}"`);
  }
  if (raw.title.length > 70) {
    console.warn(`WARNING: Title for ${raw.filename} is ${raw.title.length} chars (should be <= 70)`);
  }
  for (const bg of ['black background', 'white background', 'green background', 'transparent', 'chroma key']) {
    if (raw.title.toLowerCase().includes(bg)) {
      throw new Error(`Title contains background color term: "${bg}"`);
    }
  }

  processedAssets.push({
    filename: raw.filename,
    title: raw.title,
    keywords: kws49.join(', '),
    category: '8', // Adobe Stock Graphic Resources category code
    releases: '',
    notes: 'Code-generated animation (HTML5 Canvas 4K) - not Generative AI; no AI disclosure checkbox required.'
  });
}

// Build CSV
const csvHeaders = ['Filename', 'Title', 'Keywords', 'Category', 'Releases'];
const csvWithNotesHeaders = ['Filename', 'Title', 'Keywords', 'Category', 'Releases', 'Contributor Notes'];

const rows = [csvHeaders.join(',')];
const rowsWithNotes = [csvWithNotesHeaders.join(',')];

for (const a of processedAssets) {
  rows.push([
    `"${a.filename}"`,
    `"${a.title}"`,
    `"${a.keywords}"`,
    `"${a.category}"`,
    `"${a.releases}"`
  ].join(','));

  rowsWithNotes.push([
    `"${a.filename}"`,
    `"${a.title}"`,
    `"${a.keywords}"`,
    `"${a.category}"`,
    `"${a.releases}"`,
    `"${a.notes}"`
  ].join(','));
}

const csvPath = path.join(METADATA_DIR, 'adobe_stock_metadata.csv');
const csvWithNotesPath = path.join(METADATA_DIR, 'adobe_stock_metadata_with_notes.csv');

fs.writeFileSync(csvPath, rows.join('\r\n'), 'utf8');
fs.writeFileSync(csvWithNotesPath, rowsWithNotes.join('\r\n'), 'utf8');

console.log(`Generated: ${csvPath} (${processedAssets.length} assets, all with exactly 49 keywords)`);
console.log(`Generated: ${csvWithNotesPath} (${processedAssets.length} assets)`);
