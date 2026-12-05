'use client';

import type { ReactNode } from 'react';
import { SiteFooter } from '../site-footer';
import type { Language } from '../use-language';
import { TextReveal } from '../text-reveal';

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
  children,
}: {
  lang: Language;
  className?: string;
  children: ReactNode;
}) {
  const zh = lang === 'zh';
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  return (
    <main id="top" className={`project-detail-page ${className}`.trim()} lang={zh ? 'zh-CN' : 'en'}>
      {children}
      <nav
        className="project-detail-return yunji-width"
        aria-label={zh ? '案例页尾导航' : 'Project end navigation'}
      >
        <a href={`${basePath}/work/?lang=${lang}#portfolio-title`} data-reveal-surface>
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
