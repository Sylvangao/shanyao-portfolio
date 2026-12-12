import type { ArchiveSection } from '../archive/archive-content';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const zhihuVersionArt = `${base}/projects/zhihu-7-8`;

export const zhihuSevenSections: ArchiveSection[] = [
  {
    id: 'context',
    title: ['知乎 7.0 · 让品牌出现在界面里', 'Zhihu 7.0: Bring the brand into the interface'],
    body: [
      '知乎十周年与上市前后，产品设计和市场团队一同做品牌换新。前期汇总商店、站内和内部反馈，看到的不只是视觉老化：功能变多以后，用户更难辨认入口和状态。7.0 并不打算一次改完流程，而是先解决「怎么认出来、怎么看明白」：让视觉有知乎自己的识别，把信息和操作的层级理顺。',
      'Around Zhihu’s tenth anniversary and listing, Product Design and Marketing worked on a brand refresh. Feedback from app stores, the product, and internal teams showed more than a dated look: as the app grew, entry points and states got harder to recognize. Rather than overhaul every flow at once, 7.0 focused on a distinct identity and a clearer hierarchy for content and actions.',
    ],
  },
  {
    id: 'brand-qualities',
    title: [
      '先判断哪些地方该安静，哪些地方可以有表情',
      'Decide where the interface should be quiet and where it can have a voice',
    ],
    body: [
      '从内容、用户和创作者三个角度，团队先收敛出专业、好奇、分享，再用情绪板和核心场景试稿检验。图标也经历了多轮内部比较，试过图形、单字、双字以及不同底色。品牌识别和视觉活力是两条线索，但都不能压过用户正在读的东西。',
      'We looked at content, readers, and contributors, and narrowed the direction to expertise, curiosity, and sharing. Mood boards and key screens helped test those qualities. The app icon went through several internal rounds, exploring a symbol, one or two characters, and different backgrounds. The identity could be more distinctive and lively without distracting from what people came to read.',
    ],
    decisions: [
      {
        title: ['01 · 内容基础', '01 · A foundation for content'],
        body: [
          '专业、认真。信息流和阅读页面要先把内容讲清楚；标题、来源和正文的层级比装饰更重要。',
          'Expertise and care. The feed and reading screens have to make content clear; the hierarchy of the title, source, and text matters more than decoration.',
        ],
      },
      {
        title: ['02 · 互动感受', '02 · How interactions feel'],
        body: [
          '年轻、有趣。把更活泼的颜色和刘看山留给导航、消息、下拉刷新这些短动作，让反馈有辨识度。',
          'Youthful and playful. Use color and Liu Kanshan in brief moments like navigating, checking messages, or pulling to refresh, where a distinctive response helps.',
        ],
      },
      {
        title: ['03 · 社区氛围', '03 · The community atmosphere'],
        body: [
          '好奇、友善、分享、多元。鼓励用户发现不同观点、愿意交流；不让所有页面说同一种话。',
          'Curiosity, friendliness, sharing, and diversity. Make it inviting to discover different views and join in, without forcing every screen to have the same voice.',
        ],
      },
    ],
  },
  {
    id: 'visual-language',
    title: ['把「口」从字标里拆出来', 'A brand cue beyond the wordmark'],
    body: [
      '原有识别主要靠「知乎」字标。需要一个能脱离全称、单独出现的记忆点时，字标里能拆出来的只有「知」右边的「口」。它本身就像对话的轮廓，也能对应知乎的问答。\n\n关键不是把「口」原样贴到每个界面，而是保留它好认的转折：空间大时用整形，信息越密就留得越少。',
      'The original identity relied on the full Zhihu wordmark. The one part we could pull out and use on its own was 口, the box on the right of 知. It already suggested a speech shape, a natural fit for a question-and-answer community.\n\nRather than repeat the same motif everywhere, we kept its recognizable turn and reduced the shape wherever the interface needed more room.',
    ],
  },
  {
    id: 'mascot-ui',
    title: ['同一位置，两套设计方案', 'Two options for each UI element'],
    body: [
      '底部导航、顶部导航和加载动效分别做了两套方案。底部导航对比线性图标和更明确的填充选中态；顶部导航对比角标和下划线；加载动效则对比刘看山的两种演绎。消息图标单独展示，用颜色区分不同动作。',
      'We designed two alternatives each for the bottom tabs, top navigation, and loading animation. The bottom tabs compare outline icons with a filled active tab; the top navigation compares a badge with an underline; the loading animation compares two treatments of Liu Kanshan. Message icons are shown separately, using color to distinguish actions.',
    ],
  },
  {
    id: 'proposal-comparison',
    title: ['四个高频界面，四种不同的取舍', 'Four everyday screens, four different trade-offs'],
    body: [
      '把提案放回首页、消息、个人页和下拉刷新，和旧版用同一视角对照。哪些颜色要保留、刘看山什么时候出现，不由品牌宣言决定，要看用户这一步在做什么。',
      'We put the proposal next to the previous design on home, messages, profile, and pull-to-refresh. Color and character choices followed what people were doing on each screen, not a brand statement.',
    ],
  },
  {
    id: 'icon-spec',
    title: ['7.0 的图标：识别优先，不为断线而断线', '7.0 icons: recognition comes before style'],
    body: [
      '7.0 的图标不走极圆，也不走硬直。圆头让线条收得柔和，外轮廓仍要利落。真正要判断的是两件事：哪一笔拿掉后反而更容易认，哪些区别应该留给当前状态来表达。',
      'The 7.0 icons sit between very rounded and rigidly straight. Round caps soften the ends, while the silhouette stays crisp. The real decisions were which lines could go without losing meaning, and which differences should be reserved for showing state.',
    ],
  },
  {
    id: 'version-seven-feedback',
    title: ['7.0 定稿与上线反馈', 'The 7.0 design and what people noticed'],
    body: [
      '定稿把同一套图形和状态规则带到首页、刷新和消息，应用图标也跟着换新。上线后的个别好评也给 8.0 留下一个线索：角色不必抢占画面，出现在恰当的时刻就能被记住。',
      'The final design carried the same rules into the feed, refresh, and messages, and introduced a new app icon. A few positive reactions gave 8.0 a clue: a small character can be memorable when it appears at the right moment.',
    ],
  },
];
