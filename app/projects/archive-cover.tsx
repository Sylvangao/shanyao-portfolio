import type { CSSProperties } from 'react';
import type { Language } from '../use-language';
import { ProjectCoverStack } from '../project-cover-stack';
import { flymeArtwork } from './flyme-artwork';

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
} as const;

export type ArchiveSlug = keyof typeof design | 'flyme-archive';

export function isArchiveSlug(slug: string): slug is ArchiveSlug {
  return slug === 'flyme-archive' || Object.hasOwn(design, slug);
}

export function ArchiveCoverBrand({ slug, lang }: { slug: ArchiveSlug; lang: Language }) {
  if (slug === 'flyme-archive') {
    return (
      <span className="project-cover-brand">
        <img
          src={flymeArtwork.logo}
          width={440}
          height={158}
          alt=""
          decoding="async"
          draggable={false}
        />
      </span>
    );
  }
  const { brand, color } = design[slug];
  return (
    <span className="project-cover-brand archive-cover-wordmark" style={{ color }}>
      {brand[lang === 'zh' ? 0 : 1]}
    </span>
  );
}

export function ArchiveCover({ slug, lang }: { slug: ArchiveSlug; lang: Language }) {
  if (slug === 'flyme-archive') {
    return (
      <ProjectCoverStack
        archiveSlug={slug}
        width={flymeArtwork.width}
        height={flymeArtwork.height}
        slides={Object.values(flymeArtwork.sections).flatMap((images) =>
          images.map(({ src, alt }) => ({ src, alt: alt[lang === 'zh' ? 0 : 1] })),
        )}
      />
    );
  }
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
    </div>
  );
}
