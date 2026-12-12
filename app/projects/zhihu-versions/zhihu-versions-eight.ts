import type { ArchiveSection, Localized } from '../archive/archive-content';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const art = `${base}/projects/zhihu-7-8`;

function image(name: string, caption: Localized, width: number, height: number) {
  return { src: `${art}/${name}.webp`, caption, width, height };
}

export const zhihuEightSections: ArchiveSection[] = [
  {
    id: 'emotional-design',
    title: [
      '知乎 8.0 · 让内容更清楚，让互动更有温度',
      'Zhihu 8.0: Clarity for content, warmth where it matters',
    ],
    body: [
      '7.0 定下了知乎的视觉语言。8.0 的设计品质专项用「理性的浪漫」概括下一步：阅读和操作优先清楚、有秩序，情绪表达留给真正需要它的触点。我主要负责新手引导、注册与登录视觉、看山提示样式，并与团队一起探索彩蛋样式和基础规则。',
      'Version 7.0 established Zhihu’s visual language. The 8.0 quality initiative set the next direction with a phrase: “rational romanticism.” Keep reading and actions clear and orderly, and save more expressive design for moments that benefit from it. My focus was onboarding, registration and sign-in visuals, and mascot prompts. I also collaborated on surprise treatments and their basic guidelines.',
    ],
    decisions: [
      {
        title: ['视觉一致', 'Visual consistency'],
        body: [
          '平台活动的开屏和首焦统一色彩、标题位置和画面主次。以内容为主的活动保留自己的视觉风格。',
          'Standardize color, title placement, and hierarchy in platform splash screens and lead banners. Give content-led campaigns room for their own visual treatment.',
        ],
      },
      {
        title: ['体验简明', 'Clearer interactions'],
        body: [
          '梳理颜色、深色模式和站内容器的规则；设计与研发共同规划 ZHUI 组件，减少同类操作的差异。',
          'Set rules for color, dark mode, and in-app containers. Design and engineering planned ZHUI components together to make similar actions behave consistently.',
        ],
      },
      {
        title: ['社区有温度', 'A warmer community'],
        body: [
          '用体验地图找到该欢迎、该回应和该祝福的时刻，也标出不适合出场的位置。',
          'Use a journey map to identify when to welcome, respond, or celebrate, and when the mascot should stay out of the way.',
        ],
      },
    ],
  },
  {
    id: 'onboarding',
    title: [
      '让用户明白为什么要设置，也能选择跳过',
      'Explain personalization and make it easy to skip',
    ],
    body: [
      '推荐设置每屏只问一件事：先是性别和年龄，生日是单独的可选输入，再选择兴趣与想关注的人。看山在标题附近说清这些选择有什么用，用户不想填写时可以先跳过。',
      'Personalization asks one thing at a time: gender and age first, then an optional birthday, then topics and suggested accounts. Liu Kanshan explains why the choices matter near the title. Users who prefer not to fill them in can skip ahead.',
    ],
    versionEvidence: [
      image('onboarding-gender', ['01 · 性别', '01 · Gender'], 1125, 2436),
      image('onboarding-age', ['02 · 年龄', '02 · Age'], 1125, 2436),
      image('onboarding-birthday', ['03 · 生日', '03 · Birthday'], 1125, 2436),
      image('onboarding-interests', ['04 · 兴趣', '04 · Interests'], 1125, 2436),
      image('onboarding-creators', ['05 · 推荐关注', '05 · Suggested follows'], 1125, 2436),
    ],
    versionEvidenceLayout: 'flow',
  },
  {
    id: 'community-feedback',
    title: ['有人把这份祝福发了出来', 'People shared the greetings they received'],
    body: [
      '知乎在生日和注册周年送上专属祝福卡，有用户把卡片分享到知乎想法、即刻和微博，写下自己在知乎的故事。',
      'Zhihu sent personalized cards for birthdays and sign-up anniversaries. Some users shared their cards on Zhihu, Jike, and Weibo and wrote about their time on Zhihu.',
    ],
    versionEvidence: [
      image('8-greeting-birthday', ['生日祝福', 'Birthday greeting'], 299, 648),
      image('8-greeting-anniversary', ['知龄纪念', 'Zhihu anniversary'], 300, 648),
    ],
    versionEvidenceLayout: 'moments',
  },
];
