// Adapted from the owner's Notion narrative. Editorial notes and unverified
// platform metrics are intentionally excluded from the public case study.
export const yunjiChapters = [
  {
    id: 'context',
    label: ['项目背景', 'Context'],
    title: ['从分散的资料，到共同维护的内容。', 'From scattered files to shared knowledge.'],
    paragraphs: [
      [
        '企业内容分散在微信文件、在线协作文档和本地资料中。内容持续积累，却缺少统一的组织、维护与使用方式。乐享 1.0 已有基础文档能力，团队希望探索新的知识管理与协作体验，云迹因此以内部孵化项目启动。',
        'Enterprise content lived across chat attachments, collaborative documents and local files. As content accumulated, there was no consistent way to organize and maintain it. With basic document capabilities already in Lexiang 1.0, the team incubated Yunji to explore a new knowledge and collaboration experience.',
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
      '不止于写文档，\n更要围绕内容工作。',
      'Beyond writing documents.\nWorking around content.',
    ],
    paragraphs: [
      [
        '计划整理、讨论、任务分配和进度跟踪相互关联。我的设计范围从编辑页面扩展到文档、任务与智能表格，让内容对象与操作方式保持一致。',
        'Planning, discussion, task assignment and progress tracking are connected activities. My scope grew beyond the editor to documents, tasks and databases, with consistent objects and interaction patterns across the product.',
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
        '考虑早期 MVP 的交付节奏，我以最小必要范围建立云迹的设计规范，优先统一颜色、交互状态及常用界面规则。规范服务于当下的核心场景，随产品演进逐步补充，避免在早期投入过重的体系建设。',
        'For the early MVP, I established a lean set of design guidelines focused on shared colors, interaction states and recurring interface rules. The foundations served immediate core scenarios and expanded with the product, keeping system-building effort proportionate to delivery needs.',
      ],
      [
        '我将颜色等基础样式 Token 化，与开发对齐命名和使用方式；组件层面结合腾讯 TDesign，优先复用可用能力，仅针对业务差异进行补充。在有限投入下，保持设计与实现的一致性，以及跨模块体验的完整性。',
        'I tokenized foundational styles such as color and aligned their naming and usage with engineering. At the component level, we reused Tencent TDesign wherever suitable and added only what specific business needs required, maintaining consistency between design and implementation across modules.',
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
        '我将工作界面分成内容层、功能扩展层和导航辅助层。正文保持主体位置；评论、任务和大纲按需展开；空间切换、搜索及目录则作为全局辅助。',
        'I organized the workspace into content, contextual extensions and navigation. The document remains central; comments, tasks and outlines expand when needed; space switching, search and the content tree support global navigation.',
      ],
      [
        '左右侧栏由用户主动展开或收起。阅读时减少面板占用，处理任务与评论时并列查看，让同一框架兼容专注阅读与复杂工作。',
        'Users can open or close the side panels themselves. Reading can stay focused, while tasks and comments can be viewed alongside the document. The same framework supports both concentrated reading and information-rich work.',
      ],
    ],
    image: 'S05',
    caption: [
      '内容、功能扩展与导航辅助，建立稳定的界面层次。',
      'A consistent hierarchy for content, contextual tools and navigation.',
    ],
    secondaryImage: 'S06',
    secondaryCaption: [
      '根据当前任务，主动调整侧栏与信息密度。',
      'Users adjust side panels and information density to suit their task.',
    ],
  },
  {
    id: 'editor',
    label: ['文档编辑', 'Document editor'],
    title: ['内容可以不同，\n操作规则保持一致。', 'Different content.\nFamiliar interactions.'],
    paragraphs: [
      [
        '以块作为内容组织的基础，让文字、标题、列表与表格沿用共同的创建、转换和移动规则。通过统一入口插入内容，通过菜单或文本选择转换类型，再以块级操作和拖拽调整顺序。',
        'Blocks became the foundation for text, headings, lists and tables. A common entry point creates content; menus and text selection change its type; block actions and drag-and-drop reorganize it.',
      ],
      [
        '这套方式参考成熟协作工具。我的重点是让新能力建立在已有规则上，同时保留不同内容类型所需的差异，避免每增加一种功能，就增加一套独立操作。',
        'Building on established collaboration patterns, I focused on extending existing rules while preserving the differences each content type required. New capabilities should not demand an entirely new interaction model.',
      ],
    ],
    image: 'S07',
    caption: [
      '统一内容块的创建、类型转换与移动操作。',
      'Consistent creation, type conversion and movement for content blocks.',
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
        '负责人、日期和状态等结构化记录，可以在表格、看板与日历视图间切换。表格适合整理属性，看板关注状态分布，日历聚焦时间安排。',
        'Structured records such as owners, dates and status can be viewed as a table, board or calendar. Tables support attribute management, boards emphasize status, and calendars focus on scheduling.',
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
