// Regenerates data/images.js from every .webp under public/images.
// Run after adding or replacing a photo:  node tools/image-sizes.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const out = {};
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p);
  else if (p.endsWith('.webp')) out[p] = null;
});
walk('public/images');
for (const p of Object.keys(out).sort()) {
  const m = await sharp(p).metadata();
  out['/' + path.relative('public', p).split(path.sep).join('/')] = { w: m.width, h: m.height };
  delete out[p];
}
fs.writeFileSync('data/images.js', `// Generated from public/images by tools/image-sizes (width and height of every image).\n// Re-generate after adding or replacing a photo, or next/image will distort it.\nexport const IMAGE_SIZES = ${JSON.stringify(out, null, 2)};\n`);
console.log(`${Object.keys(out).length} images`);
