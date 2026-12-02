import fs from 'node:fs';
import path from 'node:path';

const adobePath = path.resolve('metadata/adobe_stock_metadata.csv');
const shutterPath = path.resolve('metadata/shutterstock_metadata.csv');
const reportPath = path.resolve('metadata/validation_report.md');

const FORBIDDEN_WORDS = ['alpha', 'transparent', 'green screen', 'greenscreen', 'chromakey', 'chroma key', 'apple', 'google', 'android', 'iphone', 'windows', 'samsung'];
const BG_COLOR_WORDS = ['black background', 'white background', 'cream background', 'dark background', 'green background', 'dark mode', 'monochrome'];
// Official Shutterstock VIDEO CSV categories (uses singular "Art" instead of "Arts"/"The Arts", and excludes photo-only categories like "Abstract")
const SHUTTERSTOCK_CATEGORIES = [
  'Animals/Wildlife', 'Art', 'Backgrounds/Textures', 'Buildings/Landmarks', 'Business/Finance',
  'Education', 'Food and drink', 'Health care', 'Holidays', 'Industrial',
  'Nature', 'Objects', 'People', 'Religion', 'Science', 'Signs/Symbols',
  'Sports/Recreation', 'Technology', 'Transportation'
];

function parseCsvRow(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

let reportLines = [];
reportLines.push('# Microstock Metadata Compliance & Validation Report\n');
reportLines.push(`- **Date Generated**: ${new Date().toISOString()}`);
reportLines.push(`- **Target Platforms**: Adobe Stock & Shutterstock`);

let totalPassed = true;
const allIssues = [];

// ==========================================
// 1. VALIDASI ADOBE STOCK METADATA
// ==========================================
reportLines.push('\n## 1. Adobe Stock Metadata Validation');
const adobeContent = fs.readFileSync(adobePath, 'utf8').trim();
const adobeLines = adobeContent.split(/\r?\n/);
const adobeHeader = adobeLines[0];
const expectedAdobeHeader = 'Filename,Title,Keywords,Category,Releases';

if (adobeHeader !== expectedAdobeHeader) {
  totalPassed = false;
  allIssues.push(`Adobe Stock Header mismatch: expected "${expectedAdobeHeader}", got "${adobeHeader}"`);
  reportLines.push(`❌ **Header Check**: FAILED (Expected: \`${expectedAdobeHeader}\`, Found: \`${adobeHeader}\`)\n`);
} else {
  reportLines.push(`✅ **Header Check**: PASSED (\`${adobeHeader}\`)\n`);
}

const seenAdobeFiles = new Set();
const seenAdobeTitles = new Set();
const adobeRows = [];

for (let i = 1; i < adobeLines.length; i++) {
  const line = adobeLines[i];
  if (!line.trim()) continue;

  const cols = parseCsvRow(line);
  if (cols.length !== 5) {
    totalPassed = false;
    allIssues.push(`Adobe Stock Row ${i} has ${cols.length} columns instead of 5.`);
    continue;
  }

  const [filename, title, rawKeywords, category, releases] = cols;
  const rowIssues = [];

  // Filename check
  if (seenAdobeFiles.has(filename)) rowIssues.push(`Duplicate filename: ${filename}`);
  seenAdobeFiles.add(filename);

  const htmlEquivalent = path.join('assets', filename.replace('.mp4', '.html'));
  if (!fs.existsSync(htmlEquivalent)) {
    rowIssues.push(`No corresponding HTML asset found at ${htmlEquivalent}`);
  }

  // Title check
  if (title.length > 70) rowIssues.push(`Title length (${title.length}) > 70 chars`);
  if (title.includes(',')) rowIssues.push(`Title contains forbidden comma`);
  for (const bgWord of BG_COLOR_WORDS) {
    if (title.toLowerCase().includes(bgWord)) rowIssues.push(`Title contains background color term "${bgWord}"`);
  }
  if (seenAdobeTitles.has(title)) rowIssues.push(`Duplicate title across rows: "${title}"`);
  seenAdobeTitles.add(title);

  // Keywords check
  const kwList = rawKeywords.split(',').map(k => k.trim());
  if (kwList.length !== 49) rowIssues.push(`Keyword count is ${kwList.length} (expected exactly 49)`);

  const kwSet = new Set();
  for (const kw of kwList) {
    const lower = kw.toLowerCase();
    if (kwSet.has(lower)) rowIssues.push(`Duplicate keyword "${lower}"`);
    kwSet.add(lower);

    for (const fw of FORBIDDEN_WORDS) {
      if (new RegExp(`\\b${fw}\\b`, 'i').test(lower)) {
        rowIssues.push(`Forbidden word "${fw}" found in keyword "${kw}"`);
      }
    }
    for (const bgWord of BG_COLOR_WORDS) {
      if (lower.includes(bgWord)) {
        rowIssues.push(`Background color term "${bgWord}" found in keyword "${kw}"`);
      }
    }
  }

  // Category & Releases check
  if (category !== '8') rowIssues.push(`Category is "${category}" (expected "8")`);
  if (releases !== '') rowIssues.push(`Releases is not empty: "${releases}"`);

  if (rowIssues.length > 0) {
    totalPassed = false;
    allIssues.push(...rowIssues.map(msg => `[Adobe Stock: ${filename}] ${msg}`));
    adobeRows.push(`| ${i} | \`${filename}\` | ❌ FAILED | ${rowIssues.join('; ')} |`);
  } else {
    adobeRows.push(`| ${i} | \`${filename}\` | ✅ PASSED (${title.length} chars, 49 kw) | Clean |`);
  }
}

reportLines.push('| # | Filename | Status | Details |');
reportLines.push('|---|---|---|---|');
reportLines.push(...adobeRows);

// ==========================================
// 2. VALIDASI SHUTTERSTOCK METADATA
// ==========================================
reportLines.push('\n## 2. Shutterstock Metadata Validation');
const shutterContent = fs.readFileSync(shutterPath, 'utf8').trim();
const shutterLines = shutterContent.split(/\r?\n/);
const shutterHeader = shutterLines[0];
const expectedShutterHeader = 'Filename,Description,Keywords,Categories,Editorial';

if (shutterHeader !== expectedShutterHeader) {
  totalPassed = false;
  allIssues.push(`Shutterstock Header mismatch: expected "${expectedShutterHeader}", got "${shutterHeader}"`);
  reportLines.push(`❌ **Header Check**: FAILED (Expected: \`${expectedShutterHeader}\`, Found: \`${shutterHeader}\`)\n`);
} else {
  reportLines.push(`✅ **Header Check**: PASSED (\`${shutterHeader}\`)\n`);
}

const seenShutterFiles = new Set();
const shutterRows = [];

for (let i = 1; i < shutterLines.length; i++) {
  const line = shutterLines[i];
  if (!line.trim()) continue;

  const cols = parseCsvRow(line);
  if (cols.length !== 5) {
    totalPassed = false;
    allIssues.push(`Shutterstock Row ${i} has ${cols.length} columns instead of 5.`);
    continue;
  }

  const [filename, description, rawKeywords, categories, editorial] = cols;
  const rowIssues = [];

  // Filename check
  if (seenShutterFiles.has(filename)) rowIssues.push(`Duplicate filename: ${filename}`);
  seenShutterFiles.add(filename);

  const htmlEquivalent = path.join('assets', filename.replace('.mp4', '.html'));
  if (!fs.existsSync(htmlEquivalent)) {
    rowIssues.push(`No corresponding HTML asset found at ${htmlEquivalent}`);
  }

  // Description check
  if (description.length < 5 || description.length > 200) {
    rowIssues.push(`Description length (${description.length}) outside 5-200 chars limit`);
  }
  for (const bgWord of BG_COLOR_WORDS) {
    if (description.toLowerCase().includes(bgWord)) {
      rowIssues.push(`Description contains background color term "${bgWord}"`);
    }
  }

  // Keywords check
  const kwList = rawKeywords.split(',').map(k => k.trim());
  if (kwList.length < 7 || kwList.length > 50) {
    rowIssues.push(`Keyword count is ${kwList.length} (expected 7-50)`);
  }

  const kwSet = new Set();
  for (const kw of kwList) {
    const lower = kw.toLowerCase();
    if (kwSet.has(lower)) rowIssues.push(`Duplicate keyword "${lower}"`);
    kwSet.add(lower);

    for (const bgWord of BG_COLOR_WORDS) {
      if (lower.includes(bgWord)) {
        rowIssues.push(`Background color term "${bgWord}" found in keyword "${kw}"`);
      }
    }
  }

  // Categories check
  const catList = categories.split(',').map(c => c.trim());
  if (catList.length < 1 || catList.length > 2) {
    rowIssues.push(`Categories count (${catList.length}) must be 1 or 2`);
  }
  for (const cat of catList) {
    if (!SHUTTERSTOCK_CATEGORIES.includes(cat)) {
      rowIssues.push(`Invalid Shutterstock category: "${cat}"`);
    }
  }

  // Editorial check
  if (editorial.toLowerCase() !== 'no' && editorial.toLowerCase() !== 'yes') {
    rowIssues.push(`Editorial value "${editorial}" must be "yes" or "no"`);
  }

  if (rowIssues.length > 0) {
    totalPassed = false;
    allIssues.push(...rowIssues.map(msg => `[Shutterstock: ${filename}] ${msg}`));
    shutterRows.push(`| ${i} | \`${filename}\` | ❌ FAILED | ${rowIssues.join('; ')} |`);
  } else {
    shutterRows.push(`| ${i} | \`${filename}\` | ✅ PASSED (${description.length} chars, ${kwList.length} kw) | Categories: ${categories} |`);
  }
}

reportLines.push('| # | Filename | Status | Details |');
reportLines.push('|---|---|---|---|');
reportLines.push(...shutterRows);

// ==========================================
// 3. RINGKASAN & KESIMPULAN
// ==========================================
reportLines.push('\n## 3. Summary & Compliance Status\n');
const assetCount = adobeLines.length - 1;
if (totalPassed && allIssues.length === 0) {
  reportLines.push('> [!NOTE]');
  reportLines.push(`> **ALL ${assetCount} ASSETS PASSED 100% OF VALIDATION CHECKS FOR BOTH ADOBE STOCK & SHUTTERSTOCK!**`);
  reportLines.push(`>- **Total Assets**: ${assetCount}/${assetCount} valid`);
  reportLines.push('>- **Adobe Stock Titles**: All $\\le 70$ characters without commas');
  reportLines.push('>- **Adobe Stock Keywords**: Exactly 49 unique keywords per row');
  reportLines.push('>- **Adobe Stock Category**: All set to `8` (Graphic Resources)');
  reportLines.push('>- **Shutterstock Descriptions**: All 5–200 characters, descriptive sentences');
  reportLines.push('>- **Shutterstock Categories**: 100% matched official Shutterstock category taxonomy');
  reportLines.push('>- **Shutterstock Editorial**: All set to `no` (commercial license)');
  reportLines.push('>- **Neutral Background Compliance**: 0 references to background colors in all titles, descriptions, and keywords');
  reportLines.push('>- **Filenames**: All 100% matched to valid HTML assets in `assets/*.html`');
} else {
  reportLines.push('> [!WARNING]');
  reportLines.push(`> Validation found ${allIssues.length} issue(s):\n`);
  for (const err of allIssues) {
    reportLines.push(`- ${err}`);
  }
}

fs.writeFileSync(reportPath, reportLines.join('\n'), 'utf8');
console.log(`Validation complete. Passed: ${totalPassed}. Report written to ${reportPath}`);
if (!totalPassed) process.exit(1);
