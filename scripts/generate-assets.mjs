/**
 * Builds the Varodatic brand files, the share image and the drawn figures.
 *
 *   npm run assets
 *
 * Mark: an amber-to-ember rounded square holding a bold ink "V" with a broken
 * right arm, plus a teal "on air" dot. Photos come from the owner's image pool
 * (design library) and are cropped and renamed for this brand.
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = {
  amber: '#f5a524', amberLite: '#ffd36b', ember: '#ff6a2b', teal: '#37d3c1', ink: '#17110a',
  night: '#0b0d12', panel: '#131720', panel2: '#1d2330', line: '#2a303d', text: '#f5f2ea', text2: '#c9c5bb',
};
const FONT = 'Segoe UI, Arial, sans-serif';
const POOL = 'D:/IPTV branded/design-library/televo-globale/images';

/* ---------- Mark (64x64) ---------- */
const markInner = (id = 'vm') => `
  <defs>
    <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.amberLite}"/><stop offset="0.45" stop-color="${C.amber}"/><stop offset="1" stop-color="${C.ember}"/></linearGradient>
  </defs>
  <rect width="64" height="64" rx="15" fill="url(#${id}g)"/>
  <path d="M15 17 L29.5 47 L36 33.5" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M40.5 24 L49 17" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
  <circle cx="50" cy="47" r="5.5" fill="${C.ink}"/><circle cx="50" cy="47" r="2.8" fill="${C.teal}"/>`;

const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner()}</svg>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="250" height="64" viewBox="0 0 250 64">
  <g>${markInner('lg')}</g>
  <text x="76" y="43" font-family="${FONT}" font-size="31" font-weight="800" letter-spacing="-0.3" fill="${C.text}">Varo<tspan fill="${C.amber}">datic</tspan></text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const label = (x, y, text, size = 26, fill = C.text, weight = 700, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${text}</text>`;

const tag = (x, y, w, h, text, size = 22, fill = C.amber, color = C.ink) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}"/>${label(x + w / 2, y + h / 2 + size * 0.36, text, size, color, 800, 'middle')}`;

const night = (w, h) => `
  <defs>
    <linearGradient id="amb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.amberLite}"/><stop offset="0.45" stop-color="${C.amber}"/><stop offset="1" stop-color="${C.ember}"/></linearGradient>
    <radialGradient id="glowA" cx="0.12" cy="0" r="0.7"><stop offset="0" stop-color="${C.amber}" stop-opacity="0.28"/><stop offset="1" stop-color="${C.amber}" stop-opacity="0"/></radialGradient>
    <radialGradient id="glowB" cx="1" cy="1" r="0.7"><stop offset="0" stop-color="${C.ember}" stop-opacity="0.22"/><stop offset="1" stop-color="${C.ember}" stop-opacity="0"/></radialGradient>
    <pattern id="hatch" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.2" height="18" fill="${C.amber}" fill-opacity="0.09"/></pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="${C.night}"/>
  <rect width="${w}" height="${h}" fill="url(#glowA)"/>
  <rect width="${w}" height="${h}" fill="url(#glowB)"/>
  <rect x="${w * 0.55}" width="${w * 0.45}" height="${h}" fill="url(#hatch)"/>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  ${night(1200, 630)}
  <g transform="translate(80 64) scale(1.3)">${markInner('og')}</g>
  ${label(184, 122, 'Varo<tspan fill="#f5a524">datic</tspan>', 58, C.text, 800)}
  ${label(80, 258, 'World TV, sport &amp; cinema,', 54, C.text, 800)}
  <text x="80" y="326" font-family="${FONT}" font-size="54" font-weight="800" fill="url(#amb)">streamed in up to 4K.</text>
  ${label(80, 398, '50,000+ live channels · 200,000+ movies &amp; series · EPG', 26, C.text2, 600)}
  ${label(80, 436, 'Spain · Portugal · All of Europe · WhatsApp help 24/7', 26, C.text2, 600)}
  ${tag(80, 472, 250, 58, 'Plans from €35', 26)}
  <g transform="translate(860 210)">
    <rect width="260" height="170" rx="16" fill="${C.panel}" stroke="url(#amb)" stroke-width="5"/>
    ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${18 + c * 78}" y="${18 + r * 46}" width="68" height="36" rx="7" fill="${(r + c) % 3 === 1 ? C.amber : C.panel2}"/>`).join('')).join('')}
  </g>
</svg>`;

/* ---------- Drawn illustrations and blog figures (1200x800) ---------- */
const drawn = {
  'art/varo-reach-map': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${night(1200, 800)}
    <g fill="none" stroke-linecap="round">
      <path d="M230 560 C 380 250 520 230 600 300" stroke="url(#amb)" stroke-width="5" stroke-dasharray="3 15"/>
      <path d="M600 300 C 700 230 840 250 970 560" stroke="url(#amb)" stroke-width="5" stroke-dasharray="3 15"/>
      <path d="M230 560 C 480 420 720 420 970 560" stroke="${C.teal}" stroke-opacity="0.6" stroke-width="4" stroke-dasharray="3 15"/>
    </g>
    ${[[230, 560, 'SPAIN'], [600, 300, 'FRANCE'], [970, 560, 'GERMANY']].map(([x, y, t]) => `
      <circle cx="${x}" cy="${y}" r="34" fill="${C.amber}" fill-opacity="0.18"/><circle cx="${x}" cy="${y}" r="16" fill="${C.amber}"/><circle cx="${x}" cy="${y}" r="6" fill="${C.ink}"/>
      ${tag(x - 95, y + 50, 190, 54, t, 24, C.panel2, C.text)}`).join('')}
    ${label(80, 120, 'Channels from every region, delivered to Spain', 34, C.text, 800)}
    <text x="80" y="164" font-family="${FONT}" font-size="34" font-weight="800" fill="url(#amb)">and the whole of Europe</text>
  </svg>`,
  'blog/varo-spain-cities': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${night(1200, 800)}
    ${label(80, 120, 'IPTV in Spain', 64, C.text, 800)}
    <text x="80" y="186" font-family="${FONT}" font-size="40" font-weight="800" fill="url(#amb)">from Madrid to the coast, in up to 4K</text>
    <g fill="none" stroke-linecap="round" stroke="url(#amb)" stroke-width="4" stroke-dasharray="3 14">
      <path d="M640 470 L880 330"/><path d="M640 470 L840 560"/><path d="M640 470 L520 650"/><path d="M640 470 L600 300"/><path d="M640 470 L700 680"/>
    </g>
    ${[[640, 470, 'Madrid'], [880, 330, 'Barcelona'], [840, 560, 'Valencia'], [520, 650, 'Sevilla'], [600, 300, 'Bilbao'], [700, 680, 'Málaga']].map(([x, y, t], i) => `
      <circle cx="${x}" cy="${y}" r="${i === 0 ? 22 : 14}" fill="${C.amber}" fill-opacity="0.2"/><circle cx="${x}" cy="${y}" r="${i === 0 ? 11 : 7}" fill="${i === 0 ? C.amber : C.teal}"/>
      ${label(x + 22, y + 9, t, i === 0 ? 30 : 25, C.text, 700)}`).join('')}
    ${tag(80, 640, 300, 58, '50,000+ live channels', 24)}
  </svg>`,
  'blog/varo-cost-per-month': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${night(1200, 800)}
    ${label(80, 110, 'Monthly cost of each plan, one screen', 40, C.text, 800)}
    ${label(80, 156, 'Plan price divided by the number of months it covers', 25, C.text2, 500)}
    ${[['3 months · €35', 11.67], ['6 months · €50', 8.33], ['12 months · €65', 5.42]].map(([t, v], i) => `
      ${label(80, 270 + i * 160, t, 30, C.text, 700)}
      <rect x="80" y="${290 + i * 160}" width="${v * 62}" height="54" rx="12" fill="${i === 2 ? 'url(#amb)' : C.line}"/>
      ${label(104 + v * 62, 328 + i * 160, `€${v.toFixed(2)} / month`, 30, i === 2 ? C.amber : C.text, 800)}`).join('')}
  </svg>`,
  'blog/varo-speed-per-screen': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${night(1200, 800)}
    ${label(80, 110, 'Download speed to budget for, per screen', 40, C.text, 800)}
    ${label(80, 156, 'A rule of thumb: the exact need depends on the stream and the app', 25, C.text2, 500)}
    <rect x="80" y="700" width="1040" height="3" fill="${C.line}"/>
    ${[['SD', 3, '~3 Mbps'], ['HD 720p', 6, '~5–8 Mbps'], ['Full HD', 12, '~10–15 Mbps'], ['4K UHD', 25, '25+ Mbps']].map(([t, v, sp], i) => `
      <rect x="${140 + i * 260}" y="${700 - v * 18}" width="170" height="${v * 18}" rx="12" fill="${i === 3 ? 'url(#amb)' : C.panel2}" stroke="${C.line}" stroke-width="2"/>
      ${label(225 + i * 260, 686 - v * 18, sp, 27, i === 3 ? C.amber : C.text, 800, 'middle')}
      ${label(225 + i * 260, 748, t, 28, C.text2, 700, 'middle')}`).join('')}
  </svg>`,
  'blog/varo-plan-ladder': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${night(1200, 800)}
    ${label(80, 110, 'Three plan lengths, one full line-up', 40, C.text, 800)}
    ${[['3 months', '€35', 0], ['6 months', '€50', 1], ['12 months', '€65', 2]].map(([m, pr, i]) => `
      <g transform="translate(${80 + i * 360} ${470 - i * 110})">
        <rect width="320" height="${200 + i * 110}" rx="16" fill="${C.panel}" stroke="${i === 2 ? 'url(#amb)' : C.line}" stroke-width="${i === 2 ? 5 : 2}"/>
        ${label(32, 64, m, 32, C.text2, 700)}
        ${label(32, 140, pr, 60, i === 2 ? C.amber : C.text, 800)}
      </g>`).join('')}
    ${tag(800, 300, 220, 50, 'RECOMMENDED', 21)}
  </svg>`,
};

/* ---------- Photos from the owner's image pool, re-cropped and renamed ---------- */
const photos = [
  ['hero-cinema.jpg', 'art/varo-screening-room'],
  ['channel-cinema-action.jpg', 'art/varo-projector-beam'],
  ['channel-sports-soccer.jpg', 'art/varo-pitch-closeup'],
  ['hero-tv-show.jpg', 'blog/varo-neon-cinema'],
  ['channel-sports-f1.jpg', 'blog/varo-open-road'],
];

await mkdir(out('public', 'brand'), { recursive: true });
await mkdir(out('public', 'og'), { recursive: true });
await mkdir(out('public', 'images', 'art'), { recursive: true });
await mkdir(out('public', 'images', 'blog'), { recursive: true });

await writeFile(out('public', 'brand', 'varodatic-mark.svg'), markSvg());
await writeFile(out('public', 'brand', 'varodatic-logo.svg'), logoSvg);
await writeFile(out('src', 'app', 'icon.svg'), markSvg());

const png = (size) => sharp(Buffer.from(markSvg(size))).resize(size, size).png().toBuffer();
await sharp(await png(180)).toFile(out('src', 'app', 'apple-icon.png'));
await sharp(await png(192)).toFile(out('public', 'brand', 'varodatic-icon-192.png'));
await sharp(await png(512)).toFile(out('public', 'brand', 'varodatic-icon-512.png'));
const ico = pngToIco(await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(size) }))));
await writeFile(out('src', 'app', 'favicon.ico'), ico);
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(out('public', 'og', 'varodatic-og.png'));

for (const [name, svg] of Object.entries(drawn)) {
  await sharp(Buffer.from(svg), { density: 144 }).resize(2400, 1600).webp({ quality: 88 }).toFile(out('public', 'images', `${name}.webp`));
}
for (const [src, name] of photos) {
  await sharp(path.join(POOL, src)).resize(1200, 800, { fit: 'cover', position: 'attention' }).modulate({ saturation: 1.05 }).webp({ quality: 82 }).toFile(out('public', 'images', `${name}.webp`));
}
console.log('Assets written:', Object.keys(drawn).length, 'figures,', photos.length, 'photos + brand files');
