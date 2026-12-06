import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../images/{acrylic,charcoal,others,pen,photographs,stencils,watercolor}/*.{jpg,jpeg,png}',
  { eager: true },
);

export type Artwork = { src: ImageMetadata; alt: string };

/** "bird-festival-winner.jpg" -> "Bird Festival Winner" */
function titleFrom(path: string) {
  const name = path.split('/').pop()!.replace(/\.[^.]+$/, '');
  return name
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

/** Every image in one folder of src/images, in file-name order. */
export function artIn(folder: string): Artwork[] {
  return Object.entries(files)
    .filter(([path]) => path.includes(`/images/${folder}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, mod]) => ({ src: mod.default, alt: titleFrom(path) }));
}
