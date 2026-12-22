/**
 * Serves ready-made static files instead of Vercel's image optimiser.
 * /works/a.webp at 960px wide becomes /works/960/a.webp; larger requests get the original.
 * The smaller copies come from scripts/resize-images.py.
 */
const WIDTHS = [128, 480, 960];

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const w = WIDTHS.find((n) => n >= width);
  return w ? src.replace("/works/", `/works/${w}/`) : src;
}
