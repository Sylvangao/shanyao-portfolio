'use client';

import { ZhihuVersionsDetailHero } from './zhihu-versions-cover';
import { imageSizes, responsiveImage } from '../responsive-image';
import type { CSSProperties } from 'react';
import { IconBuilding, IconCalendar, IconTools, IconUserCircle } from '@tabler/icons-react';
import { TiltCard } from '../components/tilt-card';
import { SiteHeader } from '../site-header';
import { useLanguage } from '../use-language';
import { ProjectCaseHero, ProjectDetailShell, ProjectFactLabel } from './project-chrome';
import { archiveCases, type Localized, type ArchiveSection } from './archive-content';
import { YanxuanHomeCover, type ArchiveSlug } from './archive-cover';
import { archiveChapterLabels } from './archive-chapters';
import { flymeArtwork } from './flyme-artwork';
import { YanxuanStory } from './yanxuan-story';
import {
  CommunityJourney,
  PersonalizationResult,
  ZhihuVersionFigures,
} from './zhihu-versions-evidence';
import {
  SevenComparison,
  SevenIconSystem,
  SevenNavigation,
  ZhihuFeedback,
  SevenVisualLanguage,
} from './zhihu-versions-seven';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
type Copy = (value: Localized) => string;

const relatedProjects: Partial<Record<ArchiveSlug, { slug: ArchiveSlug; title: Localized }>> = {
  'growth-experience': {
    slug: 'zhihu-7-8',
    title: ['知乎 7.0 / 8.0 改版', 'Zhihu 7.0 and 8.0'],
  },
  'zhihu-7-8': {
    slug: 'growth-experience',
    title: ['知乎盐选会员', 'Zhihu Yanxuan Membership'],
  },
};

function Evidence({
  topic,
  copy,
  zh,
  chapter = false,
}: {
  topic: ArchiveSection;
  copy: Copy;
  zh: boolean;
  chapter?: boolean;
}) {
  const EvidenceHeading = chapter ? 'h3' : 'h4';
  const { decisions, results, evidence, evidenceLayout, journey, sources, artwork } = topic;
  return (
    <>
      {journey && (
        <ol className="archive-journey">
          {journey.map(({ title, detail }) => (
            <li key={title[0]}>
              <EvidenceHeading>{copy(title)}</EvidenceHeading>
              <p>{copy(detail)}</p>
            </li>
          ))}
        </ol>
      )}
      {decisions && (
        <div className="archive-decisions">
          {decisions.map(({ title, body }) => (
            <TiltCard as="section" className="case-detail-card" key={title[0]}>
              <EvidenceHeading>{copy(title)}</EvidenceHeading>
              <p>{copy(body)}</p>
            </TiltCard>
          ))}
        </div>
      )}
      {results && (
        <table className="archive-results">
          <caption>{zh ? '会员首页改版实验' : 'Membership tab experiment'}</caption>
          <thead>
            <tr>
              <th scope="col">{zh ? '指标' : 'Metric'}</th>
              <th scope="col">{zh ? '方案 A' : 'Plan A'}</th>
              <th scope="col">{zh ? '方案 B' : 'Plan B'}</th>
            </tr>
          </thead>
          <tbody>
            {results.map(({ label, a, b }) => (
              <tr key={label[0]}>
                <th scope="row">{copy(label)}</th>
                <td>{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {artwork && (
        <div className="archive-evidence archive-artwork" data-count={artwork.length}>
          {artwork.map(({ src, alt }) => (
            <img
              key={src}
              src={src}
              {...responsiveImage(src, artwork.length === 1 ? imageSizes.full : imageSizes.column)}
              alt={copy(alt)}
              width={flymeArtwork.width}
              height={flymeArtwork.height}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      )}
      {evidence && (
        <div className="archive-evidence" data-count={evidence.length} data-layout={evidenceLayout}>
          {evidence.map(({ name, caption }) => {
            const src = `${base}/projects/archive-2023/figma-${name}.webp`;
            return (
              <figure className="yunji-figure" key={name}>
                <a href={src} target="_blank" rel="noreferrer">
                  <img
                    src={src}
                    {...responsiveImage(src, imageSizes.column)}
                    alt={copy(caption)}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <figcaption>{copy(caption)}</figcaption>
              </figure>
            );
          })}
        </div>
      )}
      {topic.id === 'visual-language' && <SevenVisualLanguage zh={zh} />}
      {topic.id === 'mascot-ui' && <SevenNavigation zh={zh} />}
      {topic.id === 'proposal-comparison' && <SevenComparison zh={zh} />}
      {topic.id === 'icon-spec' && <SevenIconSystem zh={zh} />}
      {topic.id === 'emotional-design' && <CommunityJourney zh={zh} />}
      {topic.id === 'version-seven-feedback' && <ZhihuFeedback zh={zh} version="7" />}
      {topic.id === 'community-feedback' && topic.versionEvidence && (
        <div className="zhihu-moments-row">
          <section className="zhihu-moment-designs" aria-labelledby="zhihu-greeting-heading">
            <h4 id="zhihu-greeting-heading">{zh ? '祝福设计' : 'Greeting designs'}</h4>
            <ZhihuVersionFigures evidence={topic.versionEvidence} layout="moments" zh={zh} />
          </section>
          <ZhihuFeedback zh={zh} version="8" />
        </div>
      )}
      {topic.versionEvidence && topic.id !== 'community-feedback' && (
        <ZhihuVersionFigures
          evidence={topic.versionEvidence}
          layout={topic.versionEvidenceLayout}
          zh={zh}
        />
      )}
      {topic.id === 'onboarding' && <PersonalizationResult zh={zh} />}
      {sources && (
        <ul
          className="archive-sources"
          aria-label={zh ? '相关原帖和资料' : 'Original posts and references'}
        >
          {sources.map(({ href, label }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer">
                {copy(label)} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function ArchiveCaseStudy({ slug }: { slug: ArchiveSlug }) {
  const lang = useLanguage();
  const zh = lang === 'zh';
  const copy: Copy = (pair) => pair[zh ? 0 : 1];
  const project = archiveCases.find((item) => item.slug === slug)!;
  const labels = archiveChapterLabels[slug];
  const related = relatedProjects[slug];
  const chapters: { label: Localized; topics: ArchiveSection[] }[] = [];
  for (const topic of project.sections) {
    const label = labels[topic.id];
    if (label) chapters.push({ label, topics: [topic] });
    else chapters.at(-1)?.topics.push(topic);
  }
  const navigation = {
    triggerId: 'archive-chapters',
    links: chapters.map(({ label: [cn, en], topics: [first] }) => ({ id: first.id, zh: cn, en })),
  };

  return (
    <ProjectDetailShell
      lang={lang}
      relatedProject={related && { slug: related.slug, title: copy(related.title) }}
      className={`yunji-case archive-case${slug === 'growth-experience' ? ' yanxuan-case' : slug === 'zhihu-7-8' ? ' zhihu-versions-case' : ''}`}
    >
      <SiteHeader
        active="work"
        lang={lang}
        languagePath={`/projects/${slug}/`}
        caseNavigation={navigation}
      />
      <div className="yunji-ambient" aria-hidden="true" />
      <ProjectCaseHero
        lang={lang}
        company={copy(project.company)}
        period={project.period}
        title={copy(project.title)}
        subtitle={copy(project.subtitle)}
        intro={copy(project.intro)}
      >
        <dl className="yunji-facts archive-facts" data-has-role={project.role ? true : undefined}>
          <div data-reveal-surface>
            <ProjectFactLabel icon={IconBuilding}>{zh ? '项目团队' : 'Team'}</ProjectFactLabel>
            <dd>{copy(project.company)}</dd>
          </div>
          <div data-reveal-surface>
            <ProjectFactLabel icon={IconCalendar}>
              {slug === 'zhihu-7-8' ? (zh ? '产品版本' : 'Releases') : zh ? '项目阶段' : 'Period'}
            </ProjectFactLabel>
            <dd>{project.period}</dd>
          </div>
          <div data-reveal-surface>
            <ProjectFactLabel icon={IconTools}>{zh ? '设计范围' : 'Design scope'}</ProjectFactLabel>
            <dd>{project.labels.map(copy).join(' · ')}</dd>
          </div>
          {project.role && (
            <div data-reveal-surface>
              <ProjectFactLabel icon={IconUserCircle}>{zh ? '角色' : 'Role'}</ProjectFactLabel>
              <dd>{copy(project.role)}</dd>
            </div>
          )}
        </dl>
      </ProjectCaseHero>
      {slug === 'flyme-archive' ? (
        <div className="yunji-width archive-hero-art flyme-hero-art">
          <img
            src={flymeArtwork.hero}
            {...responsiveImage(flymeArtwork.hero, imageSizes.full)}
            alt={copy(project.coverAlt)}
            width={flymeArtwork.width}
            height={flymeArtwork.height}
            decoding="async"
          />
        </div>
      ) : slug === 'growth-experience' ? (
        <div
          className="yunji-width archive-hero-art yanxuan-hero-art"
          role="img"
          aria-label={copy(project.coverAlt)}
        >
          <YanxuanHomeCover />
        </div>
      ) : (
        <ZhihuVersionsDetailHero zh={zh} />
      )}
      <nav
        id={navigation.triggerId}
        className="yunji-index yunji-width archive-index"
        aria-label={zh ? '案例章节' : 'Case study sections'}
        style={{ '--archive-chapter-count': chapters.length } as CSSProperties}
      >
        {navigation.links.map((link, index) => (
          <a key={link.id} href={`#${link.id}`}>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            {zh ? link.zh : link.en}
          </a>
        ))}
      </nav>
      {slug === 'growth-experience' ? (
        <YanxuanStory zh={zh} />
      ) : (
        <article className="yunji-story yunji-width archive-story">
          {chapters.map(({ label, topics: [first, ...rest] }, index) => (
            <section
              className="yunji-chapter archive-chapter"
              key={first.id}
              id={first.id}
              aria-labelledby={`${first.id}-title`}
            >
              <header className="yunji-chapter-heading">
                {slug !== 'flyme-archive' && (
                  <p className="yunji-eyebrow">
                    {String(index + 1).padStart(2, '0')} / {copy(label)}
                  </p>
                )}
                <h2 id={`${first.id}-title`}>{copy(first.title)}</h2>
              </header>
              {first.body && (
                <div className="yunji-copy">
                  {copy(first.body)
                    .split('\n\n')
                    .map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
              )}
              <div className="archive-chapter-body">
                <Evidence topic={first} copy={copy} zh={zh} chapter />
                {rest.map((topic) => (
                  <section
                    className="archive-topic"
                    key={topic.id}
                    id={topic.id}
                    aria-labelledby={`${topic.id}-title`}
                  >
                    <div className="archive-topic-heading">
                      <h3 id={`${topic.id}-title`}>{copy(topic.title)}</h3>
                      {topic.body && (
                        <div className="yunji-copy">
                          {copy(topic.body)
                            .split('\n\n')
                            .map((paragraph) => (
                              <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                      )}
                    </div>
                    <Evidence topic={topic} copy={copy} zh={zh} />
                  </section>
                ))}
              </div>
            </section>
          ))}
        </article>
      )}
    </ProjectDetailShell>
  );
}
