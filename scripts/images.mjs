// Creates public/img/<name>-<width>.webp for every photo in app/images.
// Run `npm run images` after adding or replacing a photo.
import { mkdir, readdir } from 'node:fs/promises';
import sharp from 'sharp';
import { imageWidths } from '../image-widths.mjs';

const darkenedBackgrounds = ['hero', 'dj'];

await mkdir('public/img', { recursive: true });
for (const file of await readdir('app/images')) {
  const name = file.replace(/\.jpg$/, '');
  for (const width of imageWidths) {
    await sharp(`app/images/${file}`)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: darkenedBackgrounds.includes(name) ? 60 : 75 })
      .toFile(`public/img/${name}-${width}.webp`);
  }
}
