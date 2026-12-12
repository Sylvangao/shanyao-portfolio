'use client';

import { useId } from 'react';
import { RollingValue } from '../../components/rolling-value';
import { imageSizes, imageSourceSet, responsiveImage } from '../../responsive-image';
import type { ArchiveSection } from '../archive/archive-content';

const stages = [
  {
    name: ['认知', 'Discover'],
    mood: ['好奇，也有点不确定', 'Curious but uncertain'],
    action: [
      '打开知乎、登录、开始设置推荐。',
      'Open Zhihu, sign in, and start setting up recommendations.',
    ],
    need: [
      '还没看到好内容，就被要求填写信息。为什么现在要填？',
      'Why am I being asked for information before I see anything useful?',
    ],
    response: [
      '先解释这些选择会如何影响推荐，再允许跳过。看山负责欢迎和提示，不挡住登录。',
      'Explain how choices shape recommendations, offer Skip, and let Liu Kanshan welcome people without blocking sign-in.',
    ],
  },
  {
    name: ['探索', 'Explore'],
    mood: ['开始熟悉', 'Getting oriented'],
    action: [
      '浏览首页信息流，也主动搜索感兴趣的内容。',
      'Browse the home feed or search for a topic of interest.',
    ],
    need: [
      '不知道先从哪里看，也不确定搜索能不能找到想要的东西。',
      'It’s not obvious where to start or what search will turn up.',
    ],
    response: [
      '让推荐和搜索各有清楚的入口，避免用户被迫猜它们有什么区别。',
      'Keep recommendations and search easy to distinguish, so readers know where to start.',
    ],
  },
  {
    name: ['获得', 'Find value'],
    mood: ['找到有意思的内容', 'Finding something worthwhile'],
    action: [
      '看推荐、打开内容，遇到提醒或操作提示。',
      'Open recommended content and encounter prompts along the way.',
    ],
    need: [
      '进入阅读后需要专注，不想被跟任务无关的提示打断。',
      'Once I start reading, unrelated prompts get in the way.',
    ],
    response: [
      '提示就近出现在相关操作旁边。需要解释时用气泡，阅读还是页面主角。',
      'Place cues next to the action they explain. Use a prompt bubble only when it helps, so reading remains the focus.',
    ],
  },
  {
    name: ['成就', 'Progress'],
    mood: ['获得认可', 'Feeling recognized'],
    action: [
      '发现自己的成就，查看可以使用的权益。',
      'See achievements and check available benefits.',
    ],
    need: [
      '看见了徽标或权益，但未必知道它为什么出现、有什么用。',
      'A badge or benefit may be visible without explaining why it matters.',
    ],
    response: [
      '先把成就的来由和可用权益说清楚，不用角色代替状态文本。',
      'Explain what was earned and which benefits are available; don’t make the mascot carry essential status information.',
    ],
  },
  {
    name: ['表达', 'Contribute'],
    mood: ['愿意参与', 'Ready to participate'],
    action: [
      '创作、点赞、评论或收藏，与他人互动。',
      'Write, react, comment, save, and interact with others.',
    ],
    need: [
      '刚做完一个操作，先想确认它有没有生效。',
      'After an action, I first need to know whether it worked.',
    ],
    response: [
      '用一致的状态反馈确认操作，表现力放在不妨碍创作和交流的地方。',
      'Confirm actions with consistent feedback. Save expressive details for moments that don’t interrupt writing or conversation.',
    ],
  },
  {
    name: ['冲突', 'Friction'],
    mood: ['着急或受挫', 'Frustrated or unsure'],
    action: ['遇到问题，提交反馈或联系知乎客服。', 'Report a problem or contact Zhihu support.'],
    need: [
      '现在是谁在回我？如果自动回复没解决问题，还能做什么？',
      'Who is replying? If the automated answer doesn’t help, what can I do next?',
    ],
    response: [
      '明确自动回复和人工客服的身份，告诉用户怎么转人工。先让事情继续，不强行展示角色。',
      'Distinguish automated replies from a human and explain how to reach one. Let people move forward instead of forcing in the mascot.',
    ],
  },
  {
    name: ['惊喜', 'Delight'],
    mood: ['感觉被记住', 'Feeling remembered'],
    action: [
      '在生日或入站纪念日收到专属祝福。',
      'Receive a personal greeting on a birthday or Zhihu anniversary.',
    ],
    need: [
      '祝福得与自己的经历有关，才不只是又一个通用弹窗。',
      'A greeting feels personal only if it relates to my own experience.',
    ],
    response: [
      '生日和知龄用独立弹窗承载，不混进普通通知。搜索里的节气彩蛋是另一种设计方向。',
      'Keep birthday and Zhihu anniversary greetings distinct from routine notifications. Seasonal search surprises were another design direction.',
    ],
  },
] as const;

export function CommunityJourney({ zh }: { zh: boolean }) {
  const i = zh ? 0 : 1;
  const id = useId();
  const points = [84, 67, 40, 20, 47, 107, 43].map((y, n) => ({ x: 50 + n * 100, y }));
  const slopes = [-0.09, -0.2, -0.23, 0, 0.45, 0, -0.38];
  const line = points.slice(1).reduce((d, b, n) => {
    const a = points[n];
    const dx = (b.x - a.x) / 3;
    return `${d} C${a.x + dx} ${a.y + dx * slopes[n]} ${b.x - dx} ${b.y - dx * slopes[n + 1]} ${b.x} ${b.y}`;
  }, `M${points[0].x} ${points[0].y}`);
  return (
    <figure className="zhihu-community-journey" aria-labelledby={`${id}-caption`}>
      <figcaption id={`${id}-caption`}>
        <strong>
          {zh
            ? '情感化设计：在对的时刻回应用户'
            : 'Designing for the moments that need a human touch'}
        </strong>
        <span>
          {zh
            ? '团队从手绘工作坊记录中整理出七个阶段。曲线是定性观察，不是评分；每个节点下方对应一个阶段，列出情绪、触点、疑虑和设计回应。'
            : 'The team distilled its workshop map into seven stages. The curve is qualitative, not scored. Each point aligns with a stage’s emotions, touchpoints, concerns, and design response.'}
        </span>
      </figcaption>
      <p className="zhihu-journey-scroll-tip" id={`${id}-scroll`}>
        {zh ? '左右滑动，查看完整旅程。' : 'Scroll sideways to see the full journey.'}
      </p>
      <div
        className="zhihu-journey-table-scroll"
        role="region"
        aria-labelledby={`${id}-caption`}
        aria-describedby={`${id}-scroll`}
        tabIndex={0}
      >
        <table className="zhihu-journey-table">
          <colgroup>
            <col className="zhihu-journey-row-heading" />
            <col span={7} />
          </colgroup>
          <thead>
            <tr className="zhihu-journey-graph-row" aria-hidden="true">
              <td className="zhihu-journey-sticky">{zh ? '情绪走势' : 'Emotional arc'}</td>
              <td colSpan={7}>
                <div className="zhihu-journey-chart" aria-hidden="true">
                  <svg
                    className="zhihu-journey-curve"
                    viewBox="0 0 700 120"
                    preserveAspectRatio="none"
                    focusable="false"
                  >
                    <defs>
                      <linearGradient id={`${id}-fill`} x2="0" y2="1">
                        <stop stopColor="#bad4fb" stopOpacity=".54" />
                        <stop offset="1" stopColor="#ecf3fe" stopOpacity=".18" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 27h700M0 67h700M0 107h700"
                      stroke="currentColor"
                      opacity=".13"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path d={`${line} V120H50Z`} fill={`url(#${id}-fill)`} />
                    <path
                      d={line}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  {points.map(({ x, y }) => (
                    <span
                      className="zhihu-journey-dot"
                      key={x}
                      style={{ left: `${x / 7}%`, top: `${y / 1.2}%` }}
                    />
                  ))}
                </div>
              </td>
            </tr>
            <tr>
              <th scope="col" className="zhihu-journey-sticky">
                {zh ? '旅程阶段' : 'Stage'}
              </th>
              {stages.map(({ name }, n) => (
                <th scope="col" key={name[0]}>
                  <span>{String(n + 1).padStart(2, '0')}</span>
                  <strong>{name[i]}</strong>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(
              [
                ['mood', '情绪感受', 'Emotion'],
                ['action', '行为与触点', 'Touchpoints'],
                ['need', '需求与疑虑', 'Needs & doubts'],
                ['response', '设计回应', 'Design response'],
              ] as const
            ).map(([key, cn, en]) => (
              <tr key={key} data-journey-row={key}>
                <th scope="row" className="zhihu-journey-sticky">
                  {zh ? cn : en}
                </th>
                {stages.map((stage) => (
                  <td key={stage.name[0]}>{stage[key][i]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

const onboardingSignals = [
  [
    '更容易填',
    'Easier to answer',
    '把输入出生年份改为点选年龄段。生日另行填写，也可跳过。',
    'Tap an age range instead of typing a birth year. The birthday is separate and optional.',
  ],
  [
    '更具体的信号',
    'More specific signals',
    '年龄段、主动选择的兴趣和关注对象，比只知道用户注册了更能说明他想看什么。',
    'An age range, chosen topics, and follows tell us more about what a user wants to see than sign-up alone.',
  ],
  [
    '首屏推荐更贴近用户',
    'A more relevant first feed',
    '用这些信息帮助冷启动，让首屏内容和推荐关注有更明确的依据。',
    'Use these signals to seed the first feed and suggest accounts from the start.',
  ],
] as const;

export function PersonalizationResult({ zh }: { zh: boolean }) {
  return (
    <section
      className="zhihu-onboarding-result zhihu-onboarding-outcome"
      aria-labelledby="zhihu-result-title"
    >
      <div className="zhihu-outcome-heading">
        <p>{zh ? '结果 · 新手引导' : 'RESULTS · ONBOARDING'}</p>
        <h3 id="zhihu-result-title">
          {zh
            ? '更多人愿意填，推荐才有更好的起点'
            : 'More people answered, giving recommendations a better start'}
        </h3>
      </div>
      <dl className="zhihu-outcome-metrics">
        <div>
          <dt>{zh ? '相比原版 · 填写率绝对提升' : 'vs. previous flow · reported absolute lift'}</dt>
          <dd className="zhihu-result-main" data-metric="lift">
            <RollingValue value="58.6%" arrow />
          </dd>
        </div>
        <div>
          <dt>{zh ? '新版 · 完整填写率' : 'New flow · full completion'}</dt>
          <dd className="zhihu-result-main" data-metric="completion">
            <RollingValue value="67%" />
          </dd>
        </div>
      </dl>
      <ol className="zhihu-onboarding-signals">
        {onboardingSignals.map(([cn, en, cnBody, enBody]) => (
          <li key={cn}>
            <h4>{zh ? cn : en}</h4>
            <p>{zh ? cnBody : enBody}</p>
          </li>
        ))}
      </ol>
      <p className="zhihu-outcome-note">
        {zh
          ? '58.6% 沿用当时记录的「填写率绝对提升」口径。记录未单列旧版填写率，也没有单独测量推荐准确率。'
          : '58.6% follows the original record’s “absolute lift” label. It did not list the previous completion rate or measure recommendation accuracy separately.'}
      </p>
    </section>
  );
}

// Use the cropped delivery width, not the full grid column, for the tall UI screenshots.
const evidenceVariants: Readonly<Record<string, readonly number[]>> = {
  '8-password-login': [360, 690],
  '8-support-handoff': [360, 690],
  'palette-study': [750, 1280],
  'brand-grammar': [750, 1200],
  'icon-explorations': [900, 1560],
  'icon-guide': [1000, 1600],
  'final-home-v7': [360, 690],
  'final-refresh-v7': [360, 690],
  'final-messages-v7': [360, 690],
  'onboarding-gender': [360, 690],
  'onboarding-age': [360, 690],
  'onboarding-birthday': [360, 690],
  'onboarding-interests': [360, 690],
  'onboarding-creators': [360, 690],
};

function versionImageWidths(
  src: string,
  width: number,
  layout: ArchiveSection['versionEvidenceLayout'],
  count: number,
) {
  const key = src.match(/\/projects\/zhihu-7-8\/([^/]+)\.webp$/)?.[1];
  const variants = key && evidenceVariants[key];
  if (!variants) return responsiveImage(src, count === 1 ? imageSizes.full : imageSizes.column);
  const sizes =
    layout === 'flow'
      ? '(max-width: 760px) 29vw, (max-width: 1220px) 18vw, 214px'
      : layout === 'phones'
        ? count === 3
          ? '(max-width: 560px) 25vw, (max-width: 1150px) 19vw, 219px'
          : '(max-width: 560px) 31vw, (max-width: 985px) 25vw, 255px'
        : layout === 'moments'
          ? '(max-width: 700px) calc(100vw - 24px), 660px'
          : count === 1
            ? '(max-width: 940px) calc(100vw - 24px), 900px'
            : '(max-width: 560px) calc(100vw - 24px), (max-width: 1240px) 48vw, 576px';
  return imageSourceSet(sizes, [
    ...variants.map((size) => ({ url: `${src.slice(0, -5)}-${size}w.webp`, width: size })),
    { url: src, width },
  ]);
}

export function ZhihuVersionFigures({
  evidence,
  layout,
  zh,
}: {
  evidence: NonNullable<ArchiveSection['versionEvidence']>;
  layout?: ArchiveSection['versionEvidenceLayout'];
  zh: boolean;
}) {
  const i = zh ? 0 : 1;
  return (
    <div
      className="zhihu-version-evidence"
      data-count={evidence.length}
      data-layout={layout ?? (evidence.length === 1 ? 'wide' : 'pair')}
    >
      {evidence.map(({ src, caption, width, height }) => {
        const screenshot = (
          <img
            src={src}
            {...versionImageWidths(src, width, layout, evidence.length)}
            width={width}
            height={height}
            alt={caption[i]}
            loading="lazy"
            decoding="async"
          />
        );
        return (
          <figure className="yunji-figure" key={src}>
            {layout === 'moments' || layout === 'role' ? (
              screenshot
            ) : (
              <a href={src} target="_blank" rel="noreferrer">
                {screenshot}
              </a>
            )}
            <figcaption>{caption[i]}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}
