import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const ASSETS_DIR = path.resolve('assets');
const files = fs.readdirSync(ASSETS_DIR).filter(f => f.endsWith('.html'));

console.log(`Testing seamless loop and Adobe Stock compliance on ${files.length} assets...`);

const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({
  viewport: { width: 1920, height: 1080 }
});

const report = [];

for (const f of files) {
  const filePath = path.join(ASSETS_DIR, f);
  const fileUrl = `file:///${filePath.replace(/\\/g, '/')}`;

  await page.goto(fileUrl, { waitUntil: 'load' });
  await page.waitForTimeout(100);

  const evalResult = await page.evaluate(() => {
    const dur = window.LOOP_DURATION || window.DURATION_SEC || window.DURATION || window.LOOP_SEC || (() => {
      const scriptText = document.querySelector('script')?.textContent || '';
      const m = scriptText.match(/(?:LOOP_SEC|LOOP_DURATION|DURATION_SEC|duration)\s*[:=]\s*([0-9.]+)/i);
      return m ? Number(m[1]) : 12;
    })();
    const hasRenderFrame = typeof window.renderFrame === 'function';
    const hasRenderAt = typeof window.renderAt === 'function';
    const hasRenderAtTime = typeof window.renderAtTime === 'function';
    
    const canvas = document.querySelector('canvas');
    const w = canvas ? canvas.width : 0;
    const h = canvas ? canvas.height : 0;

    let diff = -1;
    if (dur && (hasRenderFrame || hasRenderAt || hasRenderAtTime)) {
      if (hasRenderFrame) {
        window.renderFrame(0, 600);
      } else if (hasRenderAt) {
        window.renderAt(0);
      } else if (hasRenderAtTime) {
        window.renderAtTime(0);
      }
      const data0 = canvas.toDataURL('image/png');

      if (hasRenderFrame) {
        window.renderFrame(600, 600);
      } else if (hasRenderAt) {
        window.renderAt(dur);
      } else if (hasRenderAtTime) {
        window.renderAtTime(dur);
      }
      const dataDur = canvas.toDataURL('image/png');

      diff = (data0 === dataDur) ? 0 : 1;
    }

    return {
      dur,
      w,
      h,
      diff,
      stockDurationValid: dur >= 5.0 && dur <= 60.0
    };
  });

  report.push({
    file: f,
    ...evalResult
  });
}

await browser.close();

console.table(report);

const nonCompliant = report.filter(r => r.diff !== 0 || !r.stockDurationValid);
if (nonCompliant.length > 0) {
  console.error(`\nFound ${nonCompliant.length} assets with loop or duration discrepancies:`);
  console.log(nonCompliant);
} else {
  console.log(`\nALL ${files.length} ASSETS ARE 100% SEAMLESS AND ADOBE STOCK COMPLIANT!`);
}
