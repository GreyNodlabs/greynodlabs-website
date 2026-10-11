/**
 * Generates derived brand assets from the genuine GreyNod Labs logo files.
 *
 *   npm run assets
 *
 * Outputs (all committed to the repo so the build never depends on this script):
 *   public/images/og/greynodlabs-default.png   1200x630 default share image
 *   public/images/projects/*.webp              branded project cover cards (NOT screenshots)
 *   public/images/articles/*.webp              branded article covers
 *   public/mascot/greynod-{directions,reactions}.webp   page-mascot sprite sheets
 *   src/app/icon.png, src/app/apple-icon.png   app icons
 *
 * Project and article covers are abstract placeholders. Replace them with real
 * screenshots / photography (same filenames or update the content files).
 */
import sharp from 'sharp';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const p = (...s) => path.join(root, ...s);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const INK = '#0C0D14';
const VIOLET = '#7F65FF';
const FONT = "Inter, 'Helvetica Neue', Arial, sans-serif";

const mark = await readFile(p('public/brand/greynod-mark.png'));
const lockup = await readFile(p('public/brand/greynod-logo.png'));

async function resizedPng(buf, width) {
  return sharp(buf).resize({ width }).png().toBuffer();
}

/* ------------------------------------------------------------------ */
/* Default Open Graph image                                            */
/* ------------------------------------------------------------------ */
async function ogDefault() {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g1" cx="78%" cy="40%" r="55%">
      <stop offset="0" stop-color="${VIOLET}" stop-opacity=".42"/>
      <stop offset="1" stop-color="${VIOLET}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0C0D14"/>
      <stop offset="1" stop-color="#15122b"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity=".035"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <text x="72" y="268" font-family="${FONT}" font-weight="800" font-size="68" fill="#fff" letter-spacing="-2">SECURE TODAY.</text>
  <text x="72" y="352" font-family="${FONT}" font-weight="800" font-size="68" fill="#9b86ff" letter-spacing="-2">PROTECT TOMORROW.</text>
  <text x="74" y="418" font-family="${FONT}" font-weight="500" font-size="30" fill="#b9bacb">Cybersecurity, VAPT and web development</text>
  <rect x="72" y="540" width="3" height="34" fill="${VIOLET}"/>
  <text x="92" y="565" font-family="${FONT}" font-weight="600" font-size="26" fill="#e7e8f2">greynodlabs.com</text>
  <text x="1128" y="565" text-anchor="end" font-family="${FONT}" font-weight="600" font-size="22" fill="#8f90a6" letter-spacing="2">SECURE • ASSESS • ADVANCE</text>
</svg>`;
  const lock = await resizedPng(lockup, 250);
  const m = await resizedPng(mark, 290);
  await sharp(Buffer.from(svg))
    .composite([
      { input: lock, left: 66, top: 62 },
      { input: m, left: 840, top: 120 },
    ])
    .png({ compressionLevel: 9 })
    .toFile(p('public/images/og/greynodlabs-default.png'));
}

/* ------------------------------------------------------------------ */
/* App icons                                                           */
/* ------------------------------------------------------------------ */
async function icons() {
  const make = async (size, radius, out) => {
    const m = await resizedPng(mark, Math.round(size * 0.62));
    const meta = await sharp(m).metadata();
    const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${INK}"/></svg>`;
    await sharp(Buffer.from(bg))
      .composite([
        {
          input: m,
          left: Math.round((size - meta.width) / 2),
          top: Math.round((size - meta.height) / 2),
        },
      ])
      .png()
      .toFile(out);
  };
  await make(512, 112, p('src/app/icon.png'));
  await make(180, 0, p('src/app/apple-icon.png'));
}

/* ------------------------------------------------------------------ */
/* Project cover cards (branded, not screenshots)                      */
/* ------------------------------------------------------------------ */
const projects = [
  { file: 'herbalever', title: 'Herbalever', tag: 'SHOPIFY \u00b7 E-COMMERCE', hue: '#5f8cff' },
  { file: 'aura-manjus', title: 'Aura Manjus', tag: 'SHOPIFY \u00b7 E-COMMERCE', hue: '#5f8cff' },
  { file: 'thathva', title: 'Thathva', tag: 'SHOPIFY \u00b7 E-COMMERCE', hue: '#5f8cff' },
  { file: 'sugoi-merch', title: 'Sugoi Merch', tag: 'SHOPIFY \u00b7 E-COMMERCE', hue: '#5f8cff' },
  { file: 'essal-group-uae', title: 'Essal Group UAE', tag: 'WOOCOMMERCE \u00b7 E-COMMERCE', hue: '#a46bff' },
  { file: 'essal-uae', title: 'Essal UAE', tag: 'WOOCOMMERCE \u00b7 E-COMMERCE', hue: '#a46bff' },
  { file: 'mr-analyst', title: 'MR Analyst', tag: 'CUSTOM DEVELOPMENT', hue: '#7F65FF' },
  { file: 'indian-dropshipings', title: 'Indian Dropshipings', tag: 'CUSTOM DEVELOPMENT', hue: '#7F65FF' },
  { file: 'manchester-auto-cars', title: 'Manchester Auto Cars', tag: 'CUSTOM DEVELOPMENT', hue: '#7F65FF' },
  { file: 'godfathers-autoworks', title: "Godfather's Autoworks", tag: 'CUSTOM DEVELOPMENT', hue: '#7F65FF' },
  { file: 'balussery-town-lions-club', title: 'Balussery Town Lions Club', tag: 'COMMUNITY WEBSITE', hue: '#4fd1c5' },
];

async function projectCovers() {
  const m64 = (await resizedPng(mark, 330)).toString('base64');
  for (const pr of projects) {
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d0e17"/><stop offset="1" stop-color="#17142f"/></linearGradient>
    <radialGradient id="glow" cx="82%" cy="22%" r="60%"><stop offset="0" stop-color="${pr.hue}" stop-opacity=".45"/><stop offset="1" stop-color="${pr.hue}" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity=".04"/></pattern>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/><rect width="1200" height="750" fill="url(#grid)"/><rect width="1200" height="750" fill="url(#glow)"/>
  <rect x="72" y="72" rx="20" ry="20" width="${pr.tag.length * 15 + 44}" height="42" fill="#ffffff" fill-opacity=".07" stroke="#ffffff" stroke-opacity=".14"/>
  <text x="94" y="99" font-family="${FONT}" font-weight="700" font-size="18" letter-spacing="3" fill="#cfc6ff">${esc(pr.tag)}</text>
  <text x="72" y="672" font-family="${FONT}" font-weight="600" font-size="26" letter-spacing="2" fill="#9a9bb0">GREYNOD LABS</text>
  <image x="380" y="150" width="440" height="476" opacity=".34" href="data:image/png;base64,${m64}"/>
</svg>`;
    await sharp(Buffer.from(svg))
      .webp({ quality: 86 })
      .toFile(p('public/images/projects', `${pr.file}.webp`));
  }
}

/* ------------------------------------------------------------------ */
/* Article covers                                                      */
/* ------------------------------------------------------------------ */
const motifs = {
  vulnerabilities: `
    <g transform="translate(760 140)" stroke="#b9a8ff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M90 60 L20 150 L90 240"/><path d="M230 60 L300 150 L230 240"/><path d="M190 30 L130 270" stroke="${VIOLET}"/>
      <circle cx="160" cy="330" r="26" fill="${VIOLET}" stroke="none" opacity=".9"/>
    </g>`,
  pentest: `
    <g transform="translate(880 300)" fill="none" stroke="#b9a8ff" stroke-width="3" opacity=".9">
      <circle r="60"/><circle r="120"/><circle r="180"/><path d="M-200 0H200M0 -200V200" stroke-opacity=".4"/>
      <circle cx="70" cy="-90" r="12" fill="${VIOLET}" stroke="none"/><circle cx="-110" cy="50" r="9" fill="${VIOLET}" stroke="none" opacity=".7"/>
      <path d="M0 0L150 -110" stroke="${VIOLET}" stroke-width="5"/>
    </g>`,
  frameworks: `
    <g transform="translate(720 120)" fill="none" stroke="#b9a8ff" stroke-width="6" stroke-linejoin="round">
      <rect width="360" height="270" rx="22"/><path d="M0 56H360"/><circle cx="30" cy="28" r="7" fill="#b9a8ff" stroke="none"/><circle cx="56" cy="28" r="7" fill="#b9a8ff" stroke="none" opacity=".6"/>
      <rect x="32" y="92" width="130" height="24" rx="8" fill="${VIOLET}" stroke="none"/><rect x="32" y="136" width="296" height="14" rx="7" fill="#b9a8ff" stroke="none" opacity=".35"/><rect x="32" y="166" width="250" height="14" rx="7" fill="#b9a8ff" stroke="none" opacity=".35"/><rect x="32" y="196" width="210" height="14" rx="7" fill="#b9a8ff" stroke="none" opacity=".35"/>
    </g>`,
};
const articles = [
  { file: 'common-web-vulnerabilities', motif: 'vulnerabilities', tag: 'CYBERSECURITY' },
  { file: 'beginners-guide-penetration-testing', motif: 'pentest', tag: 'CYBERSECURITY' },
  { file: 'choosing-shopify-woocommerce-or-custom', motif: 'frameworks', tag: 'WEB DEVELOPMENT' },
];
async function articleCovers() {
  for (const a of articles) {
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d0e17"/><stop offset="1" stop-color="#1c1640"/></linearGradient>
    <radialGradient id="glow" cx="75%" cy="45%" r="55%"><stop offset="0" stop-color="${VIOLET}" stop-opacity=".4"/><stop offset="1" stop-color="${VIOLET}" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity=".04"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/><rect width="1200" height="630" fill="url(#grid)"/><rect width="1200" height="630" fill="url(#glow)"/>
  <text x="72" y="96" font-family="${FONT}" font-weight="700" font-size="20" letter-spacing="4" fill="#cfc6ff">${esc(a.tag)}</text>
  ${motifs[a.motif]}
</svg>`;
    await sharp(Buffer.from(svg)).webp({ quality: 86 }).toFile(p('public/images/articles', `${a.file}.webp`));
  }
}

/* ------------------------------------------------------------------ */
/* Mascot sprite sheets for `page-mascot`                              */
/* An original GreyNod robot. Two 3x3 sheets of 512px cells.           */
/* directions order: up-left, up, up-right, left, center, right,       */
/*                   down-left, down, down-right                       */
/* reactions order:  blink, heart, sparkle, surprised, wink, bashful,  */
/*                   sleepy, dizzy, delighted                          */
/* ------------------------------------------------------------------ */
const CELL = 512;
const defs = `
  <radialGradient id="shell" cx="35%" cy="28%" r="85%"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e4e6f3"/><stop offset="1" stop-color="#b9bdd6"/></radialGradient>
  <linearGradient id="visor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1b38"/><stop offset="1" stop-color="#0a0a14"/></linearGradient>
  <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <filter id="glow" filterUnits="userSpaceOnUse" x="0" y="0" width="512" height="512"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;

const EYE = '#a48fff';
const eyeNormal = (cx, cy, ox, oy) =>
  `<g filter="url(#glow)"><ellipse cx="${cx + ox}" cy="${cy + oy}" rx="19" ry="27" fill="${EYE}"/></g><circle cx="${cx + ox - 6}" cy="${cy + oy - 10}" r="6" fill="#fff" opacity=".9"/>`;
const arcUp = (cx, cy) =>
  `<path d="M${cx - 21} ${cy + 8} q21 -28 42 0" fill="none" stroke="${EYE}" stroke-width="10" stroke-linecap="round" filter="url(#glow)"/>`;
const arcDown = (cx, cy) =>
  `<path d="M${cx - 21} ${cy - 2} q21 18 42 0" fill="none" stroke="${EYE}" stroke-width="10" stroke-linecap="round" filter="url(#glow)"/>`;
const flat = (cx, cy) =>
  `<path d="M${cx - 21} ${cy} h42" stroke="${EYE}" stroke-width="10" stroke-linecap="round" filter="url(#glow)"/>`;
const heart = (cx, cy) =>
  `<path transform="translate(${cx} ${cy + 4}) scale(1.05)" d="M0 24 C-40 -2 -26 -34 -8 -30 C-3 -29 0 -24 0 -20 C0 -24 3 -29 8 -30 C26 -34 40 -2 0 24 Z" fill="#ff8fd2" filter="url(#glow)"/>`;
const star = (cx, cy) =>
  `<path transform="translate(${cx} ${cy})" d="M0 -32 L8 -8 L32 0 L8 8 L0 32 L-8 8 L-32 0 L-8 -8 Z" fill="#d9ceff" filter="url(#glow)"/>`;
const ring = (cx, cy) =>
  `<circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="${EYE}" stroke-width="9" filter="url(#glow)"/><circle cx="${cx}" cy="${cy}" r="9" fill="#fff" opacity=".9"/>`;
const swirl = (cx, cy) =>
  `<g fill="none" stroke="${EYE}" stroke-width="7" stroke-linecap="round" filter="url(#glow)"><circle cx="${cx}" cy="${cy}" r="22" stroke-dasharray="110 40"/><circle cx="${cx}" cy="${cy}" r="10" stroke-dasharray="40 30"/></g>`;

function character({ dx = 0, dy = 0, eyes = 'normal', extra = '' }) {
  const tilt = dx * 4;
  const hx = dx * 8;
  const hy = dy * 6;
  const vx = dx * 14;
  const vy = dy * 10;
  const ex = dx * 8;
  const ey = dy * 6;
  const L = [212, 207];
  const R = [300, 207];
  let eyeSvg = '';
  let mouth = '';
  switch (eyes) {
    case 'normal': eyeSvg = eyeNormal(...L, ex, ey) + eyeNormal(...R, ex, ey); break;
    case 'blink': eyeSvg = flat(L[0], L[1] + 4) + flat(R[0], R[1] + 4); break;
    case 'heart': eyeSvg = heart(...L) + heart(...R); break;
    case 'sparkle': eyeSvg = star(...L) + star(...R); break;
    case 'surprised': eyeSvg = ring(...L) + ring(...R); mouth = `<ellipse cx="256" cy="262" rx="9" ry="12" fill="none" stroke="${EYE}" stroke-width="6"/>`; break;
    case 'wink': eyeSvg = eyeNormal(...L, 0, 0) + arcUp(R[0], R[1]); break;
    case 'bashful': eyeSvg = arcUp(...L) + arcUp(...R) + `<ellipse cx="170" cy="250" rx="22" ry="12" fill="#ff8fd2" opacity=".55"/><ellipse cx="342" cy="250" rx="22" ry="12" fill="#ff8fd2" opacity=".55"/>`; break;
    case 'sleepy': eyeSvg = arcDown(L[0], L[1] + 6) + arcDown(R[0], R[1] + 6); break;
    case 'dizzy': eyeSvg = swirl(...L) + swirl(...R); break;
    case 'delighted': eyeSvg = arcUp(...L) + arcUp(...R); mouth = `<path d="M232 252 q24 30 48 0 z" fill="${EYE}" filter="url(#glow)"/>`; break;
  }
  return `
  <ellipse cx="256" cy="490" rx="96" ry="12" fill="#000" opacity=".35"/>
  <g>
    <ellipse cx="176" cy="414" rx="24" ry="38" fill="url(#shell)" transform="rotate(18 176 414)"/>
    <ellipse cx="336" cy="414" rx="24" ry="38" fill="url(#shell)" transform="rotate(-18 336 414)"/>
    <rect x="194" y="350" width="124" height="120" rx="52" fill="url(#shell)"/>
    <circle cx="256" cy="408" r="13" fill="${VIOLET}" filter="url(#glow)"/>
  </g>
  <g transform="translate(${hx} ${hy}) rotate(${tilt} 256 210)">
    <line x1="256" y1="84" x2="306" y2="38" stroke="${VIOLET}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="310" cy="34" r="15" fill="${VIOLET}" filter="url(#glow)"/>
    <rect x="64" y="186" width="44" height="70" rx="20" fill="#6a55d6"/>
    <rect x="404" y="186" width="44" height="70" rx="20" fill="#6a55d6"/>
    <rect x="88" y="80" width="336" height="272" rx="132" fill="url(#shell)"/>
    <g transform="translate(${vx} ${vy})">
      <rect x="124" y="124" width="264" height="172" rx="78" fill="url(#visor)" stroke="${VIOLET}" stroke-opacity=".55" stroke-width="3"/>
      <path d="M150 150 q106 -40 212 0 q-40 36 -212 0 z" fill="url(#gloss)"/>
      ${eyeSvg}${mouth}${extra}
    </g>
  </g>`;
}

function sheet(cells) {
  const body = cells
    .map((c, i) => `<g transform="translate(${(i % 3) * CELL} ${Math.floor(i / 3) * CELL})">${character(c)}</g>`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CELL * 3}" height="${CELL * 3}" viewBox="0 0 ${CELL * 3} ${CELL * 3}"><defs>${defs}</defs>${body}</svg>`;
}

async function mascot() {
  const dirs = [];
  for (let r = -1; r <= 1; r++) for (let c = -1; c <= 1; c++) dirs.push({ dx: c, dy: r });
  const reacts = ['blink', 'heart', 'sparkle', 'surprised', 'wink', 'bashful', 'sleepy', 'dizzy', 'delighted'].map((eyes) => ({
    eyes,
    extra: eyes === 'sleepy' ? `<text x="352" y="150" font-family="${FONT}" font-weight="800" font-size="40" fill="#d9ceff">z</text>` : '',
  }));
  const render = (svg, out) => sharp(Buffer.from(svg)).webp({ quality: 88, alphaQuality: 100 }).toFile(out);
  await render(sheet(dirs), p('public/mascot/greynod-directions.webp'));
  await render(sheet(reacts), p('public/mascot/greynod-reactions.webp'));
}

for (const d of ['public/images/og', 'public/images/projects', 'public/images/articles', 'public/mascot']) {
  await mkdir(p(d), { recursive: true });
}
// ONLY=covers regenerates just the project and article covers.
await Promise.all(process.env.ONLY === 'covers' ? [projectCovers(), articleCovers()] : [ogDefault(), icons(), projectCovers(), articleCovers(), mascot()]);
console.log('Brand assets generated.');
