// Herramienta interna: genera copias con grilla para ubicar recortes.
import sharp from 'sharp';
import path from 'node:path';
const [,, src, out] = process.argv;
const img = sharp(src);
const { width, height } = await img.metadata();
let lines = '';
for (let x = 0; x < width; x += 50) lines += `<line x1="${x}" y1="0" x2="${x}" y2="${height}" stroke="${x % 100 ? '#0f0' : '#f0f'}" stroke-width="${x % 100 ? 1 : 2}" opacity=".7"/>` + (x % 100 ? '' : `<text x="${x + 2}" y="14" font-size="14" fill="#ff0" stroke="#000" stroke-width=".5">${x}</text>`);
for (let y = 0; y < height; y += 50) lines += `<line x1="0" y1="${y}" x2="${width}" y2="${y}" stroke="${y % 100 ? '#0f0' : '#f0f'}" stroke-width="${y % 100 ? 1 : 2}" opacity=".7"/>` + (y % 100 ? '' : `<text x="2" y="${y - 2}" font-size="14" fill="#ff0" stroke="#000" stroke-width=".5">${y}</text>`);
const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${lines}</svg>`);
await img.composite([{ input: svg }]).jpeg({ quality: 70 }).toFile(out);
console.log(path.basename(src), width, height);
