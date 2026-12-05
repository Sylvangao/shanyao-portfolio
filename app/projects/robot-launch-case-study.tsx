'use client';

import { IconUser, IconTools, IconCalendar, IconPresentation } from '@tabler/icons-react';
import { TiltCard } from '../components/tilt-card';
import { useLanguage } from '../use-language';
import { SiteHeader } from '../site-header';
import { SiteFooter } from '../site-footer';
import { TextReveal } from '../text-reveal';
import { ProjectBack, ProjectMeta } from './project-chrome';
import {
  launchChapters,
  launchDecisions,
  launchOverview,
  launchReflection,
  launchSlides,
  type LaunchSlide,
} from './robot-launch-content';

function LaunchFactIcon({ index }: { index: number }) {
  const Icon = [IconUser, IconTools, IconCalendar, IconPresentation][index];
  return <Icon className="yunji-fact-icon" size={19} stroke={1.5} aria-hidden="true" />;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const navigation = {
  triggerId: 'launch-index',
  links: [
    { id: 'launch-context', zh: '项目背景', en: 'Context' },
    { id: 'launch-expression', zh: '关键设计判断', en: 'Design decisions' },
    { id: 'launch-delivery', zh: '制作交付', en: 'Production' },
    { id: 'launch-reflection', zh: '设计复盘', en: 'Reflection' },
  ],
};

function LaunchSlideFigure({ number, zh }: { number: LaunchSlide; zh: boolean }) {
  const source = `${basePath}/projects/robot-launch/slides/slide-${String(number).padStart(3, '0')}.jpg`;
  const caption = launchSlides[number][zh ? 0 : 1];
  return (
    <figure className="launch-slide">
      <a
        href={source}
        target="_blank"
        rel="noreferrer"
        aria-label={
          zh ? `查看成稿第 ${number} 页：${caption}` : `Open Keynote slide ${number}: ${caption}`
        }
      >
        <img src={source} alt="" loading="lazy" decoding="async" width="1600" height="680" />
      </a>
      <figcaption>
        <span>{zh ? `成稿 ${number}` : `Slide ${number}`}</span>
        {caption}
      </figcaption>
    </figure>
  );
}

export function RobotLaunchCaseStudy() {
  const lang = useLanguage();
  const zh = lang === 'zh';
  const copy = (pair: readonly [string, string]) => pair[zh ? 0 : 1];
  return (
    <main
      id="top"
      className="project-detail-page yunji-case launch-case"
      lang={zh ? 'zh-CN' : 'en'}
    >
      <SiteHeader
        active="work"
        lang={lang}
        languagePath="/projects/robot-launch/"
        caseNavigation={navigation}
      />
      <div className="yunji-ambient" aria-hidden="true" />
      <header className="yunji-hero yunji-width">
        <ProjectBack href={`../../work/?lang=${lang}`} className="yunji-back" zh={zh} />
        <ProjectMeta company={zh ? '自变量机器人' : 'X Square Robot'} period="2026.04.21" />
        <h1>
          <TextReveal>{zh ? '一个家庭成员的诞生' : 'The Birth of a Family Member'}</TextReveal>
        </h1>
        <p className="launch-subtitle">
          <TextReveal>
            {zh ? 'WALL-B 发布会视觉设计' : 'WALL-B launch presentation design'}
          </TextReveal>
        </p>
        <div className="yunji-intro">
          <p>
            <TextReveal granularity="line">
              {zh
                ? '客户基本只提供了演讲文字稿，几乎没有现成配图。约一周内，我独立完成整场发布会的主视觉、全部配图、演示页面和 Keynote 动效，也负责现场试播与调试。AI 帮我加快出图和试方案，我负责筛选、修正与统一画面，最终有 110 多页用于正式发布。'
                : 'The client provided little beyond a script, with almost no ready-to-use imagery. In about a week, I created the key visual, all slide imagery, the deck and Keynote motion on my own, and handled on-site rehearsal and tuning. AI helped me generate options quickly; I selected, corrected and unified the visuals. More than 110 slides were used at the launch.'}
            </TextReveal>
          </p>
        </div>
        <dl className="yunji-facts">
          {[
            [
              ['我的角色', 'My role'],
              ['独立视觉与动效设计', 'Independent visual & motion designer'],
            ],
            [
              ['设计范围', 'Scope'],
              [
                '主视觉 / 演示页面 / Keynote / 现场调试',
                'Key visual / Slides / Keynote / On-site tuning',
              ],
            ],
            [
              ['制作周期', 'Timeline'],
              ['约一周', 'Approximately one week'],
            ],
            [
              ['正式使用', 'Final presentation'],
              ['110 多页', '110+ slides'],
            ],
          ].map(([label, value], index) => (
            <div key={label[1]}>
              <dt data-reveal-surface>
                <LaunchFactIcon index={index} />
                <TextReveal delay={350}>{copy(label as [string, string])}</TextReveal>
              </dt>
              <dd>{copy(value as [string, string])}</dd>
            </div>
          ))}
        </dl>
      </header>
      <figure className="yunji-width launch-stage">
        <img
          src={`${basePath}/projects/robot-launch/launch-stage.webp`}
          width="2160"
          height="1440"
          alt={
            zh
              ? '一个家庭成员的诞生发布会现场，演讲者与主屏幕'
              : 'The launch presentation on stage with the speaker'
          }
        />
        <figcaption>
          {zh
            ? '「一个家庭成员的诞生」正式发布会现场'
            : '“The Birth of a Family Member” · Launch event'}
        </figcaption>
      </figure>
      <section
        id="launch-direction"
        className="yunji-width launch-selected"
        aria-labelledby="launch-selected-title"
      >
        <h2 id="launch-selected-title">
          {zh ? '从开场主视觉到技术图解' : 'From opening visual to technical diagram'}
        </h2>
        <a className="launch-overview-link" href="#launch-deck-overview">
          {zh ? '跳到发布会成稿总览 ↓' : 'Jump to the launch deck overview ↓'}
        </a>
        <div className="launch-slide-grid" data-columns="2">
          <LaunchSlideFigure number={1} zh={zh} />
          <LaunchSlideFigure number={54} zh={zh} />
        </div>
      </section>
      <nav
        id="launch-index"
        className="yunji-index yunji-width"
        aria-label={zh ? '案例章节' : 'Case study navigation'}
      >
        {navigation.links.map((link, i) => (
          <a href={`#${link.id}`} key={link.id}>
            <span>0{i + 1}</span>
            {zh ? link.zh : link.en}
          </a>
        ))}
      </nav>
      <article className="yunji-story yunji-width">
        {launchChapters.map((chapter, index) => (
          <section className="yunji-chapter" id={chapter.id} key={chapter.id}>
            <div className="yunji-chapter-heading">
              {chapter.id === 'launch-delivery' && (
                <span id="launch-production" aria-hidden="true" />
              )}
              <p className="yunji-eyebrow">{`${String(index + 1).padStart(2, '0')} / ${copy(chapter.label)}`}</p>
              <h2>
                <TextReveal granularity="line">{copy(chapter.title)}</TextReveal>
              </h2>
            </div>
            <div className="yunji-copy">
              {chapter.paragraphs.map((paragraph, i) => (
                <p key={i}>
                  <TextReveal granularity="line">{copy(paragraph)}</TextReveal>
                </p>
              ))}
            </div>
            {chapter.id === 'launch-delivery' && (
              <figure className="yunji-figure" id="launch-deck-overview" data-reveal-surface>
                <a
                  href={`${basePath}/projects/robot-launch/deck-overview.png`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={copy(launchOverview.open)}
                >
                  <img
                    src={`${basePath}/projects/robot-launch/deck-overview.png`}
                    width="2317"
                    height="1452"
                    loading="lazy"
                    decoding="async"
                    alt={copy(launchOverview.label)}
                  />
                </a>
                <figcaption>
                  <TextReveal granularity="line">
                    {`${copy(launchOverview.label)} · ${copy(launchOverview.caption)}`}
                  </TextReveal>
                </figcaption>
              </figure>
            )}
            {chapter.id === 'launch-expression' && (
              <div className="launch-expression-themes">
                {launchDecisions.map((decision, i) => (
                  <section className="launch-decision" key={decision.title[1]}>
                    <header>
                      <span className="yunji-reflection-number" aria-hidden="true">
                        0{i + 1}
                      </span>
                      <div>
                        <h3>{copy(decision.title)}</h3>
                        <p>{copy(decision.text)}</p>
                      </div>
                    </header>
                    <div className="launch-slide-grid" data-columns={decision.columns}>
                      {decision.slides.map((number) => (
                        <LaunchSlideFigure key={number} number={number} zh={zh} />
                      ))}
                    </div>
                    <ul
                      className="launch-clip-links"
                      aria-label={zh ? '对应现场片段' : 'Related launch clips'}
                    >
                      {decision.clips.map((clip) => (
                        <li key={clip.seconds}>
                          <a
                            href={`https://www.bilibili.com/video/BV1RhoYBtEKJ/?t=${clip.seconds}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {copy(clip.label)} · {clip.time} ↗
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            )}
          </section>
        ))}
        <section
          className="yunji-chapter yunji-reflection launch-reflection"
          id="launch-reflection"
          aria-labelledby="launch-reflection-title"
        >
          <div className="yunji-chapter-heading">
            <p className="yunji-eyebrow">{zh ? '04 / 设计复盘' : '04 / Reflection'}</p>
            <h2 id="launch-reflection-title">{copy(launchReflection.title)}</h2>
          </div>
          <div className="yunji-copy">
            <p>{copy(launchReflection.intro)}</p>
          </div>
          <div className="yunji-reflection-points">
            {launchReflection.points.map(({ title, body }, index) => (
              <TiltCard as="section" className="case-detail-card" key={title[1]}>
                <span className="yunji-reflection-number" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{copy(title)}</h3>
                <p>{copy(body)}</p>
              </TiltCard>
            ))}
          </div>
        </section>
      </article>
      <section
        id="launch-video"
        className="yunji-width launch-video"
        aria-labelledby="launch-video-title"
      >
        <div className="launch-video-heading">
          <h2 id="launch-video-title">{zh ? '观看完整发布会' : 'Watch the full launch'}</h2>
          <a href="https://www.bilibili.com/video/BV1RhoYBtEKJ/" target="_blank" rel="noreferrer">
            {zh ? '在 B 站观看 ↗' : 'Watch on Bilibili ↗'}
          </a>
        </div>
        <div className="launch-video-frame">
          <iframe
            src="https://player.bilibili.com/player.html?bvid=BV1RhoYBtEKJ&page=1&autoplay=0"
            title={zh ? '自变量机器人发布会完整回顾' : 'X Square Robot full launch presentation'}
            allow="fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            loading="lazy"
          />
        </div>
        <p>
          {zh
            ? '完整发布会回顾 · 可直接播放，观看演示页面、动效与现场讲述。'
            : 'Full launch recording · Explore the slides, animation and live presentation.'}
        </p>
      </section>
      <div className="yunji-return yunji-width">
        <a href={`../../work/?lang=${lang}`} data-reveal-surface>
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
        <a href="#top">{zh ? '回到顶部' : 'Back to top'} ↑</a>
      </div>
      <SiteFooter lang={lang} />
    </main>
  );
}
