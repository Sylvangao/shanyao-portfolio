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

export const hearingIllustrationGroups = [
  {
    title: ['理解任务', 'Recognize the task'],
    description: [
      '用医生、长者、家人和协助者，把抽象的听力筛查放回熟悉的场景。说明页用大幅人物插画建立语境，旁边的短句再说清要测什么。',
      'Clinicians, older adults, family members and helpers put screening in a familiar context. A large illustration introduces the situation, while a short line explains what is being tested.',
    ],
    items: [
      [1, ['医生说明', 'Clinician explaining']],
      [2, ['侧耳倾听', 'Leaning in to listen']],
      [3, ['协助使用手机', 'Getting help with the phone']],
      [4, ['家人陪伴', 'Family support']],
      [12, ['男性长者', 'Older man']],
      [13, ['女性长者', 'Older woman']],
    ],
  },
  {
    title: ['准备与测听', 'Get ready and listen'],
    description: [
      '把戴耳机、调音量和听声音分开画。手指指出要操作的位置，声波标记听声的一侧；图旁保留耳别和动作文字，即使没看到动效也知道下一步做什么。',
      'Putting on earphones, adjusting the volume and listening each get their own image. A hand points to the control and sound waves mark the listening side. Written ear and action labels remain alongside the image, so motion is not needed to understand the next step.',
    ],
    items: [
      [5, ['佩戴耳机', 'Earphones in place']],
      [14, ['指向耳机', 'Pointing to the earphone']],
      [17, ['调整耳机', 'Adjusting the earphone']],
      [15, ['调节手机音量', 'Adjusting phone volume']],
      [16, ['听声提示 · 男性', 'Listening cue · man']],
      [18, ['听声提示 · 女性', 'Listening cue · woman']],
    ],
  },
  {
    title: ['科普与家人协助', 'Learning and family support'],
    description: [
      '把人物、对话和听觉符号收成更小的图标，延伸到科普和协助场景。图标帮助扫读，仍由文字说清每个入口的含义。',
      'Smaller illustrations carry the same visual language into learning and support. People, speech bubbles and hearing symbols make entries easier to scan, while words still identify what each one does.',
    ],
    items: [
      [6, ['听不清的疑问', 'Questions about hearing']],
      [7, ['医生答疑', 'Clinician answering questions']],
      [8, ['听声困扰', 'Difficulty hearing']],
      [9, ['耳部检查', 'Ear examination']],
      [10, ['听觉图示', 'Hearing illustration']],
      [11, ['家人协助', 'Support from family']],
    ],
  },
] as const satisfies readonly {
  title: LocalCopy;
  description: LocalCopy;
  items: readonly (readonly [number, LocalCopy])[];
}[];

export const homeInterviewMethod: readonly (readonly [LocalCopy, LocalCopy])[] = [
  [
    ['样本', 'Participants'],
    ['共 40 位受访者', '40 participants in total'],
  ],
  [
    ['方式', 'Method'],
    ['2022 年 8 月线上定性访谈', 'Remote qualitative interviews, August 2022'],
  ],
  [
    ['材料与问题', 'Materials and prompts'],
    [
      '对照 6 版首页草稿，了解功能理解、界面偏好与日常手机使用习惯',
      'Compared six rough home-screen concepts and discussed feature comprehension, preferences and everyday phone use',
    ],
  ],
];

export const homeDesignSynthesis: readonly LocalCopy[] = [
  [
    '定稿不是从六版里选一张。我保留了方案 2 的统一图形、方案 3 和 5 的清楚文字层级、方案 4 的克制配色，以及方案 6 的图文对应和明确按钮。方案 1 用颜色吸引注意的做法也有价值，但我把活泼的色彩留在插画和分组里，不让所有入口都抢注意力。',
    'The final home screen was not a single winning concept. I kept concept 2’s consistent icons, the clear text hierarchy of concepts 3 and 5, concept 4’s restrained palette, and concept 6’s image–text pairing and explicit buttons. Concept 1 showed how color could draw attention. I used that energy in the illustrations and groupings rather than making every entry compete for attention.',
  ],
  [
    '最终首页先放听力评估，再排科普和训练。言语测听与纯音测试并列，沿用同一套顺序：先用插画帮助扫读，再用名称和短句说清「听得清」与「听得见」的区别，最后用「去测试」给出动作。听力自查单独成卡，让长者不必先懂专业术语，也能判断该从哪儿开始。',
    'Hearing assessment comes first, ahead of learning and training. The speech and pure-tone tests sit side by side and use the same sequence: an illustration to scan, a name and short line distinguishing “how clearly” from “whether” someone can hear, and a “Go to test” button. Hearing self-check has its own card so older adults can choose where to start without knowing the technical terms.',
  ],
  [
    '定稿前，我也集中查阅了适老化和无障碍设计资料，把参考落到首页的几个具体检查上：标题和说明要看得清，按钮要容易点，颜色可以帮忙分组，但不能是辨认功能的唯一线索。',
    'Before finalizing the home screen, I reviewed age-friendly and accessible design guidance. I used it to check that headings and descriptions were legible, buttons were easy to tap, and color could help group features without being the only way to identify them.',
  ],
];

export const homeAccessibilityReferences: readonly (readonly [LocalCopy, string | null])[] = [
  [
    [
      'W3C ·《Web 内容无障碍指南（WCAG）2.1》',
      'W3C · Web Content Accessibility Guidelines (WCAG) 2.1',
    ],
    'https://www.w3.org/TR/WCAG21/',
  ],
  [
    ['Apple · 人机界面指南：无障碍', 'Apple · Human Interface Guidelines: Accessibility'],
    'https://developer.apple.com/design/human-interface-guidelines/accessibility',
  ],
  [
    ['Google · Material Design：无障碍', 'Google · Material Design: Accessibility'],
    'https://m1.material.io/usability/accessibility.html',
  ],
  [
    ['Microsoft · 包容性设计', 'Microsoft · Inclusive Design'],
    'https://inclusive.microsoft.design/',
  ],
  [
    [
      'Manasi Vaidya（IBM Design）· 信息架构、体验与视觉设计的无障碍指南',
      'Manasi Vaidya (IBM Design) · Accessibility: Guidelines for Information Architecture, UX Design, and Visual Design',
    ],
    'https://medium.com/design-ibm/accessibility-guidelines-for-information-architecture-ux-design-and-visual-design-5ae33ed1d52d',
  ],
  [
    [
      'Pablo Stanley · Designing for accessibility is not that hard',
      'Pablo Stanley · Designing for accessibility is not that hard',
    ],
    'https://uxdesign.cc/designing-for-accessibility-is-not-that-hard-c04cc4779d94',
  ],
  [
    ['英国内政部 · 无障碍设计海报', 'UK Home Office · Accessibility posters'],
    'https://ukhomeoffice.github.io/accessibility-posters/',
  ],
  [
    [
      'GB/T 37668–2019 ·《信息技术 互联网内容无障碍可访问性技术要求与测试方法》',
      'GB/T 37668–2019 · Technical requirements and testing methods for web content accessibility',
    ],
    'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=35ECC696805C1A67C93B74FB6D0D8EFB',
  ],
  [
    [
      'YD/T 1822–2008 ·《信息无障碍 身体机能差异人群 网站无障碍评级测试方法》',
      'YD/T 1822–2008 · Website accessibility rating and testing methods',
    ],
    null,
  ],
  [
    [
      '工业和信息化部 ·《互联网网站适老化通用设计规范》',
      'MIIT · General design specification for age-friendly websites',
    ],
    'https://www.miit.gov.cn/jgsj/xgj/wjfb/art/2021/art_81e8b738d6b24ad6a04f7ecb3f4e0702.html',
  ],
  [
    [
      '《北京市互联网应用适老化和无障碍改造指导方案》（社会网站版）',
      'Beijing guidelines for age-friendly and accessible internet application upgrades (public-facing website edition)',
    ],
    null,
  ],
  [
    [
      '《互联网网站适老化及无障碍服务水平评测评价报告》',
      'Evaluation report on age-friendly and accessible website services',
    ],
    null,
  ],
  [
    [
      '刘康 ·《面向老年群体的手持移动设备交互设计研究》（江南大学硕士论文）',
      'Liu Kang · Interaction design for handheld mobile devices for older adults (master’s thesis, Jiangnan University)',
    ],
    null,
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
