'use client';

import { useEffect, useRef, useState } from 'react';
import { IconUser, IconTools, IconUsers, IconCalendar } from '@tabler/icons-react';
import { OverlayScrollArea } from '../components/overlay-scroll-area';
import { TiltCard } from '../components/tilt-card';
import { useLanguage } from '../use-language';
import { SiteHeader } from '../site-header';
import { SiteFooter } from '../site-footer';
import { TextReveal } from '../text-reveal';
import { ProjectBack, ProjectMeta } from './project-chrome';
import { yunjiChapters } from './yunji-content';
import { YunjiMobileEvidence } from './yunji-mobile-evidence';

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
    { id: 'navigation', zh: '关键决策与设计', en: 'Decision & design' },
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

const figureAssets: Record<string, readonly [width: number, height: number, filename?: string]> = {
  S01: [5600, 2912, 's01-v2.png'],
  S03: [3858, 2048, 's03-v2.png'],
  TEAM_KNOWLEDGE: [4210, 2294, 'team-knowledge-hub.png'],
  S05: [5600, 3202, 'workspace-layers.png'],
  S06: [5600, 2044, 'workspace-focused.png'],
  S07: [4038, 2262, 'editor-toolbar.png'],
};

const internalUseExamples = [
  {
    asset: 'project-management',
    title: ['项目管理', 'Project management'],
    caption: [
      '把阶段规划、评审会议和体验问题记录放在同一个项目入口。',
      'Roadmaps, reviews and experience issues share one project hub.',
    ],
  },
  {
    asset: 'product-docs',
    title: ['产品文档', 'Product documentation'],
    caption: [
      '按需求、产品规划和对外资料组织文档，便于团队按用途查找。',
      'Requirements, product plans and external documentation are grouped by purpose.',
    ],
  },
  {
    asset: 'design-docs',
    title: ['设计交付', 'Design handoff'],
    caption: [
      '集中整理设计分享与各轮设计还原记录，方便开发对照实现。',
      'Design walkthroughs and implementation reviews are kept together for engineering reference.',
    ],
  },
  {
    asset: 'engineering-docs',
    title: ['技术文档', 'Engineering documentation'],
    caption: [
      '按前端、后端和技术公区归档，方便研发维护各自的资料和共享文档。',
      'Front-end, back-end and shared engineering resources each have a place in the knowledge base.',
    ],
  },
  {
    asset: 'bug-reproduction',
    title: ['测试与问题复现', 'Testing and issue reproduction'],
    caption: [
      '用单独页面保留问题出现时的内容和表格结构，便于一起核对现场。',
      'A dedicated page preserves the content and table structure so the team can inspect the same issue in context.',
    ],
  },
] as const;

function InternalUseGallery({ zh }: { zh: boolean }) {
  const language = zh ? 0 : 1;
  const stripRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip || paused) return;

    const mobile = window.matchMedia('(max-width: 760px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let timer: number | undefined;
    const advance = () => {
      const cards = Array.from(strip.children);
      const first = cards[0];
      if (!first || strip.scrollWidth <= strip.clientWidth + 2) return;

      const max = strip.scrollWidth - strip.clientWidth;
      if (strip.scrollLeft >= max - 4) {
        strip.scrollTo({ left: 0, behavior: 'instant' });
        return;
      }
      const firstLeft = first.getBoundingClientRect().left;
      const next = cards
        .map((card) => card.getBoundingClientRect().left - firstLeft)
        .find((left) => left > strip.scrollLeft + 4);
      strip.scrollTo({ left: Math.min(next ?? max, max), behavior: 'smooth' });
    };
    const sync = () => {
      window.clearInterval(timer);
      if (visible && mobile.matches && !reducedMotion.matches && !document.hidden) {
        timer = window.setInterval(advance, 4200);
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.35 },
    );
    observer.observe(strip);
    mobile.addEventListener('change', sync);
    reducedMotion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      mobile.removeEventListener('change', sync);
      reducedMotion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [paused]);

  return (
    <div className="yunji-internal-use">
      <div className="yunji-internal-use-head">
        <div>
          <h3>{zh ? 'MVP 推广与内部使用' : 'MVP rollout and internal use'}</h3>
          <p>
            {zh
              ? 'MVP 很快在项目、产品、设计、研发和测试团队用起来。真实工作里暴露的问题，成为下一轮迭代的输入。'
              : 'Project, product, design, engineering and QA teams quickly put the MVP to work. The issues they encountered informed the next round of improvements.'}
          </p>
        </div>
        <button
          className="yunji-internal-use-toggle"
          type="button"
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? (zh ? '继续轮播' : 'Play slideshow') : zh ? '暂停轮播' : 'Pause slideshow'}
        </button>
      </div>
      <div
        className="yunji-internal-use-grid"
        ref={stripRef}
        onPointerDown={() => setPaused(true)}
        onFocusCapture={() => setPaused(true)}
      >
        {internalUseExamples.map(({ asset, title, caption }) => {
          const source = `${basePath}/projects/yunji/internal-use/${asset}.png`;
          return (
            <figure key={asset}>
              <a
                href={source}
                target="_blank"
                rel="noreferrer"
                aria-label={zh ? `查看原图：${title[language]}` : `Open image: ${title[language]}`}
              >
                <img
                  src={source}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width="1600"
                  height="2600"
                />
              </a>
              <figcaption>
                <strong>{title[language]}</strong>
                <p>{caption[language]}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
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
  const [width, height, filename = `${id.toLowerCase()}.webp`] = figureAssets[id] ?? [2400, 1500];
  const source = `${basePath}/projects/yunji/${filename}`;
  return (
    <figure className={`yunji-figure${hero ? ' yunji-opening-image' : ''}`} data-reveal-surface>
      <a
        href={source}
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
          src={source}
          alt={caption[zh ? 0 : 1]}
          loading={hero ? 'eager' : 'lazy'}
          decoding="async"
          width={width}
          height={height}
        />
      </a>
      <figcaption>
        <TextReveal granularity="line">{caption[zh ? 0 : 1]}</TextReveal>
      </figcaption>
    </figure>
  );
}

function YunjiDesignFoundations({ zh }: { zh: boolean }) {
  const guidelines = [
    {
      id: 'color-guidelines',
      file: 'color-guidelines.webp',
      title: zh ? '颜色规范' : 'Color guidelines',
      width: 1600,
      height: 6102,
      alt: zh
        ? '云迹颜色规范：品牌色、功能色、中性色及颜色梯度'
        : 'Yunji color guidelines: brand, functional and neutral palettes and color scales',
    },
    {
      id: 'font-guidelines',
      file: 'font-guidelines-content.webp',
      title: zh ? '字体规范' : 'Typography guidelines',
      width: 2000,
      height: 6800,
      alt: zh
        ? '云迹字体规范：系统字体、字号层级、字重与行高'
        : 'Yunji typography guidelines: system fonts, type scale, weights and line heights',
    },
  ];

  return (
    <div className="yunji-design-foundations">
      <TiltCard as="section" className="yunji-token-panel" data-reveal-surface>
        <div className="yunji-token-intro">
          <h3>
            <TextReveal>{zh ? '从规范到实现' : 'From guidelines to implementation'}</TextReveal>
          </h3>
          <p>
            {zh
              ? '用颜色、字号、字重与行高建立界面层级。将基础样式整理成 Token，与开发统一命名，并在 TDesign 组件基础上按业务需要补充。'
              : 'Color, size, weight and line height define the interface hierarchy. We named shared style tokens with engineering and extended TDesign components where the product needed them.'}
          </p>
        </div>
        <div className="yunji-token-details">
          <dl className="yunji-color-tokens">
            {[
              ['#1A79FF', 'brand–50', zh ? '品牌色 · 标准状态' : 'Brand · Default state'],
              ['#F73149', 'error–50', zh ? '功能色 · 错误反馈' : 'Functional · Error feedback'],
              ['#222222', 'grey–80', zh ? '中性色 · 正文与标题' : 'Neutral · Body and headings'],
            ].map(([color, token, usage]) => (
              <div key={token}>
                <dt>
                  <span
                    className="yunji-token-swatch"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                  <code>{token}</code>
                </dt>
                <dd>{color}</dd>
                <dd>{usage}</dd>
              </div>
            ))}
          </dl>
          <p className="yunji-type-spec">
            <strong>{zh ? '系统字体 · 常规 / 中等字重' : 'System fonts · Regular / Medium'}</strong>
            <span>
              {zh
                ? '标题 32/44 · 正文 14/20 · 辅助 12/17'
                : 'Heading 32/44 · Body 14/20 · Meta 12/17'}
            </span>
          </p>
        </div>
      </TiltCard>
      {guidelines.map(({ id, file, title, width, height, alt }) => (
        <figure className="yunji-guideline" key={id}>
          <figcaption>
            <h3 id={id}>{title}</h3>
            <span>{zh ? '图内纵向滚动' : 'Scroll inside to browse'}</span>
          </figcaption>
          <OverlayScrollArea className="yunji-guidelines-scroll" aria-labelledby={id}>
            <img
              src={`${basePath}/projects/yunji/${file}`}
              width={width}
              height={height}
              alt={alt}
              loading="lazy"
              decoding="async"
            />
          </OverlayScrollArea>
        </figure>
      ))}
    </div>
  );
}

function ProjectMilestones({ zh }: { zh: boolean }) {
  const groups = [
    {
      id: 'sharing',
      title: zh
        ? '代表业务，分享设计实践。'
        : 'Representing the business. Sharing the design practice.',
      description: zh
        ? '我代表业务在事业部内分享云迹的产品设计，围绕信息层级、核心工作界面与关键设计取舍，介绍从内部孵化到产品落地的设计实践。'
        : 'I represented the business in a design presentation within the division, sharing Yunji’s information hierarchy, core workspace and key design decisions from incubation through delivery.',
      captions: zh
        ? [
            '事业部分享：讲解云迹的信息层级与工作界面。',
            '事业部分享：介绍产品设计实践与后续迭代方向。',
          ]
        : [
            'Division presentation: Yunji’s information hierarchy and workspace.',
            'Division presentation: design practice and directions for iteration.',
          ],
    },
    {
      id: 'launch',
      title: zh ? '从内部验证，走向对外推广。' : 'From internal validation to a wider audience.',
      description: zh
        ? '云迹在事业部内达成 MVP 产品目标，随后成为重点项目，并作为腾讯乐享 2.0 的核心持续演进。产品进一步出现在腾讯云峰会与企业活动的展示中，成为面向企业客户介绍内容协同、知识管理与 AI 应用的产品实践。'
        : 'After meeting its internal MVP goals, Yunji became a priority initiative and the core of Tencent Lexiang 2.0. The product subsequently appeared in Tencent Cloud summit and enterprise event presentations, bringing its content collaboration, knowledge management and AI capabilities to business audiences.',
      captions: zh
        ? [
            '腾讯云城市峰会：企业协同办公与知识沉淀场景。',
            '企业活动：腾讯乐享知识库与客户应用案例。',
            '腾讯云 AI 产业应用峰会：知识库建设与 AI 落地。',
            '腾讯云城市峰会：企业知识组织与 AI 助手。',
          ]
        : [
            'Tencent Cloud City Summit: collaboration and knowledge retention.',
            'Enterprise event: Lexiang knowledge bases and a customer use case.',
            'Tencent Cloud AI industry summit: knowledge bases and AI adoption.',
            'Tencent Cloud City Summit: enterprise knowledge and AI assistants.',
          ],
    },
  ];
  return (
    <div className="yunji-milestones">
      {groups.map((group) => (
        <section className="yunji-milestone" key={group.id}>
          <h3>
            <TextReveal granularity="line">{group.title}</TextReveal>
          </h3>
          <p>
            <TextReveal granularity="line">{group.description}</TextReveal>
          </p>
          <div className="yunji-photo-grid">
            {group.captions.map((caption, index) => (
              <figure key={caption} data-reveal-surface>
                <a
                  href={`${basePath}/projects/yunji/${group.id}-${index + 1}.webp`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={zh ? '打开照片查看细节' : 'Open photo to view details'}
                >
                  <img
                    src={`${basePath}/projects/yunji/${group.id}-${index + 1}.webp`}
                    alt={caption}
                    loading="lazy"
                    decoding="async"
                    width="1800"
                    height="1350"
                  />
                </a>
                <figcaption>
                  <TextReveal granularity="line">{caption}</TextReveal>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </div>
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
            {'reflectionHeadings' in chapter ? (
              <div className="yunji-reflection-points">
                {chapter.paragraphs.map((paragraph, i) => (
                  <section key={i}>
                    <span className="yunji-reflection-number">0{i + 1}</span>
                    <h3>
                      <TextReveal>{copy(chapter.reflectionHeadings[i])}</TextReveal>
                    </h3>
                    <p>
                      <TextReveal granularity="line">{copy(paragraph)}</TextReveal>
                    </p>
                  </section>
                ))}
              </div>
            ) : (
              <div className="yunji-copy">
                {chapter.paragraphs.map((p, i) => (
                  <p key={i}>
                    <TextReveal granularity="line" delay={i * 80}>
                      {copy(p)}
                    </TextReveal>
                  </p>
                ))}
              </div>
            )}
            {chapter.id === 'system' && (
              <div className="yunji-pillars">
                {[
                  [
                    '组织管理',
                    'Organize',
                    '用知识库与目录建立内容归属',
                    'Give knowledge a home and a clear structure',
                  ],
                  [
                    '编辑协作',
                    'Collaborate',
                    '围绕同一份文档编辑、讨论与维护',
                    'Edit, discuss and maintain shared documents',
                  ],
                  [
                    '利用分享',
                    'Put knowledge to work',
                    '以任务、表格和分享衔接业务行动',
                    'Connect tasks, databases and sharing to action',
                  ],
                ].map(([cn, en, desc, descEn], i) => (
                  <TiltCard key={en} data-reveal-surface>
                    <span className="yunji-pillar-number">0{i + 1}</span>
                    <h3>
                      <TextReveal>{zh ? cn : en}</TextReveal>
                    </h3>
                    <p>{zh ? desc : descEn}</p>
                  </TiltCard>
                ))}
              </div>
            )}
            {chapter.id === 'navigation' && (
              <ol
                className="yunji-hierarchy"
                aria-label={zh ? '保留的四层组织结构' : 'The retained four-level hierarchy'}
              >
                {(zh
                  ? ['公司', '团队知识库', '单个知识库', '文档']
                  : ['Company', 'Team Knowledge Hub', 'Individual knowledge base', 'Document']
                ).map((label, i) => (
                  <TiltCard as="li" key={label} data-reveal-surface>
                    <span className="yunji-hierarchy-number">0{i + 1}</span>
                    <TextReveal>{label}</TextReveal>
                  </TiltCard>
                ))}
              </ol>
            )}
            {'image' in chapter && <Figure id={chapter.image} caption={chapter.caption} zh={zh} />}
            {'secondaryImage' in chapter && (
              <Figure id={chapter.secondaryImage} caption={chapter.secondaryCaption} zh={zh} />
            )}
            {chapter.id === 'delivery' && <InternalUseGallery zh={zh} />}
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
            {chapter.id === 'mobile' && <YunjiMobileEvidence zh={zh} />}
            {chapter.id === 'design-system' && <YunjiDesignFoundations zh={zh} />}
            {chapter.id === 'delivery' && <ProjectMilestones zh={zh} />}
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
