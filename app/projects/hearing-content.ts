export type LocalCopy = readonly [zh: string, en: string];
export const hearingSections = [
  { id: 'hearing-research', zh: '研究与首页', en: 'Research' },
  { id: 'hearing-flow', zh: '筛查流程', en: 'Screening' },
  { id: 'hearing-results', zh: '报告与科普', en: 'Results' },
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
      '先交代要测什么，再让用户决定开始。将测试依据与操作说明分层，避免在第一屏堆满规则。',
      'Explain what is being screened before asking the user to start. Separate the test reference from operating instructions rather than leading with a wall of rules.',
    ],
    ['开始测试', 'Start test'],
    null,
  ],
  [
    ['完成准备', 'Set the volume'],
    [
      '把音量准备单独放在作答前。通过图示提示用户当前操作，完成后再进入测听。',
      'Put volume setup before the test on a dedicated screen. An illustration shows the current action; the user proceeds once ready.',
    ],
    ['下一步', 'Continue'],
    'art-prepare',
  ],
  [
    ['听声作答', 'Listen and respond'],
    [
      '用耳别和进度确认状态，突出「听到了」这一个主动作。文字负责定位当前步骤，声音只承担测听任务。',
      'Show the ear and progress, with “I heard it” as the single primary action. Text orients the user; sound is reserved for the test itself.',
    ],
    ['听到了', 'I heard it'],
    'art-listen',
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
