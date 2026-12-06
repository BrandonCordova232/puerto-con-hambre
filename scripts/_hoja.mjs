// Herramienta interna: hoja de contacto para revisar imágenes.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const [,, dir, out, bg = '#777'] = process.argv;
const files = (await fs.readdir(dir)).filter(f => /\.(webp|png|svg|jpg)$/.test(f));
const cell = 300, cols = 4, rows = Math.ceil(files.length / cols);
const comps = [];
for (const [i, f] of files.entries()) {
  const buf = await sharp(path.join(dir, f), { density: 150 }).resize(cell - 10, cell - 40, { fit: 'contain', background: bg }).png().toBuffer();
  const x = (i % cols) * cell + 5, y = Math.floor(i / cols) * cell + 5;
  comps.push({ input: buf, left: x, top: y });
  comps.push({ input: Buffer.from(`<svg width="${cell}" height="30"><text x="4" y="20" font-size="16" font-family="Arial" fill="#fff">${f}</text></svg>`), left: x, top: y + cell - 38 });
}
await sharp({ create: { width: cols * cell, height: rows * cell, channels: 3, background: '#222' } }).composite(comps).jpeg({ quality: 80 }).toFile(out);
console.log('hoja', files.length);
