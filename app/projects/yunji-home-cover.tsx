'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { observeEntrance } from '../motion/runtime';

// Pixel bounds of the article panel and its 22 lines in the 4000 × 3000 cover.
const documentBounds = { left: 1830, top: 1288, width: 760, height: 1114 };
const documentPosition = {
  left: `${(documentBounds.left / 4000) * 100}%`,
  top: `${(documentBounds.top / 3000) * 100}%`,
  width: `${(documentBounds.width / 4000) * 100}%`,
  height: `${(documentBounds.height / 3000) * 100}%`,
};
const lines = [
  [1296, 1320],
  [1338, 1362],
  [1382, 1406],
  [1424, 1449],
  [1468, 1492],
  [1557, 1597],
  [1640, 1664],
  [1682, 1706],
  [1726, 1750],
  [1768, 1792],
  [1812, 1836],
  [1854, 1879],
  [1898, 1922],
  [1940, 1965],
  [1984, 2008],
  [2073, 2113],
  [2155, 2179],
  [2197, 2221],
  [2241, 2265],
  [2283, 2308],
  [2327, 2353],
  [2369, 2393],
] as const;

// Adjacent masks meet between baselines so downsampling cannot expose faint
// edges of the covered text on narrow cards.
const masks = lines.map(([top, bottom], index) => {
  const start = index === 0 ? documentBounds.top : (lines[index - 1][1] + top) / 2;
  const end =
    index === lines.length - 1
      ? documentBounds.top + documentBounds.height
      : (bottom + lines[index + 1][0]) / 2;
  return {
    top: `${((start - documentBounds.top) / documentBounds.height) * 100}%`,
    height: `calc(${((end - start) / documentBounds.height) * 100}% + 1px)`,
    '--yunji-line-delay': `${index * 105 + 80}ms`,
  };
});

export function YunjiHomeCover({
  lang,
  cover,
  basePath,
}: {
  lang: 'en' | 'zh';
  cover: string;
  basePath: string;
}) {
  const coverImage = useRef<HTMLImageElement>(null);
  const documentMask = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = documentMask.current;
    const image = coverImage.current;
    if (!target || !image) return;
    const play = () => {
      target.dataset.playing = 'true';
    };
    const stopObserving = observeEntrance(target, () => {
      if (image.complete) play();
      else image.addEventListener('load', play, { once: true });
    });
    return () => {
      stopObserving();
      image.removeEventListener('load', play);
    };
  }, []);

  return (
    <div className="yunji-home-cover portfolio-cover-bleed" aria-hidden="true">
      <img
        ref={coverImage}
        src={`${basePath}${cover}`}
        alt=""
        width="4000"
        height="3000"
        loading="lazy"
      />
      <img
        className="yunji-home-logo"
        src={`${basePath}/projects/yunji/cover-logo-${lang}.svg`}
        alt=""
        width={lang === 'zh' ? 530 : 1026}
        height="90"
        decoding="async"
      />
      <div className="yunji-document-mask" ref={documentMask} style={documentPosition}>
        {masks.map((style) => (
          <span key={style.top} style={style as CSSProperties} />
        ))}
      </div>
    </div>
  );
}
