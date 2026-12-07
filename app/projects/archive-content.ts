import type { ArchiveSlug } from './archive-cover';
import { flymeArtwork } from './flyme-artwork';
import { yanxuanSections } from './yanxuan-sections';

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
    title: ['知乎 7.0 / 8.0', 'Zhihu 7.0 / 8.0'],
    subtitle: [
      '从品牌换新到社区日常体验',
      'From a brand refresh to everyday community interactions',
    ],
    intro: [
      '结合知乎十周年与上市节点，设计团队与市场团队共同推进产品换新。7.0 解决的是如何把知乎的品牌识别做到 App 里。8.0 进一步把刘看山和社区的表达方式带进刷新、新手引导、反馈等高频或关键触点。',
      'Around Zhihu’s tenth anniversary and listing, design and marketing worked together on a product refresh. Version 7.0 brought the visual identity into the app. Version 8.0 took the community’s voice and its mascot into everyday and high-stakes moments, including refresh, onboarding, and feedback.',
    ],
    company: zhihu,
    period: '7.0 / 8.0',
    tone: 'blue',
    accent: '#d3e5ff',
    labels: [
      ['品牌体验', 'Brand experience'],
      ['产品设计', 'Product design'],
    ],
    coverAlt: [
      '知乎 7.0 社区信息流、刷新状态与新手引导',
      'Zhihu feed, refresh, and onboarding screens',
    ],
    sections: [
      {
        id: 'context',
        title: [
          '7.0｜把品牌关键词落到具体场景',
          '7.0 | Translate brand values into product situations',
        ],
        body: [
          '我们从内容、用户和创作者三个角度提炼「专业、好奇、分享」，再细化出认真、年轻有趣、友善和包容。提案按场景分配这些特质：内容阅读优先保证专业感和清晰度，导航和刷新动作则可以更轻、更有辨识度。\n\n这给方案对比提供了具体标准。需要问的不只是颜色够不够鲜明，还要看移除 Logo 后，导航、图标或刷新状态能不能看出知乎的特征，以及变化会不会抢走内容本身的注意力。',
          'We identified expertise, curiosity, and sharing from the perspectives of content, readers, and creators. It developed those ideas into care, youthful curiosity, friendliness, and inclusion. The traits were assigned by situation: reading needed credibility and clarity, while navigation and refresh allowed more distinctive expression.\n\nThat gave the team a concrete test for comparing proposals. Without the logo, could users still recognize Zhihu in the navigation, icons, or refresh state? Would the treatment leave enough attention for the content itself?',
        ],
      },
      {
        id: 'visual-language',
        title: [
          '7.0｜在颜色、图标与界面之间建立规则',
          '7.0 | Establish rules across color, icons, and UI',
        ],
        body: [
          '我们从三个地方入手：让知乎蓝在关键位置更醒目，从「知」字提取可用于搜索、标签和容器的「口」形，从刘看山提取形状用于导航和状态。团队也比较了线性与面形图标。线性图标对密集界面干扰较小，面形图标能增加显著性，适合需要被快速找到的状态。\n\n我们用首页、消息、我的、未登录和下拉刷新几种界面检验这套规则：信息密度和任务不同，品牌特征仍然能被认出来。',
          'We started with three changes: increase the visibility of Zhihu blue, extract the box shape from 知 for search and UI containers, and use shapes from the mascot in navigation and status treatments. The team compared line icons, which create less noise on dense screens, with filled icons, which make important states easier to spot.\n\nWe checked the rules across Home, Messages, Profile, signed-out screens, and pull-to-refresh. The identity had to work both on dense screens and in brief interactions.',
        ],
        evidence: [
          {
            name: 'brand-forms',
            caption: [
              '字标提取的图形与界面应用',
              'Shapes derived from the wordmark and used in UI',
            ],
          },
        ],
      },
      {
        id: 'icon-spec',
        title: [
          '7.0｜让不同团队画出的图标有同样的视觉重量',
          '7.0 | Make icons from different teams feel consistent',
        ],
        body: [
          '《7.0 图标设计指南》统一了图标的尺寸、轮廓和描边。图标按 24、28、32 px 三档输出。以 24 px 为例，常规主体占 18 px，周围留约 3 px 修剪区，特殊造型可为光学校正适度伸出。圆、方、横长与竖长图标分别用不同的基准轮廓，避免同一个外接框里的图标看起来大小不一。\n\n描边也跟尺寸绑定：24 px 图标用 1.5 px 描边，28 和 32 px 用 2 px，线端点采用圆角。旧版与提案的首页、消息稿放在一起，就能看到系统化的改动落在哪些高频界面。',
          'The 7.0 Icon Design Guidelines turned visual judgment into handoff rules. Export sizes were 24, 28, and 32 px. The 24 px example uses an 18 px nominal content area and roughly 3 px of optical padding, with exceptions for particular shapes. Circle, square, and elongated keylines balance perceived size across different silhouettes.\n\nStroke weights scale with the asset: 1.5 px for the 24 px icon and 2 px for the 28 and 32 px versions, with rounded line caps. Comparing the old and proposed home and messages screens shows where those standards mattered in everyday use.',
        ],
        evidence: [
          {
            name: 'home-comparison',
            caption: [
              '首页界面 · 旧版 / 7.0 提案',
              'Home screens · previous version / 7.0 proposal',
            ],
          },
          {
            name: 'messages-comparison',
            caption: [
              '消息界面 · 旧版 / 7.0 提案',
              'Messages screens · previous version / 7.0 proposal',
            ],
          },
        ],
      },
      {
        id: 'emotional-design',
        title: [
          '8.0｜给社区的表达方式找到时机',
          '8.0 | Find the right moments for the community’s voice',
        ],
        body: [
          '7.0 提案已经用刷新试过这个思路：把「松开刷新」扩展为有刘看山参与的「每日一句」，给重复发生的动作增加一点变化。8.0 则用体验地图判断哪些触点值得做，分别考虑用户初识知乎、探索内容、遭遇摩擦和收到惊喜时的需要。\n\n同一个角色在不同触点做不同的事。新手引导用它解释推荐，周年纪念借它回应用户与社区的关系。反馈场景需要另外明确由谁回应、用户下一步能做什么。',
          'The refresh proposal already tested this idea in 7.0: a recurring gesture gained some variation through a daily line and an appearance from the mascot. In 8.0, a journey map helped identify the moments worth designing, from discovery and exploration to friction and surprise.\n\nThe same character served different purposes. It explained personalization in onboarding and acknowledged the user’s relationship with the community on anniversaries. Feedback called for a clearer account of who would respond and what the user could do next.',
        ],
        decisions: [
          {
            title: ['认知｜解释为什么需要设置', 'Orientation | Explain why setup matters'],
            body: [
              '把看山用于登录、状态提示和新手引导，先解释选择信息如何影响推荐。',
              'Use the mascot in sign-in, prompts, and onboarding to explain how choices shape recommendations.',
            ],
          },
          {
            title: ['冲突｜让问题可以继续处理', 'Friction | Make the next step clear'],
            body: [
              '客服场景优先区分人工和机器人，保留可执行的反馈入口。',
              'Distinguish human and automated support and keep feedback actions available.',
            ],
          },
          {
            title: ['惊喜｜在有意义的节点回应用户', 'Delight | Recognize meaningful milestones'],
            body: [
              '生日、知龄和纪念日适合用独立弹窗，节气也可以通过搜索页传递。',
              'Dedicated messages can acknowledge birthdays and membership anniversaries. Search can mark seasonal moments.',
            ],
          },
        ],
        evidence: [
          {
            name: 'refresh-ui',
            caption: ['首页默认状态与下拉刷新状态', 'Home at rest and during pull-to-refresh'],
          },
          {
            name: 'mascot-states',
            caption: ['刘看山的加载状态探索', 'Mascot explorations for loading states'],
          },
        ],
      },
      {
        id: 'interaction-rules',
        title: [
          '8.0｜给角色使用和服务反馈划定边界',
          '8.0 | Set boundaries for mascot and support interactions',
        ],
        body: [
          '2021 年 8 月的《设计品质提升专项汇报》明确了刘看山的使用边界。中性场景可以让它做引导和品牌表达。出现冲突或收到负面反馈时，用户需要明确的处理方式，专项提出为人工客服和机器人分别定义身份。角色表达因此和服务流程一起设计。\n\n汇报里的分工表把新用户引导、注册登录视觉和看山提示样式列为我的负责项，彩蛋样式和基础规范为协作项。落到页面里，未登录、登录和客服需要的层级各不相同：登录先呈现主操作，客服界面优先显示对话、回复状态和可执行的下一步。',
          'The August 2021 design quality proposal defined when to use the mascot. Neutral moments could use it for guidance and brand presence. In conflict and negative feedback, people needed a clear way forward. The proposal called for distinct identities for human support and the bot so the character decisions worked with the service flow.\n\nThe responsibility list assigns new-user guidance, registration and sign-in visuals, and mascot prompt styling to me, with surprise treatments and baseline rules as shared work. Signed-out, sign-in, and support screens prioritize different things: an immediate action for sign-in, and conversation state and next steps for support.',
        ],
        evidence: [
          {
            name: '8-signin',
            caption: [
              '8.0 登录 · 主操作、其他登录方式与刘看山',
              '8.0 sign-in · primary action, other sign-in options, and mascot',
            ],
          },
          {
            name: '8-support',
            caption: [
              '8.0 客服 · 对话反馈与后续操作',
              '8.0 support · conversation feedback and next steps',
            ],
          },
        ],
      },
      {
        id: 'onboarding',
        title: [
          '8.0｜用完整的新手路径检验设计',
          '8.0 | Evaluate the design through the full onboarding flow',
        ],
        body: [
          '新用户设置推荐时，刘看山先解释为什么要收集这些信息。接着从年龄等容易回答的问题开始，再让用户选兴趣和想关注的创作者。各步提供跳过入口，让还不想设置的用户也能进入知乎。\n\n改版后，67% 的用户完整填写了推荐设置。流程中，性别页流失 5.1%，年龄页 14.5%，兴趣页 15.6%，推荐作者页 1.9%。这里的流失合并了跳过与退出，记录显示绝大多数是跳过。兴趣和年龄这两个步骤的流失比例最高，适合优先检查选择负担与提问时机。纪念日弹窗在知乎及其他平台获得的用户反馈，补充了另一个维度：除了是否顺利走完路径，也能看邀请或提醒有没有被用户感知。',
          'In the new personalization flow, the mascot explains why Zhihu asks for this information. It starts with simple questions like age, then moves on to interests and suggested accounts. Users who prefer not to personalize can skip into Zhihu.\n\nAfter the redesign, 67% of users completed the full personalization flow. Drop-off by step was 5.1% for gender, 14.5% for age, 15.6% for interests, and 1.9% for suggested authors. The measure combines skips and exits, with skips making up most of the total. The age and interest steps offer the clearest places to investigate choice effort and timing. User reactions to anniversary messages on Zhihu and other platforms provide a separate qualitative view of how people noticed and received those moments.',
        ],
        evidence: [
          {
            name: 'onboarding-flow',
            caption: [
              '引导流程 · 性别、年龄、兴趣、推荐关注',
              'Onboarding · gender, age, interests, and suggested follows',
            ],
          },
          {
            name: 'community-moments',
            caption: ['社区纪念与关怀的弹窗示例', 'Examples of celebration and care messages'],
          },
        ],
      },
      {
        id: 'retrospective',
        title: ['品牌需要规则，也需要知道何时出现', 'Give the brand rules and choose its moments'],
        body: [
          '7.0 和 8.0 连起来看，先解决的是不同团队如何做出一致的界面，再解决同一套品牌表达如何适应不同场景。图标的基准线、描边和留白可以写进规范；看山什么时候出现，要根据用户当时的任务和情绪判断。把两类决定都写进规范，接手的团队才知道哪些规则要一致，哪些地方要根据场景取舍。\n\n新手引导的完成率可以验证流程是否走得通，纪念日反馈可以帮助判断表达是否被感知。回看时，我也会单独检查客服和错误状态里的下一步是否清楚。用户需要解决问题时，这比角色露出更重要。',
          'Seen together, 7.0 helped different teams make consistent interfaces, while 8.0 addressed how that shared identity should behave in different situations. Keylines, strokes, and padding can be specified. The mascot’s presence depends on what the user is doing and how that moment feels. Recording both decisions helps teams see where to apply a rule and where context calls for judgment.\n\nOnboarding completion can show whether the flow works, and reactions to anniversary messages can show whether the expression registered. In support and error states, I would also check whether users can see a clear next step. That matters more than mascot visibility when someone needs help.',
        ],
        decisions: [
          {
            title: ['让规范能被交接', 'Make the guidelines usable in handoff'],
            body: [
              '给出尺寸、例外和真实界面例子。用首页、消息和未登录等不同信息密度的页面，检验规则是否仍然成立。',
              'Specify sizes, exceptions, and real interface examples. Test the rules on home, messages, and signed-out screens with different information densities.',
            ],
          },
          {
            title: ['按场景决定表达强度', 'Match expression to the situation'],
            body: [
              '引导和纪念日可以让角色出面。遇到冲突或操作失败时，优先交代发生了什么、谁会回应、下一步怎么做。',
              'A mascot can guide onboarding or mark an anniversary. In conflict or failure, prioritize what happened, who will respond, and what users can do next.',
            ],
          },
        ],
      },
    ],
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
