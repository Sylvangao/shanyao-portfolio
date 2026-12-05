export type LocalCopy = readonly [zh: string, en: string];
export const hearingSections = [
  { id: 'hearing-research', zh: '研究与首页', en: 'Research' },
  { id: 'hearing-illustrations', zh: '插画与动效', en: 'Illustration' },
  { id: 'hearing-flow', zh: '生肖辅助', en: 'Zodiac answers' },
  { id: 'hearing-results', zh: '报告与听觉模拟', en: 'Results & simulation' },
  { id: 'hearing-impact', zh: '上线与复盘', en: 'Impact' },
];

export const hearingFacts: readonly (readonly [LocalCopy, LocalCopy])[] = [
  [
    ['项目合作', 'Project partner'],
    ['腾讯 SSV', 'Tencent SSV'],
  ],
  [
    ['产品形态', 'Platform'],
    ['微信小程序', 'WeChat Mini Program'],
  ],
  [
    ['设计范围', 'Design scope'],
    ['信息架构、交互与视觉', 'Information architecture, interaction & visual design'],
  ],
  [
    ['正式发布', 'Launched'],
    ['2022 年 9 月', 'September 2022'],
  ],
];

export const screeningSteps = [
  [
    ['理解任务', 'Understand the task'],
    [
      '先用插画和短句说明要测什么，让长者知道接下来会发生什么，再决定是否开始。',
      'Use an illustration and a short explanation to show what the test involves, so older adults know what to expect before choosing to start.',
    ],
    ['开始测试', 'Start test'],
  ],
  [
    ['完成准备', 'Set the volume'],
    [
      '把戴耳机、调音量放在正式作答前。用人物、耳机和手机画出当前动作，音量页再用箭头动效指明操作方向。',
      'Before the test, illustrations show how to put on headphones and adjust the phone’s volume. An animated arrow on the volume screen reinforces the direction of the action.',
    ],
    ['下一步', 'Continue'],
  ],
  [
    ['听声作答', 'Listen and respond'],
    [
      '进入正式测听后，画面收敛到当前耳别、进度和「听到了」按钮，把注意力留给声音。',
      'During the test, the visual focus narrows to the current ear, progress and the “I heard it” button, leaving attention for listening.',
    ],
    ['听到了', 'I heard it'],
  ],
] as const;

export const researchCriteria: readonly (readonly [LocalCopy, LocalCopy])[] = [
  [
    ['看清信息', 'See the information'],
    [
      '一起检查字号、字重、行距和前景对比，不靠放大字号解决所有问题。',
      'Check type size, weight, line spacing and contrast together, rather than relying on bigger type alone.',
    ],
  ],
  [
    ['理解下一步', 'Understand what’s next'],
    [
      '入口按任务目的归组，长说明拆到需要它的那一步，减少记忆与推断。',
      'Group entry points by task and show instructions when they become relevant, reducing recall and guesswork.',
    ],
  ],
  [
    ['点准并确认', 'Tap and confirm'],
    [
      '给主操作足够大的热区，用文字与进度提示确认状态，不只靠声音或颜色。',
      'Give primary actions generous tap areas and show status in words and progress indicators, not just in sound or color.',
    ],
  ],
];

export const homeStudies: readonly (readonly [LocalCopy, LocalCopy])[] = [
  [
    ['色彩活泼', 'Lively colors'],
    ['吸引注意，但图标含义不够统一。', 'Draws attention, but icon meanings feel inconsistent.'],
  ],
  [
    ['风格统一', 'Consistent style'],
    ['视觉更整齐，部分图标偏小。', 'Looks cohesive, though some icons are too small.'],
  ],
  [
    ['标题醒目', 'Prominent headings'],
    ['容易扫到标题，图片吸引力较弱。', 'Headings are easy to scan, but images are less engaging.'],
  ],
  [
    ['色彩克制', 'Restrained palette'],
    ['画面安静，部分图标仍难理解。', 'Looks calm, but some icons are still hard to interpret.'],
  ],
  [
    ['突出文字', 'Text first'],
    ['功能名称突出，图片易被忽略。', 'Feature names stand out, but images are easy to miss.'],
  ],
  [
    ['图文对应', 'Clear image–text pairing'],
    [
      '「去测试」明确，大图仍可能盖过标题。',
      '“Go to test” is clear, but large images can still overpower headings.',
    ],
  ],
];

export const reportLayers: readonly (readonly [LocalCopy, LocalCopy])[] = [
  [
    ['先读文字结论', 'Start with the written result'],
    [
      '区分左右耳，用日常听声场景解释结果，而非让长者先学会读坐标和图例。',
      'Separate left and right ear results and explain them through everyday listening situations instead of making users read axes and legends first.',
    ],
  ],
  [
    ['再看数据细节', 'Keep the data available'],
    [
      '双耳曲线和不同频率的信息都保留，便于长者、家属和现场人员共同查看。',
      'Keep the curves and frequencies available for older adults, family members and facilitators to review together.',
    ],
  ],
  [
    ['接上后续行动', 'Make the next action visible'],
    [
      '把复测、保存结果、查找附近服务和了解听损放在报告里，降低完成筛查后重新寻找的成本。',
      'Place retesting, saving, finding nearby services and learning about hearing loss in the report itself.',
    ],
  ],
];

export const hearingPrincipleGroups = [
  {
    id: 'aging-principles',
    title: [
      '适老化设计：让每一步都好懂、好做',
      'Designing for older adults: make every step clear and achievable',
    ],
    points: [
      [
        ['先让人愿意开始，再让人选对', 'Make it approachable, then make the choice clear'],
        [
          '亲和的画面可以让筛查更容易接近。图形负责引导注意，清楚的文字、对比度和大热区帮助长者认出并选对动作。',
          'Approachable visuals can make screening easier to start. Illustrations direct attention, while clear labels, contrast and generous tap areas help people identify and select the right action.',
        ],
      ],
      [
        ['一屏一个主任务，不要求边做边记', 'Give each screen one job instead of relying on memory'],
        [
          '将理解测试、调音量和听声作答拆开。提示放在需要它的那一步，动效只示范当前动作，文字与按钮始终说明下一步。',
          'Separate understanding the test, setting the volume and responding. Show prompts at the point of use. Motion demonstrates the current action, and labels and controls make the next step clear.',
        ],
      ],
      [
        ['结果要能读懂，也能交给别人', 'Make the outcome understandable and shareable'],
        [
          '先给通俗解释，再让需要的人查看数据。长者、家属和筛查人员看同一份报告时，都能找到结果和接下来可以做什么。',
          'Lead with a plain explanation and keep the data available. An older adult, a family member or a facilitator should all be able to locate the result and the next action.',
        ],
      ],
    ],
  },
  {
    id: 'hearing-principles',
    title: [
      '听障用户设计：别让听清成为操作前提',
      'Designing for hearing loss: don’t make hearing a prerequisite for operating the interface',
    ],
    points: [
      [
        [
          '声音只负责测听，界面状态必须可看见',
          'Use sound for the test and make interface states visible',
        ],
        [
          '当前测哪只耳朵、做到第几步、是否可以继续，都用文字、进度和明确按钮表达。不要把操作说明或确认反馈只放在语音里。',
          'Show the current ear, test progress and next action with text, progress indicators and explicit controls. Instructions and confirmation should not be available only as audio.',
        ],
      ],
      [
        [
          '允许「没听清」，也允许回看自己的作答',
          'Let users say “I couldn’t hear clearly” and review their answers',
        ],
        [
          '言语识别中，大字明确选项，生肖剪影只作辅助。选过的词按顺序保留，不确定时可以明确说「没听清」。',
          'In speech recognition, large labels identify the choices and zodiac silhouettes are secondary cues. Keep selected words in order and offer a direct way to say “I couldn’t hear clearly.”',
        ],
      ],
      [
        [
          '把听力结果翻译成生活语言和下一步',
          'Translate hearing results into daily life and a next step',
        ],
        [
          '双耳曲线保留专业细节，正文分耳说明，并补充日常场景。把保存结果、复测和后续服务入口放在报告里，让结果能用于沟通，而不只是被看过。',
          'Keep the per-ear curves for detail, explain each ear in words and connect the outcome to familiar situations. Put saving, retesting and follow-up options in the report so it can support a conversation, not just be viewed.',
        ],
      ],
    ],
  },
] as const;
