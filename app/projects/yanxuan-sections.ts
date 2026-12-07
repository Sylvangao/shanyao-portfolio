import type { ArchiveSection } from './archive-content';

export const yanxuanSections: ArchiveSection[] = [
  {
    id: 'context',
    title: ['从知乎社区走向付费阅读', 'From the Zhihu community to paid reading'],
    body: [
      '知乎从问答社区开始，逐步把课程、书籍和故事带进原有的内容消费场景。2019 年推出的盐选会员，把原本分散的付费内容和权益放进同一个订阅。业务从合并服务走到频道、会员购与独立 App，设计要处理的也从单个页面变成了一套跨场景体验。',
      'Zhihu began as a Q&A community and gradually brought courses, books, and stories into the same reading experience. Yanxuan, launched in 2019, gathered paid content and benefits into one subscription. As the business grew into dedicated channels, a store, and standalone apps, the design challenge expanded from individual screens to the experience across them.',
    ],
    journey: [
      {
        title: ['2018｜合并体验', '2018 | Consolidate'],
        detail: [
          '整合知乎书店与 Live，建立统一的付费内容入口。',
          'Bring the bookstore and Live into a shared paid-content entry.',
        ],
      },
      {
        title: ['2019–2020｜订阅与社区', '2019–2020 | Subscribe and discover'],
        detail: [
          '推出盐选品牌，逐步把付费内容与社区场景打通。',
          'Launch Yanxuan and connect paid content to community discovery.',
        ],
      },
      {
        title: ['2021–2022｜阅读与业务延展', '2021–2022 | Read and expand'],
        detail: [
          '强化连续阅读，扩展会员权益、会员购和独立内容产品。',
          'Support continued reading and expand benefits, the store, and standalone content products.',
        ],
      },
    ],
    sources: [
      {
        href: 'https://www1.hkexnews.hk/listedco/listconews/sehk/2022/0411/10208029/2022041100073_c.pdf#page=19',
        label: ['知乎招股书', 'Zhihu prospectus'],
      },
    ],
  },
  {
    id: 'design-system',
    title: ['先让设计团队用同一套组件和交付规则', 'Set up shared components and handoff rules'],
    body: [
      '我带领的团队从零搭建会员及相关业务的设计系统。除了界面组件，我们还统一了业务目录、文件命名、封面和交付状态：用同一结构归档会员 Tab、书架、书单与书城，负责人标注项目当前状态，其他人接手时可以找到可用稿件和历史方案。',
      'The team I led built the membership design system from scratch. Alongside interface components, we standardized folders, naming, covers, and project status. The member tab, bookshelf, lists, and bookstore followed the same structure, with owners recording status so another designer could find the current file and trace earlier decisions.',
    ],
  },
  {
    id: 'bookshelf',
    title: [
      '让首页既能发现新内容，也能接着读',
      'Make room for both discovery and returning readers',
    ],
    body: [
      '几轮迭代后，首页仍受爆款内容波动影响。团队把「连续阅读」定义为同一专栏内阅读多篇，再区分单日续读和跨日回访。数据里，加入书架的读者更常回到内容。这是行为关联，不是因果；它让我们找到了一个可实验的问题：把书架放到更容易找到的位置，读者是否更愿意接着读？',
      'After several iterations, tab performance still fluctuated with hit titles. We defined continued reading as reading multiple entries in one series and distinguished same-day continuation from later returns. Readers who saved titles were more likely to come back. That association suggested a testable question: would making the shelf easier to find help people resume reading?',
    ],
    evidence: [
      {
        name: 'member-timeline',
        caption: [
          '不同阶段的会员首页：从业务合并到内容发现',
          'Member tab across releases, from consolidation to discovery',
        ],
      },
    ],
  },
  {
    id: 'reading-research',
    title: ['比较书架前置和独立入口', 'Compare a prominent shelf with a dedicated entry'],
    body: [
      '旧版把书架放在二级页，会员首页主要承接运营推荐。方案 A 把书架放到推荐页首个常驻位，保留原先的浏览路径；方案 B 分开个人内容、发现与权益，结构更清楚，也多了一层需要理解的导航。双行书架能放更多收藏；一行则可以同时露出续读进度和今日热榜。',
      'The existing tab centered on editorial recommendations and kept the bookshelf one level down. Plan A brought it to the first permanent slot on the familiar tab. Plan B separated personal reading, discovery, and benefits, making the categories clearer at the cost of another level to learn. Two shelf rows made room for more saved titles; one row left space for reading progress and trending stories.',
    ],
    evidenceLayout: 'series',
    evidence: [
      {
        name: 'shelf-path',
        caption: ['独立书架与首页书架入口', 'The standalone shelf and the tab entry'],
      },
      {
        name: 'bookshelf',
        caption: ['会员发现页的双行书架探索', 'A two-row shelf in the Discover tab'],
      },
      {
        name: 'story',
        caption: [
          '故事频道的阅读进度和热榜',
          'Reading progress and trending stories in the story channel',
        ],
      },
    ],
  },
  {
    id: 'validation',
    title: ['保留熟悉的路径，再用实验看结果', 'Keep the familiar path, then test it'],
    body: [
      '两种方案在当时的实验里都改善了阅读指标，方案 A 的人均消费时长提升更明显。落到界面上，用卡片容纳不同类型的推荐和权益，页头通过会员状态与底色区分身份。这样既能延展内容，又不需要重教读者怎么找书架。',
      'Both plans improved reading measures in that experiment, with a larger lift in time spent per user for Plan A. The UI used cards for different recommendations and benefits, and the header distinguished member status. The layout could grow without forcing readers to learn a new path to their shelf.',
    ],
    results: [
      { label: ['人均消费时长', 'Reading time per user'], a: '+31.4%', b: '+3.5%' },
      { label: ['模块点击', 'Module clicks'], a: '+14.3%', b: '+3.4%' },
      { label: ['人均点击', 'Clicks per user'], a: '+19.2%', b: '+9.2%' },
    ],
  },
  {
    id: 'content-detail',
    title: ['从首页卡片到详情页，统一近十种内容', 'One card system for about ten content types'],
    body: [
      '盐选会员最终覆盖约 10 种内容商品（SKU）。首页改版先统一了卡片和封面的结构：不同内容可以用各自的图片，但封面、标题和类型标签保持同样的层级。我把这张卡片延续到详情页首屏，将会员权益、价格和阅读入口放在读者容易找到的位置。一套设计贯穿了从浏览、识别，到阅读或购买的过程。',
      'Yanxuan eventually covered about ten content types (SKUs). The home redesign established a common structure for cards and covers: titles could use their own artwork, while the cover, title, and type label followed the same hierarchy. I carried that card onto the detail page and gave membership access, pricing, and the reading action predictable places. The same design carried readers from browsing and recognition to reading or purchase.',
    ],
    evidence: [
      {
        name: 'sku',
        caption: ['图文详情：作者信息与购买入口', 'Article details: authors and purchase entry'],
      },
      {
        name: 'magazine',
        caption: [
          '杂志详情：同一模板中的出品方信息',
          'Magazine details: publisher information in the shared template',
        ],
      },
    ],
    sources: [
      {
        href: 'https://dribbble.com/shots/5996418-Zhihu-University-SKU-landing-page-unite',
        label: ['知乎大学详情模板原帖', 'Original Zhihu University detail-template post'],
      },
    ],
  },
  {
    id: 'identity',
    title: ['从课程品牌变成可识别的会员身份', 'Make membership recognizable beyond courses'],
    body: [
      '业务从知乎大学的课程延伸到内容和社区权益，标识也从学士帽换成盐晶与王冠。暖金色与标识一起出现在关注流、评论、个人页和会员首页，先让用户认出会员身份，再把底色、组合比例、联名等用法写入规范。',
      'As the offer grew beyond Zhihu University courses, the graduation cap gave way to a salt crystal and crown. The mark and warm gold carried across the following feed, comments, profiles, and the member tab. The guidelines then codified how the identity worked on different backgrounds and in co-branding.',
    ],
    evidence: [
      {
        name: 'identity-motif',
        caption: ['盐晶、王冠与会员标识', 'Salt crystal, crown, and the membership mark'],
      },
    ],
    sources: [
      {
        href: 'https://dribbble.com/shots/6201048-Zhihu-YanXuan-Logo',
        label: ['盐选标志原帖', 'Original Yanxuan logo post'],
      },
    ],
  },
  {
    id: 'benefits',
    title: ['从用户访谈发现免广告的机会', 'How research uncovered the ad-free opportunity'],
    body: [
      '我们先做调研和持续访谈，追踪用户在日常使用中遇到的打断，而不是先设定一个更贵的会员档。免广告由此成为可以验证的业务机会：把减少打断变成一项清楚的新增权益。普通与超级会员沿用同一购买框架，但超级会员优先说明哪些广告会被移除，再让用户比较卡型和价格。',
      'We started with research and follow-up interviews about interruptions in everyday use, rather than starting with a higher-priced tier. Ad removal emerged as a business opportunity: make fewer interruptions an explicit benefit. Both plans used the same purchase structure, but Super explained which ads were covered before users compared terms and prices.',
    ],
    evidence: [
      {
        name: 'membership-standard',
        caption: ['普通盐选会员：iOS 首屏', 'Standard Yanxuan membership: iOS entry screen'],
      },
      {
        name: 'membership-super',
        caption: ['超级盐选会员：高级卡型', 'Super Yanxuan membership: premium tier design'],
      },
    ],
  },
  {
    id: 'member-shop',
    title: [
      '会员购：从导流变成一条完整的购买路径',
      'Member Store: from referrals to a full purchase journey',
    ],
    body: [
      '会员购从 2019 年的 CPS 导流起步，在 2020 年转向 B2C。入口不再只负责把人送到别处，用户能在会员购内完成浏览、比较和购买。我把设计拆成触达、激活和转化：每一段都有不同的问题，不能单靠把购买按钮做得更醒目来解决。',
      'Member Store started with affiliate referrals in 2019 and moved toward a B2C model in 2020. Instead of simply directing people elsewhere, the store supported browsing, comparing, and buying in one journey. I designed for discovery, consideration, and conversion separately: the three stages had different problems, and making the buy button louder could not solve them all.',
    ],
    journey: [
      {
        title: ['01｜触达', '01 | Discovery'],
        detail: [
          '从社区和会员入口发现商品，在首页看懂分类和精选。',
          'Discover products from the community and membership entry points, then understand categories and selections on the store home.',
        ],
      },
      {
        title: ['02｜激活', '02 | Consideration'],
        detail: [
          '用商品详情和对比信息回答：适不适合我、该选哪一款？',
          'Use product details and comparisons to answer: is it right for me, and which option should I choose?',
        ],
      },
      {
        title: ['03｜转化', '03 | Checkout'],
        detail: [
          '缩短从确认商品、选规格到下单的流程，避免重复决定。',
          'Shorten the path from confirming an item and its options to placing the order, without asking users to decide twice.',
        ],
      },
    ],
  },
  {
    id: 'shop-design',
    title: ['先提高决策效率，再缩短下单路径', 'Help users decide before shortening checkout'],
    body: [
      '触达阶段先增加可发现的入口，再分清首页的推荐、分类和活动。我们比较了科技感、深色和沿用会员色系三种方案，最后选了第三种，把商城和既有权益连起来。进入商品详情后，重点变成帮助用户判断：把到手价、商品信息和推荐理由放在更容易扫到的位置。到了下单环节，再减少规格选择、确认与跳转之间的来回。',
      'At discovery, the redesign added entry points and separated recommendations, categories, and campaigns on the home page. The original explorations compared tech-forward, dark, and membership-led directions. The last connected the store to existing benefits through the membership palette. On the product page, the priority was to make the price after coupons, item details, and the reason for recommending it easier to scan. Checkout then reduced back-and-forth between options, confirmation, and the next step.',
    ],
    evidenceLayout: 'feature',
    evidence: [
      {
        name: 'store-directions',
        caption: [
          '会员购首页：三种视觉方向与最终选择',
          'Store home: three visual directions and the final choice',
        ],
      },
      {
        name: 'store-details',
        caption: [
          '商品详情：改版前后的信息顺序',
          'Product detail: information order before and after the redesign',
        ],
      },
      {
        name: 'store-checkout-centered',
        caption: [
          '从商品详情到下单：改版前后流程对照',
          'From product detail to checkout: the original and revised flows',
        ],
      },
    ],
  },
  {
    id: 'product-extensions',
    title: ['把内容体验延伸到独立产品', 'Extend the content experience into standalone products'],
    body: [
      '在会员首页里，发现和续读只是众多任务中的两项。盐言故事把它们放到一个专门的阅读 App 里：读者不用从综合信息流里找故事，打开就能浏览，也能接着上次读。',
      'On the membership tab, finding a story and coming back to it were only two of many tasks. Yanyan Story gave them a dedicated app: readers could find a story or pick up where they left off without going through the general Zhihu feed.',
    ],
  },
  {
    id: 'yanyan-stories',
    title: [
      '盐言故事｜给短篇阅读一个独立入口',
      'Yanyan Story | Give short-fiction reading a dedicated home',
    ],
    body: [
      '知乎在 2023 年 5 月正式推出盐言故事，为订阅会员提供独立的短篇故事阅读体验。读者打开 App 就能从书城或榜单挑选故事，下次回来从上次停下的地方接着读，不用再从知乎的综合信息流里找。',
      'Zhihu officially launched Yanyan Story in May 2023 as a dedicated short-story app for subscribers. Readers could pick a story from the bookstore or rankings, then come back to where they left off instead of searching for it in the main Zhihu feed.',
    ],
    evidence: [
      {
        name: 'yanyan-reading',
        caption: ['盐言故事：书城与榜单', 'Yanyan Story designs: bookstore and rankings'],
      },
    ],
    sources: [
      {
        href: 'https://www.hkexnews.hk/listedco/listconews/sehk/2024/0426/2024042601262.pdf#page=10',
        label: ['知乎 2023 年报：盐言故事上线', 'Zhihu 2023 annual report: Yanyan Story launch'],
      },
    ],
  },
];
