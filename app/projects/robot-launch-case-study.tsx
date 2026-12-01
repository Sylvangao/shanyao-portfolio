'use client';

import { IconUser, IconTools, IconCalendar, IconPresentation } from '@tabler/icons-react';
import { TiltCard } from '../components/tilt-card';
import { useLanguage } from '../use-language';
import { SiteHeader } from '../site-header';
import { SiteFooter } from '../site-footer';
import { TextReveal } from '../text-reveal';
import { ProjectBack, ProjectMeta } from './project-chrome';
import { launchChapters } from './robot-launch-content';

function LaunchFactIcon({ index }: { index: number }) {
  const Icon = [IconUser, IconTools, IconCalendar, IconPresentation][index];
  return <Icon className="yunji-fact-icon" size={19} stroke={1.5} aria-hidden="true" />;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const navigation = {
  triggerId: 'launch-index',
  links: [
    { id: 'launch-context', zh: '项目背景', en: 'Context' },
    { id: 'launch-direction', zh: '视觉思路', en: 'Visual direction' },
    { id: 'launch-expression', zh: '具体表达', en: 'Visual approaches' },
    { id: 'launch-production', zh: '页面制作', en: 'Production' },
    { id: 'launch-delivery', zh: '正式交付', en: 'Delivery' },
  ],
};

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
            {zh
              ? '让技术能力，成为可以想象的日常。'
              : 'Making technology tangible in everyday life.'}
          </TextReveal>
        </p>
        <div className="yunji-intro">
          <p>
            <TextReveal granularity="line">
              {zh
                ? '甲方仅提供文案，我独立完成自变量机器人「一个家庭成员的诞生」发布会的全部演示画面、主视觉与 Keynote 动效。在约一周内，调用多种 AI 工具将技术文案转译为生活场景、可读图解和概念视觉，并完成发布会现场调试。'
                : 'Starting with client-supplied copy only, I independently created all presentation imagery, the key visual and Keynote animation for X Square Robot’s “The Birth of a Family Member” launch. In approximately one week, I used multiple AI tools to translate technical copy into everyday settings, readable diagrams and conceptual visuals, then tuned the presentation on site.'}
            </TextReveal>
          </p>
        </div>
        <dl className="yunji-facts">
          {[
            [
              ['我的角色', 'My role'],
              ['独立 AI 视觉与动效设计', 'Independent AI visual & motion designer'],
            ],
            [
              ['设计范围', 'Scope'],
              [
                'AI 视觉 / 演示页面 / Keynote / 现场调试',
                'AI visuals / Slides / Keynote / On-site tuning',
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
      <section className="yunji-width launch-video" aria-labelledby="launch-video-title">
        <div className="launch-video-heading">
          <h2 id="launch-video-title">
            {zh ? '在现场，看设计如何展开。' : 'See the design in motion.'}
          </h2>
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
            {(['launch-direction', 'launch-expression', 'launch-production'] as string[]).includes(
              chapter.id,
            ) && (
              <figure className="yunji-figure launch-placeholder-figure">
                <a
                  href={`${basePath}/projects/robot-launch/${chapter.id === 'launch-direction' ? 'visual-direction' : chapter.id === 'launch-expression' ? 'visual-approaches' : 'deck-production'}.webp`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={zh ? '查看配图示意' : 'View illustrative layout'}
                >
                  <img
                    src={`${basePath}/projects/robot-launch/${chapter.id === 'launch-direction' ? 'visual-direction' : chapter.id === 'launch-expression' ? 'visual-approaches' : 'deck-production'}.webp`}
                    width="1536"
                    height="1024"
                    loading="lazy"
                    alt={
                      zh
                        ? `${copy(chapter.label)}：AI 生成的构图与排版示意，非原始成稿`
                        : `${copy(chapter.label)}: AI-generated composition and layout illustration, not original project artwork`
                    }
                  />
                </a>
                <figcaption>
                  {zh
                    ? '配图示意，后续替换为实际 Keynote 成稿。'
                    : 'Illustrative layout; to be replaced with actual Keynote artwork.'}
                </figcaption>
              </figure>
            )}
            {'themes' in chapter && (
              <div className="launch-expression-themes">
                {chapter.themes.map((theme, i) => (
                  <section key={theme.title[1]}>
                    <span className="yunji-reflection-number">{String.fromCharCode(65 + i)}</span>
                    <div>
                      <h3>
                        <TextReveal>{copy(theme.title)}</TextReveal>
                      </h3>
                      <p>
                        <TextReveal granularity="line">{copy(theme.text)}</TextReveal>
                      </p>
                      <a
                        href={`https://www.bilibili.com/video/BV1RhoYBtEKJ/?t=${theme.seconds}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {zh ? '对应现场片段' : 'View in the launch recording'} · {theme.time} ↗
                      </a>
                    </div>
                  </section>
                ))}
              </div>
            )}
            {chapter.id === 'launch-context' && (
              <ol className="launch-timeline">
                {[
                  [
                    ['西安 · 前期准备', 'Xi’an · Preparation'],
                    ['参考调研与制作可行性判断', 'References and production feasibility'],
                  ],
                  [
                    ['北京 · 集中制作', 'Beijing · Production'],
                    ['内容沟通、页面与动效制作', 'Content alignment, slide design and animation'],
                  ],
                  [
                    ['现场 · 试播交付', 'On site · Delivery'],
                    [
                      '结合现场环境调试画面与播放节奏',
                      'On-site visual tuning and presentation pacing',
                    ],
                  ],
                ].map(([title, detail], i) => (
                  <TiltCard as="li" key={i}>
                    <span className="launch-timeline-number">0{i + 1}</span>
                    <h3>{copy(title as [string, string])}</h3>
                    <p>{copy(detail as [string, string])}</p>
                  </TiltCard>
                ))}
              </ol>
            )}
            {chapter.id === 'launch-delivery' && (
              <div className="launch-delivery">
                <div>
                  <strong>150—160</strong>
                  <span>{zh ? '页设计总量' : 'slides designed'}</span>
                </div>
                <div>
                  <strong>110+</strong>
                  <span>{zh ? '页最终使用' : 'slides in the final presentation'}</span>
                </div>
                <a
                  href="https://www.bilibili.com/video/BV1RhoYBtEKJ/"
                  target="_blank"
                  rel="noreferrer"
                >
                  {zh ? '观看官方完整发布会 ↗' : 'Watch the official launch ↗'}
                </a>
              </div>
            )}
          </section>
        ))}
      </article>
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
