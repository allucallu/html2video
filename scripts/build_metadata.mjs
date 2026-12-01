import fs from 'node:fs';
import path from 'node:path';

const metadataList = [
  {
    filename: '52-Week Annual Calendar Matrix.mp4',
    adobeTitle: '52 Week Annual Calendar Matrix Graphic for Year in Review Recap',
    shutterstockDesc: 'Seamless 4K loop of a 52-week annual calendar matrix motion graphic showing yearly progression for business review and milestone recaps.',
    shutterstockCats: 'Business/Finance,Technology',
    keywords: [
      'annual calendar', '52 week', 'calendar matrix', 'year in review', 'yearly progress',
      'annual report', 'timeline graphic', 'business review', 'milestone tracker', 'data grid',
      'quarterly performance', 'corporate recap', 'schedule planner', 'time management', 'editorial typography',
      'financial overview', 'year end summary', 'project roadmap', 'annual recap', 'calendar grid',
      'corporate presentation', 'modern infographic', 'business metrics', 'progress tracking', 'strategic planning',
      'productivity dashboard', 'quarterly goals', 'annual goals', 'calendar animation', 'timeline animation',
      '4k loop', 'seamless loop', 'corporate motion graphic', 'video overlay', 'lower third asset',
      'business video', 'editorial design', 'annual summary', 'year transition', 'time lapse graphic',
      'milestone graphic', 'date grid', 'schedule matrix', 'executive presentation', 'business analytics',
      'year recap video', 'modern calendar', 'annual tracker', 'broadcast graphic'
    ]
  },
  {
    filename: 'Archival Contact-Sheet B-Roll Frame Strip.mp4',
    adobeTitle: 'Archival Contact Sheet Frame Strip Overlay for Video Montage',
    shutterstockDesc: 'Archival film contact sheet negative frame strip motion graphic with sequence numbering and tactile cutout borders for documentary video montage.',
    shutterstockCats: 'Backgrounds/Textures,Objects',
    keywords: [
      'contact sheet', 'film frame', 'archival strip', 'video border', 'frame overlay',
      'photo strip', 'film negative', 'documentary graphic', 'b roll frame', 'video montage',
      'tactile framing', 'film perforation', 'analog aesthetic', 'photo proof', 'cinema frame',
      'editorial border', 'neo brutalist', 'archival graphic', 'picture border', 'film border',
      'filmstrip animation', 'cinematic overlay', 'photo gallery', 'visual essay', 'retro film',
      'photo collage', 'vintage contact sheet', 'film roll', 'picture frame', 'video framing',
      'photo reel', 'picture sequence', 'documentary overlay', 'cinema overlay', 'frame border',
      'video asset', 'motion border', '4k loop', 'seamless loop', 'film marker',
      'frame mask', 'photo border mask', 'film strip loop', 'editorial frame', 'photo strip border',
      'video cutout', 'tactile paper', 'camera film', 'photo archive'
    ]
  },
  {
    filename: 'Archival Filing Folder & Quarter Index Tabs.mp4',
    adobeTitle: 'Archival Filing Folder Quarter Index Tabs for Annual Business Report',
    shutterstockDesc: 'Tactile archival office filing folder with stepped Q1 to Q4 quarter index tabs animating for annual business report chapter dividers.',
    shutterstockCats: 'Business/Finance,Objects',
    keywords: [
      'filing folder', 'quarter tabs', 'index tabs', 'annual report', 'quarterly report',
      'business presentation', 'office archive', 'corporate folder', 'chapter divider', 'document organization',
      'q1 q2 q3 q4', 'project filing', 'corporate archive', 'tactile stationery', 'paper folder',
      'annual review', 'business review', 'corporate strategy', 'executive report', 'quarterly performance',
      'office paperwork', 'business milestone', 'document tabs', 'archival index', 'file folder animation',
      'corporate motion graphic', 'business infographics', 'report section', 'quarterly overview', 'vintage office',
      'brutalist stationery', 'paper texture', 'document divider', 'annual recap', 'business workflow',
      'strategic roadmap', 'financial report', 'portfolio organization', 'corporate video asset', 'project management',
      'quarterly milestone', 'file tab loop', '4k loop', 'seamless loop', 'business deck',
      'office documentation', 'corporate chapter', 'filing system', 'executive presentation'
    ]
  },
  {
    filename: 'Archival Ledger & Annual Receipt Printer Roll.mp4',
    adobeTitle: 'Archival Financial Ledger Receipt Roll for Year End Summary',
    shutterstockDesc: 'Tactile thermal paper receipt roll and financial ledger scrolling continuously with annual monthly expenditure and milestone breakdown.',
    shutterstockCats: 'Business/Finance,Technology',
    keywords: [
      'financial ledger', 'receipt roll', 'annual receipt', 'paper tape', 'accounting ledger',
      'cash register tape', 'year end summary', 'financial statement', 'business expenses', 'transaction history',
      'quarterly audit', 'annual audit', 'bookkeeping graphic', 'financial data', 'money tracking',
      'budget review', 'fiscal year', 'corporate expense', 'thermal paper', 'continuous feed',
      'financial review', 'expenditure summary', 'invoice ledger', 'audit trail', 'accounting animation',
      'banking graphic', 'revenue breakdown', 'profit report', 'finance infographic', 'financial report',
      'business analytics', 'cash flow', 'fiscal summary', 'financial animation', 'data receipt',
      'business accounting', 'corporate finance', 'financial statement loop', 'transaction log', '4k loop',
      'seamless loop', 'business video asset', 'fiscal calendar', 'expense log', 'paper printout',
      'financial records', 'ledger sheet', 'budget balance', 'annual report graphic'
    ]
  },
  {
    filename: 'Archival Wall Calendar Stamp Cascade.mp4',
    adobeTitle: 'Archival Wall Calendar Grid Stamp Cascade for Annual Progress Recap',
    shutterstockDesc: 'Annual twelve month wall calendar grid animated with tactile ink stamps marking yearly progression for corporate and personal review videos.',
    shutterstockCats: 'Backgrounds/Textures,Business/Finance',
    keywords: [
      'wall calendar', 'calendar grid', 'stamp cascade', 'annual recap', 'twelve months',
      'year in review', 'monthly planner', 'year planner', 'calendar stamp', 'annual progress',
      'milestone tracker', 'calendar schedule', 'annual milestone', 'quarterly tracking', 'yearly summary',
      'date planner', 'corporate calendar', 'annual schedule', 'ink stamp', 'tactile calendar',
      'calendar animation', 'month by month', 'annual roadmap', 'corporate recap', 'business milestone',
      'calendar overview', 'productivity planner', 'year timeline', 'project schedule', 'time tracking',
      'annual overview', 'schedule graphic', 'date matrix', 'business timeline', '4k loop',
      'seamless loop', 'corporate motion graphic', 'video overlay', 'annual goal', 'calendar tracker',
      'annual deck', 'business planning', 'schedule planner loop', 'yearly milestones', 'annual calendar grid',
      'event schedule', 'year calendar', 'calendar poster', 'editorial planner'
    ]
  },
  {
    filename: 'Compact Corner Tag Counter & Block Meter.mp4',
    adobeTitle: 'Compact Corner Tag Counter and Milestone Block Meter Graphic',
    shutterstockDesc: 'Minimal corner tag counter and segmented block meter graphic displaying milestone progression and chapter indicators for video broadcasting.',
    shutterstockCats: 'Technology,Signs/Symbols',
    keywords: [
      'corner tag', 'counter graphic', 'block meter', 'milestone counter', 'corner bug',
      'hud overlay', 'progress meter', 'broadcast graphic', 'channel bug', 'chapter indicator',
      'corner indicator', 'number ticker', 'digital counter', 'telemetry tag', 'score bug',
      'video overlay', 'screen bug', 'level meter', 'segment display', 'milestone tracker',
      'technical overlay', 'modern hud', 'lower third', 'corner graphic', 'stream overlay',
      'video graphic', 'ui overlay', 'data indicator', 'percentage meter', 'progress tracker',
      'timeline counter', 'status meter', 'broadcast counter', '4k loop', 'seamless loop',
      'video marker', 'digital gauge', 'data display', 'information bug', 'documentary tag',
      'editorial graphic', 'broadcast watermark', 'technical meter', 'metric display', 'video tag',
      'counter animation', 'segment gauge', 'status tracker', 'compact hud'
    ]
  },
  {
    filename: 'Editorial Quarter & Year-End Wipe Transition.mp4',
    adobeTitle: 'Editorial Quarter and Year End Clean Wipe Transition for Video Cut',
    shutterstockDesc: 'Crisp Swiss editorial graphic wipe transition with quarterly dividers and year-end markers for documentary video chapters and video scene cuts.',
    shutterstockCats: 'Abstract,Signs/Symbols',
    keywords: [
      'wipe transition', 'transition overlay', 'editorial wipe', 'quarter transition', 'year end transition',
      'video cut', 'scene transition', 'chapter wipe', 'video divider', 'graphic transition',
      'screen wipe', 'broadcast wipe', 'clean transition', 'minimal transition', 'transition effect',
      'video transition', 'video editing asset', 'editing transition', 'film transition', 'motion transition',
      'editorial cut', 'scene divider', 'video matte', 'luma transition', 'matte wipe',
      'modern transition', 'video switcher', 'footage transition', 'broadcast transition', '4k transition',
      'seamless wipe', 'wipe animation', 'video montage transition', 'documentary transition', 'corporate transition',
      'presentation transition', 'split wipe', 'line wipe', 'graphic wipe', 'video wipe effect',
      'scene cut', 'chapter transition', 'video editor overlay', 'editorial motion', 'smooth wipe',
      'transition element', 'slide transition', 'clean wipe', 'footage wipe'
    ]
  },
  {
    filename: 'Horizontal Annual Timeline Scrubber.mp4',
    adobeTitle: 'Horizontal Annual Timeline Scrubber Graphic for Year in Review Video',
    shutterstockDesc: 'Lower-third Swiss editorial horizontal annual timeline scrubber graphic with active indicator needle and monthly markers for video recaps.',
    shutterstockCats: 'Business/Finance,Technology',
    keywords: [
      'annual timeline', 'timeline scrubber', 'horizontal timeline', 'year in review', 'lower third',
      'timeline graphic', 'annual report', 'monthly timeline', 'progress bar', 'twelve months',
      'milestone timeline', 'video overlay', 'year recap', 'timeline animation', 'business timeline',
      'corporate recap', 'broadcast timeline', 'quarterly brackets', 'time tracker', 'date scrubber',
      'annual overview', 'project timeline', 'corporate presentation', 'modern infographic', 'video lower third',
      'time scrubber', 'chronology line', 'timeline indicator', 'year progress', 'annual roadmap',
      'corporate timeline', 'financial timeline', 'business infographic', '4k loop', 'seamless loop',
      'broadcast graphic', 'documentary overlay', 'video asset', 'timeline bar', 'progress indicator',
      'year timeline graphic', 'executive summary', 'annual review video', 'monthly schedule', 'strategic timeline',
      'editorial timeline', 'time axis', 'milestone tracker', 'corporate video'
    ]
  },
  {
    filename: 'Mechanical Split-Flap Annual Date Board.mp4',
    adobeTitle: 'Mechanical Split Flap Annual Date Board for Year in Review Graphic',
    shutterstockDesc: 'Mechanical split-flap annual calendar date board displaying tumbling flaps for months, days, and milestones in a departure board aesthetic.',
    shutterstockCats: 'Technology,Objects',
    keywords: [
      'split flap', 'flap display', 'mechanical board', 'annual calendar', 'date board',
      'flip board', 'departure board', 'solari board', 'schedule board', 'mechanical calendar',
      'flipping letters', 'flip clock', 'vintage display', 'tumbling numbers', 'date display',
      'timetable board', 'airport board', 'mechanical ticker', 'flip animation', 'retro technology',
      'mechanical counter', 'analog board', 'date ticker', 'month display', 'year in review',
      'annual milestone', 'information board', 'split flap display', 'message board', 'calendar flap',
      'mechanical typography', 'retro motion graphic', 'mechanical flip', '4k loop', 'seamless loop',
      'editorial graphic', 'kinetic typography', 'mechanical board loop', 'timetable animation', 'mechanical sign',
      'corporate calendar', 'retro future', 'split flap clock', 'date counter', 'mechanical alphabet',
      'vintage display board', 'schedule display', 'flipping board', 'date schedule'
    ]
  },
  {
    filename: 'Punch-Card Annual Ticker Tape Frame.mp4',
    adobeTitle: 'Punch Card Annual Ticker Tape Border Frame for Video Footage Overlay',
    shutterstockDesc: 'Archival punch-card paper ticker tape border frame scrolling along top and bottom edges with perforation holes for documentary video framing.',
    shutterstockCats: 'Backgrounds/Textures,Technology',
    keywords: [
      'punch card', 'ticker tape', 'border frame', 'paper tape', 'video border',
      'frame overlay', 'perforated tape', 'archival frame', 'computer punchcard', 'vintage computing',
      'data tape', 'teleprinter tape', 'paper border', 'framing ribbon', 'retro border',
      'documentary border', 'framing overlay', 'computing history', 'retro tech', 'film border',
      'tape reel', 'continuous ribbon', 'punchcard border', 'paper ribbon', 'tactile paper',
      'vintage paper border', 'video matte', 'decorative border', 'technical frame', 'editorial frame',
      'framing graphic', 'paper reel', 'punched paper', '4k loop', 'seamless loop',
      'video asset', 'broadcast border', 'footage border', 'data stream', 'vintage data',
      'computer tape', 'archival border', 'retro paper', 'ticker ribbon', 'punch card animation',
      'border loop', 'framing element', 'video framing asset', 'edge border'
    ]
  },
  {
    filename: 'Quarterly Performance & Monthly Bar Chart.mp4',
    adobeTitle: 'Quarterly Performance Monthly Bar Chart for Financial Annual Report',
    shutterstockDesc: 'Swiss editorial financial bar chart motion graphic displaying monthly performance and quarterly Q1 to Q4 revenue growth for annual reports.',
    shutterstockCats: 'Business/Finance,Technology',
    keywords: [
      'bar chart', 'quarterly performance', 'monthly growth', 'annual report', 'financial chart',
      'business analytics', 'corporate finance', 'revenue growth', 'q1 q2 q3 q4', 'data visualization',
      'business report', 'financial graph', 'market analytics', 'profit chart', 'quarterly report',
      'corporate presentation', 'statistical chart', 'business performance', 'sales growth', 'economic data',
      'financial metrics', 'fiscal report', 'company earnings', 'financial presentation', 'investment chart',
      'business metrics', 'financial infographic', 'business infographic', 'corporate graphic', 'economic report',
      'financial animation', 'data animation', 'bar graph animation', '4k loop', 'seamless loop',
      'corporate video asset', 'executive presentation', 'business intelligence', 'financial dashboard', 'growth statistics',
      'corporate review', 'annual review', 'quarterly analytics', 'finance motion graphic', 'business deck',
      'revenue chart', 'fiscal performance', 'trading chart', 'fiscal summary'
    ]
  },
  {
    filename: 'Radial 365-Day Cycle & Quarter Dial.mp4',
    adobeTitle: 'Radial 365 Day Cycle Quarter Dial Graphic for Annual Review Video',
    shutterstockDesc: 'Geometric Swiss editorial radial 365-day annual cycle dial motion graphic showing quarterly phases and rotating compass for video centerpiece.',
    shutterstockCats: 'Abstract,Technology',
    keywords: [
      'radial dial', '365 day cycle', 'calendar dial', 'annual cycle', 'circular calendar',
      'quarter compass', 'year in review', 'geometric dial', 'cyclic animation', 'rotating dial',
      'time cycle', 'annual progress', 'astronomical dial', 'circular infographic', 'clock face',
      'cycle wheel', 'year cycle', 'time wheel', 'annual calendar', 'orbital dial',
      'technical dial', 'measurement dial', 'precision dial', 'editorial dial', 'quarterly cycle',
      'rotating ring', 'annual recap', 'circular gauge', 'data wheel', 'geometric calendar',
      'calendar centerpiece', 'circular progress', 'rotary dial', '4k loop', 'seamless loop',
      'motion graphic', 'video overlay', 'time tracking', 'chronological dial', 'annual timeline',
      'cycle tracker', 'radial gauge', 'science graphic', 'navigation dial', 'orbital progress',
      'annual meter', 'circular timeline', 'year wheel', 'circular meter'
    ]
  },
  {
    filename: 'Stacked Archival Ticket Collage Wipe.mp4',
    adobeTitle: 'Stacked Archival Ticket Paper Collage Wipe Transition for Video Cut',
    shutterstockDesc: 'Dynamic stacked archival paper ticket and label collage wipe transition creating an energetic tactile chapter cut point for video creators.',
    shutterstockCats: 'Abstract,Backgrounds/Textures',
    keywords: [
      'ticket collage', 'paper wipe', 'collage transition', 'archival tickets', 'vintage tickets',
      'paper collage', 'transition overlay', 'tactile paper', 'video cut', 'scene transition',
      'graphic wipe', 'scrapbook transition', 'paper cutout', 'label collage', 'vintage labels',
      'editorial wipe', 'motion collage', 'brutalist paper', 'texture wipe', 'video editing asset',
      'editing transition', 'film transition', 'chapter divider', 'dynamic transition', 'creative cut',
      'video matte', 'collage animation', 'paper tear', 'tactile stationery', 'retro tickets',
      'stub tickets', 'transit tickets', '4k transition', 'seamless loop', 'video transition',
      'video creator asset', 'video montage', 'creative transition', 'paper animation', 'collage cut',
      'tactile wipe', 'editorial transition', 'textured transition', 'paper collage wipe', 'montage wipe',
      'creative video', 'graphic transition', 'screen wipe', 'fast transition'
    ]
  },
  {
    filename: 'Stamp-In Milestone Index Card.mp4',
    adobeTitle: 'Stamp In Milestone Index Card Graphic for Corporate Quarter Audit',
    shutterstockDesc: 'Tactile neo-brutalist index card graphic with ink stamp-in milestone seals and quarterly audit verification callouts for corporate videos.',
    shutterstockCats: 'Business/Finance,Objects',
    keywords: [
      'index card', 'milestone stamp', 'stamp in', 'quarterly audit', 'verification seal',
      'approved stamp', 'milestone card', 'corporate audit', 'business milestone', 'tactile card',
      'paper card', 'lower third', 'callout graphic', 'audit report', 'quarterly review',
      'compliance stamp', 'project milestone', 'certificate seal', 'quality stamp', 'ink stamp',
      'business verification', 'corporate review', 'milestone tracker', 'official stamp', 'document seal',
      'business presentation', 'certified stamp', 'quarterly goals', 'audit approval', 'business certificate',
      'tactile stationery', 'corporate video asset', 'executive presentation', 'report callout', 'corporate graphic',
      'project completion', 'business approval', '4k loop', 'seamless loop', 'editorial callout',
      'card animation', 'paper texture', 'business badge', 'achievement stamp', 'corporate credential',
      'verification badge', 'project audit', 'milestone badge', 'corporate verification'
    ]
  },
  {
    filename: 'Tear-Off Annual Calendar Stack.mp4',
    adobeTitle: 'Tear Off Annual Calendar Pad Stack for Year in Review Video Montage',
    shutterstockDesc: 'Tactile neo-brutalist tear-off desk calendar pad stack with 12 monthly sheets peeling away sequentially for year-in-review video montages.',
    shutterstockCats: 'Objects,Backgrounds/Textures',
    keywords: [
      'tear off calendar', 'desk calendar', 'calendar stack', 'year in review', 'annual recap',
      'calendar pad', 'monthly sheets', 'paper tear', 'peeling paper', 'twelve months',
      'calendar animation', 'daily calendar', 'date pad', 'tactile paper', 'date tear',
      'time passing', 'passing days', 'paper flip', 'calendar tear', 'stationery animation',
      'paper pad', 'vintage calendar', 'calendar sheet', 'year progression', 'milestone calendar',
      'desk pad', 'paper peeling', 'date tracking', 'annual milestone', 'yearly progress',
      'office calendar', 'physical calendar', 'paper stack', 'calendar loop', '4k loop',
      'seamless loop', 'corporate motion graphic', 'video overlay', 'time lapse calendar', 'month by month',
      'date calendar', 'paper texture', 'editorial calendar', 'calendar montage', 'tear sheet',
      'date counter', 'paper animation', 'schedule calendar', 'calendar pages'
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
console.log('Generated metadata/adobe_stock_metadata.csv');

// 2. Build Shutterstock CSV
const shutterHeader = 'Filename,Description,Keywords,Categories,Editorial';
const shutterRows = [shutterHeader];

for (const item of metadataList) {
  const kwStr = item.keywords.join(',');
  shutterRows.push(`${item.filename},"${item.shutterstockDesc}","${kwStr}","${item.shutterstockCats}",no`);
}

fs.writeFileSync('metadata/shutterstock_metadata.csv', shutterRows.join('\n'), 'utf8');
console.log('Generated metadata/shutterstock_metadata.csv');

// 3. Build Markdown Overview for Documentation
let mdLines = [
  '# Microstock Metadata Overview (Adobe Stock & Shutterstock)',
  '',
  'Panduan metadata SEO profesional untuk 15 aset motion graphics seri Year-in-Review & Annual Timeline.',
  '',
  '## Ringkasan Ketentuan Platform',
  '',
  '### Adobe Stock',
  '- **Format Header**: `Filename,Title,Keywords,Category,Releases`',
  '- **Category**: `8` (Graphic Resources)',
  '- **Title**: Maksimal 70 karakter, natural English, tanpa koma, tanpa kata kunci warna latar.',
  '- **Keywords**: Tepat 49 kata kunci relevan, disusun berurutan dari prioritas tertinggi.',
  '',
  '### Shutterstock',
  '- **Format Header**: `Filename,Description,Keywords,Categories,Editorial`',
  '- **Description**: Kalimat deskriptif (5–200 karakter) yang berfungsi ganda sebagai judul & deskripsi di portal Shutterstock.',
  '- **Categories**: 1 atau 2 kategori resmi dari daftar Shutterstock.',
  '- **Editorial**: `no` (aset komersial bebas royalti).',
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
  mdLines.push(`- **Keywords Sample**: \`${m.keywords.slice(0, 10).join(', ')}, ...\``);
  mdLines.push('');
});

fs.writeFileSync('metadata/metadata_overview.md', mdLines.join('\n'), 'utf8');
console.log('Generated metadata/metadata_overview.md');
