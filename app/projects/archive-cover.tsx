import type { CSSProperties } from 'react';
import type { Language } from '../use-language';

const design = {
  'growth-experience': {
    brand: ['知乎盐选', 'Zhihu Yanxuan'],
    color: '#a26b20',
    paper: '#fbf6ee',
    accent: '#ecd9b8',
    panels: [0, 2, 1],
  },
  'zhihu-7-8': {
    brand: ['知乎 7.0 / 8.0', 'Zhihu 7.0 / 8.0'],
    color: '#1760c4',
    paper: '#f2f7ff',
    accent: '#cbdcfe',
    panels: [0, 1, 2],
  },
  'flyme-archive': {
    brand: ['魅族 Flyme', 'Meizu Flyme'],
    color: '#364d79',
    paper: '#f3f6fa',
    accent: '#d3def3',
    panels: [],
  },
} as const;

export type ArchiveSlug = keyof typeof design;

export function isArchiveSlug(slug: string): slug is ArchiveSlug {
  return Object.hasOwn(design, slug);
}

export function ArchiveCoverBrand({ slug, lang }: { slug: ArchiveSlug; lang: Language }) {
  const { brand, color } = design[slug];
  return (
    <span className="project-cover-brand archive-cover-wordmark" style={{ color }}>
      {brand[lang === 'zh' ? 0 : 1]}
    </span>
  );
}

export function ArchiveCover({ slug }: { slug: ArchiveSlug }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const { paper, accent, panels } = design[slug];
  const source = `${base}/projects/archive-2023/${slug}.webp`;
  return (
    <div
      className="archive-cover-art portfolio-cover-bleed"
      data-archive-cover={slug}
      style={
        {
          '--archive-paper': paper,
          '--archive-accent': accent,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      {slug === 'flyme-archive' ? (
        <div className="archive-cover-weather">
          <img src={source} width={1440} height={720} alt="" loading="lazy" />
        </div>
      ) : (
        <div className="archive-cover-devices">
          {panels.map((panel) => (
            <div className="archive-cover-device" key={panel}>
              <img
                src={source}
                width={1440}
                height={720}
                style={
                  {
                    '--archive-strip-offset': `${-((212 + panel * 360) / 296) * 100}%`,
                  } as CSSProperties
                }
                alt=""
                loading="lazy"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
