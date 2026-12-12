import manifest from './responsive-images.generated.json';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const variants: Record<string, readonly { url: string; width: number }[]> = manifest;

export const imageSizes = {
  card: '(max-width: 760px) calc(100vw - 32px), (max-width: 1280px) 46vw, 620px',
  full: '(max-width: 760px) calc(100vw - 24px), (max-width: 1320px) 92vw, 1200px',
  column: '(max-width: 760px) calc(100vw - 24px), (max-width: 1320px) 46vw, 600px',
  popover: '(max-width: 640px) 74vw, 400px',
} as const;

type ImageCandidate = { url: string; width: number };

export function imageSourceSet(sizes: string, candidates: readonly ImageCandidate[]) {
  return { sizes, srcSet: candidates.map(({ url, width }) => `${url} ${width}w`).join(', ') };
}

export function responsiveImage(src: string | undefined, sizes: string) {
  if (!src || (base && !src.startsWith(`${base}/`))) return {};
  const entry = variants[src.slice(base.length)];
  if (!entry?.length) return {};
  return imageSourceSet(
    sizes,
    entry.map(({ url, width }) => ({ url: `${base}${url}`, width })),
  );
}
