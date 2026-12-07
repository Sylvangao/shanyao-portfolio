import type { ArchiveSlug } from './archive-cover';

export type Localized = readonly [zh: string, en: string];

export type ArchiveSection = {
  id: string;
  title: Localized;
  body: Localized;
  decisions?: { title: Localized; body: Localized }[];
  results?: { label: Localized; a: string; b: string }[];
  sources?: { href: string; label: Localized }[];
  evidence?: { name: string; caption: Localized }[];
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
    subtitle: ['让读者找回进度，接着读', 'Help members find their place and keep reading'],
    intro: [
      '盐选把付费内容带进知乎社区。会员首页经过多轮迭代后，靠推荐爆款很难再推动稳定增长。设计团队从连续阅读切入，重新组织首页、书架和详情页。这个案例也收录了会员业务扩张时的设计系统、品牌和权益工作。',
      'Yanxuan brought paid content into the Zhihu community. After several rounds of iteration, hit recommendations could only take member engagement so far. Our design team looked at how members resumed reading and reorganized the home tab, bookshelf, and detail pages. The case also covers the system, identity, and benefits work that supported the membership business.',
    ],
    company: zhihu,
    period: '2018–2022',
    tone: 'amber',
    accent: '#f0d7ae',
    labels: [
      ['产品设计', 'Product design'],
      ['会员增长', 'Growth'],
    ],
    coverAlt: ['盐选会员首页与内容详情界面', 'Yanxuan member home and content detail screens'],
    sections: [
      {
        id: 'context',
        title: ['会员首页为什么需要重做', 'Why the membership tab needed a redesign'],
        body: [
          '盐选会员把免费社区里的阅读场景与付费内容连接起来。2018 到 2020 年，会员业务先合并体验，再通过多轮迭代补齐功能。到了 2021 年，首页数据逐渐趋稳，局部调整更容易受爆款内容波动影响。\n\n当时的业务记录还提到了较短的解绑时间、连续扣费投诉和较低的赠送会员转化。设计团队据此把问题具体化：用户已经开始读一本书或一个系列，下次进入知乎时，能不能迅速找到它、接着读，再发现想看的下一篇？',
          'Membership connected paid reading with the free Zhihu community. Between 2018 and 2020, the team consolidated the experience and expanded it over several releases. By 2021, tab metrics had leveled off and small improvements were increasingly hard to distinguish from fluctuations driven by popular titles.\n\nProject records also cited early cancellation, recurring billing complaints, and low conversion among trial members. That made the design question concrete: can someone return to a story or series, find their place immediately, and discover what to read next?',
        ],
      },
      {
        id: 'reading-research',
        title: [
          '先把「连续阅读」变成可观察的行为',
          'Define continued reading before redesigning the tab',
        ],
        body: [
          '产品分析把同一专栏内读过多篇视为一次连续阅读，再区分单日和多日。回看既有用户行为时，团队看到，多日阅读往往发生在单日续读之后，加入书架的人也更常回到文稿。这些是观察到的行为关联，给设计提供了一个可以验证的机会点。\n\n这让首页设计有了两个具体任务：当次阅读时让用户发现下一篇，下次回来时让用户找回上次的内容。原始首页稿从业务合并、内容推荐走到故事与知识频道，书架开始和推荐并列成为首页需要保留的路径。2019 年知乎启动盐选计划，2022 年第四季度付费会员收入达 4.025 亿元。财报数字交代了项目所处的业务阶段，方案表现另看首页实验。',
          'The product analysis counted reading multiple entries in one series as a continuation event and distinguished reading on one day from returning on several days. Multi-day readers had usually already continued within a single day, and readers who saved a title were more likely to return. These observed associations gave the team a design hypothesis to test.\n\nThe tab needed to support two tasks: finding the next entry during a visit and finding the same title again on a later visit. The original screens show the progression from a consolidated membership entry to discovery and dedicated story and knowledge channels. Zhihu launched Yanxuan in 2019 and reported RMB 402.5 million in paid membership revenue in Q4 2022. That is business context. The tab experiment is the measure of the design change.',
        ],
        evidence: [
          {
            name: 'member-timeline',
            caption: [
              '2018–2021 首页实稿 · 从业务合并走向内容发现',
              '2018–2021 home screens · from service consolidation to content discovery',
            ],
          },
        ],
        sources: [
          {
            href: 'https://www1.hkexnews.hk/listedco/listconews/sehk/2022/0411/10208029/2022041100073_c.pdf#page=19',
            label: ['知乎招股书', 'Zhihu prospectus'],
          },
          {
            href: 'https://ir.zhihu.com/media/ls5c5zwj/4q-2022.pdf#page=2',
            label: ['知乎 2022 年第四季度财报', 'Zhihu Q4 2022 financial results'],
          },
        ],
      },
      {
        id: 'bookshelf',
        title: ['在两种信息架构里比较续读成本', 'Compare two structures for returning readers'],
        body: [
          '旧版把书架藏在二级页面，会员首页主要承接运营推荐。方案 A 把书架前置到推荐页首个常驻位置，读者继续沿用熟悉的入口，改造成本也较低。方案 B 给个人内容独立空间，再把推荐和权益入口分开。它更容易说明「我的内容」与「平台推荐」的区别，代价是用户要理解新的入口层级。\n\n往下做到界面时，书架也有不同密度。有的稿用双行书封承接较大的收藏量；故事频道稿把书架压成一行，露出上次阅读进度，并让今日热榜在同屏出现。这是另一个实际取舍：首屏留给多少本已在读的书，又给新内容留下多少空间？',
          'The old tab centered on editorial recommendations and hid the bookshelf one level down. Plan A gave the shelf a permanent first position within the familiar layout, making the change relatively inexpensive. Plan B separated personal reading from discovery and gave benefits a dedicated entry. That made the distinctions clearer but introduced another level to learn.\n\nThe interface explorations also varied shelf density. One used two rows of covers to accommodate a larger collection. A story-channel draft used one row, surfaced the previous reading position, and left room for trending stories in the same viewport. The screen had to balance space for existing reads with room for discovery.',
        ],
        evidence: [
          {
            name: 'shelf-path',
            caption: [
              '从独立书架到会员首页内的书架入口',
              'A separate bookshelf and the bookshelf entry within the member tab',
            ],
          },
          {
            name: 'bookshelf',
            caption: [
              '会员首页探索 · 双行书架嵌入发现页',
              'Membership tab exploration · a two-row shelf within Discover',
            ],
          },
          {
            name: 'story',
            caption: [
              '故事频道 · 上次阅读进度、查看书架与今日热榜',
              'Story channel · reading progress, full shelf, and trending stories',
            ],
          },
        ],
        decisions: [
          {
            title: ['方案 A｜在发现页直接续读', 'Plan A | Resume reading in Discover'],
            body: [
              '书架前置为常驻模块。用户留在原有首页，向下即可继续浏览推荐。',
              'The shelf has a permanent first position. Readers stay on the familiar tab and can continue into recommendations below.',
            ],
          },
          {
            title: [
              '方案 B｜把个人内容与推荐分开',
              'Plan B | Separate personal reading from discovery',
            ],
            body: [
              '书架和个人内容拥有独立层级，权益也有单独入口。结构更明确，用户要多理解一层导航。',
              'Personal reading gets its own level and benefits get a separate entry. The separation is clearer and adds a level of navigation to learn.',
            ],
          },
        ],
      },
      {
        id: 'validation',
        title: ['用阅读行为检验首页结构', 'Evaluate the tab through reading behavior'],
        body: [
          '在当时的实验中，两种架构都改善了阅读相关指标。方案 A 的人均消费时长提升更明显，为在原有首页结构里承接续读提供了依据。\n\n在承载层面，首页采用卡片容器兼容不同权益模块，头部用用户状态和背景区分会员身份。这样，延展权益时可以沿用页面骨架，也给已开通用户保留更清楚的阅读入口。',
          'Both structures improved reading-related measures in the experiment. Plan A produced a larger lift in time spent reading per user, supporting the decision to keep the shelf in the familiar tab.\n\nCard containers accommodated different benefit modules, while the header used account state and background treatments to distinguish member status. That let the page expand its benefits while keeping reading easy to reach.',
        ],
        results: [
          { label: ['人均消费时长', 'Consumption time per user'], a: '+31.4%', b: '+3.5%' },
          { label: ['模块点击', 'Module clicks'], a: '+14.3%', b: '+3.4%' },
          { label: ['人均点击', 'Clicks per user'], a: '+19.2%', b: '+9.2%' },
        ],
      },
      {
        id: 'content-detail',
        title: [
          '同一套详情骨架，容纳不同内容',
          'One detail pattern for different kinds of content',
        ],
        body: [
          '首页解决的是「下一篇读什么」，详情页解决的是「这篇值不值得开始」。2022 年的 SKU 设计把封面、核心信息和价格入口整理在首段，再用标签组织简介、目录、评论等信息，减少用户在长页里寻找关键信息的成本。\n\nFigma 原稿有图文、杂志和论文版本。图文与杂志沿用同一套头部、标签和底部购买区，内容区根据体裁放作者或出品方。复用的是决策顺序，有差异的是读者需要了解的内容。\n\n这种拆分和我早期在知乎大学做的多品类 SKU 统一工作相接。早期稿的任务是让课程、书籍和 Live 等内容有一致的详情入口。盐选阶段，模板进一步承担简介、目录与购买之间的浏览顺序。',
          'The home tab helps readers find the next thing to read. The detail page helps them decide whether it is worth starting. The 2022 SKU design grouped the cover, core information, and price entry first, then used tabs for the introduction, contents, reviews, and other information.\n\nFigma contains article, magazine, and paper variants. The article and magazine share a header, tabs, and purchase area while their content introduces authors or publishers as appropriate. The sequence stays familiar while the information changes with the format.\n\nThis builds on my earlier work unifying SKU landing pages for Zhihu University. Those screens established a common detail entry across courses, books, and Live sessions. The later Yanxuan template made the sequence from overview and contents to purchase more consistent.',
        ],
        evidence: [
          {
            name: 'sku',
            caption: [
              '图文详情稿 · 作者模块与购买入口',
              'Article detail · authors and purchase entry',
            ],
          },
          {
            name: 'magazine',
            caption: [
              '杂志详情稿 · 同一布局中的出品方模块',
              'Magazine detail · publisher module within the shared layout',
            ],
          },
        ],
        sources: [
          {
            href: 'https://dribbble.com/shots/5996418-Zhihu-University-SKU-landing-page-unite',
            label: ['我发布的知乎大学 SKU 统一原帖', 'My original Zhihu University SKU post'],
          },
        ],
      },
      {
        id: 'design-system',
        title: ['把组件、文件和交付一起维护', 'Maintain components, files, and handoff together'],
        body: [
          '我带领的团队从零搭建会员及相关业务的设计系统，随业务调整设计原则和界面语言。除了组件，归档里的《文件管理规范》还规定了业务目录、文件命名、通用封面和项目状态。\n\n例如，会员 Tab 下有书架、书单和书城等目录；完成、中断、归档的项目由负责人更新索引。封面作为组件放进 ZDC Vip Library，标明业务、需求、设计稿和设计师。这些规范让接手的人能找到最新稿，也能追溯已归档或暂停的方案。',
          'The team I led established the membership design system and updated its principles as the product evolved. Alongside UI components, the file-management archive defines product directories, naming, shared covers, and project states.\n\nThe membership tab directory includes the bookshelf, reading lists, and bookstore. Owners update the index for completed, interrupted, and archived projects. A cover component in ZDC Vip Library records the product area, brief, design file, and designer. The conventions made current and historical decisions easier to locate.',
        ],
      },
      {
        id: 'identity',
        title: ['从知乎大学到盐选会员', 'From Zhihu University to Yanxuan Membership'],
        body: [
          '2019 年的品牌升级对应业务范围的变化：此前用户想到的是课程，新的盐选会员需要涵盖内容和社区权益。标识结合盐的结晶与王冠，把「严选」的内容承诺和会员身份合在一个小图形里。\n\n作品档案保留了旧标识、新图形和不同载体上的应用。暖金色后来延续到会员首页和权益展示，让用户能在知乎主产品内辨认出会员场景。\n\n2019 年的 VI 方向稿已经把标识放到关注流、评论和「我的」页面里测试。2021 年手册进一步规定了组合比例、不同底色的用法和联合品牌呈现。我当时发布的标志原帖留有完整标识和字体的公开记录。',
          'The 2019 identity change reflected a broader offer. Zhihu University was associated with courses, while Yanxuan membership needed to cover content and community benefits. The mark combines a salt crystal with a crown to express curated content and member status in a compact form.\n\nThe archive preserves the previous mark, the new visual, and applications across formats. Warm gold carried into the membership tab and benefit screens so users could recognize membership surfaces inside Zhihu.\n\nThe 2019 identity proposal tested the mark in the following feed, comments, and profile. The 2021 manual went on to define lockup proportions, use on different backgrounds, and partner branding. My original public post documents the mark alongside the type treatment.',
        ],
        sources: [
          {
            href: 'https://dribbble.com/shots/6201048-Zhihu-YanXuan-Logo',
            label: ['我发布的盐选标志原帖', 'My original Yanxuan logo post'],
          },
        ],
        evidence: [
          {
            name: 'identity-motif',
            caption: [
              '从盐晶、王冠到会员标志',
              'From salt crystal and crown to the membership mark',
            ],
          },
        ],
      },
      {
        id: 'super-membership',
        title: [
          '把免广告诉求落实到会员权益',
          'Turn demand for ad-free browsing into a member benefit',
        ],
        body: [
          '用户反馈与调研都指向免广告。团队在一周内完成会员设计升级。Figma 归档把盐选会员首屏和超级会员方案并排保存，便于看到同一套购买场景里，身份、套餐与新增权益如何重新组织。\n\n这块工作与书架解决的是不同环节：书架帮助已开始阅读的人回来，权益页面帮助用户理解订阅后持续能获得什么。\n\n项目启动材料里真正难的部分是定义适用范围：反馈里的「广告」包括多种产品形态，团队需要先约定哪些位置和标识纳入权益，再把承诺写进套餐与购买页。高级卡型给重视阅读沉浸感的用户一个选择，也需要与普通会员的内容权益讲清楚差别。',
          'Feedback and research pointed to ad-free browsing. The team updated the membership design in a week. The archive keeps the Yanxuan first screen beside the Super Membership proposal, making it possible to compare how status, plans, and the new benefit were organized within the purchase experience.\n\nThe two efforts addressed different moments. The bookshelf helped existing readers return. The benefit experience clarified what members would continue to receive from a subscription.\n\nThe kickoff exposed a harder design problem: users used “ads” to describe several different surfaces. The team first had to define which placements and labels the benefit covered and then make that scope legible on plan and purchase pages. The new tier gave users a choice while requiring a clear distinction from the content benefits in the standard tier.',
        ],
        evidence: [
          {
            name: 'membership-standard',
            caption: [
              '普通盐选会员 · iOS 首屏原稿',
              'Standard Yanxuan membership · original iOS entry screen',
            ],
          },
          {
            name: 'membership-super',
            caption: [
              '超级盐选会员 · 高级卡型原稿',
              'Super Yanxuan membership · original premium tier design',
            ],
          },
        ],
      },
      {
        id: 'retrospective',
        title: ['从一次阅读设计到下一次回来', 'Design for the next visit'],
        body: [
          '这次改版把会员首页的目标从「展示更多内容」具体到一个动作：读过的内容能不能找回来。把书架前置以后，原有的推荐结构仍然可用，已经有阅读意图的人也少走一层。这个判断后来可以延伸到详情页、频道和权益页：先明确用户在当前环节要做什么，再决定哪些信息值得占据首屏。\n\n复盘时我会把两个问题分开。首页实验说明当时的方案 A 更能改善页面内的消费表现；要判断能否形成跨日习惯，还需要继续观察从书架进入的用户是否在 7 天或 30 天后回来，以及订阅到期后是否续订。',
          'The redesign made the membership tab’s goal concrete: help readers find what they already started. Bringing the shelf forward removed a level for returning readers while keeping the recommendation layout familiar. The same decision applies to detail, channel, and benefits pages. Establish what users need to do at that moment before deciding what deserves the first screen.\n\nIn a follow-up, I would keep two questions distinct. The tab experiment shows Plan A improved consumption on the page in that period. Testing whether it built a cross-day habit would require tracking bookshelf readers at seven and thirty days, then checking whether they renewed.',
        ],
        decisions: [
          {
            title: ['从行为定义目标', 'Start with a behavior'],
            body: [
              '把「提高黏性」拆成找到旧内容、继续读、隔天再来。优先选择界面能改变、数据又能观察的动作。',
              'Break retention down into finding a saved title, resuming it, and coming back on another day. Prioritize an action the interface can affect and the team can observe.',
            ],
          },
          {
            title: ['按改动成本比较结构', 'Compare structures by their cost to users'],
            body: [
              '先用书架前置验证续读需求，再判断是否值得引入一个新层级。新增入口必须有足够明确的价值，才能让用户愿意重新学习。',
              'Test the demand for resuming reading by moving the shelf first. A separate level needs to offer enough value for users to learn a new path.',
            ],
          },
        ],
      },
    ],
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
      '知乎 7.0 社区信息流、刷新状态与新手引导原稿',
      'Original Zhihu feed, refresh, and onboarding designs',
    ],
    sections: [
      {
        id: 'context',
        title: [
          '7.0｜把品牌关键词落到具体场景',
          '7.0 | Translate brand values into product situations',
        ],
        body: [
          '原始提案从内容、用户、创作者三个角度提炼「专业、好奇、分享」，再细化出认真、年轻有趣、友善和包容。提案按场景分配这些特质：内容阅读优先保证专业感和清晰度，导航和刷新动作则可以更轻、更有辨识度。\n\n这给方案对比提供了具体标准。需要问的不只是颜色够不够鲜明，还要看移除 Logo 后，导航、图标或刷新状态能不能看出知乎的特征，以及变化会不会抢走内容本身的注意力。',
          'The proposal distilled expertise, curiosity, and sharing from the perspectives of content, readers, and creators. It developed those ideas into care, youthful curiosity, friendliness, and inclusion. The traits were assigned by situation: reading needed credibility and clarity, while navigation and refresh allowed more distinctive expression.\n\nThat gave the team a concrete test for comparing proposals. Without the logo, could users still recognize Zhihu in the navigation, icons, or refresh state? Would the treatment leave enough attention for the content itself?',
        ],
      },
      {
        id: 'visual-language',
        title: [
          '7.0｜在颜色、图标与界面之间建立规则',
          '7.0 | Establish rules across color, icons, and UI',
        ],
        body: [
          '原稿尝试了三条能并行落地的路径：让知乎蓝在关键位置更醒目，从「知」字提取可用于搜索、标签和容器的「口」形，从刘看山提取形状用于导航和状态。团队也比较了线性与面形图标。线性图标对密集界面干扰较小，面形图标能增加显著性，适合需要被快速找到的状态。\n\n最终方案归档把首页、消息、我的、未登录和刷新状态放在同一版面。统一规范要经得住这些不同信息密度的页面，才能从视觉提案变成可用在全站的产品语言。',
          'The proposal explored three complementary moves: increase the visibility of Zhihu blue, extract the box shape from 知 for search and UI containers, and use shapes from the mascot in navigation and status treatments. The team compared line icons, which create less noise on dense screens, with filled icons, which make important states easier to spot.\n\nThe archived final proposal places Home, News, Mine, sign-out, and refresh states together. A shared visual system had to hold up across those different information densities before it could work product-wide.',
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
          '归档中的《7.0 图标设计指南》把视觉判断变成可交付规则。图标按 24、28、32 px 三档输出。以 24 px 为例，常规主体占 18 px，周围留约 3 px 修剪区，特殊造型可为光学校正适度伸出。圆、方、横长与竖长图标分别用不同的基准轮廓，避免同一个外接框里的图标看起来大小不一。\n\n描边也跟尺寸绑定：24 px 图标用 1.5 px 描边，28 和 32 px 用 2 px，线端点采用圆角。旧版与提案的首页、消息稿放在一起，就能看到系统化的改动落在哪些高频界面。',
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
              '8.0 登录原稿 · 主操作、其他方式与角色',
              '8.0 sign-in board · primary action, alternatives, and mascot',
            ],
          },
          {
            name: '8-support',
            caption: [
              '8.0 客服原稿 · 对话反馈与后续操作',
              '8.0 support board · conversation feedback and next steps',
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
          'Figma 归档保留了从开始推荐设置，到年龄、兴趣和推荐关注的连续画板。刘看山先说明为什么要收集选择，步骤再从易回答的信息推进到兴趣和关注。各步提供跳过入口，让还不想设置的用户也能进入知乎。\n\n作品集记录，改版后完整填写率为 67%。流程中，性别页流失 5.1%，年龄页 14.5%，兴趣页 15.6%，推荐作者页 1.9%。这里的流失合并了跳过与退出，记录显示绝大多数是跳过。兴趣和年龄这两个步骤的流失比例最高，适合优先检查选择负担与提问时机。纪念日弹窗在知乎及其他平台获得的用户反馈，补充了另一个维度：除了是否顺利走完路径，也能看邀请或提醒有没有被用户感知。',
          'The Figma archive follows users from the invitation to personalize through age, interests, and suggested accounts. The mascot first explains why the app asks. The steps then move from simple choices to interests and follows. Users who prefer not to personalize can skip into Zhihu.\n\nThe portfolio records 67% full completion. Drop-off by step was 5.1% for gender, 14.5% for age, 15.6% for interests, and 1.9% for suggested authors. The measure combines skips and exits, with skips making up most of the total. The age and interest steps offer the clearest places to investigate choice effort and timing. User reactions to anniversary messages on Zhihu and other platforms provide a separate qualitative view of how people noticed and received those moments.',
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
      '2014–2016 年在魅族 Flyme 的早期界面作品。四组原稿保留当时的色彩、屏幕构图和设备表现，合在一起呈现我在智能设备控制和系统应用上的视觉探索。',
      'Early interface work from my time with Meizu Flyme, 2014–2016. These four projects preserve the original color, screen composition, and device presentation across smart-device controls and system apps.',
    ],
    company: ['魅族', 'Meizu'],
    period: '2014–2016',
    tone: 'cyan',
    accent: '#cfdcf5',
    labels: [
      ['视觉设计', 'Visual design'],
      ['系统应用', 'System apps'],
    ],
    coverAlt: ['Flyme 5 天气应用的原始设备展示图', 'Original Flyme 5 Weather device composition'],
    sections: [
      {
        id: 'lifekit',
        title: ['LifeKit｜智能设备控制', 'LifeKit | Smart-device controls'],
        body: [
          '原稿里，烤箱计时器用环形进度与大字号显示剩余时间。到了其他设备和数据页面，环形刻度、趋势图与状态灯延续同样的深色基底。不同设备各有需要优先查看的数字和操作，颜色主要留给当前状态。\n\n我在 2015 年发布过 LifeKit 2.0 动效稿，可配合静态原图看界面如何表达状态变化。它和计时、统计界面一起，保留了当时从静态界面到动效的探索。',
          'The oven timer combines a progress ring with large numerals for remaining time. Other device and data screens reuse the dark base with gauges, trends, or status lights. Each screen leads with its own priority number or control, while color draws attention to the current state.\n\nI published a LifeKit 2.0 motion study in 2015. It complements the portfolio’s oven and dashboard boards and shows how the interface explored changes in state over time.',
        ],
        sources: [
          {
            href: 'https://dribbble.com/shots/2261940-Lifekit-2-0-motion',
            label: ['观看 LifeKit 2.0 动效原帖', 'Watch the original LifeKit 2.0 motion'],
          },
        ],
        evidence: [
          {
            name: 'lifekit-artwork',
            caption: ['LifeKit 设备状态与数据界面', 'LifeKit device states and data screens'],
          },
        ],
      },
      {
        id: 'weather',
        title: ['天气｜先看见温度，再读预报', 'Weather | Temperature first, then the forecast'],
        body: [
          '原稿把当前温度放在最显眼的位置，地名和当前天气提供上下文，预报数据留在下部。展示图把不同天气并排，能看到背景与色彩随天气变化，核心读数的位置和层级保持稳定。\n\n我当时也单独发过天气图标稿。把图标稿和 App 界面组图放在一起，可以看到同一产品的两种识别层级：天气符号负责快速辨认条件，大面积背景负责让不同城市和天气状态有各自的氛围。',
          'Current temperature leads. Location and current conditions provide context, and forecast data sits below. Side-by-side screens show how backgrounds change with the weather while the position and hierarchy of key readings stay stable.\n\nI also published the weather icon set separately. The icons and the app boards show two levels of recognition. Small weather symbols make conditions quick to identify, while larger backgrounds distinguish the feel of different cities and conditions.',
        ],
        sources: [
          {
            href: 'https://dribbble.com/shots/2541794-Flyme-5-0-Weather-Icons',
            label: ['查看 Flyme 5 天气图标原帖', 'View the original Flyme 5 Weather Icons'],
          },
        ],
        evidence: [
          {
            name: 'weather-artwork',
            caption: ['不同天气条件下的界面表现', 'Weather screens across different conditions'],
          },
        ],
      },
      {
        id: 'notes',
        title: ['便签｜记录、查找与编辑', 'Notes | Capture, browse, and edit'],
        body: [
          '暖色标题栏把列表、正文和编辑连成同一个应用。列表用标题、摘要和色点帮助找回笔记，打开后让文本占据主要空间。组图把这些状态并排展示，便于比较同一套视觉在浏览和输入时的不同分工。',
          'A warm bar connects browsing, reading, and editing. Titles, previews, and colored dots help users find notes in the list, while the note itself gives text the main space. The board shows those states side by side.',
        ],
        evidence: [
          {
            name: 'notes-artwork',
            caption: ['便签列表、正文与编辑画面', 'Notes list, reading, and editing screens'],
          },
        ],
      },
      {
        id: 'maps',
        title: ['地图｜浏览、搜索与导航', 'Maps | Browse, search, and navigate'],
        body: [
          '地图原稿里的几种状态有不同的信息重心。搜索和离线下载用列表呈现选项；浏览时地图占主区；进入导航后，路线相关信息与控件叠放在地图上，用户可以继续关注所在位置。\n\n地图相关工作还有一版计步交互动效，我当时将它单独发布。与导航画面相比，计步卡片需要把持续变化的运动记录放在更容易扫读的位置。这组动效补上了静态地图稿里看不到的时间维度。',
          'The map board shows distinct priorities across states. Search and offline downloads present choices in lists. Browsing gives the map most of the screen. In navigation, route information and controls sit over the map so the user can keep their position in view.\n\nI published a separate pedometer interaction for Flyme Map. Unlike the route view, the activity card needed to make a changing record easy to scan. The motion study shows how that experience unfolds beyond a single map screen.',
        ],
        sources: [
          {
            href: 'https://dribbble.com/shots/2912675-Pedometer-for-Flyme-Map',
            label: ['观看 Flyme 地图计步动效原帖', 'Watch the original Flyme Map pedometer motion'],
          },
        ],
        evidence: [
          {
            name: 'maps-artwork',
            caption: ['地图浏览、搜索与导航画面', 'Map browsing, search, and navigation screens'],
          },
        ],
      },
      {
        id: 'retrospective',
        title: ['同是系统应用，先确定用户要看见什么', 'Decide what users need to see first'],
        body: [
          '回看这四组早期作品，最值得延续的是按任务分配视觉重点。LifeKit 先让人看见设备状态和剩余时间，天气先让人读到当前温度，便签把最多空间还给正文，地图始终要保留位置与路线。视觉一致性来自相同的信息取舍方法，每个应用仍可以有自己的色彩、密度和氛围。\n\n这些原稿和动效保留了界面选择的证据。今天再做一遍，我会拿当时的设备尺寸做快速识读测试，用不同光线检查天气读数，并用长便签、密集地图和设备状态变化来验证界面在压力下的表现。',
          'Looking back at these four projects, the practice I would carry forward is to set the visual priority by task. LifeKit leads with device state and time remaining. Weather leads with temperature. Notes gives the text most of the space. Maps keeps location and route in view. The same way of prioritizing information can produce apps with different palettes, densities, and moods.\n\nThe boards and motion studies preserve the interface choices. Revisiting the work today, I would test glanceability on devices of the original size, check weather readings in different light, and use long notes, dense map views, and changing equipment states to see how the layouts hold up.',
        ],
        decisions: [
          {
            title: ['先确定第一眼的任务', 'Identify the first-glance task'],
            body: [
              '区分快速识读、持续阅读和即时操作。把最先要用的信息固定在稳定位置，再安排其他内容。',
              'Distinguish quick recognition, extended reading, and immediate action. Give the first piece of needed information a stable place before arranging everything else.',
            ],
          },
          {
            title: ['用状态变化检验视觉表达', 'Test the design through changes of state'],
            body: [
              '并排检查同一套界面在切换城市、进入编辑或设备运转时的表现。需要动效时，先明确它要帮助用户理解哪一种变化。',
              'Compare how the same interface behaves when the city changes, editing starts, or a device begins running. Add motion when it helps convey a specific change.',
            ],
          },
        ],
      },
    ],
  },
];
