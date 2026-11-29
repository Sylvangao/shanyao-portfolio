'use client';

import { useLanguage } from '../../use-language';
import { TextReveal } from '../../text-reveal';
import { ProjectBack, ProjectMeta } from '../project-chrome';
import type { Project } from '../../project-data';
import { SiteHeader } from '../../site-header';

export function ProjectDetailClient({ project }: { project: Project }) {
  const lang = useLanguage();
  const zh = lang === 'zh';
  return (
    <main className="project-detail-page" lang={zh ? 'zh-CN' : 'en'}>
      <SiteHeader active="work" lang={lang} languagePath={`/projects/${project.slug}/`} />
      <section className="project-detail-hero">
        <ProjectBack href={`../../work/?lang=${lang}`} className="project-back" zh={zh} />
        <ProjectMeta
          company={zh ? (project.companyZh ?? project.company) : project.company}
          period={project.period}
        />
        <h1>
          <TextReveal delay={200}>{zh ? project.zh : project.en}</TextReveal>
        </h1>
      </section>
      <section className={`project-detail-cover portfolio-${project.tone}`} aria-hidden="true">
        <span className="portfolio-orb portfolio-orb-a" />
        <span className="portfolio-orb portfolio-orb-b" />
      </section>
      <p className="project-detail-placeholder">
        <TextReveal>
          {zh
            ? '完整案例内容将在你提供项目素材后加入。'
            : 'Full case study content will be added when the project material is ready.'}
        </TextReveal>
      </p>
    </main>
  );
}
