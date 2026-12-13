// Optimiza ./fotos -> public/img (WebP, varios anchos, sin EXIF) y genera src/data/photos.json
import sharp from 'sharp';
import fs from 'node:fs/promises';

const WIDTHS = [480, 800, 1200, 1600];
const OUT = 'public/img';

// category = bloque de la galería; look = misma persona/sesión (el lightbox salta entre sus fotos)
const PHOTOS = [
  // Glam
  { id: 'glam-curls-1', src: 'IMG20251108205621.jpg', look: 'curls', category: 'glam',
    alt: { en: 'Turquoise graphic liner and glowy complexion, curly hair, head tilted', es: 'Eyeliner gráfico turquesa y cutis glowy, pelo rizado y cabeza ladeada' } },
  { id: 'glam-curls-2', src: 'IMG_20251109_125156.jpg', look: 'curls', category: 'glam',
    alt: { en: 'Glossy glam look with blue-green liner and sculpted cheeks', es: 'Look glam con eyeliner azul verdoso y pómulos esculpidos' } },
  { id: 'glam-auburn', src: 'IMG_20260326_214018.jpg', look: 'auburn', category: 'glam',
    alt: { en: 'Rosy cheeks, freckles left visible and a terracotta lip, shot from above', es: 'Mejillas rosadas, pecas a la vista y labio terracota, foto en picado' } },
  { id: 'glam-shirt-1', src: 'IMG-20251130-WA0014.jpg', look: 'shirt', category: 'glam',
    alt: { en: 'Soft grey smoky eyeshadow and a rose lip, straight brown hair and a white collared shirt', es: 'Sombra ahumada gris suave y labio rosa, pelo liso castaño y camisa blanca de cuello' } },
  { id: 'glam-shirt-2', src: 'IMG-20251130-WA0015.jpg', look: 'shirt', category: 'glam',
    alt: { en: 'Eyes closed to show the smoky shadow and a rose lip', es: 'Ojos cerrados para ver la sombra ahumada y el labio rosa' } },
  { id: 'glam-shirt-3', src: 'IMG-20251130-WA0013.jpg', look: 'shirt', category: 'glam',
    alt: { en: 'Smoky eyes and a rose lip with a hand in the hair', es: 'Ojos ahumados y labio rosa con la mano en el pelo' } },
  // Ahumado
  { id: 'smoky-bronze-1', src: 'IMG-20260116-WA0040.jpg', look: 'bronze', category: 'ahumado',
    alt: { en: 'Soft bronze smoky eye with a berry lip, hair in a loose dark wave', es: 'Ahumado suave en tonos bronce con labios berry y melena oscura ondulada' } },
  { id: 'smoky-bronze-2', src: 'elena-1-editado.jpg', look: 'bronze', category: 'ahumado',
    alt: { en: 'Bronze smoky eyes and a brick-red lip, three-quarter profile', es: 'Ojos ahumados bronce y labio rojo ladrillo, de tres cuartos' } },
  { id: 'night-profile-1', src: 'IMG-20261212-WA0011.jpg', look: 'night', category: 'ahumado', maxW: 900,
    alt: { en: 'Evening smoky eye with sculpted cheeks and a caramel lip, profile view', es: 'Ojo ahumado de noche con pómulos marcados y labio caramelo, de perfil' } },
  { id: 'night-profile-2', src: 'IMG-20261212-WA0022.jpg', look: 'night', category: 'ahumado', maxW: 900,
    alt: { en: 'Smoky eyeshadow and a warm glossy lip, face turned to the side', es: 'Sombras ahumadas y labios cálidos con brillo, rostro de lado' } },
  // Natural
  { id: 'soft-balayage-1', src: 'IMG_20251102_165754.jpg', look: 'balayage', category: 'natural', maxW: 700,
    alt: { en: 'Fresh natural makeup with warm peach tones and a glossy nude lip', es: 'Maquillaje natural y fresco en tonos melocotón con labio nude brillante' } },
  { id: 'soft-balayage-2', src: 'IMG_20251102_170218.jpg', look: 'balayage', category: 'natural', maxW: 700,
    alt: { en: 'Natural makeup in profile with defined lashes and a soft blush', es: 'Maquillaje natural de perfil con pestañas definidas y colorete suave' } },
  // Colorido
  { id: 'color-green-2', src: 'IMG-20251204-WA0010.jpg', look: 'green', category: 'colorido',
    alt: { en: 'Green eyeshadow looking straight at the camera, gold chain necklace', es: 'Sombra verde mirando a cámara, con collar de cadena dorada' } },
  { id: 'color-green-4', src: 'IMG-20251204-WA0013.jpg', look: 'green', category: 'colorido',
    alt: { en: 'Profile of the green eyeshadow with eyes closed, pink lace top', es: 'Perfil de la sombra verde con los ojos cerrados y top de encaje rosa' } },
  // Retrato de Lucía: solo para "Sobre mí", no sale en la galería
  { id: 'lucia-portrait', src: 'IMG-20260325-WA0032.jpg', look: 'lucia', category: 'lucia', maxW: 788, gallery: false,
    alt: { en: 'Portrait of Lucía, the makeup artist, wearing a dark smoky eye and a glossy terracotta lip with a short fringe', es: 'Retrato de Lucía, la maquilladora, con ojo ahumado oscuro, labio terracota brillante y flequillo corto' } },
];

await fs.rm(OUT, { recursive: true, force: true }); // evita restos de fotos eliminadas
await fs.mkdir(OUT, { recursive: true });
const manifest = [];
for (const p of PHOTOS) {
  const img = sharp(`fotos/${p.src}`).rotate(); // aplica orientación y descarta EXIF/GPS (no withMetadata)
  const meta = await sharp(`fotos/${p.src}`).rotate().toBuffer({ resolveWithObject: true }).then(r => r.info);
  const widths = WIDTHS.filter(w => w <= meta.width);
  if (!widths.length || meta.width < WIDTHS[0]) widths.push(meta.width);
  else if (meta.width > widths.at(-1) && meta.width < 1600) widths.push(meta.width);
  for (const w of widths) {
    await img.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 5 })
      .toFile(`${OUT}/${p.id}-${w}.webp`);
  }
  const maxW = widths.at(-1);
  const h = Math.round((meta.height / meta.width) * maxW);
  const { dominant } = await img.clone().resize(16, 16).stats();
  const color = '#' + [dominant.r, dominant.g, dominant.b].map(v => v.toString(16).padStart(2, '0')).join('');
  manifest.push({ id: p.id, look: p.look, category: p.category, gallery: p.gallery !== false, w: maxW, h, widths, color, alt: p.alt });
  console.log(p.id, widths.join(','), `${maxW}x${h}`);
}
await fs.writeFile('src/data/photos.json', JSON.stringify(manifest, null, 2));
console.log('ok');
