'use client';

import type { TablerIcon } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { SiteHeader, type CaseNavigation } from '../../site-header';
import { SiteFooter } from '../../site-footer';
import { languageQuery, type Language } from '../../use-language';
import { TextReveal } from '../../text-reveal';
import { useContentEntrance } from '../../motion/use-content-entrance';

// Shared project chrome: icon and label reveal as one surface, and metadata
// stays limited to company + period. Future cases supply their own values.
export function ProjectBack({
  href,
  zh,
  className,
}: {
  href: string;
  zh: boolean;
  className: string;
}) {
  return (
    <a href={href} className={className} data-reveal-surface>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M16 10H4m5-5-5 5 5 5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <TextReveal>{zh ? '全部作品' : 'All projects'}</TextReveal>
    </a>
  );
}

export function ProjectDetailShell({
  lang,
  className = '',
  relatedProject,
  languagePath,
  caseNavigation,
  children,
}: {
  lang: Language;
  className?: string;
  languagePath: string;
  caseNavigation?: CaseNavigation;
  relatedProject?: { slug: string; title: string };
  children: ReactNode;
}) {
  const zh = lang === 'zh';
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const detail = useContentEntrance();
  return (
    <main
      ref={detail}
      id="top"
      className={`project-detail-page ${className}`.trim()}
      lang={zh ? 'zh-CN' : 'en'}
    >
      <SiteHeader
        active="work"
        lang={lang}
        languagePath={languagePath}
        caseNavigation={caseNavigation}
      />
      {children}
      {relatedProject && (
        <p id="related-project" className="project-related yunji-width">
          <span>{zh ? '相关案例' : 'Related project'}</span>
          <a href={`${basePath}/projects/${relatedProject.slug}/${languageQuery(lang)}`}>
            {relatedProject.title}
          </a>
        </p>
      )}
      <nav
        className="project-detail-return yunji-width"
        aria-label={zh ? '案例页尾导航' : 'Project end navigation'}
      >
        <a href={`${basePath}/${languageQuery(lang)}#portfolio-title`} data-reveal-surface>
          <TextReveal>{zh ? '返回全部作品' : 'Back to all projects'}</TextReveal>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M4 10h12m-5-5 5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <a href="#top">
          {zh ? '回到顶部' : 'Back to top'} <span aria-hidden="true">↑</span>
        </a>
      </nav>
      <SiteFooter lang={lang} />
    </main>
  );
}

export function ProjectMeta({
  company,
  period,
  className,
}: {
  company?: string;
  period?: string;
  className?: string;
}) {
  const text = [company, period].filter(Boolean).join(' · ');
  if (!text) return null;
  return (
    <p className={className}>
      <TextReveal delay={80}>{text}</TextReveal>
    </p>
  );
}

export function ProjectCaseHero({
  lang,
  company,
  period,
  title,
  context,
  subtitle,
  intro,
  children,
}: {
  lang: Language;
  company: string;
  period: string;
  title: string;
  context?: string;
  subtitle: string;
  intro: string | readonly string[];
  children: ReactNode;
}) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  return (
    <header className="yunji-hero yunji-width">
      <ProjectBack
        href={`${basePath}/${languageQuery(lang)}`}
        className="yunji-back"
        zh={lang === 'zh'}
      />
      <ProjectMeta company={company} period={period} className="yunji-eyebrow" />
      <h1>
        <span className={context ? 'yunji-title-row' : 'yunji-title-row project-case-title-single'}>
          <TextReveal delay={140}>{title}</TextReveal>
          {context && (
            <span className="yunji-title-context">
              <TextReveal delay={180}>{context}</TextReveal>
            </span>
          )}
        </span>
        <span>
          <TextReveal delay={220}>{subtitle}</TextReveal>
        </span>
      </h1>
      <div className="yunji-intro">
        {(typeof intro === 'string' ? [intro] : intro).map((paragraph, index) => (
          <p key={paragraph}>
            <TextReveal delay={300 + index * 80} granularity="line">
              {paragraph}
            </TextReveal>
          </p>
        ))}
      </div>
      {children}
    </header>
  );
}

export function ProjectFactLabel({ icon: Icon, children }: { icon: TablerIcon; children: string }) {
  return (
    <dt>
      <Icon className="yunji-fact-icon" size={19} stroke={1.5} aria-hidden="true" />
      <TextReveal delay={350}>{children}</TextReveal>
    </dt>
  );
}
