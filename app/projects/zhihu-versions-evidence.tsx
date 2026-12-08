import { imageSizes, responsiveImage } from '../responsive-image';
import type { ArchiveSection } from './archive-content';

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
      '让推荐和搜索各有清楚的入口，把节气等表达留给搜索里的合适时机。',
      'Keep recommendations and search easy to distinguish; reserve seasonal touches for the right moments in search.',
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
      '让刘看山用当天的祝福或知龄回应用户。用独立弹窗承载，不混进普通通知。',
      'Let Liu Kanshan mark the day with a greeting or time on Zhihu. Keep it distinct from routine notifications.',
    ],
  },
] as const;

export function CommunityJourney({ zh }: { zh: boolean }) {
  const i = zh ? 0 : 1;
  return (
    <figure className="zhihu-community-journey" aria-labelledby="zhihu-journey-caption">
      <figcaption id="zhihu-journey-caption">
        <strong>{zh ? '社区体验地图' : 'Community journey map'}</strong>
        <span>
          {zh
            ? '从第一次打开知乎到开始参与，选出值得重点设计的时刻。曲线只表达定性变化，不代表评分。'
            : 'Follow someone from their first visit to taking part, and identify the moments worth designing. The curve is qualitative, not a set of scores.'}
        </span>
      </figcaption>
      <svg
        className="zhihu-journey-curve"
        viewBox="0 0 700 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="zhihu-curve-fill" x2="0" y2="1">
            <stop stopColor="#a3c7fc" stopOpacity=".5" />
            <stop offset="1" stopColor="#e6f0fe" stopOpacity=".13" />
          </linearGradient>
        </defs>
        <path
          d="M0 26h700M0 54h700M0 82h700M0 110h700"
          stroke="currentColor"
          opacity=".17"
          strokeDasharray="3 6"
        />
        <path
          d="M50 84C86 81 111 75 150 67S217 46 250 40S314 20 350 20S417 30 450 47S512 107 550 107S611 55 650 43V120H50Z"
          fill="url(#zhihu-curve-fill)"
        />
        <path
          d="M50 84C86 81 111 75 150 67S217 46 250 40S314 20 350 20S417 30 450 47S512 107 550 107S611 55 650 43"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        {[
          [50, 84],
          [150, 67],
          [250, 40],
          [350, 20],
          [450, 47],
          [550, 107],
          [650, 43],
        ].map(([cx, cy], n) => (
          <circle key={cx} cx={cx} cy={cy} r={n === 0 || n > 4 ? 5.5 : 3} fill="currentColor" />
        ))}
      </svg>
      <ol className="zhihu-journey-summary" aria-hidden="true">
        {stages.map(({ name, mood }, n) => (
          <li key={name[0]} data-priority={n === 0 || n > 4 ? 'true' : undefined}>
            <strong>{name[i]}</strong>
            <span>{mood[i]}</span>
          </li>
        ))}
      </ol>
      <ol className="zhihu-journey-details">
        {stages.map(({ name, mood, action, need, response }, n) => (
          <li key={name[0]} data-priority={n === 0 || n > 4 ? 'true' : undefined}>
            <div className="zhihu-journey-stage-label">
              <span aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>
              <h4>{name[i]}</h4>
              <p>{mood[i]}</p>
            </div>
            <dl>
              <div>
                <dt>{zh ? '行为与触点' : 'Actions & touchpoints'}</dt>
                <dd>{action[i]}</dd>
              </div>
              <div>
                <dt>{zh ? '需求或疑虑' : 'Need or concern'}</dt>
                <dd>{need[i]}</dd>
              </div>
              <div>
                <dt>{zh ? '设计回应' : 'Design response'}</dt>
                <dd>{response[i]}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function PersonalizationResult({ zh }: { zh: boolean }) {
  const i = zh ? 0 : 1;
  const dropOffs = [
    [['性别', 'Gender'], '5.1%'],
    [['年龄', 'Age'], '14.5%'],
    [['兴趣', 'Interests'], '15.6%'],
    [['推荐关注', 'Suggested follows'], '1.9%'],
  ] as const;
  return (
    <section className="zhihu-onboarding-result" aria-labelledby="zhihu-result-title">
      <div>
        <h4 id="zhihu-result-title">{zh ? '新手引导完成情况' : 'Onboarding completion'}</h4>
        <p className="zhihu-result-main">
          67<span>%</span>
        </p>
        <p>{zh ? '完整填写推荐设置' : 'completed the full personalization flow'}</p>
      </div>
      <div>
        <p>
          {zh
            ? '按步骤看，年龄和兴趣的流失较高。流失包含跳过和退出，超过 95% 属于跳过，不能等同于离开 App。'
            : 'Age and interests had the highest step-level drop-off. This measure includes skips and exits. More than 95% were skips, not people leaving the app.'}
        </p>
        <dl>
          {dropOffs.map(([label, value]) => (
            <div key={value}>
              <dt>{label[i]}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// Use the cropped delivery width, not the full grid column, for the tall UI screenshots.
const evidenceVariants: Readonly<Record<string, readonly number[]>> = {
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
  return {
    sizes,
    srcSet: [
      ...variants.map((size) => `${src.slice(0, -5)}-${size}w.webp ${size}w`),
      `${src} ${width}w`,
    ].join(', '),
  };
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
      {evidence.map(({ src, caption, width, height }) => (
        <figure className="yunji-figure" key={src}>
          <a href={src} target="_blank" rel="noreferrer">
            <img
              src={src}
              {...versionImageWidths(src, width, layout, evidence.length)}
              width={width}
              height={height}
              alt={caption[i]}
              loading="lazy"
              decoding="async"
            />
          </a>
          <figcaption>{caption[i]}</figcaption>
        </figure>
      ))}
    </div>
  );
}
