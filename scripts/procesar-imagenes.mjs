// Recorta las fotos reales de los flyers de Saikoon y las deja livianas (webp) en public/img/saikoon.
// Uso: npm run imagenes
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const SRC = 'material/carta-saikoon';
const OUT = 'public/img/saikoon';
await fs.mkdir(OUT, { recursive: true });

// [archivo origen, x, y, ancho, alto, nombre salida, ancho final]
const recortes = [
  ['2.webp', 530, 880, 515, 380, 'sushi-burger', 900],
  ['4.webp', 0, 320, 1236, 580, 'promo-lunes', 1200],
  ['4.webp', 280, 370, 720, 590, 'sushi-burger-2', 900],
  ['4.webp', 0, 700, 380, 380, 'papas', 600],
  ['4.webp', 905, 300, 331, 560, 'bebida', 480],
  ['5.webp', 200, 225, 590, 645, 'handroll', 800],
  ['7.webp', 0, 260, 988, 460, 'tabla-mixta', 1200],
  ['8.webp', 0, 255, 988, 535, 'tabla-tempura', 1200],
  ['9.webp', 0, 255, 960, 480, 'rolls', 1200],
  ['3.webp', 40, 1000, 940, 345, 'barco', 1400],
  ['3.webp', 690, 1005, 295, 200, 'tempura-stack', 600],
  ['1.webp', 572, 972, 150, 150, 'wasabi-jengibre', 320],
];

for (const [file, left, top, width, height, name, w] of recortes) {
  await sharp(path.join(SRC, file))
    .extract({ left, top, width, height })
    .resize({ width: w, withoutEnlargement: false, kernel: 'lanczos3' })
    .modulate({ saturation: 1.06 })
    .sharpen({ sigma: 0.6 })
    .webp({ quality: 82 })
    .toFile(path.join(OUT, `${name}.webp`));
  console.log('ok', name);
}

// Logo circular real del local (flyer Promo Lunes), con máscara redonda.
const size = 186;
const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 1}" fill="#fff"/></svg>`);
await sharp(path.join(SRC, '4.webp'))
  .extract({ left: 107, top: 54, width: size, height: size })
  .composite([{ input: mask, blend: 'dest-in' }])
  .resize(256, 256, { kernel: 'lanczos3' })
  .png()
  .toFile(path.join(OUT, 'logo.png'));
console.log('ok logo');
