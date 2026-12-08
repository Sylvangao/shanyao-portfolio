import type { ArchiveSection, Localized } from './archive-content';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const zhihuVersionArt = `${base}/projects/zhihu-7-8`;

function image(name: string, caption: Localized, width: number, height: number) {
  return { src: `${zhihuVersionArt}/${name}.webp`, caption, width, height };
}

export const zhihuVersionSections: ArchiveSection[] = [
  {
    id: 'context',
    title: ['知乎 7.0 · 让品牌出现在界面里', 'Zhihu 7.0: Bring the brand into the interface'],
    body: [
      '知乎十周年与上市前后，设计和市场团队一起推进品牌换新。7.0 有两条明确的设计方向：一是加强品牌识别，不把知乎做成别的内容 App 的样子；二是让视觉和互动更轻、更有活力。品牌不能只出现在启动图标上，用户每天打开首页、看消息、下拉刷新时也应该感受得到。',
      'Around Zhihu’s tenth anniversary and listing, Design and Marketing worked together on a brand refresh. Version 7.0 pursued two directions: give Zhihu an identity that didn’t blend into other content apps, and make the interface feel lighter and more playful. That meant making the brand visible not only in the app icon, but also in the feed, messages, and pull-to-refresh.',
    ],
    decisions: [
      {
        title: ['突出品牌色', 'Make blue recognizable'],
        body: [
          '用知乎蓝标记主要操作和选中状态，辅助色各有用途，不让颜色压过内容。',
          'Use Zhihu blue for primary actions and selected states. Give supporting colors specific jobs so they don’t compete with the content.',
        ],
      },
      {
        title: ['提炼品牌图形', 'Find a shape worth repeating'],
        body: [
          '从「知」字里的「口」提取形状，用在标签、搜索框和内容容器中。',
          'Extract the box shape from the character 知 and adapt it for tags, search, and content containers.',
        ],
      },
      {
        title: ['把刘看山带进产品', 'Bring in Liu Kanshan'],
        body: [
          '把角色的轮廓用在导航和加载状态。首页仍以内容为主，轻松一点的动作可以更有表情。',
          'Use the mascot’s silhouette in navigation and loading states. Keep the feed focused on content and save more expressive details for lighter moments.',
        ],
      },
    ],
  },
  {
    id: 'brand-qualities',
    title: [
      '先定三个层次，再决定界面怎么表达',
      'Decide what the brand should express at three levels',
    ],
    body: [
      '品牌设计不从配色开始。我们先看知乎为什么值得读、用户希望在互动里感受到什么，以及什么样的氛围能让人愿意分享。这样，换新可以让界面更有辨识度，又不会为追求年轻化压过内容。',
      'We didn’t start with a palette. We asked what makes Zhihu worth reading, how interactions should feel, and what kind of community encourages people to share. That gave the interface a distinct identity without letting a younger visual style overpower the content.',
    ],
    decisions: [
      {
        title: ['01 · 内容基础', '01 · A foundation for content'],
        body: [
          '专业、认真。信息流和阅读页面要先把内容讲清楚；标题、来源和正文的层级比装饰更重要。',
          'Expertise and care. The feed and reading screens have to make content clear; the hierarchy of the title, source, and text matters more than decoration.',
        ],
      },
      {
        title: ['02 · 互动感受', '02 · How interactions feel'],
        body: [
          '年轻、有趣。把更活泼的颜色和刘看山留给导航、消息、下拉刷新这些短动作，让反馈有辨识度。',
          'Youthful and playful. Use color and Liu Kanshan in brief moments like navigating, checking messages, or pulling to refresh, where a distinctive response helps.',
        ],
      },
      {
        title: ['03 · 社区氛围', '03 · The community atmosphere'],
        body: [
          '好奇、友善、分享、多元。鼓励用户发现不同观点、愿意交流；不让所有页面说同一种话。',
          'Curiosity, friendliness, sharing, and diversity. Make it inviting to discover different views and join in, without forcing every screen to have the same voice.',
        ],
      },
    ],
  },
  {
    id: 'visual-language',
    title: [
      '把颜色、图形和角色变成界面规则',
      'Turn color, shape, and character into interface rules',
    ],
    body: [
      '新版知乎蓝从 #0084FF 调整为 #0066FF。蓝色用于主要操作，浅蓝、粉红、青绿和黄色分别支持强调、互动、分享和友善提示，暖金保留给盐选会员。「口」形则从完整对话框发展成容器、局部边角和下划线，能随信息密度改变表达强度。',
      'The primary blue moved from #0084FF to #0066FF. Light blue, pink, green, and yellow supported accents, interaction, sharing, and friendly cues, while warm gold stayed associated with Yanxuan. The box motif could appear as a full speech shape, a container, a cropped corner, or an underline, depending on how much attention the interface could spare.',
    ],
    versionEvidence: [
      image(
        'palette-study',
        ['知乎蓝的调整与辅助色分工', 'The shift in Zhihu blue and the roles of supporting colors'],
        2100,
        1135,
      ),
      image(
        'brand-grammar',
        [
          '从「知」字提炼的图形，以及标签和搜索的用法',
          'Shapes based on the character 知, applied to tags and search',
        ],
        1735,
        943,
      ),
    ],
  },
  {
    id: 'mascot-ui',
    title: ['让导航和状态提示更轻一点', 'Lighten navigation and status cues'],
    body: [
      '导航对比了线性与填充图标：未选中时收轻，选中后再用蓝色或填充强调。刘看山出现在加载状态里，消息图标用不同的点缀色区分动作。目标不是让每个地方都变热闹，而是让当前状态更好辨认。',
      'We compared outline and filled navigation icons: unselected items stayed quiet, while blue or a filled shape signaled the active tab. Liu Kanshan appeared in loading states, and message icons used different accent colors to distinguish actions. The aim was clearer states, not more decoration.',
    ],
    versionEvidence: [
      image(
        'icon-explorations',
        [
          '底部导航、加载状态、消息图标和顶部导航的探索',
          'Explorations for tab icons, loading states, message icons, and navigation',
        ],
        2430,
        1250,
      ),
    ],
  },
  {
    id: 'proposal-comparison',
    title: ['放回真实页面，和旧版对照', 'Compare the proposal on real screens'],
    body: [
      '把四组新旧界面并排看，才能判断品牌色该用在哪里。首页把蓝色留给发布入口和选中状态，不覆盖信息流；消息页用浅色底和小图标区分互动入口，不再靠一排高饱和色块；个人页收掉旧版的大面积蓝色页头，会员权益仍保留自己的暖金。刷新是另一类触点，提案用「每日一句」代替单纯的「松开刷新」，让高频操作多一点变化。',
      'Comparing the four screens side by side showed where color was actually useful. Home reserved blue for creating a post and showing the selected state. Messages differentiated its shortcuts with quieter tints and small icons instead of a row of saturated circles. Profile dropped the full blue header, but left membership in its own warm gold. Pull-to-refresh was a different kind of moment: a daily line replaced the generic release-to-refresh message to bring some variety to the gesture.',
    ],
    versionEvidence: [
      image(
        'compare-home',
        ['首页 · 旧版与 7.0 提案', 'Home · previous and 7.0 proposal'],
        630,
        731,
      ),
      image(
        'compare-messages',
        ['消息 · 旧版与 7.0 提案', 'Messages · previous and 7.0 proposal'],
        630,
        748,
      ),
      image(
        'compare-profile',
        ['个人页 · 旧版与 7.0 提案', 'Profile · previous and 7.0 proposal'],
        630,
        748,
      ),
      image(
        'compare-refresh',
        ['下拉刷新 · 旧版与 7.0 提案', 'Pull-to-refresh · previous and 7.0 proposal'],
        630,
        754,
      ),
    ],
    versionEvidenceLayout: 'comparisons',
  },
  {
    id: 'icon-spec',
    title: ['给跨团队协作一套图标规范', 'Create icon rules different teams can use'],
    body: [
      '图标按 24、28、32 px 三档输出。以 24 px 为例，常规主体占 18 px，周围约 3 px 用于光学校正；圆形、方形、横长和竖长图标各有不同的基准轮廓。24 px 档用 1.5 px 描边，28 和 32 px 用 2 px，统一圆角和线端处理。这样同一排的不同图标看起来才一样重。',
      'Icons shipped in 24, 28, and 32 px sizes. At 24 px, the nominal drawing area was 18 px, leaving roughly 3 px on each side for optical correction. Round, square, wide, and tall shapes had different keylines. Strokes were 1.5 px at 24 px and 2 px at the two larger sizes, with consistent caps and corner treatments. That helped different symbols carry the same visual weight.',
    ],
    versionEvidence: [
      image(
        'icon-guide',
        [
          '7.0 图标设计指南：内容区域、基准轮廓、描边和圆角',
          '7.0 icon guidelines: content area, keylines, stroke, and corners',
        ],
        2640,
        1509,
      ),
    ],
  },
  {
    id: 'version-seven-feedback',
    title: ['7.0 定稿与上线反馈', 'The 7.0 design and what people noticed'],
    body: [
      '定稿把同一套视觉规则用到首页推荐、热榜、刷新、消息通知，以及个人页登录和未登录两种状态。推荐页依旧是内容优先，消息里的小图标帮助扫到不同入口，个人页则要先让人辨认登录状态。刘看山在刷新等短暂状态里出现。\n\n上线后，有人提到新版更平、更清爽，也有人专门留言说下拉时出现的刘看山很可爱。它给 8.0 一个具体线索：角色不一定要做得更大，出现在对的时机就能被记住。这些是个别反馈，不代表所有用户的评价。',
      'The final design applied the same visual rules to recommendations, trending topics, refresh, message notifications, and both signed-in and signed-out profile states. Content led the feed, icons helped people scan message shortcuts, and the profile made sign-in status clear. Liu Kanshan appeared in brief states like refresh.\n\nAfterward, some users described the interface as flatter or cleaner. Others specifically mentioned Liu Kanshan appearing on pull-to-refresh. That gave 8.0 a useful clue: the mascot didn’t need to be bigger if it showed up at the right moment. These were individual reactions, not survey results.',
    ],
    versionEvidence: [
      image(
        'final-home-v7',
        ['7.0 首页 · 热榜与列表结束提示', '7.0 Home · Trending and end-of-list state'],
        1125,
        2436,
      ),
      image(
        'final-refresh-v7',
        ['7.0 首页 · 刘看山下拉刷新', '7.0 Home · Liu Kanshan on pull-to-refresh'],
        1125,
        2436,
      ),
      image('final-messages-v7', ['7.0 消息页', '7.0 Messages'], 1125, 2436),
    ],
    versionEvidenceLayout: 'phones',
  },
  {
    id: 'emotional-design',
    title: [
      '知乎 8.0 · 在合适的时候表达社区的温度',
      'Zhihu 8.0: Make the community feel human at the right moments',
    ],
    body: [
      '7.0 定下视觉语言，8.0 继续做情感化设计。我们先画体验地图，看用户从初识知乎到浏览、互动、遇到问题和收到惊喜时，分别需要什么。地图帮助团队选出三类优先场景：第一次用时需要解释，遇到问题时需要明确的下一步，生日和纪念日则适合回应用户与社区的关系。',
      'With the visual language in place, 8.0 looked at how the product should respond to people. We mapped the journey from first discovering Zhihu through browsing, participating, running into a problem, and being surprised. It surfaced three priorities: explain what’s happening on the first visit, give people a way forward when something goes wrong, and acknowledge birthdays or anniversaries as part of the community relationship.',
    ],
  },
  {
    id: 'interaction-rules',
    title: ['同一个角色，不在所有场景做同一件事', 'Give the same mascot different roles'],
    body: [
      '在登录和新手引导里，刘看山可以先打招呼，再解释推荐怎么来。到了客服，用户想知道问题由谁处理、还能做什么；自动应答和人工客服用不同身份呈现，保留转人工的明确入口。团队也把这套判断带到了匿名头像、提示气泡、生日与知龄、推荐头像和 404 空状态。我主要负责新手引导、注册登录视觉和看山提示样式，并参与彩蛋样式和基础规范。',
      'Liu Kanshan could greet users at sign-in and explain recommendations during onboarding. Support was different: people needed to know who was handling the issue and what they could do next. Automated and human support had distinct identities and a clear handoff. The project also covered anonymous avatars, prompts, birthdays and account anniversaries, suggested avatars, and 404 states. I focused on onboarding, registration and sign-in visuals, and mascot prompts, and contributed to surprise treatments and the underlying guidelines.',
    ],
    versionEvidence: [
      image(
        'welcome-v8',
        [
          '登录欢迎页 · 看山先打招呼，登录操作保持醒目',
          'Sign-in welcome · the mascot greets users without obscuring the action',
        ],
        440,
        901,
      ),
      {
        src: `${base}/projects/archive-2023/figma-8-support.webp`,
        caption: [
          '客服 · 区分自动应答与人工处理',
          'Support · distinguish automated replies from human help',
        ],
        width: 647,
        height: 1400,
      },
    ],
    versionEvidenceLayout: 'phones',
  },
  {
    id: 'onboarding',
    title: ['让推荐设置有理由，也有退出方式', 'Explain personalization and make it easy to skip'],
    body: [
      '每一步只问一个问题：先是性别和年龄；生日用来做惊喜；兴趣和推荐关注再用来给出初始内容。刘看山在标题附近解释为什么要问，页面保留跳过和继续，让用户可以选择先进去看看。',
      'Each screen asked for one decision. It started with gender and age; the birthday step set up a surprise, and topics and suggested follows shaped the initial recommendations. Liu Kanshan explained why the questions were being asked, while Skip and Continue let users decide how much to set up before exploring.',
    ],
    versionEvidence: [
      image('onboarding-gender', ['01 · 性别', '01 · Gender'], 1125, 2436),
      image('onboarding-age', ['02 · 年龄', '02 · Age'], 1125, 2436),
      image('onboarding-birthday', ['03 · 生日', '03 · Birthday'], 1125, 2436),
      image('onboarding-interests', ['04 · 兴趣', '04 · Interests'], 1125, 2436),
      image('onboarding-creators', ['05 · 推荐关注', '05 · Suggested follows'], 1125, 2436),
    ],
    versionEvidenceLayout: 'flow',
  },
  {
    id: 'community-feedback',
    title: ['生日和纪念日，把祝福留给用户本人', 'Make birthdays and anniversaries personal'],
    body: [
      '生日和加入知乎的纪念日适合用独立弹窗。前者是祝福，后者用「知龄」提醒用户在社区里度过的时间。上线后，用户在知乎及其他平台主动分享了收到的祝福。它说明有人留意到了这份表达，但和新手引导的完成率是两种证据，不能用来推断整体增长。',
      'Birthdays and Zhihu anniversaries got dedicated pop-ups. One offered a birthday greeting; the other recognized how long someone had been part of the community. Some people shared the messages on Zhihu and elsewhere. Those posts show that the gesture registered with some users. They’re a different kind of evidence from onboarding completion and don’t establish overall growth.',
    ],
    versionEvidence: [
      {
        src: `${base}/projects/archive-2023/figma-community-moments.webp`,
        caption: [
          '刘看山的生日祝福与知龄纪念',
          'Liu Kanshan’s birthday greeting and Zhihu anniversary message',
        ],
        width: 677,
        height: 702,
      },
    ],
    versionEvidenceLayout: 'moments',
  },
];
