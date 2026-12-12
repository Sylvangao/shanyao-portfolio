import type { ArchiveSlug } from './archive-cover';
import { flymeArtwork } from '../flyme/flyme-artwork';
import { yanxuanSections } from '../yanxuan/yanxuan-sections';
import { zhihuSevenSections } from '../zhihu-versions/zhihu-versions-content';
import { zhihuEightSections } from '../zhihu-versions/zhihu-versions-eight';

export type Localized = readonly [zh: string, en: string];

export type ArchiveSection = {
  id: string;
  title: Localized;
  body?: Localized;
  artwork?: readonly { src: string; alt: Localized }[];
  decisions?: { title: Localized; body: Localized }[];
  results?: { label: Localized; a: string; b: string }[];
  sources?: { href: string; label: Localized }[];
  evidence?: { name: string; caption: Localized }[];
  evidenceLayout?: 'series' | 'feature';
  versionEvidence?: readonly { src: string; caption: Localized; width: number; height: number }[];
  versionEvidenceLayout?: 'comparisons' | 'phones' | 'flow' | 'moments' | 'role';
  journey?: readonly { title: Localized; detail: Localized }[];
};

type ArchiveCase = {
  slug: ArchiveSlug;
  title: Localized;
  subtitle: Localized;
  intro: Localized;
  company: Localized;
  period: string;
  tone: string;
  accent: string;
  labels: readonly Localized[];
  role?: Localized;
  coverAlt: Localized;
  sections: ArchiveSection[];
};

const zhihu = ['知乎', 'Zhihu'] as const;

export const archiveCases: ArchiveCase[] = [
  {
    slug: 'growth-experience',
    title: ['知乎盐选会员', 'Zhihu Yanxuan Membership'],
    subtitle: ['从付费内容到完整的会员体验', 'From paid content to a full membership experience'],
    intro: [
      '盐选会员把知乎社区里的付费课程、书籍和故事整合成订阅服务，逐步延伸到社区权益、会员购和独立阅读产品。我早期是核心设计师，后期负责团队管理。这篇案例串起这段时间的重点设计工作：搭建设计系统，迭代会员首页与阅读体验，升级品牌和权益，并把会员服务带到新的产品场景。',
      'Yanxuan brought Zhihu’s paid courses, books, and stories into one subscription, then expanded into community benefits, the Member Store, and standalone reading products. I started as a core designer and later managed the design team. This case covers the design system, the member tab and reading experience, the brand and benefits, and the expansion into new products.',
    ],
    company: zhihu,
    period: '2018–2022',
    role: [
      '早期核心设计师 · 后期团队管理',
      'Core designer early on · Later managed the design team',
    ],
    tone: 'amber',
    accent: '#f0d7ae',
    labels: [
      ['产品设计', 'Product design'],
      ['会员增长', 'Growth'],
    ],
    coverAlt: [
      '盐选会员金色封面：山峦、水下颗粒、王冠与潜水员',
      'Yanxuan’s gold cover with mountain echoes, underwater particles, a crown, and a diver',
    ],
    sections: yanxuanSections,
  },
  {
    slug: 'zhihu-7-8',
    title: ['知乎 7.0 与 8.0', 'Zhihu 7.0 and 8.0'],
    subtitle: [
      '两次大版本升级：品牌换新与社区体验',
      'Two major releases: a brand refresh and a more human community',
    ],
    intro: [
      '7.0 把新的品牌色、图形和刘看山带进每天都用的首页、消息和刷新，并把这些取舍写成团队可用的规范。8.0 不只是加插画：一边继续统一基础体验，一边分清什么时候该解释、什么时候只需要把问题解决、什么时候值得给用户一个惊喜。',
      'Version 7.0 brought color, shape, and Liu Kanshan into the feed, messages, and refresh gesture, then turned those decisions into shared rules. Version 8.0 made the underlying experience more consistent and decided when to explain, when to resolve a problem, and when a small surprise would actually matter.',
    ],
    company: zhihu,
    period: '7.0 · 8.0',
    role: ['项目经理、设计 Owner', 'Project Manager, Design Owner'],
    tone: 'blue',
    accent: '#d3e5ff',
    labels: [
      ['品牌体验', 'Brand experience'],
      ['产品设计', 'Product design'],
    ],
    coverAlt: [
      '左侧是知乎 7.0 新版首页，右侧是 8.0 刘看山欢迎页与星球插画',
      'The 7.0 home feed on the left; the 8.0 mascot welcome screen and planet illustration on the right',
    ],
    sections: [...zhihuSevenSections, ...zhihuEightSections],
  },
  {
    slug: 'flyme-archive',
    title: ['魅族 Flyme 早期作品', 'Early Flyme Work'],
    subtitle: ['LifeKit、天气、便签与地图', 'LifeKit, Weather, Notes, and Maps'],
    intro: [
      '2014–2016 年在魅族 Flyme 的早期界面作品，涵盖智能设备控制与三款系统应用。',
      'Early interface work for Meizu Flyme from 2014 to 2016, spanning smart-device controls and three system apps.',
    ],
    company: ['魅族', 'Meizu'],
    period: '2014–2016',
    role: ['主设计师', 'Lead Designer'],
    tone: 'cyan',
    accent: '#cfdcf5',
    labels: [
      ['视觉设计', 'Visual design'],
      ['系统应用', 'System apps'],
    ],
    coverAlt: ['浅蓝色背景上的 Flyme 标志', 'Flyme logo on a pale blue background'],
    sections: [
      {
        id: 'lifekit',
        title: ['LifeKit｜智能设备控制', 'LifeKit | Smart-device controls'],
        body: [
          'LifeKit 是魅族推出的智能家居应用，用一个入口管理不同品牌的设备。驱动中国 2015 年 12 月报道，它已支持 100 多种智能设备，包括智能灯泡、插座与环境监测仪。',
          'Meizu launched LifeKit as a single app for controlling smart devices across brands. In December 2015, Qudong reported support for more than 100 devices, including smart bulbs, power outlets, and environmental sensors.',
        ],
        artwork: flymeArtwork.sections.lifekit,
      },
      {
        id: 'weather',
        title: ['天气', 'Weather'],
        body: [
          '天气是 Flyme 5 重点改版的内置应用之一。新版首页把当前温度和逐小时预报放在同一屏，不同天气用各自的色彩和背景呈现，同时新增城市天气速览与预警。',
          'Weather was one of the built-in apps redesigned for Flyme 5. The new home screen paired the current temperature with an hourly forecast and gave each weather condition its own palette and backdrop. The update also added city overviews and weather alerts.',
        ],
        artwork: flymeArtwork.sections.weather,
      },
      {
        id: 'notes',
        title: ['便签', 'Notes'],
        body: [
          '便签是 Flyme 的内置记事应用，Flyme 5 加入了搜索、主题和涂鸦。2016 年，魅族把它作为独立 Android 应用上架豌豆荚、酷安等应用市场，其他品牌手机的用户也能下载。',
          'Notes was a built-in Flyme app that gained search, themes, and sketching in Flyme 5. In 2016, Meizu released it as a standalone Android app on Wandoujia and Coolapk, making it available on other brands’ phones.',
        ],
        artwork: flymeArtwork.sections.notes,
      },
      {
        id: 'maps',
        title: ['地图', 'Maps'],
        body: [
          '地图是 Flyme 5 新增的内置应用，支持查找地点，以及驾车、步行和公交路线规划。找到地点后，用户可以比较路线，再启动导航。',
          'Flyme 5 added a built-in Maps app for finding places and planning routes by car, on foot, or by transit. Once someone finds a place, they can compare routes before starting navigation.',
        ],
        artwork: flymeArtwork.sections.maps,
      },
    ],
  },
];
