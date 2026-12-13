import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const projectDir = join(root, 'public/images/projects');
mkdirSync(projectDir, { recursive: true });
mkdirSync(join(root, 'public/images'), { recursive: true });

function svg(width, height, body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">
${body}
</svg>
`;
}

const covers = {
  'aether-botanica': svg(1200, 1500, `
    <rect width="1200" height="1500" fill="#1C2A22"/>
    <circle cx="860" cy="280" r="220" fill="#C6A15B" opacity="0.85"/>
    <path d="M180 980 C280 620, 520 540, 620 860 C700 520, 980 640, 900 1040 C760 1180, 320 1220, 180 980Z" fill="#E7D7B1"/>
    <path d="M430 760 C470 640, 560 620, 590 760" stroke="#1C2A22" stroke-width="10"/>
    <text x="90" y="180" fill="#E7D7B1" font-family="Georgia, serif" font-size="42" letter-spacing="10">AETHER</text>
    <text x="90" y="250" fill="#C6A15B" font-family="Georgia, serif" font-size="92">Botanica</text>
    <text x="90" y="1380" fill="#E7D7B1" font-family="Arial, sans-serif" font-size="28" letter-spacing="6">SKINCARE IDENTITY</text>
  `),
  'aether-botanica-2': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#E7D7B1"/>
    <rect x="80" y="80" width="1440" height="940" fill="none" stroke="#1C2A22" stroke-width="2"/>
    <circle cx="800" cy="520" r="210" fill="#1C2A22"/>
    <circle cx="800" cy="520" r="120" fill="#C6A15B"/>
    <text x="140" y="180" fill="#1C2A22" font-family="Georgia, serif" font-size="64">Mark study</text>
    <text x="140" y="980" fill="#1C2A22" font-family="Arial, sans-serif" font-size="28" letter-spacing="4">AETHER BOTANICA</text>
  `),
  'aether-botanica-3': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#24362C"/>
    <rect x="180" y="160" width="420" height="780" rx="12" fill="#E7D7B1"/>
    <rect x="680" y="220" width="320" height="660" rx="12" fill="#C6A15B"/>
    <rect x="1080" y="280" width="280" height="540" rx="12" fill="#F4EFE4"/>
    <text x="220" y="280" fill="#1C2A22" font-family="Georgia, serif" font-size="36">Aether</text>
    <text x="720" y="340" fill="#1C2A22" font-family="Georgia, serif" font-size="32">Serum</text>
  `),
  'northline-coffee': svg(1200, 1500, `
    <rect width="1200" height="1500" fill="#C45C32"/>
    <rect x="250" y="220" width="700" height="1040" rx="28" fill="#F3E6D4"/>
    <rect x="250" y="220" width="700" height="180" fill="#2A211C"/>
    <rect x="250" y="980" width="700" height="80" fill="#E0B15A"/>
    <text x="300" y="330" fill="#F3E6D4" font-family="Arial, sans-serif" font-size="42" letter-spacing="8">NORTHLINE</text>
    <text x="310" y="620" fill="#2A211C" font-family="Georgia, serif" font-size="78">Ethiopia</text>
    <text x="310" y="700" fill="#C45C32" font-family="Arial, sans-serif" font-size="32" letter-spacing="4">YIRGACHEFFE</text>
    <text x="310" y="1160" fill="#2A211C" font-family="Arial, sans-serif" font-size="28">SINGLE ORIGIN · 250G</text>
  `),
  'northline-coffee-2': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#2A211C"/>
    <rect x="140" y="180" width="380" height="740" rx="20" fill="#C45C32"/>
    <rect x="610" y="180" width="380" height="740" rx="20" fill="#E0B15A"/>
    <rect x="1080" y="180" width="380" height="740" rx="20" fill="#F3E6D4"/>
    <text x="180" y="280" fill="#F3E6D4" font-family="Arial, sans-serif" font-size="28" letter-spacing="4">NORTHLINE</text>
    <text x="650" y="280" fill="#2A211C" font-family="Arial, sans-serif" font-size="28" letter-spacing="4">NORTHLINE</text>
    <text x="1120" y="280" fill="#2A211C" font-family="Arial, sans-serif" font-size="28" letter-spacing="4">NORTHLINE</text>
  `),
  'northline-coffee-3': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#F3E6D4"/>
    <circle cx="800" cy="520" r="260" fill="#C45C32"/>
    <circle cx="800" cy="520" r="150" fill="#2A211C"/>
    <text x="140" y="160" fill="#2A211C" font-family="Georgia, serif" font-size="72">Roast marks</text>
    <text x="700" y="540" fill="#F3E6D4" font-family="Arial, sans-serif" font-size="42">NL</text>
  `),
  'monograph-12': svg(1200, 1500, `
    <rect width="1200" height="1500" fill="#F4F1EA"/>
    <rect x="0" y="0" width="28" height="1500" fill="#C23B2E"/>
    <text x="110" y="220" fill="#1A1A1A" font-family="Georgia, serif" font-size="36" letter-spacing="8">MONOGRAPH</text>
    <text x="110" y="420" fill="#1A1A1A" font-family="Georgia, serif" font-size="140">No. 12</text>
    <rect x="110" y="520" width="980" height="620" fill="#1A1A1A"/>
    <rect x="180" y="600" width="420" height="460" fill="#D9D3C7"/>
    <rect x="660" y="680" width="340" height="18" fill="#C23B2E"/>
    <text x="110" y="1320" fill="#1A1A1A" font-family="Arial, sans-serif" font-size="28" letter-spacing="4">ARCHITECTURE · ADAPTIVE REUSE</text>
  `),
  'monograph-12-2': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#1A1A1A"/>
    <rect x="120" y="120" width="620" height="860" fill="#F4F1EA"/>
    <rect x="860" y="120" width="620" height="860" fill="#F4F1EA"/>
    <rect x="180" y="200" width="500" height="360" fill="#C23B2E"/>
    <rect x="920" y="220" width="500" height="16" fill="#1A1A1A"/>
    <rect x="920" y="270" width="420" height="16" fill="#1A1A1A"/>
    <rect x="920" y="320" width="460" height="16" fill="#1A1A1A"/>
    <rect x="920" y="420" width="500" height="420" fill="#D9D3C7"/>
  `),
  'monograph-12-3': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#F4F1EA"/>
    <text x="120" y="220" fill="#C23B2E" font-family="Arial, sans-serif" font-size="28" letter-spacing="6">CONTENTS</text>
    <text x="120" y="360" fill="#1A1A1A" font-family="Georgia, serif" font-size="64">01  Courtyard House</text>
    <text x="120" y="470" fill="#1A1A1A" font-family="Georgia, serif" font-size="64">02  Mill Conversion</text>
    <text x="120" y="580" fill="#1A1A1A" font-family="Georgia, serif" font-size="64">03  Civic Archive</text>
    <rect x="120" y="680" width="240" height="8" fill="#C23B2E"/>
  `),
  'lumen-festival': svg(1200, 1500, `
    <rect width="1200" height="1500" fill="#140E22"/>
    <circle cx="300" cy="420" r="180" fill="#8B7CFF" opacity="0.9"/>
    <circle cx="860" cy="620" r="240" fill="#C8F542" opacity="0.85"/>
    <circle cx="520" cy="980" r="160" fill="#FF6B9A" opacity="0.8"/>
    <text x="90" y="180" fill="#F4F4F6" font-family="Arial, sans-serif" font-size="32" letter-spacing="10">LUMEN FESTIVAL</text>
    <text x="90" y="1320" fill="#F4F4F6" font-family="Arial, sans-serif" font-size="84" font-weight="700">NIGHT</text>
    <text x="90" y="1410" fill="#C8F542" font-family="Arial, sans-serif" font-size="84" font-weight="700">LIGHTS</text>
  `),
  'lumen-festival-2': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#8B7CFF"/>
    <rect x="100" y="100" width="1400" height="900" fill="#140E22"/>
    <text x="180" y="320" fill="#C8F542" font-family="Arial, sans-serif" font-size="120" font-weight="700">21—23</text>
    <text x="180" y="460" fill="#F4F4F6" font-family="Arial, sans-serif" font-size="72">MARCH</text>
    <text x="180" y="860" fill="#F4F4F6" font-family="Arial, sans-serif" font-size="36" letter-spacing="6">RIVERFRONT GROUNDS</text>
  `),
  'lumen-festival-3': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#C8F542"/>
    <text x="120" y="280" fill="#140E22" font-family="Arial, sans-serif" font-size="140" font-weight="700">LINEUP</text>
    <text x="120" y="460" fill="#140E22" font-family="Arial, sans-serif" font-size="48">Mira Sol · North Room · Kite Choir</text>
    <text x="120" y="540" fill="#140E22" font-family="Arial, sans-serif" font-size="48">Afterimage · Lumen Ensemble</text>
  `),
  'kite-studio': svg(1200, 1500, `
    <rect width="1200" height="1500" fill="#D7DCE3"/>
    <rect x="70" y="70" width="1060" height="1360" fill="#F7F8FA"/>
    <rect x="70" y="70" width="1060" height="90" fill="#12151A"/>
    <circle cx="120" cy="115" r="10" fill="#C8F542"/>
    <text x="150" y="126" fill="#F4F4F6" font-family="Arial, sans-serif" font-size="24">KITE STUDIO</text>
    <text x="130" y="320" fill="#12151A" font-family="Arial, sans-serif" font-size="78" font-weight="700">Selected</text>
    <text x="130" y="410" fill="#12151A" font-family="Arial, sans-serif" font-size="78" font-weight="700">work, 2025</text>
    <rect x="130" y="500" width="440" height="360" fill="#12151A"/>
    <rect x="610" y="500" width="420" height="170" fill="#C8F542"/>
    <rect x="610" y="690" width="420" height="170" fill="#8B7CFF"/>
    <rect x="130" y="900" width="900" height="18" fill="#12151A"/>
    <rect x="130" y="950" width="700" height="18" fill="#9AA3AF"/>
  `),
  'kite-studio-2': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#12151A"/>
    <rect x="80" y="80" width="700" height="940" fill="#D7DCE3"/>
    <rect x="840" y="80" width="680" height="450" fill="#C8F542"/>
    <rect x="840" y="570" width="680" height="450" fill="#F7F8FA"/>
    <text x="140" y="220" fill="#12151A" font-family="Arial, sans-serif" font-size="56">Index</text>
  `),
  'kite-studio-3': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#F7F8FA"/>
    <rect x="0" y="0" width="1600" height="80" fill="#12151A"/>
    <text x="80" y="240" fill="#12151A" font-family="Arial, sans-serif" font-size="84" font-weight="700">Make the system</text>
    <text x="80" y="340" fill="#12151A" font-family="Arial, sans-serif" font-size="84" font-weight="700">visible.</text>
    <rect x="80" y="460" width="220" height="64" fill="#C8F542"/>
  `),
  'saffron-stem': svg(1200, 1500, `
    <rect width="1200" height="1500" fill="#E7A23A"/>
    <rect x="90" y="90" width="1020" height="1320" fill="none" stroke="#1C140E" stroke-width="3"/>
    <path d="M600 420 C520 560, 520 760, 600 980 C680 760, 680 560, 600 420Z" fill="#1C140E"/>
    <path d="M600 560 C480 620, 430 760, 470 900" stroke="#1C140E" stroke-width="8"/>
    <path d="M600 560 C720 620, 770 760, 730 900" stroke="#1C140E" stroke-width="8"/>
    <text x="150" y="220" fill="#1C140E" font-family="Georgia, serif" font-size="64">Saffron</text>
    <text x="150" y="300" fill="#1C140E" font-family="Georgia, serif" font-size="64">&amp; Stem</text>
    <text x="150" y="1320" fill="#1C140E" font-family="Arial, sans-serif" font-size="26" letter-spacing="5">EVENING DINING</text>
  `),
  'saffron-stem-2': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#1C140E"/>
    <rect x="180" y="140" width="1240" height="820" fill="#F6E7C8"/>
    <text x="260" y="280" fill="#1C140E" font-family="Georgia, serif" font-size="56">Menu</text>
    <text x="260" y="420" fill="#1C140E" font-family="Georgia, serif" font-size="36">Charred leek, saffron butter</text>
    <text x="260" y="490" fill="#1C140E" font-family="Georgia, serif" font-size="36">Stem salad, citrus oil</text>
    <text x="260" y="560" fill="#1C140E" font-family="Georgia, serif" font-size="36">Clay oven flatbread</text>
  `),
  'mira-ceramics': svg(1200, 1500, `
    <rect width="1200" height="1500" fill="#CDB7A3"/>
    <rect x="220" y="260" width="760" height="980" fill="#F4EFE8"/>
    <rect x="220" y="260" width="760" height="140" fill="#8C6A55"/>
    <circle cx="600" cy="760" r="180" fill="#CDB7A3"/>
    <circle cx="600" cy="760" r="90" fill="#F4EFE8"/>
    <text x="270" y="350" fill="#F4EFE8" font-family="Georgia, serif" font-size="42">MIRA</text>
    <text x="300" y="1180" fill="#8C6A55" font-family="Arial, sans-serif" font-size="28" letter-spacing="4">HAND THROWN</text>
  `),
  'mira-ceramics-2': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#F4EFE8"/>
    <rect x="160" y="180" width="560" height="740" fill="#CDB7A3"/>
    <rect x="860" y="180" width="560" height="740" fill="#8C6A55"/>
    <circle cx="440" cy="520" r="140" fill="#F4EFE8"/>
    <circle cx="1140" cy="520" r="140" fill="#CDB7A3"/>
  `),
  'field-notes': svg(1200, 1500, `
    <rect width="1200" height="1500" fill="#3F4A32"/>
    <rect x="80" y="80" width="1040" height="1340" fill="none" stroke="#E7E1CF" stroke-width="2"/>
    <text x="140" y="220" fill="#E7E1CF" font-family="Arial, sans-serif" font-size="28" letter-spacing="8">FIELD NOTES</text>
    <text x="140" y="360" fill="#E7E1CF" font-family="Georgia, serif" font-size="92">Quarterly</text>
    <path d="M140 520 H1060" stroke="#E7E1CF" stroke-width="2"/>
    <path d="M180 700 C320 620, 480 780, 640 700 C800 620, 940 760, 1040 700" stroke="#C8F542" stroke-width="4"/>
    <text x="140" y="1320" fill="#E7E1CF" font-family="Arial, sans-serif" font-size="26" letter-spacing="4">ISSUE 07 · COASTAL ROUTES</text>
  `),
  'field-notes-2': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#E7E1CF"/>
    <rect x="100" y="100" width="680" height="900" fill="#3F4A32"/>
    <rect x="860" y="140" width="620" height="18" fill="#3F4A32"/>
    <rect x="860" y="190" width="540" height="18" fill="#3F4A32"/>
    <rect x="860" y="240" width="580" height="18" fill="#3F4A32"/>
    <rect x="860" y="340" width="620" height="520" fill="#C9C2AE"/>
  `),
  'pulse-athletics': svg(1200, 1500, `
    <rect width="1200" height="1500" fill="#111214"/>
    <rect x="0" y="180" width="1200" height="70" fill="#C8F542"/>
    <rect x="0" y="1240" width="1200" height="70" fill="#C8F542"/>
    <text x="80" y="420" fill="#F4F4F6" font-family="Arial, sans-serif" font-size="110" font-weight="700">PULSE</text>
    <text x="80" y="540" fill="#C8F542" font-family="Arial, sans-serif" font-size="110" font-weight="700">MOVE</text>
    <text x="80" y="700" fill="#9CA3AF" font-family="Arial, sans-serif" font-size="32" letter-spacing="4">SPRING CAMPAIGN</text>
    <circle cx="900" cy="900" r="160" fill="#C8F542"/>
  `),
  'pulse-athletics-2': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#C8F542"/>
    <text x="100" y="280" fill="#111214" font-family="Arial, sans-serif" font-size="120" font-weight="700">TRAIN</text>
    <text x="100" y="430" fill="#111214" font-family="Arial, sans-serif" font-size="120" font-weight="700">LOUDER</text>
    <rect x="100" y="560" width="280" height="18" fill="#111214"/>
  `),
  'harbor-bank': svg(1200, 1500, `
    <rect width="1200" height="1500" fill="#0E1A2B"/>
    <rect x="90" y="140" width="1020" height="1220" rx="36" fill="#13263D"/>
    <text x="150" y="280" fill="#7ED7E8" font-family="Arial, sans-serif" font-size="28" letter-spacing="6">HARBOR</text>
    <text x="150" y="420" fill="#F4F4F6" font-family="Arial, sans-serif" font-size="72">Good morning,</text>
    <text x="150" y="510" fill="#F4F4F6" font-family="Arial, sans-serif" font-size="72">Anika</text>
    <rect x="150" y="620" width="900" height="220" rx="24" fill="#0E1A2B"/>
    <text x="190" y="720" fill="#9CA3AF" font-family="Arial, sans-serif" font-size="28">Available balance</text>
    <text x="190" y="790" fill="#F4F4F6" font-family="Arial, sans-serif" font-size="56">₹ 2,48,200</text>
    <rect x="150" y="900" width="420" height="140" rx="20" fill="#7ED7E8"/>
    <rect x="610" y="900" width="440" height="140" rx="20" fill="#1D3A58"/>
  `),
  'harbor-bank-2': svg(1600, 1100, `
    <rect width="1600" height="1100" fill="#13263D"/>
    <rect x="120" y="140" width="640" height="820" rx="28" fill="#0E1A2B"/>
    <rect x="840" y="140" width="640" height="380" rx="28" fill="#7ED7E8"/>
    <rect x="840" y="560" width="640" height="400" rx="28" fill="#1D3A58"/>
    <text x="180" y="260" fill="#F4F4F6" font-family="Arial, sans-serif" font-size="42">Transfers</text>
  `),
};

for (const [name, content] of Object.entries(covers)) {
  writeFileSync(join(projectDir, `${name}.svg`), content);
}

writeFileSync(
  join(root, 'public/images/profile.svg'),
  svg(1000, 1250, `
    <rect width="1000" height="1250" fill="#16161B"/>
    <circle cx="500" cy="430" r="210" fill="#2A2A32"/>
    <ellipse cx="500" cy="980" rx="300" ry="250" fill="#2A2A32"/>
    <circle cx="500" cy="430" r="150" fill="#C8F542" opacity="0.18"/>
    <text x="500" y="470" text-anchor="middle" fill="#F4F4F6" font-family="Georgia, serif" font-size="120">SM</text>
    <text x="500" y="1180" text-anchor="middle" fill="#9CA3AF" font-family="Arial, sans-serif" font-size="28" letter-spacing="6">SALONI MUTTHA</text>
  `),
);

writeFileSync(
  join(root, 'public/images/placeholder.svg'),
  svg(1200, 1500, `
    <rect width="1200" height="1500" fill="#121216"/>
    <text x="600" y="760" text-anchor="middle" fill="#9CA3AF" font-family="Arial, sans-serif" font-size="36">Image forthcoming</text>
  `),
);

writeFileSync(
  join(root, 'public/favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0A0A0C"/>
  <text x="32" y="42" text-anchor="middle" fill="#C8F542" font-family="Georgia, serif" font-size="28">SM</text>
</svg>
`,
);

const stream = `BT
/F1 24 Tf
72 700 Td
(Saloni Muttha) Tj
0 -40 Td
/F1 14 Tf
(Senior Graphic Designer) Tj
0 -28 Td
(Brand identity, packaging, and editorial design.) Tj
ET
`;
const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
  `<< /Length ${stream.length} >>\nstream\n${stream}endstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
];
let body = '%PDF-1.4\n';
const offsets = [0];
objects.forEach((object, index) => {
  offsets.push(body.length);
  body += `${index + 1} 0 obj ${object} endobj\n`;
});
const xref = body.length;
body += `xref\n0 ${objects.length + 1}\n`;
body += '0000000000 65535 f \n';
for (let i = 1; i < offsets.length; i += 1) {
  body += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
}
body += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
writeFileSync(join(root, 'public/saloni-muttha-resume.pdf'), body);
console.log('Generated placeholder assets');
