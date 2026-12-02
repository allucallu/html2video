import fs from 'node:fs';
import path from 'node:path';

const metadataList = [
  // =========================================================================
  // SERIES 1: AI MODEL TELEMETRY (5 ASSETS)
  // =========================================================================
  {
    filename: 'Token Throughput & Inference Latency Oscilloscope.mp4',
    adobeTitle: 'AI Token Throughput and Inference Latency Oscilloscope HUD Monitor',
    shutterstockDesc: 'Precision laboratory oscilloscope motion graphic displaying artificial intelligence token throughput per second and neural inference latency waveforms.',
    shutterstockCats: 'Technology,Science',
    keywords: [
      'ai telemetry', 'token throughput', 'inference latency', 'oscilloscope', 'artificial intelligence',
      'llm monitor', 'neural network', 'machine learning', 'hud dashboard', 'data oscilloscope',
      'waveform monitor', 'latency graph', 'real time metrics', 'ai benchmark', 'compute telemetry',
      'tech hud', 'precision instrument', 'signal waveform', 'data visualization', 'analytics screen',
      'server monitoring', 'model performance', 'deep learning', 'algorithm monitor', 'telemetry display',
      'technical graphic', 'frequency graph', 'digital oscilloscope', 'system diagnostics', 'ai analytics',
      'engineering hud', 'laboratory monitor', 'stream telemetry', 'high tech interface', 'ui overlay',
      'video overlay', 'motion graphics', '4k loop', 'seamless loop', 'broadcast graphic',
      'tech documentary', 'saas promo', 'computing metrics', 'performance graph', 'diagnostic panel',
      'signal analyzer', 'data stream', 'telemetry overlay', 'industrial ui'
    ]
  },
  {
    filename: 'GPU Cluster & VRAM Allocation Matrix Monitor.mp4',
    adobeTitle: 'GPU Cluster and VRAM Memory Allocation Matrix Telemetry Monitor',
    shutterstockDesc: 'Technical 8-node GPU compute cluster and VRAM memory allocation matrix monitor animating real-time workload telemetry for artificial intelligence.',
    shutterstockCats: 'Technology,Science',
    keywords: [
      'gpu cluster', 'vram allocation', 'compute matrix', 'ai hardware', 'server cluster',
      'memory monitor', 'data center', 'artificial intelligence', 'machine learning', 'parallel computing',
      'neural compute', 'node monitor', 'telemetry dashboard', 'system load', 'hardware metrics',
      'cloud computing', 'gpu utilization', 'compute nodes', 'resource allocation', 'matrix display',
      'high performance computing', 'deep learning', 'infrastructure monitor', 'tech hud', 'server telemetry',
      'memory grid', 'processing power', 'rack monitor', 'analytics matrix', 'engineering ui',
      'diagnostics panel', 'ai infrastructure', 'compute workload', 'cluster status', 'data visualization',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'technical interface',
      'broadcast graphic', 'tech documentary', 'cyber infrastructure', 'hardware telemetry', 'system monitor',
      'allocation grid', 'node cluster', 'compute monitor', 'digital dashboard'
    ]
  },
  {
    filename: 'Transformer Context & Token Stream Lower-Third HUD.mp4',
    adobeTitle: 'Transformer Context Window and AI Token Stream Lower Third HUD',
    shutterstockDesc: 'Minimal technical lower-third HUD overlay visualizing transformer language model token streaming and neural self-attention connections in real time.',
    shutterstockCats: 'Technology,Science',
    keywords: [
      'token stream', 'transformer model', 'lower third', 'ai hud', 'context window',
      'artificial intelligence', 'language model', 'neural attention', 'machine learning', 'text generation',
      'inference stream', 'telemetry bar', 'data stream', 'ai overlay', 'broadcast lower third',
      'tech lower third', 'attention links', 'nlp visualization', 'deep learning', 'algorithm stream',
      'token counter', 'real time ai', 'editorial hud', 'documentary overlay', 'tech explainer',
      'saas video asset', 'ui element', 'data ticker', 'neural processing', 'prompt processing',
      'ai workflow', 'sequence stream', 'technical overlay', 'precision hud', 'motion graphics',
      'video overlay', '4k loop', 'seamless loop', 'futuristic hud', 'computing stream',
      'digital telemetry', 'information bar', 'analytics bar', 'ai interface', 'streaming data',
      'system readout', 'tech broadcast', 'minimal hud', 'modern telemetry'
    ]
  },
  {
    filename: 'Multi-Stage AI Agent Pipeline Schematic.mp4',
    adobeTitle: 'Multi Stage Autonomous AI Agent Pipeline Workflow Schematic Graphic',
    shutterstockDesc: 'Clean technical schematic motion graphic illustrating a six-stage autonomous artificial intelligence agent workflow pipeline and reasoning cycle.',
    shutterstockCats: 'Technology,Business/Finance',
    keywords: [
      'ai agent', 'agent pipeline', 'workflow schematic', 'autonomous ai', 'artificial intelligence',
      'automation diagram', 'system architecture', 'machine learning', 'agentic workflow', 'data pipeline',
      'process flowchart', 'technical diagram', 'neural pipeline', 'reasoning loop', 'software architecture',
      'ai orchestration', 'multi stage workflow', 'tech explainer', 'infographic animation', 'node diagram',
      'decision pipeline', 'algorithm flow', 'digital workflow', 'enterprise ai', 'saas architecture',
      'engineering schematic', 'execution flow', 'smart automation', 'computing diagram', 'process visualization',
      'data routing', 'task automation', 'technical blueprint', 'system flow', 'ai system',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'corporate tech',
      'documentary graphic', 'presentation graphic', 'workflow overlay', 'node connection', 'pipeline animation',
      'digital process', 'tech infographic', 'modular pipeline', 'ai schematic'
    ]
  },
  {
    filename: 'Radial Context Window & Benchmark Calibration Dial.mp4',
    adobeTitle: 'Radial AI Context Window and Model Benchmark Calibration Dial HUD',
    shutterstockDesc: 'Precision radial calibration gauge and context window meter displaying artificial intelligence model evaluation benchmarks and capacity telemetry.',
    shutterstockCats: 'Technology,Science',
    keywords: [
      'calibration dial', 'benchmark gauge', 'context window', 'radial hud', 'ai benchmark',
      'artificial intelligence', 'evaluation meter', 'circular gauge', 'precision dial', 'telemetry dial',
      'model accuracy', 'machine learning', 'performance meter', 'radial graph', 'technical gauge',
      'instrument dial', 'capacity meter', 'ai metrics', 'scoring dial', 'analytics gauge',
      'laboratory dial', 'vernier scale', 'circular telemetry', 'data dial', 'system benchmark',
      'deep learning', 'neural evaluation', 'quality metric', 'computing gauge', 'engineering dial',
      'hud centerpiece', 'tech overlay', 'circular infographic', 'rotary gauge', 'measurement dial',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'broadcast graphic',
      'tech documentary', 'scientific instrument', 'radial monitor', 'benchmark score', 'telemetry ring',
      'ai dashboard', 'diagnostic dial', 'calibration ring', 'digital meter'
    ]
  },

  // =========================================================================
  // SERIES 2: AI TELEMETRY ELEMENTS (5 ASSETS)
  // =========================================================================
  {
    filename: 'Standalone Token Velocity Counter Widget.mp4',
    adobeTitle: 'Standalone AI Token Velocity Counter Metric Widget HUD Element',
    shutterstockDesc: 'Isolated modular artificial intelligence token velocity counter widget displaying real-time tokens per second speed telemetry for video compositing.',
    shutterstockCats: 'Technology,Signs/Symbols',
    keywords: [
      'token counter', 'velocity widget', 'metric callout', 'ai speed', 'tokens per second',
      'digital counter', 'telemetry widget', 'artificial intelligence', 'number ticker', 'hud element',
      'speed readout', 'inference speed', 'modular ui', 'data counter', 'performance readout',
      'tech widget', 'machine learning', 'live counter', 'rate meter', 'numeric display',
      'tabular counter', 'throughput meter', 'ai metric', 'system readout', 'corner widget',
      'broadcast graphic', 'overlay element', 'technical readout', 'computing speed', 'digital gauge',
      'benchmark counter', 'minimal widget', 'clean hud', 'precision counter', 'ui component',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'documentary callout',
      'tech explainer', 'data badge', 'status widget', 'analytics counter', 'speed indicator',
      'telemetry readout', 'ai indicator', 'metric box', 'hud module'
    ]
  },
  {
    filename: 'Isolated Neural Inference Waveform Strip.mp4',
    adobeTitle: 'Isolated Neural Inference Spectrum Waveform Strip Signal Element',
    shutterstockDesc: 'Modular 64-bar neural inference spectrum waveform strip motion graphic representing live artificial intelligence signal processing activity.',
    shutterstockCats: 'Technology,Science',
    keywords: [
      'inference waveform', 'neural signal', 'spectrum strip', 'ai processing', 'frequency bars',
      'signal visualizer', 'artificial intelligence', 'waveform element', 'equalizer bars', 'audio spectrum',
      'machine learning', 'data waveform', 'activity meter', 'modular element', 'voice ai',
      'speech synthesis', 'signal strip', 'neural activity', 'telemetry bars', 'digital spectrum',
      'frequency analyzer', 'bar visualizer', 'processing indicator', 'tech waveform', 'sound wave',
      'pulse bars', 'ai voice', 'signal monitor', 'data bars', 'minimal visualizer',
      'hud strip', 'technical graphic', 'live spectrum', 'waveform overlay', 'ui visualizer',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'broadcast element',
      'tech explainer', 'documentary graphic', 'signal telemetry', 'wave animation', 'dynamic bars',
      'computing signal', 'ai waveform', 'digital bars', 'clean spectrum'
    ]
  },
  {
    filename: 'Single Precision Reasoning & Processing Ring.mp4',
    adobeTitle: 'Precision AI Reasoning and Neural Processing Circular Ring Loader',
    shutterstockDesc: 'Text-free geometric precision circular reasoning ring animation representing artificial intelligence thinking, computation, and loading states.',
    shutterstockCats: 'Technology,Science',
    keywords: [
      'processing ring', 'ai thinking', 'reasoning indicator', 'loading ring', 'circular loader',
      'artificial intelligence', 'neural processing', 'precision ring', 'hud spinner', 'tech loader',
      'rotating ring', 'geometric spinner', 'machine learning', 'computation icon', 'status ring',
      'calibration ring', 'modular element', 'ui loader', 'minimal spinner', 'radial loader',
      'orbital ring', 'system thinking', 'ai status', 'circular progress', 'technical icon',
      'instrument ring', 'concentric circles', 'target reticle', 'cyber ring', 'digital spinner',
      'clean loader', 'hud element', 'loading animation', 'process indicator', 'ai icon',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'broadcast element',
      'tech explainer', 'interface icon', 'radial animation', 'precision reticle', 'compute ring',
      'abstract tech', 'geometric loader', 'smooth spinner', 'telemetry icon'
    ]
  },
  {
    filename: 'Standalone 8x8 Attention Matrix Heatmap Block.mp4',
    adobeTitle: 'Standalone 8x8 Neural Attention Matrix Heatmap Grid Block Element',
    shutterstockDesc: 'Isolated 8x8 transformer neural attention matrix heatmap grid block with periodic row scanning for artificial intelligence video explanations.',
    shutterstockCats: 'Technology,Science',
    keywords: [
      'attention matrix', 'heatmap block', 'neural grid', '8x8 matrix', 'transformer attention',
      'artificial intelligence', 'machine learning', 'matrix grid', 'data heatmap', 'tensor block',
      'deep learning', 'pixel grid', 'weight matrix', 'neural network', 'compute block',
      'scanning grid', 'modular element', 'ai visualization', 'square matrix', 'telemetry block',
      'algorithm grid', 'data cells', 'matrix animation', 'tech pattern', 'precision grid',
      'heatmap animation', 'node matrix', 'computation grid', 'hud element', 'digital matrix',
      'binary grid', 'tensor visualization', 'ai architecture', 'abstract grid', 'technical square',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'tech explainer',
      'documentary graphic', 'data visualization', 'clean matrix', 'scanning beam', 'led matrix',
      'grid overlay', 'ai component', 'neural heatmap', 'pattern block'
    ]
  },
  {
    filename: 'Single Optical Callout Pin & Latency Pointer.mp4',
    adobeTitle: 'Optical Telemetry Callout Pin and Latency Pointer Annotation HUD',
    shutterstockDesc: 'Precision optical target callout pin with leader line and real-time millisecond latency pointer for tracking subjects in tech videos.',
    shutterstockCats: 'Technology,Signs/Symbols',
    keywords: [
      'callout pin', 'latency pointer', 'target annotation', 'hud callout', 'tracking pointer',
      'optical reticle', 'leader line', 'telemetry pin', 'ai tracking', 'object detection',
      'computer vision', 'annotation element', 'target marker', 'crosshair pin', 'pointer overlay',
      'millisecond readout', 'tech callout', 'data tag', 'label pointer', 'hud marker',
      'video annotation', 'tracking hud', 'precision target', 'focus reticle', 'modular callout',
      'info pointer', 'diagnostic tag', 'ui callout', 'technical marker', 'target lock',
      'vision overlay', 'camera tracking', 'telemetry tag', 'pointer graphic', 'clean callout',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'documentary callout',
      'tech explainer', 'product highlight', 'callout title', 'feature pointer', 'status tag',
      'hud pointer', 'detection box', 'metric tag', 'annotation overlay'
    ]
  },

  // =========================================================================
  // SERIES 3: CREATOR & MEDIA-TOOL MICRO-INTERACTIONS VOL. 1 (5 ASSETS)
  // =========================================================================
  {
    filename: 'Magnetic Timeline Trim & Playhead Snap.mp4',
    adobeTitle: 'Video Editing Magnetic Timeline Trim and Playhead Snap UI Graphic',
    shutterstockDesc: 'Tactile video editing timeline interface motion graphic showing playhead scrubbing, magnetic snap locking, clip trimming, and ripple close.',
    shutterstockCats: 'Technology,The Arts',
    keywords: [
      'video editing', 'timeline trim', 'playhead snap', 'editing timeline', 'post production',
      'video editor ui', 'clip trimming', 'magnetic snap', 'ripple edit', 'timecode bar',
      'editing workflow', 'filmmaking ui', 'media tool', 'creator economy', 'nonlinear editing',
      'video production', 'timeline scrubber', 'track editor', 'cut clip', 'editing tutorial',
      'ui micro interaction', 'tactile interface', 'software mockup', 'studio hardware', 'audio track',
      'video track', 'frame ruler', 'editing console', 'film editing', 'content creation',
      'creator workflow', 'digital editing', 'timeline animation', 'editing overlay', 'ui animation',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'explainer graphic',
      'youtube creator', 'editing graphic', 'media production', 'playhead indicator', 'trim handle',
      'studio interface', 'clean ui', 'minimal software', 'production graphic'
    ]
  },
  {
    filename: 'Tactile Rotary Detent & Parameter Dial.mp4',
    adobeTitle: 'Tactile Studio Rotary Detent Knob and Decibel Parameter Dial UI',
    shutterstockDesc: 'Precision tactile hardware rotary encoder knob turning through stepped detents with synchronized decibel readout and progress arc.',
    shutterstockCats: 'Technology,Objects',
    keywords: [
      'rotary knob', 'parameter dial', 'detent knob', 'audio control', 'studio hardware',
      'decibel meter', 'rotary encoder', 'volume knob', 'fine tuning', 'dial animation',
      'tactile ui', 'control knob', 'gain dial', 'sound design', 'music production',
      'synthesizer knob', 'mixing control', 'precision dial', 'stepped control', 'audio engineering',
      'hardware interface', 'ui micro interaction', 'level adjustment', 'studio dial', 'calibration knob',
      'analog control', 'digital knob', 'parameter adjustment', 'creator tool', 'podcast production',
      'sound mixing', 'knob rotation', 'ui widget', 'led indicator', 'minimal control',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'tutorial graphic',
      'explainer asset', 'audio ui', 'technical knob', 'studio gear', 'control panel',
      'industrial design', 'clean widget', 'dial overlay', 'adjustment control'
    ]
  },
  {
    filename: 'Keyframe Bezier Curve & Easing Handle.mp4',
    adobeTitle: 'Animation Keyframe Bezier Curve Graph Editor and Easing Handle UI',
    shutterstockDesc: 'Clean motion design graph editor interface animating cubic bezier easing curves, tangent handles, diamond keyframes, and live motion preview.',
    shutterstockCats: 'Technology,The Arts',
    keywords: [
      'bezier curve', 'keyframe animation', 'graph editor', 'easing curve', 'motion design',
      'tangent handle', 'animation curve', 'cubic bezier', 'keyframe diamond', 'speed graph',
      'interpolation', 'video editing', 'animation tutorial', 'ui micro interaction', 'smooth easing',
      'curve editor', 'motion path', 'timing graph', 'post production', 'vfx workflow',
      'design tool', 'vector curve', 'spline editor', 'animation software', 'creator workflow',
      'ui animation', 'easing handles', 'keyframe graph', 'motion graphic tool', 'digital animation',
      'curve morphing', 'timing curve', 'studio interface', 'technical graph', 'precision curve',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'explainer graphic',
      'design course', 'tutorial overlay', 'ui mockup', 'animation physics', 'clean interface',
      'creative software', 'graph overlay', 'motion preview', 'design graphic'
    ]
  },
  {
    filename: 'Studio Channel Strip Fader Mute & Solo.mp4',
    adobeTitle: 'Studio Audio Mixer Channel Strip Fader Mute Solo and Level Meter',
    shutterstockDesc: 'Tactile three-channel studio audio mixer strip animating vertical volume faders, peak level meters, and physical solo and mute buttons.',
    shutterstockCats: 'Technology,The Arts',
    keywords: [
      'audio mixer', 'channel strip', 'mixing console', 'volume fader', 'mute solo',
      'level meter', 'sound engineering', 'music production', 'podcast mixer', 'studio fader',
      'audio levels', 'sound mixing', 'recording studio', 'broadcast mixer', 'equalizer meter',
      'audio production', 'daw interface', 'vertical slider', 'decibel bars', 'stereo meter',
      'tactile hardware', 'ui micro interaction', 'sound design', 'audio track', 'mixing board',
      'studio console', 'creator gear', 'audio workflow', 'voiceover mixing', 'mastering console',
      'control surface', 'audio ui', 'slider animation', 'peak meter', 'minimal mixer',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'tutorial graphic',
      'podcast promo', 'music video asset', 'studio interface', 'clean ui', 'audio overlay',
      'fader animation', 'sound control', 'digital mixer', 'production tool'
    ]
  },
  {
    filename: 'Transport Control Bar & Recording Pulse.mp4',
    adobeTitle: 'Studio Transport Control Bar with Recording Pulse and Audio Waveform',
    shutterstockDesc: 'Compact tactile studio transport control pill bar animating record button press, pulsing red indicator, running timecode, and waveform reveal.',
    shutterstockCats: 'Technology,The Arts',
    keywords: [
      'transport bar', 'recording pulse', 'record button', 'audio recorder', 'playback control',
      'studio transport', 'timecode counter', 'mini waveform', 'voice recording', 'podcast recording',
      'video recording', 'play pause stop', 'rec indicator', 'media player', 'creator tool',
      'studio interface', 'ui micro interaction', 'tactile button', 'recording hud', 'sound capture',
      'broadcast control', 'camera record', 'audio waveform', 'pill bar ui', 'media controls',
      'recording status', 'live recording', 'voiceover tool', 'studio deck', 'tape transport',
      'control bar', 'ui element', 'clean interface', 'minimal player', 'production hud',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'tutorial graphic',
      'podcast overlay', 'youtube asset', 'video production', 'recording timer', 'audio ui',
      'studio control', 'press feedback', 'digital recorder', 'media ui'
    ]
  },

  // =========================================================================
  // SERIES 4: CREATOR & MEDIA-TOOL MICRO-INTERACTIONS VOL. 2 (5 ASSETS)
  // =========================================================================
  {
    filename: 'Color Grading Wheel & Exposure Slider.mp4',
    adobeTitle: 'Video Color Grading Wheel Lift Gamma Gain and Exposure Slider UI',
    shutterstockDesc: 'Precision film color grading panel interface animating color balance wheel adjustments for lift, gamma, gain, and exposure value slider.',
    shutterstockCats: 'Technology,The Arts',
    keywords: [
      'color grading', 'color wheel', 'exposure slider', 'color correction', 'film grading',
      'lift gamma gain', 'post production', 'video editing', 'cinematography', 'color balance',
      'colorist tool', 'lut grading', 'color panel', 'video color', 'grading console',
      'hue saturation', 'exposure control', 'filmmaking ui', 'color scope', 'creative editing',
      'ui micro interaction', 'tactile studio', 'color adjustment', 'digital cinema', 'film look',
      'grading workflow', 'editing software', 'creator tool', 'tutorial graphic', 'color dial',
      'chromatic wheel', 'studio interface', 'precision slider', 'color grading ui', 'minimal panel',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'explainer graphic',
      'film course', 'video production', 'color control', 'editing overlay', 'clean ui',
      'visual effects', 'color grading panel', 'ev slider', 'media tool'
    ]
  },
  {
    filename: 'Layer Stack Drag to Reorder & Visibility Toggle.mp4',
    adobeTitle: 'Design Software Layer Stack Drag Reorder and Visibility Toggle UI',
    shutterstockDesc: 'Clean creative software layer stack panel demonstrating tactile drag-and-drop layer reordering, snap placement, and eye visibility toggles.',
    shutterstockCats: 'Technology,The Arts',
    keywords: [
      'layer stack', 'drag reorder', 'visibility toggle', 'design software', 'layers panel',
      'ui micro interaction', 'graphic design', 'compositing layers', 'eye icon', 'layer hierarchy',
      'drag and drop', 'video compositing', 'design workflow', 'editing panel', 'software interface',
      'layer management', 'creative tool', 'ui animation', 'stack order', 'tactile ui',
      'layout panel', 'digital design', 'photo editing', 'motion design', 'post production',
      'layer toggle', 'interface mockup', 'design tutorial', 'creator workflow', 'panel animation',
      'list reorder', 'snapping card', 'ui component', 'clean software', 'minimal panel',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'explainer graphic',
      'design course', 'youtube tutorial', 'creative app', 'layer list', 'studio ui',
      'editing hierarchy', 'software graphic', 'ux interaction', 'design overlay'
    ]
  },
  {
    filename: 'Render & Export Queue Progress Pill.mp4',
    adobeTitle: 'Video Render and Media Export Queue Progress Bar Pill UI Element',
    shutterstockDesc: 'Sleek tactile video rendering and media export queue progress pill animating smoothly from zero to one hundred percent completion badge.',
    shutterstockCats: 'Technology,Signs/Symbols',
    keywords: [
      'render progress', 'export queue', 'progress pill', 'video export', 'rendering bar',
      'loading bar', 'export complete', 'post production', 'encoding status', 'video rendering',
      'status pill', 'progress indicator', 'percentage counter', 'completion badge', 'media export',
      'editing workflow', 'ui micro interaction', 'tactile widget', 'software status', 'render queue',
      'file export', 'processing bar', 'upload progress', 'download bar', 'creator workflow',
      'video production', 'done checkmark', 'progress bar ui', 'corner overlay', 'lower third',
      'clean ui', 'minimal status', 'ui component', 'render status', 'encoding bar',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'tutorial graphic',
      'tech explainer', 'broadcast widget', 'loading animation', 'export animation', 'progress meter',
      'studio widget', 'workflow status', 'digital progress', 'app status'
    ]
  },
  {
    filename: 'Parametric EQ Band & Frequency Sculptor.mp4',
    adobeTitle: 'Audio Parametric Equalizer Band Curve and Frequency Sculptor UI',
    shutterstockDesc: 'Precision audio parametric equalizer interface showing real-time frequency spectrum analysis and tactile bell curve band sculpting nodes.',
    shutterstockCats: 'Technology,The Arts',
    keywords: [
      'parametric eq', 'audio equalizer', 'frequency curve', 'sound sculpting', 'spectrum analyzer',
      'audio mastering', 'music production', 'sound engineering', 'eq band', 'filter curve',
      'audio plugin', 'daw equalizer', 'sound design', 'mixing audio', 'frequency graph',
      'high pass filter', 'low pass filter', 'bell curve', 'decibel curve', 'acoustic tuning',
      'podcast audio', 'voice mastering', 'studio hardware', 'ui micro interaction', 'audio spectrum',
      'eq nodes', 'frequency response', 'audio processing', 'sound waves', 'recording studio',
      'equalizer ui', 'clean audio graphic', 'precision graph', 'studio interface', 'minimal eq',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'tutorial graphic',
      'music course', 'audio explainer', 'broadcast audio', 'eq animation', 'sound filter',
      'digital equalizer', 'studio tool', 'audio overlay', 'frequency bands'
    ]
  },
  {
    filename: 'Camera Focus Peaking & Exposure Dial Bar.mp4',
    adobeTitle: 'Cinema Camera Focus Peaking Distance Bar and Exposure Dial HUD',
    shutterstockDesc: 'Tactile cinema camera viewfinder control bar animating smooth rack focus distance scale, focus peaking indicator, aperture, and ISO dial.',
    shutterstockCats: 'Technology,Objects',
    keywords: [
      'camera focus', 'focus peaking', 'exposure dial', 'cinema camera', 'rack focus',
      'viewfinder hud', 'camera interface', 'aperture iso', 'shutter speed', 'focus distance',
      'filmmaking ui', 'cinematography', 'lens focus', 'camera settings', 'video camera',
      'manual focus', 'depth of field', 'camera overlay', 'exposure meter', 'photography tool',
      'ui micro interaction', 'tactile dial', 'camera monitor', 'field monitor', 'director monitor',
      'focus scale', 'lens calibration', 'video production', 'camera control', 'shooting mode',
      'studio hud', 'clean viewfinder', 'minimal camera ui', 'technical bar', 'focus indicator',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'tutorial graphic',
      'film school', 'camera review', 'youtube gear', 'cinematic hud', 'focus bar',
      'exposure bar', 'camera telemetry', 'optical scale', 'creator gear'
    ]
  },

  // =========================================================================
  // SERIES 5: CREATOR & MEDIA-TOOL MICRO-INTERACTIONS VOL. 3 (5 ASSETS)
  // =========================================================================
  {
    filename: 'Before-After Split-Screen Comparison Slider.mp4',
    adobeTitle: 'Before and After Split Screen Color Grading Comparison Slider UI',
    shutterstockDesc: 'Tactile split-screen before and after comparison slider module wiping smoothly between raw log footage and graded visual states.',
    shutterstockCats: 'Technology,The Arts',
    keywords: [
      'before after', 'split screen', 'comparison slider', 'wipe slider', 'color grading',
      'log vs graded', 'image comparison', 'video comparison', 'slider handle', 'post production',
      'photo retouching', 'editing comparison', 'visual comparison', 'split wipe', 'review tool',
      'ui micro interaction', 'tactile slider', 'color correction', 'before and after', 'demo slider',
      'transformation', 'editing workflow', 'filmmaking tool', 'retouch slider', 'vfx breakdown',
      'raw footage', 'final grade', 'split panel', 'interactive slider', 'creator tool',
      'comparison ui', 'clean interface', 'minimal slider', 'editorial widget', 'studio panel',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'tutorial graphic',
      'product demo', 'case study', 'portfolio showcase', 'comparison overlay', 'swipe comparison',
      'divider line', 'grade preview', 'editing asset', 'visual wipe'
    ]
  },
  {
    filename: 'Aspect Ratio & Framing Crop Selector.mp4',
    adobeTitle: 'Video Aspect Ratio and Social Media Framing Crop Selector UI',
    shutterstockDesc: 'Clean framing selector interface morphing smoothly between widescreen 16:9, vertical 9:16, and square 1:1 crop aspect ratios for creators.',
    shutterstockCats: 'Technology,The Arts',
    keywords: [
      'aspect ratio', 'framing crop', 'crop selector', 'video framing', 'social media ratio',
      '16 9 to 9 16', 'vertical video', 'widescreen crop', 'square format', 'reframe tool',
      'video editing', 'content repurposing', 'creator workflow', 'frame guides', 'safe area',
      'composition grid', 'rule of thirds', 'crop box', 'camera framing', 'format switch',
      'ui micro interaction', 'tactile selector', 'aspect morph', 'post production', 'social video',
      'short form video', 'editing software', 'framing guides', 'crop tool', 'resolution guide',
      'viewport crop', 'clean ui', 'minimal frame', 'studio interface', 'format selector',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'tutorial graphic',
      'social marketing', 'video formatting', 'crop animation', 'framing overlay', 'aspect guides',
      'creator tool', 'media format', 'layout crop', 'editorial frame'
    ]
  },
  {
    filename: 'Speed Ramp & Time-Remap Curve Module.mp4',
    adobeTitle: 'Video Speed Ramp and Time Remapping Velocity Curve Editor UI',
    shutterstockDesc: 'Precision video editing speed ramp module animating smooth time-remapping velocity curves transitioning from normal speed to fast and slow motion.',
    shutterstockCats: 'Technology,The Arts',
    keywords: [
      'speed ramp', 'time remap', 'velocity curve', 'slow motion', 'fast motion',
      'video editing', 'time remapping', 'speed curve', 'post production', 'editing graph',
      'playback speed', 'frame rate', 'speed control', 'cinematic speed', 'motion ramp',
      'curve editor', 'keyframe speed', 'filmmaking ui', 'time warp', 'speed transition',
      'ui micro interaction', 'tactile graph', 'video speed', 'editing workflow', 'creator tool',
      'action editing', 'tempo curve', 'velocity graph', 'timeline speed', 'smooth ramp',
      'studio interface', 'clean graph', 'minimal curve', 'software module', 'speed indicator',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'tutorial graphic',
      'editing course', 'youtube editing', 'speed animation', 'time curve', 'video velocity',
      'ramp graphic', 'editing overlay', 'media tool', 'production ui'
    ]
  },
  {
    filename: 'Audio Compressor & Gain Reduction Meter.mp4',
    adobeTitle: 'Studio Audio Compressor Dynamics Curve and Gain Reduction Meter',
    shutterstockDesc: 'Tactile audio dynamics compressor module displaying threshold ratio knee curve and live gain reduction metering for sound engineering.',
    shutterstockCats: 'Technology,The Arts',
    keywords: [
      'audio compressor', 'gain reduction', 'dynamics meter', 'threshold ratio', 'sound engineering',
      'audio mastering', 'music production', 'compression curve', 'studio compressor', 'podcast audio',
      'dynamic range', 'audio plugin', 'mixing tool', 'knee curve', 'decibel meter',
      'voice processing', 'broadcast audio', 'daw compressor', 'sound design', 'level limiter',
      'ui micro interaction', 'tactile hardware', 'audio dynamics', 'recording studio', 'mixing console',
      'compressor ui', 'gain meter', 'attack release', 'audio workflow', 'signal compression',
      'studio module', 'clean interface', 'minimal meter', 'precision curve', 'audio widget',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'tutorial graphic',
      'music tutorial', 'audio explainer', 'sound control', 'meter animation', 'studio gear',
      'mastering tool', 'audio overlay', 'dynamics graph', 'production ui'
    ]
  },
  {
    filename: 'Beat Grid & BPM Tap-Tempo Metronome.mp4',
    adobeTitle: 'Studio Beat Grid Step Sequencer and BPM Tap Tempo Metronome UI',
    shutterstockDesc: 'Tactile four-beat step sequencer grid and BPM tap-tempo metronome module with rhythmic pendulum swing and crisp button press feedback.',
    shutterstockCats: 'Technology,The Arts',
    keywords: [
      'bpm metronome', 'tap tempo', 'beat grid', 'step sequencer', 'rhythm counter',
      'music production', 'tempo sync', 'beats per minute', 'drum machine', 'audio rhythm',
      'studio metronome', 'beat indicator', 'time signature', 'pendulum beat', 'sequencer pads',
      'music timing', 'sound design', 'producer tool', 'daw tempo', 'click track',
      'ui micro interaction', 'tactile button', 'rhythm visual', 'music theory', 'beat sync',
      'editing to beat', 'video pacing', 'creator tool', 'electronic music', 'groove box',
      'studio hardware', 'clean ui', 'minimal sequencer', 'tempo widget', 'rhythm module',
      'motion graphics', 'video overlay', '4k loop', 'seamless loop', 'tutorial graphic',
      'music course', 'podcast intro', 'beat animation', 'tempo overlay', 'rhythm grid',
      'studio clock', 'tap button', 'audio timing', 'production tool'
    ]
  }
];

// 1. Build Adobe Stock CSV
const adobeHeader = 'Filename,Title,Keywords,Category,Releases';
const adobeRows = [adobeHeader];

for (const item of metadataList) {
  const kwStr = item.keywords.join(',');
  adobeRows.push(`${item.filename},"${item.adobeTitle}","${kwStr}",8,`);
}

fs.mkdirSync('metadata', { recursive: true });
fs.writeFileSync('metadata/adobe_stock_metadata.csv', adobeRows.join('\n'), 'utf8');
console.log(`Generated metadata/adobe_stock_metadata.csv (${metadataList.length} assets)`);

// 2. Build Shutterstock CSV
const shutterHeader = 'Filename,Description,Keywords,Categories,Editorial';
const shutterRows = [shutterHeader];

for (const item of metadataList) {
  const kwStr = item.keywords.join(',');
  shutterRows.push(`${item.filename},"${item.shutterstockDesc}","${kwStr}","${item.shutterstockCats}",no`);
}

fs.writeFileSync('metadata/shutterstock_metadata.csv', shutterRows.join('\n'), 'utf8');
console.log(`Generated metadata/shutterstock_metadata.csv (${metadataList.length} assets)`);

// 3. Build Markdown Overview
let mdLines = [
  '# Microstock Metadata Overview (Adobe Stock & Shutterstock)',
  '',
  'Panduan metadata SEO profesional untuk **25 aset motion graphics 4K** seri *AI Model Telemetry & Elements* (10 aset) dan *Creator & Media-Tool Micro-Interactions Vol. 1–3* (15 aset).',
  '',
  '## Ringkasan Ketentuan Platform',
  '',
  '### Adobe Stock',
  '- **Format Header**: `Filename,Title,Keywords,Category,Releases`',
  '- **Category**: `8` (Graphic Resources)',
  '- **Title**: Maksimal 70 karakter, bahasa Inggris natural, tanpa koma, bebas merek dagang dan kata warna latar.',
  '- **Keywords**: Tepat 49 kata kunci unik berurutan dari prioritas pencarian tertinggi.',
  '',
  '### Shutterstock',
  '- **Format Header**: `Filename,Description,Keywords,Categories,Editorial`',
  '- **Description**: Kalimat deskriptif 5–200 karakter (berfungsi ganda sebagai judul & deskripsi).',
  '- **Categories**: 1–2 kategori resmi dari taksonomi Shutterstock.',
  '- **Editorial**: `no` (lisensi komersial bebas royalti).',
  '',
  '---',
  '',
  '## Rincian Per Aset',
  ''
];

metadataList.forEach((m, idx) => {
  mdLines.push(`### ${idx + 1}. \`${m.filename}\``);
  mdLines.push(`- **Adobe Stock Title** (${m.adobeTitle.length} chars): ${m.adobeTitle}`);
  mdLines.push(`- **Shutterstock Description** (${m.shutterstockDesc.length} chars): ${m.shutterstockDesc}`);
  mdLines.push(`- **Shutterstock Categories**: ${m.shutterstockCats}`);
  mdLines.push(`- **Keywords Count**: ${m.keywords.length}`);
  mdLines.push(`- **Top 10 Keywords**: \`${m.keywords.slice(0, 10).join(', ')}\``);
  mdLines.push('');
});

fs.writeFileSync('metadata/metadata_overview.md', mdLines.join('\n'), 'utf8');
console.log('Generated metadata/metadata_overview.md');
