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
  ],
  [
    ['完成准备', 'Set the volume'],
    [
      '把音量准备单独放在作答前。通过图示提示用户当前操作，完成后再进入测听。',
      'Put volume setup before the test on a dedicated screen. An illustration shows the current action; the user proceeds once ready.',
    ],
    ['下一步', 'Continue'],
  ],
  [
    ['听声作答', 'Listen and respond'],
    [
      '用耳别和进度确认状态，突出「听到了」这一个主动作。文字负责定位当前步骤，声音只承担测听任务。',
      'Show the ear and progress, with “I heard it” as the single primary action. Text orients the user; sound is reserved for the test itself.',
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

export const hearingMethods = [
  {
    title: ['从任务找障碍，不从年龄贴标签', 'Identify barriers in the task, not in the age group'],
    rationale: [
      '先问用户此刻要完成什么：是选对测试、按顺序作答，还是解释结果？同样看不懂，一个可能是图标辨识问题，另一个可能是专业名词或流程问题，不能都靠放大字号处理。',
      'Start with what people need to do: choose a test, respond in sequence or interpret a result. An unfamiliar icon, a specialist term and an opaque workflow are different problems; larger type is not the answer to all three.',
    ],
    example: [
      '首页访谈把图形辨识与入口理解分开；产品卡片用图形帮扫读，用通俗用途和动作区分两种测听。',
      'The home-screen interviews distinguished recognizing a graphic from understanding where it leads. Test cards use an icon for scanning and plain-language purpose and actions for choosing.',
    ],
    evaluation: [
      '给出真实任务，观察首次选对入口的比例和误选原因；不要只问喜欢哪一版。',
      'Give participants a realistic task. Observe first-choice accuracy and the reasons for wrong choices, not just which design they prefer.',
    ],
  },
  {
    title: ['把判断放到发生的那一步', 'Put each decision at the point where it is needed'],
    rationale: [
      '先做可读、可点的底线，再给每一屏一个主任务。感知通道有分工：测听用声音，任务位置、耳别和进度用界面表达。避免依赖颜色、图标或声音中的单一线索。',
      'Start with a readable, tappable baseline, then give each screen one job. Use sound for the listening test and on-screen cues for the current step, ear and progress. Don’t make any one color, icon or sound carry the whole instruction.',
    ],
    example: [
      '把测试介绍、音量准备和听声作答拆开；言语识别保留已选顺序，以及「没听清」这一不靠猜测的出口。',
      'Separate introduction, volume setup and listening. Keep selected words visible in order and offer an explicit way to say that a word was not heard clearly.',
    ],
    evaluation: [
      '记录独立完成、误触、重复阅读、返回与求助。分步是否值得，看错误与中断是否减少，而不只数点击次数。',
      'Track independent completion, mistaken taps, re-reading, backtracking and help requests. Judge extra steps by whether they reduce errors and interruptions, not by tap count alone.',
    ],
  },
  {
    title: [
      '先回答结果意味着什么，再给数据细节',
      'Explain what the result means before asking people to read data',
    ],
    rationale: [
      '“能看到图”不等于“知道怎么办”。把结论、细节和后续行动分层，同一份报告既能被长者快速读懂，也保留家属和现场人员需要的细节。',
      'Seeing a chart is not the same as knowing what to do. Layer the takeaway, detail and next steps so older adults can make sense of the result without withholding detail from families and facilitators.',
    ],
    example: [
      '筛查报告用分耳文字与生活场景解释曲线，并保留复测、保存和服务入口。',
      'The screening report explains the curve for each ear using written and everyday examples, while keeping retest, save and service links available.',
    ],
    evaluation: [
      '让参与者用自己的话说出结果和下一步，再观察他们能否回到需要的详情。',
      'Ask participants to explain the result and next step in their own words. Then see whether they can find the detail they need.',
    ],
  },
  {
    title: [
      '自助和协助都要设计，但分开验证',
      'Design for independent and assisted use, then test them separately',
    ],
    rationale: [
      '适老化不是让所有人都独立完成。需要协助时，产品要说明做到哪一步、结果在哪、下一步由谁接手，从数字界面延伸到服务交接。',
      'Accessible design does not mean everyone must finish unaided. When help is needed, make it clear where the person is, where the result sits and who takes the next step. The handoff is part of the experience.',
    ],
    example: [
      '西丽现场由筛查员操作小程序，人员解释结果并指导后续服务。案例有真实应用记录，但不能外推为自助测试的改善。',
      'In Xili, facilitators operated the Mini Program, discussed results and guided follow-up. That documents assisted use, not improved self-service.',
    ],
    evaluation: [
      '分开招募和观察自助与协助两组，记录何时需要帮忙、由谁接手、信息有没有断。覆盖人数单独记录，不当作体验效果。',
      'Observe independent and assisted sessions separately. Record when help was needed, who stepped in and whether information was lost. Keep service reach separate from experience outcomes.',
    ],
  },
] as const;
