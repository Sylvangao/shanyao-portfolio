'use client';

import { IconUser, IconTools, IconUsers, IconCalendar } from '@tabler/icons-react';
import { useLanguage } from '../use-language';
import { SiteHeader } from '../site-header';
import { SiteFooter } from '../site-footer';
import { TextReveal } from '../text-reveal';
import { ProjectBack, ProjectMeta } from './project-chrome';
import { yunjiChapters } from './yunji-content';

type Copy = readonly [string, string];
function FactIcon({ index }: { index: number }) {
  const Icon = [IconUser, IconTools, IconUsers, IconCalendar][index];
  return <Icon className="yunji-fact-icon" size={19} stroke={1.5} aria-hidden="true" />;
}
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const caseNavigation = {
  triggerId: 'yunji-index',
  links: [
    { id: 'context', zh: '项目背景', en: 'Context' },
    { id: 'workspace', zh: '设计展开', en: 'Design' },
    { id: 'tasks', zh: '关键取舍', en: 'Trade-offs' },
    { id: 'delivery', zh: '落地与反思', en: 'Delivery' },
  ],
};
function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      style={back ? { rotate: '180deg' } : undefined}
    >
      <path
        d="M4 10h12m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function Figure({
  id,
  caption,
  zh,
  hero = false,
}: {
  id: string;
  caption: Copy;
  zh: boolean;
  hero?: boolean;
}) {
  return (
    <figure className={`yunji-figure${hero ? ' yunji-opening-image' : ''}`} data-reveal-surface>
      <a
        href={`${basePath}/projects/yunji/${id.toLowerCase()}.webp`}
        target="_blank"
        rel="noreferrer"
        aria-label={zh ? '打开原图查看细节' : 'Open image to view details'}
      >
        {hero && (
          <div className="yunji-image-brand">
            <img
              className="yunji-image-logo"
              src={`${basePath}/projects/yunji/logo-horizontal.svg`}
              width="321"
              height="91"
              alt={zh ? '云迹' : 'Yunji'}
            />
            {zh ? (
              <img
                className="yunji-image-tagline"
                src={`${basePath}/projects/yunji/tagline-zh.svg`}
                width="536"
                height="24"
                alt="支持多人实时在线协同办公｜新一代企业级内容协同平台"
              />
            ) : (
              <p className="yunji-image-tagline-en">
                <span>Real-time collaboration for teams</span>
                <span aria-hidden="true">｜</span>
                <span>A new generation of enterprise content collaboration</span>
              </p>
            )}
          </div>
        )}
        <img
          src={`${basePath}/projects/yunji/${id.toLowerCase()}.webp`}
          alt={caption[zh ? 0 : 1]}
          loading={hero ? 'eager' : 'lazy'}
          decoding="async"
          width={id === 'S01' ? 2800 : 2400}
          height={id === 'S01' ? 1400 : id === 'S10' ? 1351 : id === 'S11' ? 1348 : 1500}
        />
      </a>
      <figcaption>
        <TextReveal granularity="line">{caption[zh ? 0 : 1]}</TextReveal>
      </figcaption>
    </figure>
  );
}

export function YunjiCaseStudy() {
  const lang = useLanguage();
  const zh = lang === 'zh';
  const copy = (text: readonly string[]) => text[zh ? 0 : 1];
  const back = `${basePath}/work/?lang=${lang}`;
  return (
    <main id="top" className="project-detail-page yunji-case" lang={zh ? 'zh-CN' : 'en'}>
      <SiteHeader
        active="work"
        lang={lang}
        languagePath="/projects/yunji/"
        caseNavigation={caseNavigation}
      />
      <div className="yunji-ambient" aria-hidden="true" />
      <header className="yunji-hero yunji-width">
        <ProjectBack href={back} className="yunji-back" zh={zh} />
        <ProjectMeta
          company={zh ? '腾讯' : 'TENCENT'}
          period="2023—2025"
          className="yunji-eyebrow"
        />
        <h1>
          <span className="yunji-title-row">
            <TextReveal delay={140}>{zh ? '云迹' : 'Yunji'}</TextReveal>
            <span className="yunji-title-context">
              <TextReveal delay={180}>{zh ? '腾讯乐享 2.0' : 'Tencent Lexiang 2.0'}</TextReveal>
            </span>
          </span>
          <span>
            <TextReveal delay={220}>
              {zh ? '让内容，连接协作。' : 'Where content meets collaboration.'}
            </TextReveal>
          </span>
        </h1>
        <div className="yunji-intro">
          {[
            [
              '云迹是腾讯事业部内部孵化的企业内容协作产品。我作为项目早期唯一的产品设计师，独立完成信息架构、交互与 UI 等全部产品设计。',
              'Yunji began as an internally incubated enterprise content collaboration product at Tencent. As its sole early-stage product designer, I independently delivered all product design, from information architecture and interaction design to UI.',
            ],
            [
              'MVP 版本在事业部内部达成产品目标，项目随后升级为事业部重点项目。腾讯乐享在此基础上，以云迹为核心升级至 2.0 版本。',
              'The MVP met its product goals within the business unit, and Yunji became a priority initiative. Tencent Lexiang subsequently evolved into version 2.0 with Yunji at its core.',
            ],
            [
              '产品演进阶段，我持续负责 PC 编辑器及全部 Block、任务系统、消息系统与智能表格等核心模块的设计，同时负责移动端产品设计与用户体验，并搭建完整的移动端数据看板。',
              'As the product evolved, I continued to design the PC editor and its full set of blocks, the task and messaging systems, and databases. I also owned mobile product design and user experience, and built a comprehensive mobile data dashboard.',
            ],
          ].map((paragraph, index) => (
            <p key={paragraph[1]}>
              <TextReveal delay={300 + index * 80} granularity="line">
                {copy(paragraph)}
              </TextReveal>
            </p>
          ))}
        </div>
        <dl className="yunji-facts">
          {[
            [
              ['我的角色', 'My role'],
              ['早期独立产品设计', 'Sole early-stage product designer'],
            ],
            [
              ['设计范围', 'Scope'],
              ['信息架构 / 交互 / UI / 初步品牌', 'IA / Interaction / UI / Early branding'],
            ],
            [
              ['早期团队', 'Early team'],
              ['2 产品 · 14 研发 · 1 设计', '2 PMs · 14 engineers · 1 designer'],
            ],
            [
              ['核心建设', 'Core build'],
              ['2023.11—2024.06', 'Nov 2023—Jun 2024'],
            ],
          ].map(([label, value], index) => (
            <div key={label[1]}>
              <dt data-reveal-surface>
                <FactIcon index={index} />
                <TextReveal delay={350}>{copy(label)}</TextReveal>
              </dt>
              <dd>
                <TextReveal delay={400}>{copy(value)}</TextReveal>
              </dd>
            </div>
          ))}
        </dl>
      </header>
      <div className="yunji-width">
        <Figure
          id="S01"
          zh={zh}
          hero
          caption={[
            '云迹：文档、任务与内容协作的统一工作空间。',
            'Yunji: one workspace for documents, tasks and content collaboration.',
          ]}
        />
      </div>
      <nav
        id="yunji-index"
        className="yunji-index yunji-width"
        aria-label={zh ? '案例章节' : 'Case study navigation'}
      >
        {caseNavigation.links.map((link, i) => (
          <a href={`#${link.id}`} key={link.id}>
            <span>0{i + 1}</span>
            {zh ? link.zh : link.en}
          </a>
        ))}
      </nav>
      <article className="yunji-story yunji-width">
        {yunjiChapters.map((chapter, index) => (
          <section
            className={`yunji-chapter${chapter.id === 'reflection' ? ' yunji-reflection' : ''}`}
            id={chapter.id}
            key={chapter.id}
          >
            <div className="yunji-chapter-heading">
              <p className="yunji-eyebrow">
                <TextReveal>{`${String(index + 1).padStart(2, '0')} / ${copy(chapter.label)}`}</TextReveal>
              </p>
              <h2>
                <TextReveal granularity="line">{copy(chapter.title)}</TextReveal>
              </h2>
            </div>
            <div className="yunji-copy">
              {chapter.paragraphs.map((p, i) => (
                <p key={i}>
                  <TextReveal granularity="line" delay={i * 80}>
                    {copy(p)}
                  </TextReveal>
                </p>
              ))}
            </div>
            {chapter.id === 'system' && (
              <div className="yunji-pillars">
                {[
                  [
                    '文档',
                    'Documents',
                    '承载说明、讨论与知识',
                    'Capture ideas, discussion and knowledge',
                  ],
                  [
                    '任务',
                    'Tasks',
                    '连接来源、责任与执行',
                    'Connect context, ownership and action',
                  ],
                  [
                    '智能表格',
                    'Databases',
                    '组织记录，切换工作视角',
                    'Structure records, switch perspectives',
                  ],
                ].map(([cn, en, desc, descEn], i) => (
                  <div key={en} data-reveal-surface>
                    <span className="yunji-pillar-number">0{i + 1}</span>
                    <h3>
                      <TextReveal>{zh ? cn : en}</TextReveal>
                    </h3>
                    <p>{zh ? desc : descEn}</p>
                  </div>
                ))}
              </div>
            )}
            {chapter.id === 'navigation' && (
              <ol
                className="yunji-hierarchy"
                aria-label={zh ? '保留的四层组织结构' : 'The retained four-level hierarchy'}
              >
                {(zh
                  ? ['公司', '团队空间', '知识库', '文档']
                  : ['Company', 'Team space', 'Knowledge base', 'Document']
                ).map((label, i) => (
                  <li key={label} data-reveal-surface>
                    <span>0{i + 1}</span>
                    <TextReveal>{label}</TextReveal>
                  </li>
                ))}
              </ol>
            )}
            {chapter.id === 'tasks' && (
              <div className="yunji-decision" data-reveal-surface>
                <p className="yunji-eyebrow">{zh ? 'MVP 设计取舍' : 'THE MVP DECISION'}</p>
                <h3>
                  <TextReveal granularity="line">
                    {zh
                      ? '先建立完整流程，再增加复杂规则。'
                      : 'A complete basic flow before advanced rules.'}
                  </TextReveal>
                </h3>
                <p>
                  {zh
                    ? '创建任务 → 通知负责人 → 跟踪执行'
                    : 'Create a task → Notify its owner → Track execution'}
                </p>
              </div>
            )}
            {'image' in chapter && <Figure id={chapter.image} caption={chapter.caption} zh={zh} />}
            {'secondaryImage' in chapter && (
              <Figure id={chapter.secondaryImage} caption={chapter.secondaryCaption} zh={zh} />
            )}
            {chapter.id === 'delivery' && (
              <ol className="yunji-timeline">
                {[
                  [
                    '2023.11',
                    '内部孵化立项',
                    'Incubation begins',
                    '独立负责早期核心产品设计',
                    'Sole designer for the early core product',
                  ],
                  [
                    '2024.06',
                    '核心场景验证',
                    'Core scenarios validated',
                    '完成核心覆盖与企业内场景验证',
                    'Core coverage and internal enterprise validation',
                  ],
                  [
                    '2025.01',
                    '融合乐享 2.0',
                    'Into Lexiang 2.0',
                    '以云迹为核心升级 2.0，持续负责 PC 核心模块及移动端体验',
                    'Yunji becomes the core of 2.0; ongoing PC and mobile design',
                  ],
                ].map(([date, cn, en, desc, descEn]) => (
                  <li key={date} data-reveal-surface>
                    <time>{date}</time>
                    <h3>
                      <TextReveal>{zh ? cn : en}</TextReveal>
                    </h3>
                    <p>{zh ? desc : descEn}</p>
                  </li>
                ))}
              </ol>
            )}
          </section>
        ))}
      </article>
      <div className="yunji-return yunji-width">
        <a href={back} data-reveal-surface>
          <TextReveal>{zh ? '返回全部作品' : 'Back to all projects'}</TextReveal>
          <Arrow />
        </a>
        <a href="#top">{zh ? '回到顶部' : 'Back to top'} ↑</a>
      </div>
      <SiteFooter lang={lang} />
    </main>
  );
}
