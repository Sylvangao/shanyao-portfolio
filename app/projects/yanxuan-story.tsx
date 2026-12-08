import { imageSizes, responsiveImage } from '../responsive-image';
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { OverlayScrollArea } from '../components/overlay-scroll-area';
import { TiltCard } from '../components/tilt-card';
import { IconBook2, IconBrandAppstore } from '@tabler/icons-react';
import type { Localized } from './archive-content';
import { yanxuanSections } from './yanxuan-sections';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const asset = `${base}/projects/growth-experience`;
const media = `${base}/projects/archive-2023`;

type Props = { zh: boolean };
type Copy = (v: Localized) => string;
function topic(id: string) {
  const section = yanxuanSections.find((entry) => entry.id === id);
  if (!section) throw new Error(`Unknown Yanxuan section: ${id}`);
  return section;
}
function Figure({
  name,
  alt,
  src,
  className = '',
  showCaption = true,
  dimensions,
  sizesHint = imageSizes.column,
}: {
  name?: string;
  alt: string;
  src?: string;
  className?: string;
  showCaption?: boolean;
  dimensions?: readonly [number, number];
  sizesHint?: string;
}) {
  const source = src ?? `${media}/figma-${name}.webp`;
  return (
    <figure className={`yanxuan-figure ${className}`}>
      <img
        src={source}
        {...responsiveImage(source, sizesHint)}
        width={dimensions?.[0]}
        height={dimensions?.[1]}
        loading="lazy"
        decoding="async"
        alt={alt}
      />
      {showCaption && <figcaption>{alt}</figcaption>}
    </figure>
  );
}

function Chapter({
  id,
  number,
  label,
  copy,
  children,
}: {
  id: string;
  number: string;
  label: Localized;
  copy: Copy;
  children: ReactNode;
}) {
  const { title, body } = topic(id);
  return (
    <section className="yunji-chapter yanxuan-chapter" id={id} aria-labelledby={`${id}-title`}>
      <header className="yunji-chapter-heading">
        <p className="yunji-eyebrow">
          {number} / {copy(label)}
        </p>
        <h2 id={`${id}-title`}>{copy(title)}</h2>
      </header>
      {body && (
        <div className="yunji-copy">
          <p>{copy(body)}</p>
        </div>
      )}
      <div className="yanxuan-chapter-content">{children}</div>
    </section>
  );
}

function LearningJourney({ zh }: Props) {
  const stages = zh
    ? [
        [
          '打开手机打发时间',
          '想利用工作或学习之外的碎片时间。',
          '打开知乎，从问答或推荐里偶然发现内容。',
          '无聊，遇到感兴趣的话题时意外惊喜。',
          '打开手机时不一定有明确的学习目标。',
          '问答中露出优质学习资源，让发现自然发生。',
        ],
        [
          '寻找感兴趣的内容',
          '想尽快找到契合兴趣的主题。',
          '浏览分类和推荐，尝试不同的话题。',
          '惊喜过后遇到选择困难。',
          '面对大量内容，没有足够线索判断适不适合。',
          '呈现不同内容的差别；没找到时提供相关试听。',
        ],
        [
          '选择学习内容',
          '想先了解质量，再决定是否付费。',
          '试听或试看，判断内容、价格和预期是否匹配。',
          '试出合适的内容会惊喜；价格不合适会犹豫。',
          '价格和内容价值难以比较，不确定时可能退出。',
          '先让用户试看，犹豫时提供优惠或会员方案。',
        ],
        [
          '学习知识',
          '希望专注并保留当前学习进度。',
          '购买后学习，把内容加入书架，回看学习记录。',
          '从投入、沉浸到可能被信息量压过。',
          '中断后难找回进度，内容太多也会疲劳。',
          '用书架和学习记录接住续读，帮助形成学习计划。',
        ],
        [
          '互动并得到提升',
          '想消化知识，并听到他人的经验。',
          '向讲师提问，与其他读者讨论，在下次学习中复用。',
          '互动有收获，也担心难以坚持，最终获得满足感。',
          '缺少交流；一次消费后没有清楚的回访理由。',
          '设计答疑和讨论入口，用复看与新内容连接下一次学习。',
        ],
      ]
    : [
        [
          'Open the phone',
          'Make something of spare time.',
          'Open Zhihu and come across content in Q&A or recommendations.',
          'Boredom gives way to surprise when something catches the eye.',
          'There is spare time but not always a clear learning goal.',
          'Surface useful learning content naturally in the Q&A feed.',
        ],
        [
          'Find something interesting',
          'Find a topic worth exploring.',
          'Browse categories and recommendations, trying different topics.',
          'Curiosity turns into choice overload.',
          'Too few cues help a reader choose between many options.',
          'Show what sets titles apart and offer related previews when nothing fits.',
        ],
        [
          'Choose what to learn',
          'Know the quality before deciding to pay.',
          'Sample the content and compare its value with the price.',
          'A good sample is a pleasant surprise; price can bring hesitation.',
          'If value is hard to judge, the reader may leave.',
          'Offer previews first, then an offer or membership where it helps.',
        ],
        [
          'Learn',
          'Focus on the material and keep track of progress.',
          'Buy, learn, save to the shelf, and return to the learning history.',
          'Immersion can give way to information overload.',
          'Interruptions break momentum and abundant material can feel tiring.',
          'Use the shelf and learning history to help readers resume and plan.',
        ],
        [
          'Discuss and build skills',
          'Make sense of the material and learn from other people.',
          'Ask instructors, discuss with readers, and apply what was learned.',
          'Discussion feels rewarding, with some worry about keeping the habit.',
          'Without discussion or a reason to return, the experience can end after one purchase.',
          'Connect discussion, reviews, and further reading to the next learning session.',
        ],
      ];
  const moods = zh
    ? ['无聊', '惊喜', '选择困难', '沉浸', '负担', '互动', '担心', '满足']
    : [
        'Bored',
        'Surprise',
        'Too much choice',
        'Immersed',
        'Overload',
        'Engaged',
        'Uncertain',
        'Satisfied',
      ];
  const nodes = [
    [36, 99],
    [163, 44],
    [288, 91],
    [481, 28],
    [631, 83],
    [749, 40],
    [855, 69],
    [966, 15],
  ];
  return (
    <section className="yanxuan-learning" aria-labelledby="learning-journey-title">
      <div className="yanxuan-subhead">
        <p className="yanxuan-kicker">
          {zh ? '知乎大学 / 服务设计' : 'ZHIHU UNIVERSITY / SERVICE DESIGN'}
        </p>
        <h3 id="learning-journey-title">
          {zh ? '从一次发现，到下一次学习' : 'From first discovery to coming back to learn'}
        </h3>
      </div>
      <figure className="yanxuan-journey-map">
        <div className="yanxuan-map-context">
          <div>
            <span>{zh ? '谁' : 'ACTOR'}</span>
            <strong>
              {zh ? '想在碎片时间学习的知乎用户' : 'A Zhihu reader looking to learn in spare time'}
            </strong>
          </div>
          <div>
            <span>{zh ? '场景' : 'SCENARIO'}</span>
            <strong>
              {zh ? '从浏览问答到尝试付费内容' : 'From browsing Q&A to trying paid content'}
            </strong>
          </div>
          <div>
            <span>{zh ? '目标' : 'GOAL'}</span>
            <strong>
              {zh ? '找到适合的内容，并持续学下去' : 'Find worthwhile material and keep learning'}
            </strong>
          </div>
        </div>
        <div className="yanxuan-map-overview">
          <p className="yanxuan-kicker">
            {zh ? '情绪走势 · 定性观察' : 'EMOTIONAL JOURNEY · QUALITATIVE'}
          </p>
          <ol className="yanxuan-map-stage-stripe" aria-hidden="true">
            {stages.map(([title], i) => (
              <li key={title}>
                <span>0{i + 1}</span>
                <strong>{title}</strong>
              </li>
            ))}
          </ol>
          <svg
            className="yanxuan-map-curve"
            viewBox="0 0 1000 128"
            preserveAspectRatio="none"
            role="img"
            aria-label={moods.join(' → ')}
          >
            <defs>
              <linearGradient id="yx-journey-fill" x2="0" y2="1">
                <stop stopColor="#d29b8466" />
                <stop offset="1" stopColor="#f4e2d621" />
              </linearGradient>
            </defs>
            <path
              d="M0 105Q20 103 36 99C85 97 117 45 163 44S226 89 288 91C351 95 425 27 481 28S566 84 631 83C673 81 712 40 749 40S813 68 855 69C905 69 925 19 966 15L1000 12V128H0Z"
              fill="url(#yx-journey-fill)"
            />
            <path
              d="M0 105Q20 103 36 99C85 97 117 45 163 44S226 89 288 91C351 95 425 27 481 28S566 84 631 83C673 81 712 40 749 40S813 68 855 69C905 69 925 19 966 15L1000 12"
              fill="none"
              stroke="#a45741"
              strokeWidth="2.1"
              vectorEffect="non-scaling-stroke"
            />
            {nodes.map(([x, y]) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="4"
                fill="#a45741"
                stroke="#fff9f1"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <div className="yanxuan-map-moods" aria-hidden="true">
            {moods.map((m, i) => (
              <span
                key={m}
                style={
                  {
                    '--emotion-x': `${nodes[i][0] / 10}%`,
                    '--emotion-y': `${nodes[i][1] / 1.28}%`,
                  } as CSSProperties
                }
              >
                {m}
              </span>
            ))}
          </div>
        </div>
        <ol className="yanxuan-map-stages">
          {stages.map(([title, goal, behavior, mood, pain, opportunity], i) => (
            <li key={title} className="yanxuan-map-stage">
              <header>
                <span>0{i + 1}</span>
                <h4>{title}</h4>
              </header>
              <div className="yanxuan-map-stage-main">
                <strong>{zh ? '需求' : 'Need'}</strong>
                <p>{goal}</p>
                <strong>{zh ? '行为与触点' : 'Action & touchpoint'}</strong>
                <p>{behavior}</p>
              </div>
              <div className="yanxuan-map-stage-mood">
                <strong>{zh ? '情绪变化' : 'How it feels'}</strong>
                <p>{mood}</p>
              </div>
              <div className="yanxuan-map-stage-pain">
                <strong>{zh ? '痛点' : 'Friction'}</strong>
                <p>{pain}</p>
              </div>
              <div className="yanxuan-map-stage-opportunity">
                <strong>{zh ? '设计机会' : 'Opportunity'}</strong>
                <p>{opportunity}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="yanxuan-map-detours">
          <p className="yanxuan-kicker">
            {zh ? '两处分支决定是否能继续' : 'TWO MOMENTS THAT CAN BREAK THE JOURNEY'}
          </p>
          <div>
            <strong>{zh ? '没找到感兴趣的内容' : 'Nothing interesting yet'}</strong>
            <span aria-hidden="true">→</span>
            <p>
              {zh
                ? '试听相关推荐；还是不合适就离开。'
                : 'Try a related preview, or leave if it still does not fit.'}
            </p>
          </div>
          <div>
            <strong>
              {zh ? '喜欢内容，但对价格犹豫' : 'Interested, but hesitant about price'}
            </strong>
            <span aria-hidden="true">→</span>
            <p>
              {zh
                ? '对比优惠或会员；买了就进入学习，不买则暂时离开。'
                : 'Consider an offer or membership, then buy to start learning or leave for now.'}
            </p>
          </div>
        </div>
      </figure>
    </section>
  );
}

function useReplayOnView<T extends HTMLElement>(threshold = 0.48) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.04 || preference.matches) {
          delete el.dataset.flipped;
        } else if (entry.intersectionRatio >= threshold) {
          el.dataset.flipped = 'true';
        }
      },
      { threshold: [0, 0.04, threshold] },
    );
    const refresh = () => {
      delete el.dataset.flipped;
      observer.unobserve(el);
      observer.observe(el);
    };
    preference.addEventListener('change', refresh);
    observer.observe(el);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', refresh);
    };
  }, [threshold]);
  return ref;
}

// Align rendered ink, not the CSS boxes: small CJK units descend further than most digits.
let dialMeasure: CanvasRenderingContext2D | null | undefined;

function alignDialInk(root: HTMLElement) {
  dialMeasure ??= document.createElement('canvas').getContext('2d');
  const ctx = dialMeasure;
  const digit = root.querySelector<HTMLElement>('.yanxuan-flap-front');
  if (!ctx || !digit) return;

  const descent = (el: HTMLElement, sample: string) => {
    const style = getComputedStyle(el);
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    return ctx.measureText(sample).actualBoundingBoxDescent || 0;
  };
  const zero = descent(digit, '0');
  root.style.setProperty('--dial-arrow-offset', `${zero}px`);
  for (const node of root.querySelectorAll<HTMLElement>(
    '.yanxuan-roll-unit, .yanxuan-roll-percent',
  )) {
    const offset = zero - descent(node, node.textContent ?? '');
    node.style.setProperty('--dial-label-offset', `${offset}px`);
  }
}

function RollingValue({
  value,
  unit,
  arrow = false,
}: {
  value: string;
  unit?: string;
  arrow?: boolean;
}) {
  const ref = useReplayOnView<HTMLSpanElement>();
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const align = () => alignDialInk(node);
    const observer = new ResizeObserver(align);
    observer.observe(node);
    document.fonts?.addEventListener('loadingdone', align);
    align();
    return () => {
      observer.disconnect();
      document.fonts?.removeEventListener('loadingdone', align);
    };
  }, [ref, value, unit]);

  return (
    <span className="yanxuan-roll-value" ref={ref}>
      <span className="sr-only">{unit ? `${value} ${unit}` : value}</span>
      <span className="yanxuan-roll-visual" aria-hidden="true">
        {[...value].map((c, i) =>
          /[0-9]/.test(c) ? (
            <span key={i} className="yanxuan-flap" style={{ '--digit-index': i } as CSSProperties}>
              <span className="yanxuan-flap-baseline">0</span>
              <span className="yanxuan-flap-rotor">
                <span className="yanxuan-flap-front">{c}</span>
                <span className="yanxuan-flap-back">{(Number(c) + 9) % 10}</span>
              </span>
            </span>
          ) : (
            <span key={i} className={c === '%' ? 'yanxuan-roll-percent' : undefined}>
              {c === ' ' ? '\u00a0' : c}
            </span>
          ),
        )}
        {unit && <span className="yanxuan-roll-unit">{unit}</span>}
        {arrow && (
          <svg
            className="yanxuan-roll-arrow"
            width="16"
            height="14"
            viewBox="0 0 16 14"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M6.7 3.1a1.5 1.5 0 0 1 2.6 0l5 8.7a1.5 1.5 0 0 1-1.3 2.2H3a1.5 1.5 0 0 1-1.3-2.2z"
            />
          </svg>
        )}
      </span>
    </span>
  );
}

function ExperimentReadout({ zh }: Props) {
  const copy: Copy = (pair) => pair[zh ? 0 : 1];
  const factors = [
    {
      title: ['页面更有条理，操作却更难猜', 'A clearer layout, a less obvious gesture'],
      body: [
        'B 将书架独立出来，但想看书架的读者得先判断：是把下方的面板划走，还是直接点书架？这个额外的判断出现在续读的第一步。A 把书架放进熟悉的首页，点开就能接着读。',
        'B gave the shelf its own space, but left readers wondering what to do first: swipe away the panel below, or tap the shelf itself? That extra decision came before they could resume reading. A put the shelf on the familiar home tab, where readers could just tap a title.',
      ],
    },
    {
      title: ['低性能安卓机有稳定性风险', 'Stability risk on lower-end Android devices'],
      body: [
        'A 和 B 都采用 Hybrid 技术方案。和工程团队排查低性能安卓机的表现时，我们发现 B 的崩溃率略有上升。这个发现是评估 B 能否全量上线时的一个风险，但不能据此判定崩溃造成了阅读指标的差距。',
        'Both A and B used a hybrid implementation. When we reviewed performance on lower-end Android devices with engineering, we found a slight increase in the crash rate for B. This mattered when assessing a wider rollout, but it did not establish that crashes caused the difference in reading metrics.',
      ],
    },
  ] as const;
  return (
    <section className="yanxuan-experiment-readout" aria-labelledby="validation-readout-title">
      <div className="yanxuan-readout-intro">
        <p className="yanxuan-kicker">{zh ? '实验复盘' : 'EXPERIMENT READOUT'}</p>
        <h4 id="validation-readout-title">{zh ? '为什么最后选了 A？' : 'Why we chose A'}</h4>
        <p>
          {zh
            ? '我们一开始更看好 B。书架有独立空间，首屏的信息层级更明确，也更符合团队想展示的结构。实验里，B 的三项指标都比旧版好，但提升都不及 A；人均消费时长尤其明显，B 提升 3.5%，A 提升 31.4%。'
            : 'We initially favored B. Giving the shelf its own space made the first screen easier to organize and matched what we wanted it to show. B improved all three measures over the old design, but A improved them more. The biggest gap was time spent per reader: up 3.5% for B versus 31.4% for A.'}
        </p>
      </div>
      <ol className="yanxuan-readout-factors">
        {factors.map(({ title, body }, i) => (
          <li key={title[0]}>
            <span className="yanxuan-kicker" aria-hidden="true">
              0{i + 1}
            </span>
            <h5>{copy(title)}</h5>
            <p>{copy(body)}</p>
          </li>
        ))}
      </ol>
      <p className="yanxuan-readout-decision">
        <strong>{zh ? '决定：采用 A。' : 'Decision: ship A.'}</strong>{' '}
        {zh
          ? 'B 让我们看到了新的首页结构，但这轮改版要解决的是怎么更快接着读。A 的提升更大，也少了一步操作判断。下次尝试独立书架，除了看阅读指标，也要先验证用户能否一次找对入口，以及低性能设备上的稳定性。'
          : 'B showed a different way to organize the tab, but the goal was to help readers get back to reading faster. A performed better and asked less of readers. Before trying a dedicated shelf again, we would check whether readers can find the entry on their first attempt and whether it runs reliably on lower-end devices.'}
      </p>
    </section>
  );
}

function Results({ zh }: Props) {
  const copy: Copy = (pair) => pair[zh ? 0 : 1];
  const rows = topic('validation').results ?? [];
  const end = 35;
  const ticks = [0, 10, 20, 30, 35];
  const chartRef = useReplayOnView<HTMLElement>(0.28);
  return (
    <section className="yanxuan-experiment" id="validation" aria-labelledby="validation-title">
      <header className="yanxuan-experiment-heading">
        <p className="yanxuan-kicker">{zh ? '会员首页 / A/B 实验' : 'MEMBERSHIP TAB / A/B TEST'}</p>
        <h3 id="validation-title">
          {zh
            ? '书架放在哪里，读者才会接着读？'
            : 'Where does a bookshelf help people keep reading?'}
        </h3>
        <p>
          {zh
            ? '两种方案都提升了阅读时长和点击。A 保留熟悉的首页路径并前置书架；B 用独立入口。三项指标中，人均消费时长的差距最大。'
            : 'Both variants improved reading time and clicks. A moved the shelf up on the familiar tab; B gave it a dedicated entry. The largest gap was in reading time per user.'}
        </p>
        <div className="yanxuan-experiment-summary">
          <p className="yanxuan-kicker">
            {zh ? '方案 A · 首页前置书架' : 'VARIANT A · SHELF ON HOME'}
          </p>
          {rows.map(({ label, a }) => (
            <div key={label[0]}>
              <strong>
                <RollingValue value={a.replace(/^\+/, '')} arrow />
              </strong>
              <small>{copy(label)}</small>
            </div>
          ))}
        </div>
      </header>
      <figure className="yanxuan-experiment-chart" ref={chartRef}>
        <div className="yanxuan-chart-head">
          <h4>{zh ? '两种方案的指标提升' : 'Lift by variant'}</h4>
          <div className="yanxuan-chart-legend">
            <span>
              <i />
              {zh ? 'A　首页前置' : 'A · On the home tab'}
            </span>
            <span>
              <i />
              {zh ? 'B　独立入口' : 'B · Dedicated entry'}
            </span>
          </div>
        </div>
        <div className="yanxuan-chart-axis" aria-hidden="true">
          {ticks.map((tick) => (
            <span key={tick} style={{ '--x': `${(tick / end) * 100}%` } as CSSProperties}>
              {tick}%
            </span>
          ))}
        </div>
        <div className="yanxuan-chart-rows">
          {rows.map(({ label, a, b }, index) => (
            <div key={label[0]} className="yanxuan-chart-row" data-primary={index === 0}>
              <div className="yanxuan-chart-metric">
                <h4>{copy(label)}</h4>
                <div className="yanxuan-chart-figures">
                  <span>
                    {a} <small>A</small>
                  </span>
                  <span>
                    {b} <small>B</small>
                  </span>
                </div>
              </div>
              <div className="yanxuan-chart-track" aria-hidden="true">
                {ticks.map((tick) => (
                  <i
                    className="yanxuan-chart-gridline"
                    key={tick}
                    style={{ '--x': `${(tick / end) * 100}%` } as CSSProperties}
                  />
                ))}
                {[
                  ['a', a],
                  ['b', b],
                ].map(([variant, lift]) => (
                  <div
                    key={variant}
                    className="yanxuan-chart-variant"
                    data-variant={variant}
                    style={
                      {
                        '--right': `${(parseFloat(lift) / end) * 100}%`,
                        '--row-index': index,
                      } as CSSProperties
                    }
                  >
                    <span className="yanxuan-chart-span" />
                    <span className="yanxuan-chart-dot" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <figcaption>
          {zh
            ? '以旧版为基准，百分比表示各方案的提升幅度。'
            : 'Percentages show the improvement over the previous version.'}
        </figcaption>
      </figure>
      <ExperimentReadout zh={zh} />
    </section>
  );
}

function System({ zh }: Props) {
  const items = zh
    ? [
        [
          '主题与层级',
          '会员金、支付橙和知乎蓝对应不同场景；相同身份的控件保持一致的用色和标记。实底、描边与文字按钮负责区分操作优先级，不用再靠换色表达。',
        ],
        ['按压与悬停', '统一使用 10% 黑色叠层反馈，主次按钮在任何主题下都能辨认。'],
        ['不可用状态', '按钮整体降为 30% 不透明度，同时保留原有布局。'],
      ]
    : [
        [
          'Theme and hierarchy',
          'Membership gold, payment orange, and Zhihu blue identify different contexts. Controls for the same status reuse color and labels. Solid, outlined, and text buttons communicate priority without needing a new color.',
        ],
        [
          'Pressed and hovered',
          'A 10% black overlay provides consistent feedback while preserving the action hierarchy.',
        ],
        ['Disabled', 'The button reduces to 30% opacity without changing its layout.'],
      ];
  return (
    <div className="yanxuan-system" id="design-system">
      <div className="yanxuan-subhead">
        <p className="yanxuan-kicker">DESIGN SYSTEM</p>
        <h3>{zh ? '从一个按钮，看设计系统怎么用' : 'One button, many states'}</h3>
      </div>
      <div className="yanxuan-system-comparison">
        <figure className="yunji-guideline yanxuan-button-guideline">
          <figcaption>
            <h4 id="yanxuan-button-board">{zh ? '会员按钮规范' : 'Member button guidelines'}</h4>
            <span>{zh ? '图内纵向滚动' : 'Scroll inside to browse'}</span>
          </figcaption>
          <OverlayScrollArea
            className="yunji-guidelines-scroll yanxuan-button-scroll"
            aria-labelledby="yanxuan-button-board"
          >
            <img
              src={`${asset}/system-buttons.webp`}
              alt={
                zh
                  ? '会员按钮：主题、布局、悬停、按压与禁用状态'
                  : 'Member buttons: theme, layout, hover, pressed, and disabled states'
              }
              loading="lazy"
              decoding="async"
            />
          </OverlayScrollArea>
        </figure>
        <div className="yanxuan-system-notes">
          <div>
            <h4>{zh ? '会员身份与控件用色' : 'Color and membership status'}</h4>
            <p>
              {zh
                ? '会员身份会出现在页头、身份标签、权益卡和购买按钮上；同一个控件在不同身份下不一定是同一种颜色。界面用一套一致的色彩和文字层级区分普通、盐选和超级会员，同时让用户在支付、开通或续费时看清首要操作。'
                : 'Membership appears in headers, badges, benefit cards, and purchase buttons. The same component may need different color treatments as the member status changes. Consistent color and labels distinguish standard, Yanxuan, and Super, while keeping the main action clear for purchase, activation, or renewal.'}
            </p>
          </div>
          {items.map(([title, text]) => (
            <div key={title}>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScreenStrip({
  screens,
  zh,
  className = '',
  dimensions = [375, 812],
  sizesHint = '(max-width: 540px) 47vw, (max-width: 1200px) 24vw, 276px',
}: Props & {
  screens: ReadonlyArray<readonly [string, string, string]>;
  className?: string;
  dimensions?: readonly [number, number];
  sizesHint?: string;
}) {
  return (
    <div className={`yanxuan-screen-strip ${className}`}>
      {screens.map(([file, cn, en]) => (
        <Figure
          key={file}
          src={`${asset}/${file}.webp`}
          alt={zh ? cn : en}
          dimensions={dimensions}
          sizesHint={sizesHint}
        />
      ))}
    </div>
  );
}

const storeScreenSizes = '(max-width: 600px) 46vw, 280px';

function MemberIdentity({ zh }: Props) {
  return (
    <section
      className="yanxuan-editorial-block yanxuan-member-identity"
      aria-labelledby="tier-identity-title"
      id="tier-identity"
    >
      <div className="yanxuan-editorial-heading">
        <p className="yanxuan-kicker">
          {zh ? '开通后 · 会员中心' : 'AFTER ACTIVATION · MEMBER CENTER'}
        </p>
        <h3 id="tier-identity-title">
          {zh ? '一眼认出当前的会员身份' : 'Recognize your membership at a glance'}
        </h3>
        <p>
          {zh
            ? '「我的盐选会员」在同一位置展示身份：普通用户是银灰，盐选会员是暖金，超级会员用深蓝衬金色徽章，权益卡也沿用这组配色。开通后，用户从这里确认档位、查看权益和管理会员。'
            : 'My Yanxuan Membership shows the tier in the same place: silver-gray for non-members, warm gold for Yanxuan, and navy with a gold emblem for Super. The Super benefit cards carry the same colors, so members can confirm their tier, find benefits, and manage their plan in one place.'}
        </p>
      </div>
      <ScreenStrip
        zh={zh}
        className="yanxuan-tier-strip"
        dimensions={[400, 865]}
        sizesHint="(max-width: 760px) 31vw, (max-width: 1150px) 19vw, 236px"
        screens={[
          ['tier-super', '超级盐选会员', 'Super Yanxuan'],
          ['tier-yanxuan', '盐选会员', 'Yanxuan member'],
          ['tier-guest', '普通用户', 'Non-member'],
        ]}
      />
      <div className="yanxuan-inline-evidence">
        <Figure
          src={`${asset}/super-ads.webp`}
          alt={
            zh
              ? '会员权益页标出开屏、首页和搜索等广告位置'
              : 'Benefits screen showing ad placements on launch, home, and search'
          }
          dimensions={[400, 865]}
          sizesHint="92px"
          showCaption={false}
        />
        <div>
          <h4>{zh ? '免广告，具体免在哪里？' : 'Which ads are removed?'}</h4>
          <p>
            {zh
              ? '权益页直接标出开屏、首页和搜索等广告位置，用户不用猜「免广告」覆盖哪些页面。'
              : 'The benefits screen shows where ads are removed, including launch, home, and search, so members don’t have to guess what ad-free covers.'}
          </p>
        </div>
      </div>
    </section>
  );
}

function MemberStoreEvolution({ zh }: Props) {
  return (
    <section
      className="yanxuan-store-evolution yanxuan-editorial-block"
      id="store-2-0"
      aria-labelledby="store-evolution-title"
    >
      <div className="yanxuan-editorial-heading">
        <p className="yanxuan-kicker">{zh ? '会员购 1.0 → 2.0' : 'MEMBER STORE 1.0 → 2.0'}</p>
        <h3 id="store-evolution-title">
          {zh ? '从单独的商城，走到会员频道里' : 'Bring the store into the member tab'}
        </h3>
        <p>
          {zh
            ? '1.0 先把商城做成独立入口：首屏是活动、选购指南和会员精选，用户也能按分类接着逛。到了中期的 2.0，会员购作为会员频道的一栏，和故事、知识等内容并列；我的订单、活动、券和选购指南集中在页头。'
            : 'In 1.0, the store had its own destination, with campaigns, buying guides, and member picks on the first screen. In the mid-stage 2.0 design, the store joined stories and knowledge as a tab inside membership. Orders, campaigns, coupons, and buying guides moved together into the header.'}
        </p>
        <p>
          {zh
            ? '2.0 的首屏先交代活动与会员券，下面才进入双列商品流。商品、社区推荐和好物清单放在同一段浏览里：想继续比较的人能接着看，不用在活动页和推荐列表之间来回跳。'
            : 'In 2.0, deals and member coupons come first, then a two-column feed mixes products with community recommendations and buying lists. Shoppers can keep comparing without bouncing between campaign pages and separate lists.'}
        </p>
      </div>
      <div className="yanxuan-store-versions">
        <Figure
          src={`${asset}/store-v1-home.webp`}
          sizesHint={storeScreenSizes}
          dimensions={[375, 812]}
          alt={zh ? '1.0 · 独立商城首页' : '1.0 · Standalone store home'}
        />
        <figure className="yanxuan-figure yanxuan-store-long">
          <OverlayScrollArea
            className="yanxuan-store-viewport"
            aria-label={zh ? '可滚动的会员购 2.0 完整界面' : 'Scrollable Member Store 2.0 screen'}
          >
            <img
              src={`${asset}/store-v2-feed.webp`}
              {...responsiveImage(`${asset}/store-v2-feed.webp`, storeScreenSizes)}
              width={1125}
              height={10539}
              alt={
                zh
                  ? '会员购 2.0：页头活动、会员券和双列推荐流'
                  : 'Member Store 2.0: campaigns, member coupons, and the two-column feed'
              }
              loading="lazy"
              decoding="async"
            />
          </OverlayScrollArea>
          <figcaption>
            <span>{zh ? '2.0 · 会员频道内的商城' : '2.0 · Store inside the member tab'}</span>
            <span className="yanxuan-scroll-hint" aria-hidden="true">
              {zh ? '↓ 在图内滑动' : '↓ Scroll inside'}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function StoryReadingFlow({ zh }: Props) {
  return (
    <section
      className="yanxuan-editorial-block"
      id="story-reading-flow"
      aria-labelledby="story-reading-flow-title"
    >
      <div className="yanxuan-editorial-heading">
        <p className="yanxuan-kicker">
          {zh ? '盐言故事 · 阅读路径' : 'YANYAN STORY · READING FLOW'}
        </p>
        <h3 id="story-reading-flow-title">
          {zh ? '选一篇，读下去，再回来' : 'Find a story, settle in, and come back'}
        </h3>
        <p>
          {zh
            ? '首页给还没想好读什么的人留出几条路：看推荐、逛分类，或从榜单开始。榜单适合从热度开始看，书单则把同一题材的故事收在一起，用简介帮助挑选。进入正文后，封面和榜单让位给文字；章节目录、阅读设置和讨论入口集中在底部。'
            : 'The home screen offers a few ways in before readers know what they want: recommendations, categories, or rankings. Rankings work as a starting point when readers want to see what is popular; themed collections give them a short description of each story before they commit. In the reader, covers and rankings give way to the text, with chapters, reading settings, and discussion in the bottom bar.'}
        </p>
      </div>
      <ScreenStrip
        zh={zh}
        screens={[
          ['story-discover', '发现 · 推荐与分类入口', 'Discover · recommendations and categories'],
          ['story-rank', '热度榜 · 按题材浏览', 'Rankings · browse by genre'],
          ['story-collection', '主题书单 · 简介与选篇', 'Themed collection · synopses and picks'],
          ['story-reader', '沉浸阅读 · 正文', 'Read · text-first reader'],
        ]}
      />
    </section>
  );
}

function Brand({ zh }: Props) {
  const copy: Copy = (pair) => pair[zh ? 0 : 1];
  return (
    <>
      <div className="yanxuan-brand-gallery">
        <Figure
          src={`${base}/dribbble/6201048.webp`}
          alt={
            zh
              ? '盐选会员标志：几何构图与金色徽标'
              : 'Yanxuan mark: geometric construction and gold emblem'
          }
        />
        <Figure
          src={`${asset}/vi-full.webp`}
          alt={
            zh
              ? '盐选视觉识别全览：标志、字体、色彩、权益与会员卡'
              : 'Yanxuan visual identity: mark, typography, colors, benefits, and member cards'
          }
        />
      </div>
      <section
        className="yanxuan-inset yanxuan-benefits"
        id="benefits"
        aria-labelledby="benefits-title"
      >
        <div className="yanxuan-inset-copy">
          <p className="yanxuan-kicker">{zh ? '普通会员 / 超级会员' : 'STANDARD / SUPER'}</p>
          <h3 id="benefits-title">{copy(topic('benefits').title)}</h3>
          <p>{copy(topic('benefits').body!)}</p>
          <p>
            {zh
              ? '普通盐选用明亮的暖金色；超级会员把页头、专享标签和权益区的底色换成深海军蓝，王冠徽章和重点文字仍用金色。深蓝衬金在视觉上拉开两个档位，用户切换档位时，仍能在熟悉的位置比较卡型和价格。'
              : 'Standard Yanxuan uses a warm gold palette. For Super we switched the header, tier labels, and benefits panel to deep navy, keeping the crown and key text gold. The contrast gives Super a more premium identity and makes the plan easy to distinguish without moving prices or controls.'}
          </p>
        </div>
        <div className="yanxuan-phone-pair yanxuan-standalone-screens yanxuan-membership-screens">
          <Figure
            src={`${asset}/membership-standard-comparison.webp`}
            dimensions={[1125, 2175]}
            sizesHint={storeScreenSizes}
            alt={zh ? '普通盐选会员' : 'Standard Yanxuan membership'}
            showCaption={false}
          />
          <Figure
            src={`${asset}/membership-super-comparison.webp`}
            dimensions={[1125, 2175]}
            sizesHint={storeScreenSizes}
            alt={zh ? '超级盐选会员' : 'Super Yanxuan membership'}
            showCaption={false}
          />
        </div>
      </section>
      <MemberIdentity zh={zh} />
    </>
  );
}

function EarlyRecognition({ zh }: Props) {
  return (
    <div>
      <section
        className="yanxuan-editorial-block"
        id="first-membership"
        aria-labelledby="first-membership-title"
      >
        <div className="yanxuan-editorial-heading">
          <p className="yanxuan-kicker">
            {zh ? '2018 · 知乎大学 08 版' : '2018 · ZHIHU UNIVERSITY / VERSION 08'}
          </p>
          <h3 id="first-membership-title">
            {zh
              ? '08 版把不同类型的内容放进同一套界面'
              : 'Version 08 brought different formats into one interface'}
          </h3>
          <p>
            {zh
              ? '08 版没有把不同内容硬塞进同一种列表。首页负责让人发现；课程突出主讲人和主题，电子书靠书封帮助扫读，Live 讲座保留主讲人、题目和价格。几个页面共用导航和标题层级，但各自把用户做决定最需要的信息摆在前面。这是知乎大学把分散内容做成同一个产品的起点。'
              : 'Version 08 did not force every format into one list. The home screen handled discovery; courses led with instructors and topics, ebooks with recognizable covers, and Live talks with the host, subject, and price. The screens shared navigation and type hierarchy while highlighting what helped readers decide in each format.'}
          </p>
        </div>
        <ScreenStrip
          zh={zh}
          screens={[
            ['first-university', '知乎大学首页', 'Zhihu University home'],
            ['first-courses', '私家课', 'Premium courses'],
            ['first-ebooks', '电子书', 'Ebooks'],
            ['first-live', '知乎 Live 讲座', 'Zhihu Live talks'],
          ]}
        />
      </section>
      <section className="yanxuan-award" aria-labelledby="red-star-title">
        <div>
          <p className="yanxuan-kicker">
            <svg
              className="yanxuan-red-star-mark"
              width="21"
              height="23"
              viewBox="26 70 241 262"
              aria-hidden="true"
              focusable="false"
            >
              <path
                fill="#e32219"
                d="M139 100 182 71 158 140 125 143Z M27 169 63 146 137 198 107 296 196 243 266 292 231 312 172 272 74 331 101 222Z"
              />
            </svg>{' '}
            2018 / {zh ? '服务设计' : 'SERVICE DESIGN'}
          </p>
          <h3 id="red-star-title">
            {zh ? '中国设计红星原创奖' : 'China Red Star Original Design Award'}
          </h3>
          <p>
            {zh
              ? '上面这套「知乎大学」08 版凭全流程服务设计获得中国设计红星原创奖。体验地图记录了用户如何发现内容、试听、购买，再加入书架和回访。'
              : 'The Zhihu University Version 08 shown above received the China Red Star Original Design Award for its end-to-end service design. The submission’s journey map traces discovery, sampling, purchase, saving, and returning.'}
          </p>
        </div>
        <div className="yanxuan-award-photos">
          <Figure
            src={`${asset}/red-star-certificate.webp`}
            alt={zh ? '红星奖奖杯与奖状' : 'Red Star trophy with the award certificate'}
            showCaption={false}
          />
          <Figure
            src={`${asset}/red-star-certificate-close.webp`}
            alt={
              zh
                ? '奖状近照：2018 中国设计红星原创奖，设计：知乎大学'
                : 'Certificate close-up: 2018 China Red Star Design Award, Original Solution; design by Zhihu University'
            }
            showCaption={false}
          />
        </div>
      </section>
      <LearningJourney zh={zh} />
      <ul
        className="yanxuan-recognitions"
        aria-label={
          zh ? '同期在知乎获得的其他荣誉' : 'Other recognitions during the same period at Zhihu'
        }
      >
        <li>
          {zh
            ? '2019 · 知乎北极星奖（社区融合项目）'
            : '2019 · Zhihu Polaris Award (Community Integration)'}
        </li>
        <li>
          {zh
            ? '2020 · 知乎年度优秀团队奖、个人文化之星'
            : '2020 · Zhihu Outstanding Team and Cultural Representative awards'}
        </li>
        <li>{zh ? '2021 · 知乎年度极致服务奖' : '2021 · Zhihu Excellence in Service Award'}</li>
      </ul>
    </div>
  );
}

function HomeEvolution({ zh }: Props) {
  const plates = zh
    ? [
        '2018–2019 · 业务合并、产品落地',
        '2019–2020 · 优化迭代、提升体验',
        '2021 · 全面改版、强化内容推荐',
        '2022 · 主打故事、提升连续阅读',
      ]
    : [
        '2018–2019 · Consolidation and launch',
        '2019–2020 · Iteration and refinement',
        '2021 · Redesign for content discovery',
        '2022 · Stories and continued reading',
      ];
  const choices = zh
    ? [
        [
          '产品｜减轻对爆款的依赖',
          '推荐首页几轮迭代后，单个模块调整的收益趋缓。把判断标准从活动曝光和单次点击，转向读者是否愿意接着读。',
        ],
        [
          '业务｜让长期会员价值更清楚',
          '用户容易判断某一篇值不值得买，却不一定知道为何持续订阅。用值得反复回来的中长内容，给会员一个继续使用的理由。',
        ],
        [
          '体验｜接上被打断的阅读路径',
          '把原来藏在二级页的书架带到首页，用卡片兼顾书架、推荐和新权益。页头通过会员状态和底色区分身份，不另起一套浏览路径。',
        ],
      ]
    : [
        [
          'Product | Rely less on hit titles',
          'Repeated changes to individual modules yielded smaller gains. Shift the focus from campaign exposure and one-off clicks to whether readers returned to continue.',
        ],
        [
          'Business | Make ongoing membership worthwhile',
          'A single purchase was easier to assess than a subscription. Longer stories with a reason to return helped make the ongoing value more concrete.',
        ],
        [
          'Experience | Restore the reading path',
          'Bring the shelf up from a secondary screen and use cards for shelf activity, recommendations, and benefits. Distinguish membership status in the header without making users learn a new path.',
        ],
      ];
  return (
    <>
      <div className="yanxuan-iteration-grid">
        {plates.map((caption, i) => (
          <Figure key={caption} src={`${asset}/iteration-${i + 1}-clean.webp`} alt={caption} />
        ))}
      </div>
      <section className="yanxuan-redesign" aria-labelledby="redesign-title">
        <div>
          <p className="yanxuan-kicker">2021–2022 / MEMBER TAB REDESIGN</p>
          <h3 id="redesign-title">
            {zh ? '从推荐页面，转向支持连续阅读' : 'From recommendations to continued reading'}
          </h3>
        </div>
        <ul className="yanxuan-redesign-cards">
          {choices.map(([title, body]) => (
            <TiltCard key={title} as="li" className="case-detail-card">
              <h4>{title}</h4>
              <p>{body}</p>
            </TiltCard>
          ))}
        </ul>
      </section>
    </>
  );
}

export function YanxuanStory({ zh }: Props) {
  const copy: Copy = (pair) => pair[zh ? 0 : 1];
  return (
    <article className="yunji-story yunji-width yanxuan-story">
      <Chapter id="context" number="01" label={['项目与系统', 'Context & system']} copy={copy}>
        <ol className="yanxuan-context-cards">
          {topic('context').journey?.map(({ title, detail }, i) => (
            <TiltCard as="li" key={title[0]} className="case-detail-card">
              <p className="yanxuan-kicker">0{i + 1}</p>
              <h4>{copy(title)}</h4>
              <p>{copy(detail)}</p>
            </TiltCard>
          ))}
        </ol>
        <EarlyRecognition zh={zh} />
        <System zh={zh} />
      </Chapter>
      <Chapter id="bookshelf" number="02" label={['首页与阅读', 'Home & reading']} copy={copy}>
        <HomeEvolution zh={zh} />
        <section
          className="yanxuan-inset yanxuan-shelf"
          id="reading-research"
          aria-labelledby="shelf-title"
        >
          <div className="yanxuan-inset-copy">
            <p className="yanxuan-kicker">THE BOOKSHELF</p>
            <h3 id="shelf-title">
              {zh ? '把正在读的内容带回首页' : 'Bring in-progress reading back to the home tab'}
            </h3>
            <p>{copy(topic('reading-research').body!)}</p>
          </div>
          <div className="yanxuan-shelf-art">
            <Figure
              src={`${asset}/shelf-original-entry.webp`}
              alt={zh ? '旧版二级书架' : 'Bookshelf on a secondary screen'}
            />
            <Figure
              src={`${asset}/shelf-home-entry.webp`}
              alt={zh ? '首页书架入口' : 'Bookshelf on the home tab'}
            />
            <Figure name="bookshelf" alt={zh ? '双行书架' : 'Two-row shelf'} />
            <Figure name="story" alt={zh ? '续读进度与热榜' : 'Progress and rankings'} />
          </div>
        </section>
        <Results zh={zh} />
        <section
          className="yanxuan-inset yanxuan-content-detail"
          id="content-detail"
          aria-labelledby="content-detail-title"
        >
          <div className="yanxuan-inset-copy">
            <p className="yanxuan-kicker">
              {zh ? '会员首页 / 内容详情' : 'MEMBERSHIP TAB / CONTENT DETAILS'}
            </p>
            <h3 id="content-detail-title">{copy(topic('content-detail').title)}</h3>
            <p>{copy(topic('content-detail').body!)}</p>
            <p>
              {zh
                ? '统一的是信息顺序，不是内容本身。图文保留作者，杂志有出品方，论文注明合作方和出处。右边三种只是例子；读者在首页认识一张卡，点进详情后仍能在熟悉的位置找到信息和阅读入口。'
                : 'The template standardized the order, not the content. Articles kept their authors, magazines their publishers, and papers their partners and publication details. The three screens are examples: a card readers recognize on the home tab still makes sense when they open it.'}
            </p>
          </div>
          <div className="yanxuan-phone-pair yanxuan-standalone-screens yanxuan-sku-screens">
            {[
              ['sku-article', zh ? '图文详情页' : 'Article detail screen'],
              ['sku-magazine', zh ? '杂志详情页' : 'Magazine detail screen'],
              ['sku-paper', zh ? '论文详情页' : 'Research paper detail screen'],
            ].map(([file, alt]) => (
              <Figure key={file} src={`${asset}/${file}.webp`} alt={alt} showCaption={false} />
            ))}
          </div>
        </section>
      </Chapter>
      <Chapter id="identity" number="03" label={['品牌与权益', 'Brand & benefits']} copy={copy}>
        <Brand zh={zh} />
      </Chapter>
      <Chapter id="member-shop" number="04" label={['会员购', 'Member Store']} copy={copy}>
        <ol className="yanxuan-context-cards yanxuan-shop-cards">
          {topic('member-shop').journey?.map(({ title, detail }) => (
            <TiltCard as="li" key={title[0]} className="case-detail-card">
              <h4>{copy(title)}</h4>
              <p>{copy(detail)}</p>
            </TiltCard>
          ))}
        </ol>
        <MemberStoreEvolution zh={zh} />
        <div className="yanxuan-store" id="shop-design">
          <h3>{copy(topic('shop-design').title)}</h3>
          <p>{copy(topic('shop-design').body!)}</p>
          <div className="yanxuan-store-art yanxuan-store-comparisons">
            {topic('shop-design').evidence?.map(({ name, caption }) => (
              <Figure key={name} name={name} alt={copy(caption)} />
            ))}
          </div>
        </div>
      </Chapter>
      <Chapter
        id="product-extensions"
        number="05"
        label={['独立产品', 'Standalone products']}
        copy={copy}
      >
        <section
          className="yanxuan-inset yanxuan-product"
          id="yanyan-stories"
          aria-labelledby="yanyan-title"
        >
          <div className="yanxuan-inset-copy">
            <p className="yanxuan-kicker">
              <IconBook2 size={16} aria-hidden="true" /> YANYAN STORY
            </p>
            <div className="yanxuan-app-name">
              <img
                className="yanxuan-app-logo yanxuan-yanyan-logo"
                src={`${asset}/logo-yanyan.webp`}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <h3 id="yanyan-title">{zh ? '盐言故事' : 'Yanyan Story'}</h3>
            </div>
            <p>{copy(topic('yanyan-stories').body!)}</p>
            <div className="yanxuan-recognition">
              <IconBrandAppstore size={27} stroke={1.65} aria-hidden="true" />
              <div>
                <strong>{zh ? 'App Store 首屏推荐' : 'Featured on the App Store'}</strong>
                <p>
                  {zh
                    ? '上线后，盐言故事登上 App Store 首页的「新 App」推荐，同期曾到图书榜第 3 名。右侧分别是推荐位与当时的榜单记录。'
                    : 'After launch, Yanyan was featured in the App Store’s new-app selection and reached No. 3 in Books. The screenshots show the feature and the chart placement from that period.'}
                </p>
              </div>
            </div>
          </div>
          <div className="yanxuan-yanyan-visuals">
            <Figure
              src={`${asset}/yanyan-devices-aligned.webp`}
              alt={zh ? '盐言故事 · 书城与榜单' : 'Yanyan Story · bookstore and rankings design'}
            />
            <Figure
              src={`${asset}/app-store-feature-aligned.webp`}
              alt={
                zh
                  ? '当时的 App Store 截图：图书类别第 3 名与首屏推荐'
                  : 'Historical App Store screenshots: No. 3 in Books and editorial feature'
              }
            />
          </div>
        </section>
        <StoryReadingFlow zh={zh} />
        <section className="yanxuan-milestones" id="milestones" aria-labelledby="milestones-title">
          <div>
            <p className="yanxuan-kicker">BUSINESS MILESTONES</p>
            <h3 id="milestones-title">
              {zh ? '从内容订阅到核心业务' : 'From content subscription to a core business'}
            </h3>
          </div>
          <div className="yanxuan-milestone-pair">
            <div className="yanxuan-milestone-item">
              <dl>
                <dt>{zh ? '2022 年 7 月 · 有效会员' : 'JUL 2022 · ACTIVE MEMBERSHIPS'}</dt>
                <dd>
                  <RollingValue value={zh ? '1,000' : '10'} unit={zh ? '万' : 'million'} arrow />
                </dd>
                <dd>
                  {zh
                    ? '月盐选会员数突破千万。'
                    : 'Yanxuan passed 10 million monthly subscribing members.'}
                </dd>
              </dl>
              <Figure
                src={`${asset}/milestone-members.webp`}
                showCaption={false}
                alt={zh ? '会员数突破一千万的发布海报' : '10 million member announcement'}
              />
            </div>
            <div className="yanxuan-milestone-item">
              <dl>
                <dt>{zh ? '2022 年 Q3 · 付费会员营收' : 'Q3 2022 · PAID MEMBERSHIP REVENUE'}</dt>
                <dd>
                  <RollingValue value={zh ? '¥3.35' : 'RMB 335.4'} unit={zh ? '亿' : 'M'} arrow />
                </dd>
                <dd>
                  {zh
                    ? '知乎 2022 年第三季度财报显示，付费会员营收占当季总收入的 36.8%，是最大收入来源。'
                    : 'Zhihu’s Q3 2022 results show that paid memberships made up 36.8% of quarterly revenue, the largest share.'}
                </dd>
              </dl>
              <Figure
                src={`${asset}/milestone-revenue.webp`}
                showCaption={false}
                alt={
                  zh
                    ? '当季会员营收与收入构成'
                    : 'paid membership revenue and quarterly revenue mix'
                }
              />
            </div>
          </div>
        </section>
      </Chapter>
    </article>
  );
}
