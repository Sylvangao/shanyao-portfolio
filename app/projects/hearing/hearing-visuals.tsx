import { imageSizes, responsiveImage } from '../../responsive-image';
import type { LocalCopy } from './hearing-content';

type Copy = (value: LocalCopy) => string;
const root = (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/projects/hearing-health';
export const hearingScreens = {
  home: [
    'product-home',
    375,
    1452,
    [
      '首页：评估、科普和训练分组；两张入口卡并列展示测试用途和动作。',
      'Home: assessment, learning and training are grouped. The two test cards show their purpose and action side by side.',
    ],
  ],
  intro: [
    'product-intro',
    375,
    812,
    [
      '测试介绍：先说明测什么，再让用户决定是否开始。',
      'Test introduction: explain what is being screened before asking users to start.',
    ],
  ],
  prepare: [
    'product-prepare',
    375,
    812,
    [
      '测试准备：把音量调整和正式作答分开。',
      'Test setup: keep volume adjustment separate from responding.',
    ],
  ],
  respond: [
    'product-response',
    375,
    812,
    [
      '测听作答：耳别和进度始终可见，主操作只有「听到了」。',
      'Listening task: the current ear and progress stay visible, with “I heard it” as the single primary action.',
    ],
  ],
  speech: [
    'product-speech',
    375,
    812,
    [
      '言语测听：被选中的词按顺序保留，另有明确的「没听清」选项。',
      'Speech recognition: selected words stay in order, with an explicit “I couldn’t hear clearly” option.',
    ],
  ],
  report: [
    'product-report',
    282,
    1800,
    [
      '报告局部：同一屏保留曲线、分耳文字和日常情境解释；可展开看完整报告设计。',
      'Report excerpt: curves, a per-ear explanation and an everyday example share the top of the screen. Open to see the full report design.',
    ],
  ],
  simulator: [
    'product-simulator',
    375,
    866,
    [
      '听损模拟室：用两组独立选项分别切换日常场景和受损级别。',
      'Hearing-loss simulator: two independent controls let users change the setting and the level of hearing loss.',
    ],
  ],
} as const;

export function HearingScreen({
  screen,
  copy,
  framing,
}: {
  screen: keyof typeof hearingScreens;
  copy: Copy;
  framing?: 'home' | 'report';
}) {
  const [name, width, height, caption] = hearingScreens[screen];
  const source = `${root}/${name}.webp`;
  return (
    <figure className="hearing-screen" data-original-ui={screen}>
      <a
        className="hearing-screen-link"
        href={source}
        target="_blank"
        rel="noreferrer"
        data-framing={framing}
        aria-label={copy(['查看完整界面：', 'Open the full interface: ']) + copy(caption)}
      >
        <img
          src={source}
          {...responsiveImage(source, imageSizes.column)}
          width={width}
          height={height}
          alt={copy(caption)}
          decoding="async"
          loading="lazy"
        />
      </a>
      <figcaption>{copy(caption)}</figcaption>
    </figure>
  );
}

// Source width and narrow capture-edge insets, in pixels; full originals stay linked.
const conceptBounds = [
  [349, 1, 1],
  [370, 1, 0],
  [359, 0, 0],
  [321, 0, 0],
  [340, 6, 5],
  [284, 4, 8],
] as const;
export function HearingConceptScreen({
  index,
  label,
  copy,
}: {
  index: number;
  label: LocalCopy;
  copy: Copy;
}) {
  const source = `${root}/home-${index + 1}.webp`;
  const [width, start, end] = conceptBounds[index];
  const visibleWidth = width - start - end;
  const imageCrop = {
    width: `${(width / visibleWidth) * 100}%`,
    marginInlineStart: `${(-start / visibleWidth) * 100}%`,
  };
  return (
    <a
      className="hearing-screen-link hearing-concept-screen"
      href={source}
      target="_blank"
      rel="noreferrer"
      aria-label={copy(['查看首页原方案：', 'Open original home concept: ']) + copy(label)}
    >
      <img
        src={source}
        {...responsiveImage(source, imageSizes.column)}
        width={width}
        height="901"
        style={imageCrop}
        alt=""
        decoding="async"
        loading="lazy"
      />
    </a>
  );
}
