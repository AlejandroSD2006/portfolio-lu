import photos from '../data/photos.json';
import { useI18n } from '../lib/i18n';

export type Photo = (typeof photos)[number];
export const PHOTOS = photos as Photo[];
export const byId = (id: string) => PHOTOS.find((p) => p.id === id)!;

type Props = { photo: Photo; sizes: string; priority?: boolean; className?: string; style?: React.CSSProperties; draggable?: boolean };

/** <img> con srcset WebP, dimensiones intrínsecas (sin CLS), lazy y alt bilingüe. */
export function Picture({ photo, sizes, priority, className, style }: Props) {
  const { lang } = useI18n();
  const srcSet = photo.widths.map((w) => `/img/${photo.id}-${w}.webp ${w}w`).join(', ');
  const src = `/img/${photo.id}-${photo.widths.at(-1)}.webp`;
  return (
    <img
      src={src} srcSet={srcSet} sizes={sizes} width={photo.w} height={photo.h}
      alt={photo.alt[lang]} loading={priority ? 'eager' : 'lazy'} decoding="async"
      {...(priority ? { fetchPriority: 'high' as const } : {})}
      className={className} style={{ backgroundColor: photo.color, ...style }} draggable={false}
    />
  );
}
