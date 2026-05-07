/**
 * Hero slideshow: images live in `public/Hero — foundation field photo/`
 * (em dash between “Hero” and “foundation”, same as your folder name).
 * Add or renumber files here if you change names; supports .png / .jpg / .webp per entry.
 */
const HERO_PUBLIC_DIR = "Hero — foundation field photo";

const HERO_FILES = [
  "1.png",
  "2.png",
  "3.png",
  "4.png",
  "5.png",
  "6.png",
  "7.png",
  "8.png",
  "9.png",
  "10.png",
  "11.png",
  "12.png",
] as const;

function publicUrl(file: string) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  return `${base}${encodeURIComponent(HERO_PUBLIC_DIR)}/${encodeURIComponent(file)}`;
}

export const heroSlideUrls: string[] = HERO_FILES.map(publicUrl);
