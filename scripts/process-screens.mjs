/**
 * Converts the owner's player screenshots (D:/iptv img/eroup chaneel) into the
 * gallery images in public/images/screens:
 *  - blurs sensitive areas (political news headlines, an on-screen phone number),
 *  - crops the app title bar where the capture includes it (it shows the profile
 *    name and, on one capture, the provider's server address),
 *  - upscales to 1920px wide (lanczos3 + light sharpen) and saves WebP q92.
 *
 *   node scripts/process-screens.mjs
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = 'D:/iptv img/eroup chaneel';
const DEST = path.join(root, 'public', 'images', 'screens');
const F = (stamp) => `Capture d'écran ${stamp}.png`;

/** source → published name, title-bar crop (px) and blur boxes (source pixels, before cropping). */
const jobs = [
  { src: F('2026-10-06 042242'), name: 'varo-sport-hoops-package', crop: 58 },
  { src: F('2026-10-06 042736'), name: 'varo-tv-uk-newsdesk', crop: 58, blur: [{ left: 950, top: 606, width: 649, height: 46 }] },
  { src: F('2026-10-06 042934'), name: 'varo-sport-paddock', crop: 58 },
  { src: F('2026-10-06 043015'), name: 'varo-sport-cup-replay', crop: 58 },
  { src: F('2026-10-06 043025'), name: 'varo-sport-europe-night', crop: 58 },
  { src: F('2026-11-30 171053'), name: 'varo-vod-film-wall', crop: 0 },
  { src: F('2026-11-30 171130'), name: 'varo-vod-film-shelf', crop: 0 },
  { src: F('2026-11-30 171140'), name: 'varo-vod-animation', crop: 0 },
  { src: F('2026-11-30 171328'), name: 'varo-sport-spain-league', crop: 62 },
  { src: F('2026-11-30 171405'), name: 'varo-tv-film-premieres', crop: 0 },
  { src: F('2026-11-30 171424'), name: 'varo-tv-spain-lineup', crop: 0 },
  { src: F('2026-11-30 171516'), name: 'varo-sport-spain-live', crop: 0 },
  { src: F('2026-11-30 171627'), name: 'varo-tv-spain-national', crop: 0, blur: [{ left: 995, top: 610, width: 790, height: 150 }, { left: 930, top: 186, width: 160, height: 44 }] },
  { src: F('2026-11-30 171636'), name: 'varo-tv-spain-24h', crop: 0, blur: [{ left: 995, top: 620, width: 905, height: 140 }] },
  { src: F('2026-11-30 171653'), name: 'varo-tv-spain-general', crop: 0 },
];

await mkdir(DEST, { recursive: true });
for (const j of jobs) {
  let buf = await sharp(path.join(SRC, j.src)).png().toBuffer();
  for (const r of j.blur || []) {
    const patch = await sharp(buf).extract(r).blur(30).toBuffer();
    buf = await sharp(buf).composite([{ input: patch, left: r.left, top: r.top }]).png().toBuffer();
  }
  const { width, height } = await sharp(buf).metadata();
  const info = await sharp(buf)
    .extract({ left: 0, top: j.crop, width, height: height - j.crop })
    .resize({ width: 1920, kernel: 'lanczos3' })
    .sharpen({ sigma: 0.6 })
    .webp({ quality: 92 })
    .toFile(path.join(DEST, `${j.name}.webp`));
  console.log(`'${j.name}': [${info.width}, ${info.height}],`);
}
