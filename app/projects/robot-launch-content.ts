export type LaunchCopy = readonly [string, string];

export const launchSlides = {
  1: [
    '发布会开场主视觉，为「一个家庭成员的诞生」定调。',
    'The opening key visual sets the tone for “The Birth of a Family Member.”',
  ],
  8: [
    '工厂和餐桌并置：同一个动作反复发生，和许多不同动作各出现一次。',
    'Factory and dining table, side by side: one repeated action versus many different actions.',
  ],
  10: [
    '把不同家庭场景拼在一起，用骰子把「随机性」变成可见的线索。',
    'A montage of home settings uses dice to make unpredictability visible.',
  ],
  11: [
    '让机器人直接出现在客厅，把难题落到观众熟悉的空间。',
    'Placing the robot in a living room brings the problem into a space the audience knows.',
  ],
  20: [
    '把手、材质、朝向、形状：每个属性配一个独立物件。',
    'Handle, material, orientation and shape: each attribute gets its own object.',
  ],
  54: [
    '多模态输入和输出分列两侧，中间只保留模型这一视觉焦点。',
    'Multimodal inputs and outputs flank a single focal point: the model.',
  ],
  100: [
    '捂眼猴先把「隐私」变成一个能一眼认出的意象。',
    'A see-no-evil monkey gives privacy a recognizable visual cue.',
  ],
  102: [
    '接着用打码画面解释发布会介绍的设备端处理方式。',
    'A masked image then illustrates the on-device processing described at the launch.',
  ],
  103: [
    '绿色按钮用「按下」这个熟悉的动作引出透明授权。',
    'A green button introduces consent through the familiar act of pressing it.',
  ],
  104: [
    '下一页写清台上讲到的规则：主动同意后才开机。',
    'The next slide states the rule presented on stage: the device starts only after opt-in.',
  ],
} as const satisfies Record<number, LaunchCopy>;

export type LaunchSlide = keyof typeof launchSlides;

export const launchDecisions = [
  {
    title: ['为什么家庭比工厂难？', 'Why is a home harder than a factory?'],
    text: [
      '我没有先讲模型，而是让观众从一张餐桌看出差别：工厂里的动作可以反复复现，家里每天遇到的却是不同的人、物件和情境。三页依次建立对照、引出随机性，再把 WALL-B 放进客厅。这样讲到技术前，观众已经知道它要解决什么。',
      'Instead of starting with the model, I started with a dining table. A factory can repeat the same action, but a home presents new people, objects and situations. Three slides establish the contrast, show unpredictability and place WALL-B in a living room. By the time the model appears, the audience knows what it is meant to solve.',
    ],
    slides: [8, 10, 11],
    columns: 3,
    clips: [{ time: '03:20', seconds: 200, label: ['家庭场景对照', 'Factory and home'] }],
  },
  {
    title: ['让观众一眼看懂大屏图解。', 'Make the diagrams readable at a glance.'],
    text: [
      '在「部件级理解」页，我把四个属性排成并列物件，观众不必先读完一段定义。讲到多模态模型时，我换成左、中、右的结构：先认出输入与输出，再顺着连线看到两边都连到同一个模型。两页用不同的阅读顺序，分别回答「它看到了什么」和「这些信息如何关联」。',
      'On the part-level understanding slide, I gave each attribute an object so the audience would not have to read a definition first. For the multimodal model, I used a left–center–right layout. Viewers can identify inputs and outputs, then follow the connections to one model. Each layout answers a different question: what the robot perceives and how that information relates.',
    ],
    slides: [20, 54],
    columns: 2,
    clips: [
      { time: '07:32', seconds: 452, label: ['部件级理解', 'Part-level understanding'] },
      { time: '19:24', seconds: 1164, label: ['多模态图解', 'Multimodal diagram'] },
    ],
  },
  {
    title: [
      '机器人入户前，要先讲清什么？',
      'What needs to be clear before a robot enters the home?',
    ],
    text: [
      '隐私和授权各用一组成对的页面来讲：第一眼先看到捂眼猴或绿色按钮，知道接下来讲什么；下一页落到设备端打码和主动同意，说明发布会上介绍的具体规则。我把概念和规则分开，让演讲者可以先停一拍，再解释做法。',
      'Privacy and consent each get a pair of slides. A see-no-evil monkey or a green button signals what comes next, then a follow-up slide explains on-device masking or explicit consent as presented at the launch. Separating the idea from the rule gives the speaker a beat before explaining how it works.',
    ],
    slides: [100, 102, 103, 104],
    columns: 2,
    clips: [
      { time: '35:11', seconds: 2111, label: ['隐私', 'Privacy'] },
      { time: '35:52', seconds: 2152, label: ['透明授权', 'Consent'] },
    ],
  },
] as const;

export const launchChapters = [
  {
    id: 'launch-context',
    label: ['项目背景', 'Context'],
    title: ['同一场发布，\n要讲清能力与信任。', 'One launch,\ntwo questions to answer.'],
    paragraphs: [
      [
        '这场发布会同时介绍 WALL-B 的模型能力和首批家庭体验计划。对潜在体验家庭来说，两个问题同样重要：机器人在家里能做什么？让它进家门之前，又有哪些规则需要了解？',
        'The launch introduced WALL-B’s model capabilities and the first home trial. For prospective families, two questions mattered equally: what could the robot do at home, and what should they know before inviting it in?',
      ],
      [
        '客户提供演讲文案。我独立负责主视觉、演示页面和 Keynote 动效，并在北京与策划对齐内容，到现场和演讲者一起试播。',
        'The client supplied the script. I independently designed the key visual, slides and Keynote motion, aligned the material with the event planner in Beijing, and rehearsed it with the speaker at the venue.',
      ],
    ],
  },
  {
    id: 'launch-expression',
    label: ['关键设计判断', 'Design decisions'],
    title: [
      '先让观众看懂问题，\n再讲能力和规则。',
      'Show the problem first,\nthen the capabilities and rules.',
    ],
    paragraphs: [
      [
        '这三组成稿按演讲的理解顺序排列：先解释为什么家庭环境难，再讲模型怎么看、怎么组织信息，最后回答观众对隐私和授权的疑问。',
        'These three groups of Keynote slides follow the talk’s sequence: why homes are hard, what the model perceives and how information is organized, then what privacy and consent mean for families.',
      ],
    ],
  },
  {
    id: 'launch-delivery',
    label: ['制作与现场交付', 'Production & delivery'],
    title: [
      '从一页画面，\n做到整场能顺着讲。',
      'From individual slides\nto a talk that flows live.',
    ],
    paragraphs: [
      [
        '难点不是把文字排进 Keynote，而是为整份文字稿从头建立一套视觉。家庭场景、技术图解和概念页需要不同的画法，还得看起来像同一场发布会。我用 ChatGPT、Gemini 和 Midjourney 快速生成、比较和合成候选，再亲自核对 WALL-B 的外形，重做不准确的细节，逐页统一构图、文字层级与动效。',
        'The challenge wasn’t laying out text in Keynote. It was building a visual treatment for the entire script from scratch. Home scenes, technical diagrams and concept slides needed different approaches while still belonging to the same event. I used ChatGPT, Gemini and Midjourney to generate, compare and composite options quickly, then checked WALL-B’s appearance, corrected inaccuracies and aligned composition, typography and motion slide by slide.',
      ],
      [
        '现场试播检验的是画面能不能跟上讲述。我和演讲者对照实际大屏，根据讲述节奏拆分或合并页面、调整动效衔接。约一周完成制作和现场调试，最终有 110 多页用于正式发布。',
        'Rehearsal tested whether the slides could keep pace with the speaker. On the actual stage screen, we split or merged slides and adjusted transitions to fit the delivery. Production and on-site tuning took about one week, and more than 110 slides were used at the launch.',
      ],
    ],
  },
] as const;

export const launchOverview = {
  label: ['发布会成稿总览', 'Launch deck overview'],
  caption: [
    '从家庭场景开场，经过 WALL-B 的能力与技术图解，再到训练数据、隐私与授权和收尾。前面按关键决策拆解的选页，都能在这张总览里看到它们在整场演讲中的位置。',
    'The deck opens with scenes from home, moves through WALL-B’s capabilities and technical diagrams, then covers training data, privacy and consent before the close. The overview places the slides discussed earlier in the sequence of the full talk.',
  ],
  open: ['查看发布会全套幻灯片（新标签页）', 'Open the deck overview full size (new tab)'],
} as const;

export const launchReflection = {
  title: [
    '让技术讲得懂，也让画面讲得完。',
    'Make the technology understandable and the talk deliverable.',
  ],
  intro: [
    '约一周内从文字稿做到 110 多页成稿，并在现场正式使用。回头看，最有价值的不是页数，而是把技术逻辑、视觉制作与演讲者的节奏当成同一个设计问题。现场试播也改变了成稿：有些内容需要拆开讲，有些画面要合并，动效要等一句话说完再推进。',
    'In about a week, I turned a script into more than 110 slides used at the launch. The lesson was not about slide count. It was treating technical clarity, visual production and the speaker’s pacing as one design problem. Rehearsal shaped the final deck: some slides needed to be split, others combined, and transitions had to follow the spoken point.',
  ],
  points: [
    {
      title: [
        '先排观众要理解的问题，再排素材',
        'Sequence the audience’s questions before arranging assets',
      ],
      body: [
        '先用餐桌和客厅回答「为什么家庭比工厂难」，再用图解释机器人的能力，最后处理隐私与授权。技术图解一页只回答一个问题；遇到隐私这样的抽象主题，先用画面让人认出主题，再用下一页交代具体规则。',
        'The dining table and living room establish why homes are harder than factories. The diagrams then explain what the robot does, and the privacy sequence addresses what families need to know. Give each diagram one question to answer. For an abstract topic like privacy, let a visual introduce it and a second slide explain the actual rule.',
      ],
    },
    {
      title: [
        '让 AI 扩大候选，把判断留给设计师',
        'Use AI to broaden the options, not to make the judgment',
      ],
      body: [
        '文字稿给的是内容，不是画面。AI 适合快速试家庭场景、构图和配图方向；机器人外形、技术逻辑、跨页一致性和最终取舍仍由我把关。需要精确表达关系的页面先定图解结构，再用素材服务结构，不把生成图直接当成设计结论。',
        'The script gave me content, not imagery. AI helped me explore home settings, compositions and illustration approaches quickly. I remained responsible for the robot’s appearance, technical logic, consistency and final choices. Where a slide needed to show a precise relationship, I built the diagram first and chose assets to serve it.',
      ],
    },
    {
      title: [
        '把大屏试播当成设计的一部分',
        'Treat rehearsal on the actual screen as part of design',
      ],
      body: [
        '在电脑上成立的一页，不一定能跟上台上的讲述。试播时我和演讲者按真实语速看大屏，调整拆页、合页和动效时机。最有用的检查不是单看一页好不好看，而是观众能不能在演讲继续前读到该读的信息。',
        'A slide that works on a laptop may not work at the speaker’s pace. During rehearsal, I reviewed the live screen with the speaker at delivery speed, then changed slide breaks and animation cues. The useful check was whether viewers had time to read the point before the talk moved on.',
      ],
    },
  ],
} as const;
