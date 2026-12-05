// Adapted from the owner's Notion narrative. Editorial notes and unverified
// platform metrics are intentionally excluded from the public case study.
export const yunjiChapters = [
  {
    id: 'context',
    label: ['项目背景', 'Context'],
    title: ['从分散的资料，到共同维护的内容。', 'From scattered files to shared knowledge.'],
    paragraphs: [
      [
        '乐享原有能力以企业社区为基础，知识库嵌在「K 吧」中。随着功能持续积累，知识管理入口与其他社区能力交织；资料又分散在微信文件、在线协作文档和本地文件中。云迹以内部孵化项目启动，探索如何统一组织知识，并让沉淀的内容进入企业日常协作与业务。',
        'Lexiang’s existing capabilities centered on an enterprise community, with knowledge management embedded in K Bar. As features accumulated, knowledge entry points became intertwined with other community functions, while information remained scattered across chat attachments, online documents and local files. Yunji began as an internal incubation project to organize knowledge and connect it with everyday collaboration and business work.',
      ],
      [
        '早期具体客户场景和正式研究输入有限。我与产品团队结合现有工具的问题及竞品分析，先建立可供内部使用的核心产品，再通过真实使用持续检验方向。',
        'Specific customer scenarios and formal research were limited at the outset. Working with product partners, I used existing workflow problems and competitive analysis to shape a core product for internal use, then refined it through day-to-day use.',
      ],
    ],
  },
  {
    id: 'system',
    label: ['产品框架', 'Product framework'],
    title: [
      '从知识沉淀，\n到围绕内容推进工作。',
      'From captured knowledge\nto work built around content.',
    ],
    paragraphs: [
      [
        '产品框架围绕知识的组织管理、编辑协作与利用分享展开。知识库和目录建立内容归属，文档承载共同编辑与讨论，任务与智能表格把内容连接到负责人、状态和进度。我的设计重点是串起这些工作环节，让团队能够围绕同一份内容持续协作。',
        'The framework followed three connected activities: organizing knowledge, editing and collaborating, and putting knowledge to use. Knowledge bases and directories established context; documents supported shared editing and discussion; tasks and databases connected content to owners, status and progress. I focused on linking these activities so teams could keep working around the same content.',
      ],
    ],
    image: 'S03',
    caption: [
      '内部产品规划、协作文档与任务派发场景。',
      'Internal planning, collaborative documents and task assignment.',
    ],
  },
  {
    id: 'design-system',
    label: ['设计规范与协作', 'Design foundations & collaboration'],
    title: [
      '精简规范，\n让设计与开发高效对齐。',
      'Lean foundations.\nAligned design and engineering.',
    ],
    paragraphs: [
      [
        '考虑早期 MVP 的交付节奏，我以最小必要范围建立云迹的设计规范，将颜色与字体纳入统一规则：定义品牌色、功能色和中性色，同时明确系统字体、字号、字重与行高层级。规范服务于核心场景，随产品演进逐步补充。',
        'For the early MVP, I established a lean set of design guidelines that brought color and typography into one system: brand, functional and neutral palettes, plus system fonts, type sizes, weights and line-height hierarchy. The foundations served core scenarios and expanded with the product.',
      ],
      [
        '我将基础样式 Token 化，与开发对齐命名和使用方式；组件层面结合腾讯 TDesign，优先复用可用能力，仅针对业务差异进行补充。颜色、字体和组件规则彼此配套，在控制建设成本的同时保持设计与实现的一致性。',
        'I tokenized foundational styles and aligned their naming and usage with engineering. At the component level, we reused Tencent TDesign wherever suitable and added only what business needs required. Color, typography and component rules worked together to keep design and implementation consistent without overbuilding the system.',
      ],
    ],
  },
  {
    id: 'navigation',
    label: ['关键决策 · 信息架构', 'Key decision · Information architecture'],
    title: ['为什么保留了\n「团队知识库」这一层？', 'Why keep a team-level\nknowledge hub?'],
    paragraphs: [
      [
        '我最初希望让成员从公司直接进入知识库，少走一层。和产品团队多轮讨论后，我们最终保留了「团队空间」这一组织层：大型企业的分支团队需要独立的内容归属，同名知识库也需要靠团队来区分。界面中的入口叫「团队知识库」，用于集中查看该团队下的各个知识库。',
        'I initially proposed letting members open a knowledge base directly from the company level. After several rounds of discussion with product, we kept the team space in the organizational model. Departments in large companies needed a place to own their content, and team context helped distinguish similarly named knowledge bases. The interface labels the entry point Team Knowledge Hub and uses it to list the team’s individual knowledge bases.',
      ],
      [
        '这解决了内容归属，但也留下了四层结构。对于没有复杂组织架构的团队，用户仍要先理解团队和知识库的区别，才能找到文档。我也试过把团队切换和内容浏览拆开，但早期方案依赖图标识别，会增加团队的初始配置成本，因此没有采用。',
        'This gave content clear ownership, but it also left four levels. In simpler organizations, people still had to learn the difference between a team and a knowledge base before reaching a document. I also explored separating team switching from content browsing. The early concept relied on recognizable icons, adding setup work for teams, so we did not adopt it.',
      ],
    ],
    image: 'team-knowledge-hub',
    caption: [
      '团队知识库界面原稿。左侧集中列出团队下的知识库及最近文档，右侧保留当前文档和任务面板，便于查看团队内容时保留工作上下文。',
      'Original Chinese interface. The left panel groups the team’s knowledge bases and recent documents, while the current document and task panel stay visible on the right.',
    ],
  },
  {
    id: 'workspace',
    label: ['界面层次', 'Workspace design'],
    title: [
      '让内容成为主角，\n把复杂度交给用户掌控。',
      'Content at the center.\nComplexity within reach.',
    ],
    paragraphs: [
      [
        '我将界面拆解为背景层、侧栏区、正文区与悬浮层：背景承载基础框架，正文承担核心阅读与编辑，侧栏容纳目录及任务、评论等辅助信息，临时操作在正文之上浮现。各层职责明确，让内容始终处于视觉与操作的中心。',
        'I separated the interface into a background layer, sidebars, the document area and overlays. The background established the frame, the document carried core reading and editing, sidebars held navigation and contextual information such as tasks and comments, and temporary controls appeared above the content. Clear responsibilities kept the document central to both attention and interaction.',
      ],
      [
        '层次划分进一步服务于可操作、可调整的工作区。左右侧栏由用户主动展开或收起，阅读时减少干扰，处理任务与评论时并列查看；再通过统一的状态、文字层级与视觉规则，保持不同信息密度下的认知连续性。',
        'These layers supported an actionable, adjustable workspace. Users could collapse sidebars for focused reading or open tasks and comments alongside the document. Consistent states, typographic hierarchy and visual rules maintained continuity as information density changed.',
      ],
    ],
    image: 'S05',
    caption: [
      '分层示意：左侧导航与目录用于定位，正文承载阅读与编辑，文档大纲和辅助面板随需要浮现。',
      'The layered view separates navigation on the left, reading and editing in the document, and contextual panels such as the outline.',
    ],
    secondaryImage: 'S06',
    secondaryCaption: [
      '同一份文档有两种密度：展开侧栏和大纲时，方便定位和处理协作信息；收起后，把空间留给正文。',
      'The same document at two densities: expand the side panels and outline when finding or coordinating work, then collapse them to focus on the document.',
    ],
  },
  {
    id: 'editor',
    label: ['文档编辑', 'Document editor'],
    title: ['内容可以不同，\n操作规则保持一致。', 'Different content.\nFamiliar interactions.'],
    paragraphs: [
      [
        '编辑器以内容块为基本单位。正文、标题、列表和表格沿用一致的编辑规则，用户可以在写作过程中调整内容类型与顺序。',
        'The editor organizes content into blocks. Paragraphs, headings, lists, and tables follow consistent editing rules so users can change content types and reorder blocks as they write.',
      ],
      [
        '这套方式参考成熟协作工具。我的重点是让新能力建立在已有规则上，同时保留不同内容类型所需的差异，避免每增加一种功能，就增加一套独立操作。',
        'Building on established collaboration patterns, I focused on extending existing rules while preserving the differences each content type required. New capabilities should not demand an entirely new interaction model.',
      ],
    ],
    image: 'S07',
    caption: [
      '输入「/」可插入内容块。选中文字后，浮动工具栏可切换类型、设置格式或添加评论。点击块左侧的手柄可打开块菜单，按住拖动即可调整位置。',
      'Type / to insert a block. Select text to open the floating toolbar and change the block type, apply formatting, or add a comment. Click the handle to the left of a block to open its menu, or drag it to move the block.',
    ],
  },
  {
    id: 'delivery',
    label: ['落地与演进', 'Delivery & evolution'],
    title: ['从内部使用开始，\n走向持续演进。', 'Built for internal use.\nDesigned to evolve.'],
    paragraphs: [
      [
        '约半年完成核心能力建设后，MVP 迅速在内部推广。团队用它处理真实工作，我一边跟进使用中遇到的问题，一边和开发打磨编辑、评论与侧栏等细节。2024 年 6 月，项目完成核心场景覆盖与企业内场景验证。',
        'After roughly six months of development, the MVP rolled out quickly inside the company. Teams used it for real work while I worked with engineering to refine editing, comments and sidebars based on issues that came up. By June 2024, we had covered the core scenarios and validated them in internal use.',
      ],
      [
        'MVP 版本在事业部内部达成产品目标后，云迹升级为事业部重点项目。2025 年 1 月，腾讯乐享以云迹为核心升级至 2.0 MVP。我持续负责 PC 编辑器及全部 Block、任务系统、消息系统与智能表格等核心模块，同时负责移动端产品设计与用户体验，完善移动端数据看板。2.0 与移动端的迭代持续至 2026 年 9 月。',
        'After the MVP met its product goals within the business unit, Yunji became a priority initiative. In January 2025, Tencent Lexiang evolved into the 2.0 MVP with Yunji at its core. I continued to design the PC editor and all its blocks, tasks, messaging and databases, while owning mobile product design and user experience and improving the mobile analytics dashboard. Work on 2.0 and mobile continued through September 2026.',
      ],
    ],
  },
  {
    id: 'mobile',
    label: ['小程序设计与研究', 'Mini program design & research'],
    title: [
      '从整体体验设计，\n到数据与用户研究。',
      'From end-to-end design\nto data and user research.',
    ],
    paragraphs: [
      [
        '在内部验证与产品方向确认后，项目进一步推进小程序。我负责乐享知识库小程序的整体产品设计与用户体验，并搭建移动端数据看板，持续整理月度使用行为数据。工作不仅覆盖界面与交互，也延伸到上线后的数据建设与体验验证。',
        'After internal validation and confirmation of the product direction, the project expanded into a mini program. I took responsibility for its overall design and user experience. I also built the mobile data dashboard and maintained monthly usage-behavior records, extending my work beyond interfaces and interactions into post-launch measurement and validation.',
      ],
      [
        '我输出小程序用户调研报告，围绕高频任务的可用性与易用性展开测试，将数据表现与用户操作中的具体卡点结合，梳理信息层级、团队切换与 AI 提问范围等问题，形成后续优化方向。',
        'I produced a user research report testing the usability of frequent mini program tasks. Combining task results with observed friction helped identify issues in information hierarchy, team switching and the scope of AI queries, and define directions for further improvement.',
      ],
    ],
  },
  {
    id: 'reflection',
    label: ['回看项目', 'Reflection'],
    title: [
      '信息架构的清晰，\n应先于视觉表现。',
      'Clear information architecture.\nBefore visual expression.',
    ],
    reflectionHeadings: [
      ['层级服务需求，而非要求用户适应', 'Let hierarchy follow actual needs'],
      ['分清全局导航与内容目录', 'Separate global navigation from content'],
      ['先理清结构，再追求视觉简洁', 'Resolve structure before visual simplicity'],
      ['从已有内容出发，而非空白页', 'Start with existing knowledge'],
    ],
    paragraphs: [
      [
        '后续访谈发现，许多客户并不需要「团队知识库」所对应的额外组织层，光是区分团队与单个知识库就需要学习。如果重做，我会让组织结构简单的客户直接进入知识库，只为需要独立归属的团队保留这一层。',
        'Later interviews showed that many customers did not need the extra organizational layer represented by the Team Knowledge Hub. Simply distinguishing a team from an individual knowledge base took effort. In a redesign, I would give simpler organizations direct access to their knowledge bases and keep the extra layer for teams that need distinct ownership.',
      ],
      [
        '即使需要保留四层结构，我仍倾向于将全局主导航与知识库目录清晰分开。上线版本将两者合并到同一侧栏，使产品功能入口与知识库内的内容层级混在一起，增加了用户理解知识库与其他功能关系的难度。减少面板数量，并不等于降低认知复杂度。',
        'Even when four levels are necessary, I still favor separating global navigation from the knowledge-base directory. The released sidebar combined product-level destinations with content hierarchy, making the relationship between knowledge bases and other features harder to understand. Fewer panels do not necessarily mean less cognitive complexity.',
      ],
      [
        '回看这一取舍，我更认可早期方案中“空间切换、全局功能与内容浏览各有边界”的原则。方案仍需解决图标识别与初始配置成本，但这些问题应在清晰的结构上优化。信息架构的清晰应始终优先于视觉上的整合，让用户先理解自己在哪里、内容属于哪里，再追求界面的简洁。',
        'Looking back, I stand by the early principle of clear boundaries between space switching, global features and content browsing. Icon recognition and setup effort still needed refinement, but those issues should be solved within a clear structure. Users should first understand where they are and where content belongs; visual simplicity should build on that understanding.',
      ],
      [
        '另一个反思是内容迁移。首版主要围绕新建内容展开，导入能力在后期才加入。企业已有大量积累，迁移与重新组织现有资料，往往比从空白开始更贴近真实起点。如果重新开展，我会更早结合迁移任务与客户访谈，验证层级、导航和权限是否真正服务日常工作。',
        'Content migration was another lesson. The first release centered on creating new content, with import added later. Enterprises already hold substantial knowledge; migrating and reorganizing it is often a more realistic starting point than a blank page. Starting again, I would use migration tasks and customer interviews earlier to validate hierarchy, navigation and permissions against everyday work.',
      ],
    ],
  },
] as const;
