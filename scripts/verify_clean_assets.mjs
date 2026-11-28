import fs from 'node:fs';
import path from 'node:path';

const CLEAN_DIR = 'clean';
const ASSETS_DIR = 'assets';

const files = [
  '4D Noise Cartography-clean.html',
  'Celestial Meridian Rings-clean.html',
  'Earth-Venus Epicycle Orrery-clean.html',
  'Equirectangular Projection-clean.html',
  'Great Circle Arcs (Swiss Editorial)-clean.html',
  'Lissajous Phase Oscilloscope-clean.html',
  'Logarithmic Spectrum Analyzer & Phase Interferometer-clean.html',
  'Multi-Channel Seismograph & Telemetry Drum-clean.html',
  'Optical Collimator & Lens Calibration Target-clean.html',
  'Precision Vernier Caliper & Optical Micrometer-clean.html'
];

let failed = false;

for (const file of files) {
  const filePath = path.join(CLEAN_DIR, file);
  if (!fs.existsSync(filePath)) {
    console.error(`FAIL: File not found: ${filePath}`);
    failed = true;
    continue;
  }

  const content = fs.readFileSync(filePath, 'utf8');

  // 1. Check title
  if (!content.includes('(Clean / Non-HUD)</title>')) {
    console.error(`FAIL [${file}]: Title does not end with (Clean / Non-HUD)`);
    failed = true;
  }

  // 2. Check 4K resolution
  if (!content.includes('width="3840"') || !content.includes('height="2160"')) {
    console.error(`FAIL [${file}]: 4K resolution canvas tag missing`);
    failed = true;
  }

  // 3. Check pure black #000000
  if (!content.includes("fillStyle = '#000000'") && !content.includes('fillStyle="#000000"')) {
    console.error(`FAIL [${file}]: Clear rect or fillStyle #000000 missing`);
    failed = true;
  }

  // 4. Check window.renderFrame
  if (!content.includes('window.renderFrame = function')) {
    console.error(`FAIL [${file}]: window.renderFrame missing`);
    failed = true;
  }

  // 5. Check readiness flag
  const origFile = file.replace('-clean.html', '.html');
  const origContent = fs.readFileSync(path.join(ASSETS_DIR, origFile), 'utf8');
  if (origContent.includes('window.assetReady = true') && !content.includes('window.assetReady = true')) {
    console.error(`FAIL [${file}]: window.assetReady missing`);
    failed = true;
  }
  if (origContent.includes('window.mapReady = true') && !content.includes('window.mapReady = true')) {
    console.error(`FAIL [${file}]: window.mapReady missing`);
    failed = true;
  }

  // 6. Check render() body does not call drawTelemetryHUD
  const renderMatch = content.match(/function render\([\s\S]*?^    \}/m);
  if (!renderMatch) {
    console.error(`FAIL [${file}]: function render() not found`);
    failed = true;
  } else {
    const renderBody = renderMatch[0];
    if (renderBody.includes('drawTelemetryHUD')) {
      console.error(`FAIL [${file}]: render() still contains drawTelemetryHUD call!`);
      failed = true;
    }
    if (renderBody.includes('drawRegistrationMarks')) {
      console.error(`FAIL [${file}]: render() still contains drawRegistrationMarks call!`);
      failed = true;
    }
    if (renderBody.includes('drawCornerAlignmentTargets')) {
      console.error(`FAIL [${file}]: render() still contains drawCornerAlignmentTargets call!`);
      failed = true;
    }
  }

  // 7. Check SHOW_HUD in Vol. 02
  if (file.includes('Lissajous') || file.includes('Spectrum') || file.includes('Seismograph') || file.includes('Collimator') || file.includes('Vernier')) {
    if (!content.includes('const SHOW_HUD = false;')) {
      console.error(`FAIL [${file}]: const SHOW_HUD = false; missing!`);
      failed = true;
    }
    if (content.includes("urlParams.get('clean')")) {
      console.error(`FAIL [${file}]: urlParams.get('clean') still exists!`);
      failed = true;
    }
  }

  // 8. Check corner marks removal
  if (content.includes('Marka Sudut Bingkai Editorial') || content.includes('Marka Registrasi 4 Sudut Bingkai')) {
    console.error(`FAIL [${file}]: 4 corner marks comment or code still found!`);
    failed = true;
  }

  console.log(`PASS: ${file}`);
}

if (failed) {
  console.error('\nVerification FAILED on some checks.');
  process.exit(1);
} else {
  console.log('\nAll 10 clean files PASSED all integrity checks!');
}
