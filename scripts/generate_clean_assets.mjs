import fs from 'node:fs';
import path from 'node:path';

const ASSETS_DIR = 'assets';
const CLEAN_DIR = 'clean';

if (!fs.existsSync(CLEAN_DIR)) {
  fs.mkdirSync(CLEAN_DIR, { recursive: true });
}

const transformations = [
  {
    original: '4D Noise Cartography.html',
    clean: '4D Noise Cartography-clean.html',
    transform: (content) => {
      // 1. Update Title
      content = content.replace(
        '<title>4K Topographic & Bathymetric Isolines — 4D Noise Cartography</title>',
        '<title>4K Topographic & Bathymetric Isolines — 4D Noise Cartography (Clean / Non-HUD)</title>'
      );
      // 2. Center MAP_Y
      content = content.replace(
        'const MAP_Y = (HEIGHT - MAP_H) / 2 + 12; // 282px',
        'const MAP_Y = (HEIGHT - MAP_H) / 2; // 270px (Centered)'
      );
      // 3. Remove drawTelemetryHUD call in render()
      content = content.replace(
        '      drawCartographicFrame();\n      drawTelemetryHUD(progress);',
        '      drawCartographicFrame();'
      );
      return content;
    }
  },
  {
    original: 'Celestial Meridian Rings.html',
    clean: 'Celestial Meridian Rings-clean.html',
    transform: (content) => {
      // 1. Update Title
      content = content.replace(
        '<title>4K Planispheric Astrolabe — Celestial Meridian Rings</title>',
        '<title>4K Planispheric Astrolabe — Celestial Meridian Rings (Clean / Non-HUD)</title>'
      );
      // 2. Remove 4 Corner Registration Marks in drawOuterVernierRing
      const cornerMarksPattern = /[ ]*\/\/ Marka Sudut Bingkai Editorial \(4 Sudut Kanvas 4K\)[\s\S]*?\}\);\r?\n\r?\n/m;
      content = content.replace(cornerMarksPattern, '');

      // 3. Remove drawTelemetryHUD call in render()
      content = content.replace(
        '      drawCounterRotatingRule(progress);\n      drawTelemetryHUD(progress);',
        '      drawCounterRotatingRule(progress);'
      );
      return content;
    }
  },
  {
    original: 'Earth-Venus Epicycle Orrery.html',
    clean: 'Earth-Venus Epicycle Orrery-clean.html',
    transform: (content) => {
      // 1. Update Title
      content = content.replace(
        '<title>4K Orbital Resonance 8:13 — Refined Swiss Editorial Orrery</title>',
        '<title>4K Orbital Resonance 8:13 — Refined Swiss Editorial Orrery (Clean / Non-HUD)</title>'
      );
      // 2. Remove 4 Corner Registration Marks in drawAstrolabeFrame
      const cornerMarksPattern = /[ ]*\/\/ Marka Registrasi 4 Sudut Bingkai[\s\S]*?\}\);\r?\n/m;
      content = content.replace(cornerMarksPattern, '');

      // 3. Remove drawTelemetryHUD call in render()
      content = content.replace(
        '      drawCelestialBodies(progress);\n      drawTelemetryHUD(progress);',
        '      drawCelestialBodies(progress);'
      );
      return content;
    }
  },
  {
    original: 'Equirectangular Projection.html',
    clean: 'Equirectangular Projection-clean.html',
    transform: (content) => {
      // 1. Update Title
      content = content.replace(
        '<title>4K Solar Terminator — Swiss Editorial Cartography</title>',
        '<title>4K Solar Terminator — Swiss Editorial Cartography (Clean / Non-HUD)</title>'
      );
      // 2. Center MAP_Y
      content = content.replace(
        'const MAP_Y = (HEIGHT - MAP_H) / 2 + 12; // 282px',
        'const MAP_Y = (HEIGHT - MAP_H) / 2; // 270px (Centered)'
      );
      // 3. Remove drawTelemetryHUD call in render()
      content = content.replace(
        '      drawCartographicFrame();\n      drawTelemetryHUD(progress);',
        '      drawCartographicFrame();'
      );
      return content;
    }
  },
  {
    original: 'Great Circle Arcs (Swiss Editorial).html',
    clean: 'Great Circle Arcs (Swiss Editorial)-clean.html',
    transform: (content) => {
      // 1. Update Title
      content = content.replace(
        '<title>4K Orthographic Globe — Great Circle Arcs (Swiss Editorial)</title>',
        '<title>4K Orthographic Globe — Great Circle Arcs (Swiss Editorial) (Clean / Non-HUD)</title>'
      );
      // 2. Remove 4 Corner Registration Marks in drawProtractorRing
      const cornerMarksPattern = /[ ]*\/\/ Marka Sudut Bingkai Editorial \(Registration Crosshairs\)[\s\S]*?\}\);\r?\n/m;
      content = content.replace(cornerMarksPattern, '');

      // 3. Remove drawTelemetryHUD call in render()
      content = content.replace(
        '      drawHubs(rotLon);\n      drawTelemetryHUD(rotLon, progress);',
        '      drawHubs(rotLon);'
      );
      return content;
    }
  },
  {
    original: 'Lissajous Phase Oscilloscope.html',
    clean: 'Lissajous Phase Oscilloscope-clean.html',
    transform: (content) => {
      // 1. Update Title
      content = content.replace(
        '<title>4K Lissajous Phase Oscilloscope — Scientific Instruments Vol. 02</title>',
        '<title>4K Lissajous Phase Oscilloscope — Scientific Instruments Vol. 02 (Clean / Non-HUD)</title>'
      );
      // 2. Hardcode SHOW_HUD = false
      content = content.replace(
        "const SHOW_HUD = urlParams.get('clean') !== '1';",
        'const SHOW_HUD = false;'
      );
      // 3. Center CLUSTER_Y
      content = content.replace(
        'const CLUSTER_Y = (HEIGHT - CLUSTER_H) / 2 + 8;',
        'const CLUSTER_Y = (HEIGHT - CLUSTER_H) / 2;'
      );
      // 4. Remove drawRegistrationMarks and drawTelemetryHUD in render()
      content = content.replace(
        '      drawRegistrationMarks();\n',
        ''
      );
      content = content.replace(
        '\n      drawTelemetryHUD(progress, delta, head);',
        ''
      );
      return content;
    }
  },
  {
    original: 'Logarithmic Spectrum Analyzer & Phase Interferometer.html',
    clean: 'Logarithmic Spectrum Analyzer & Phase Interferometer-clean.html',
    transform: (content) => {
      // 1. Update Title
      content = content.replace(
        '<title>4K Logarithmic Spectrum Analyzer & Phase Interferometer — Scientific Instruments Vol. 02</title>',
        '<title>4K Logarithmic Spectrum Analyzer & Phase Interferometer — Scientific Instruments Vol. 02 (Clean / Non-HUD)</title>'
      );
      // 2. Hardcode SHOW_HUD = false
      content = content.replace(
        "const SHOW_HUD = urlParams.get('clean') !== '1';",
        'const SHOW_HUD = false;'
      );
      // 3. Center TOP_Y: (2160 - (880 + 72 + 540)) / 2 = 334px
      content = content.replace(
        'const TOP_Y = 300;',
        'const TOP_Y = 334; // (HEIGHT - (SPEC_H + WF_GAP + WF_H)) / 2 (Vertically Centered)'
      );
      // 4. Remove drawRegistrationMarks and drawTelemetryHUD in render()
      content = content.replace(
        '      drawRegistrationMarks();\n',
        ''
      );
      content = content.replace(
        '\n      drawTelemetryHUD(progress, domFreq, domDb, correlation);',
        ''
      );
      return content;
    }
  },
  {
    original: 'Multi-Channel Seismograph & Telemetry Drum.html',
    clean: 'Multi-Channel Seismograph & Telemetry Drum-clean.html',
    transform: (content) => {
      // 1. Update Title
      content = content.replace(
        '<title>4K Multi-Channel Seismograph & Telemetry Drum — Scientific Instruments Vol. 02</title>',
        '<title>4K Multi-Channel Seismograph & Telemetry Drum — Scientific Instruments Vol. 02 (Clean / Non-HUD)</title>'
      );
      // 2. Hardcode SHOW_HUD = false
      content = content.replace(
        "const SHOW_HUD = urlParams.get('clean') !== '1';",
        'const SHOW_HUD = false;'
      );
      // 3. Center CHART_Y: (2160 - 1480) / 2 = 340px
      content = content.replace(
        'const CHART_Y = 330;',
        'const CHART_Y = 340; // (HEIGHT - CHART_H) / 2 (Vertically Centered)'
      );
      // 4. Remove drawRegistrationMarks and drawTelemetryHUD in render()
      content = content.replace(
        '      drawRegistrationMarks();\n',
        ''
      );
      content = content.replace(
        '\n      drawTelemetryHUD(progress, liveValues);',
        ''
      );
      return content;
    }
  },
  {
    original: 'Optical Collimator & Lens Calibration Target.html',
    clean: 'Optical Collimator & Lens Calibration Target-clean.html',
    transform: (content) => {
      // 1. Update Title
      content = content.replace(
        '<title>4K Optical Collimator & Lens Calibration Target — Scientific Instruments Vol. 02</title>',
        '<title>4K Optical Collimator & Lens Calibration Target — Scientific Instruments Vol. 02 (Clean / Non-HUD)</title>'
      );
      // 2. Hardcode SHOW_HUD = false
      content = content.replace(
        "const SHOW_HUD = urlParams.get('clean') !== '1';",
        'const SHOW_HUD = false;'
      );
      // 3. Remove 4 Corner Registration Marks in drawOpticalAxesAndGuides
      const cornerMarksPattern = /[ ]*\/\/ Marka Registrasi 4 Sudut Bingkai Editorial[\s\S]*?\}\);\r?\n/m;
      content = content.replace(cornerMarksPattern, '');

      // 4. Remove drawCornerAlignmentTargets and drawTelemetryHUD in render()
      content = content.replace(
        '      drawCornerAlignmentTargets(starAngle);\n',
        ''
      );
      content = content.replace(
        '\n      drawTelemetryHUD(progress, diopter, mtf50, isFocused);',
        ''
      );
      return content;
    }
  },
  {
    original: 'Precision Vernier Caliper & Optical Micrometer.html',
    clean: 'Precision Vernier Caliper & Optical Micrometer-clean.html',
    transform: (content) => {
      // 1. Update Title
      content = content.replace(
        '<title>4K Precision Vernier Caliper & Optical Micrometer — Scientific Instruments Vol. 02</title>',
        '<title>4K Precision Vernier Caliper & Optical Micrometer — Scientific Instruments Vol. 02 (Clean / Non-HUD)</title>'
      );
      // 2. Hardcode SHOW_HUD = false
      content = content.replace(
        "const SHOW_HUD = urlParams.get('clean') !== '1';",
        'const SHOW_HUD = false;'
      );
      // 3. Remove 4 Corner Registration Marks in drawBackgroundGrid
      const cornerMarksPattern = /[ ]*\/\/ Marka Registrasi 4 Sudut Bingkai Editorial[\s\S]*?\}\);\r?\n/m;
      content = content.replace(cornerMarksPattern, '');

      // 4. Remove drawTelemetryHUD in render()
      content = content.replace(
        '\n      drawTelemetryHUD(progress, currentMm, isLocked);',
        ''
      );
      return content;
    }
  }
];

for (const t of transformations) {
  const origPath = path.join(ASSETS_DIR, t.original);
  const cleanPath = path.join(CLEAN_DIR, t.clean);

  if (!fs.existsSync(origPath)) {
    console.error(`Original file missing: ${origPath}`);
    process.exit(1);
  }

  const origContent = fs.readFileSync(origPath, 'utf8');
  const cleanContent = t.transform(origContent);

  if (cleanContent === origContent) {
    console.warn(`WARNING: No changes applied for ${t.original}!`);
  }

  fs.writeFileSync(cleanPath, cleanContent, 'utf8');
  console.log(`Generated: ${cleanPath} (${cleanContent.length} bytes)`);
}

console.log('All 10 clean assets successfully generated!');
