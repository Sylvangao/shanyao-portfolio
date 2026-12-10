'use client';

import { languageQuery, useLanguage } from '../../use-language';
import { TextReveal } from '../../text-reveal';
import { ProjectBack, ProjectDetailShell, ProjectMeta } from '../project-chrome';
import type { Project } from '../../project-data';
import { SiteHeader } from '../../site-header';

export function ProjectDetailClient({ project }: { project: Project }) {
  const lang = useLanguage();
  const zh = lang === 'zh';
  return (
    <ProjectDetailShell lang={lang}>
      <SiteHeader active="work" lang={lang} languagePath={`/projects/${project.slug}/`} />
      <section className="project-detail-hero">
        <ProjectBack href={`../../${languageQuery(lang)}`} className="project-back" zh={zh} />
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
          {zh ? '完整案例正在整理。' : 'The full case study is in preparation.'}
        </TextReveal>
      </p>
    </ProjectDetailShell>
  );
}
