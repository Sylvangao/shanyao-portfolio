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
    label: ['信息架构', 'Information architecture'],
    title: ['结构要清楚，\n也要容易被用起来。', 'Clear structure.\nPractical to set up.'],
    paragraphs: [
      [
        '我曾推动减少公司、团队空间、知识库、文档之间的层级。但大型企业的分支团队需要独立空间，相近的知识库名称也需要组织上下文，最终保留四层结构。',
        'I explored reducing the hierarchy between company, team space, knowledge base and document. Large organizations needed independent team spaces and organizational context to distinguish similarly named knowledge bases, so the four levels remained.',
      ],
      [
        '我也探索过借鉴 Discord 的空间导航，将空间切换与内容浏览分开。方案早期未采用：依赖图标识别，会给团队带来初始配置负担。这让我更早地把配置成本纳入导航设计，而不只关注界面是否清晰。',
        'I also explored Discord-inspired navigation that separated space switching from content browsing. The early concept was not adopted: icon-based recognition created setup work for teams. It highlighted that navigation clarity depends on configuration effort as well as visual structure.',
      ],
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
      '正文是阅读、编辑与协作的核心。团队空间、知识库和目录帮助用户定位内容，评论、任务列表与 AI 问答等扩展面板可按需打开。',
      'The document is the main surface for reading, editing, and collaboration. Team spaces, knowledge bases, and directories help users find content. Panels for comments, task lists, and AI Q&A open as needed.',
    ],
    secondaryImage: 'S06',
    secondaryCaption: [
      '处理复杂信息时，可展开知识库目录与扩展面板，在正文旁查看评论、任务列表或 AI 问答。文档大纲可在鼠标悬停时临时显示，也可固定在右侧栏。专注阅读时，可收起侧栏，为正文留出更多空间。',
      'When working with complex information, users can open the knowledge base directory and view comments, task lists, or AI Q&A alongside the document. The document outline can appear on hover or be pinned to the right sidebar. For focused reading, users can collapse the sidebars to give the document more space.',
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
    id: 'tasks',
    label: ['任务闭环', 'Task workflow'],
    title: [
      '从文档中的行动项，\n到企业内任务闭环。',
      'From action items in documents\nto a connected task workflow.',
    ],
    paragraphs: [
      [
        '会议讨论与协作文档中的行动项，需要落到明确的负责人和执行进度上。我围绕任务创建、下发、处理与跟踪设计流程，让讨论结果转化为可执行、可追踪的任务，形成企业内的协作闭环。',
        'Action items from meetings and collaborative documents need clear owners and visible progress. I designed task creation, assignment, execution and tracking to turn discussion into actionable work and close the loop within the enterprise.',
      ],
      [
        '任务跟踪打通企业微信，将任务通知与企业日常沟通衔接起来。任务保留来源文档、负责人、时间和状态，用户可在文档旁的侧栏查看详情与处理进展，让内容上下文与任务执行保持关联。',
        'Task tracking integrated with WeCom, connecting task notifications with everyday workplace communication. Tasks retained their source document, owner, dates and status, while a side panel kept task details and progress alongside the document, linking execution to its original context.',
      ],
    ],
    image: 'S11',
    caption: [
      '从任务下发到执行跟踪，打通企业微信，形成企业内任务闭环。',
      'Task assignment and execution tracking, connected through WeCom to close the loop within the enterprise.',
    ],
  },
  {
    id: 'database',
    label: ['智能表格', 'Databases'],
    title: ['同一组信息，\n不同的工作视角。', 'One set of information.\nDifferent ways to work.'],
    paragraphs: [
      [
        '同一组负责人、日期和状态等结构化记录，需要支持不同的工作关注点。我将表格、看板与日历组织为同一数据的不同视图：表格整理属性，看板跟进状态，日历安排时间，切换视角时保持记录一致。',
        'The same records of owners, dates and status needed to support different priorities. I organized tables, boards and calendars as views of one dataset: tables for attributes, boards for progress and calendars for scheduling, keeping records consistent across perspectives.',
      ],
      [
        '每条记录又可以展开为带属性与正文的页面，默认在侧栏打开，整页入口在悬浮操作时出现。重点是协调视图、记录与详情之间的关系，让结构化信息与详细内容保持连接。',
        'Each record can expand into a page with properties and body content. It opens in a side panel by default, with a full-page option available on hover. The design connects views, records and details rather than treating them as separate table styles.',
      ],
    ],
    image: 'S10',
    caption: [
      '同一数据的多视图组织，以及记录与页面的连接。',
      'Multiple views of the same data, with records connected to detailed pages.',
    ],
  },
  {
    id: 'delivery',
    label: ['落地与演进', 'Delivery & evolution'],
    title: ['从内部使用开始，\n走向持续演进。', 'Built for internal use.\nDesigned to evolve.'],
    paragraphs: [
      [
        '约半年完成早期核心能力建设，并投入团队内部使用。我的工作持续覆盖设计细化、开发对接与验收，打磨任务、表格视图、评论、页面宽度与侧栏等细节。2024 年 6 月，项目完成核心场景覆盖与企业内场景验证。',
        'The team built the early core capabilities in roughly six months and put them into internal use. I continued through detailed design, engineering collaboration and acceptance reviews, refining tasks, database views, comments, page width and side panels. By June 2024, the project covered its core scenarios and had completed internal enterprise validation.',
      ],
      [
        'MVP 版本在事业部内部达成产品目标后，云迹升级为事业部重点项目。2025 年 1 月，腾讯乐享以云迹为核心升级至 2.0 MVP。我持续负责 PC 编辑器及全部 Block、任务系统、消息系统与智能表格等核心模块，同时负责移动端产品设计与用户体验，并搭建完整的移动端数据看板。',
        'After the MVP met its product goals within the business unit, Yunji became a priority initiative. In January 2025, Tencent Lexiang evolved into the 2.0 MVP with Yunji at its core. I continued to design the PC editor and all its blocks, tasks, messaging and databases, while owning mobile product design and user experience and building a comprehensive mobile data dashboard.',
      ],
    ],
    image: 'S04',
    caption: [
      '团队真实使用中的产品、技术和设计内容。',
      'Product, engineering and design content in actual internal use.',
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
        '上线版本最终保留了“公司—团队空间—知识库—文档”的四层结构。但后续用户访谈发现，许多客户并不需要完整的四层组织方式，区分这些概念本身就带来了较高的学习成本。这也让我更确信早期简化结构的方向：层级应由实际使用需求决定，而不应要求所有客户适应同一套复杂模型。',
        'The released product retained four levels: company, team space, knowledge base and document. Later user interviews revealed that many customers did not need the full hierarchy, and distinguishing these concepts created a substantial learning burden. This reinforced my earlier direction: hierarchy should follow actual needs, rather than require every customer to adopt the same complex model.',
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
