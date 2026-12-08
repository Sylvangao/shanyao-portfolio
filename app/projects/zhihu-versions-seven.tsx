import { IconArrowRight } from '@tabler/icons-react';
import { zhihuVersionArt } from './zhihu-versions-content';

const comparisons = [
  {
    key: 'home',
    name: ['首页', 'Home'],
    title: ['把知乎蓝留给真正要做的事', 'Reserve Zhihu blue for the actions that matter'],
    decision: [
      '原先底部的蓝色选中态和上方的发布按钮同时抢眼。提案减轻导航的颜色，蓝色集中在发布、当前筛选和少量状态提示，把阅读的注意力还给内容。',
      'In the earlier screen, both the active tab and the publish button asked for attention. The proposal quietened the navigation, keeping blue for publishing, the active feed filter, and important states.',
    ],
  },
  {
    key: 'messages',
    name: ['消息', 'Messages'],
    title: [
      '不靠一排高饱和色也能分清消息',
      'Separate message types without a row of strong colors',
    ],
    decision: [
      '消息页保留原有的分类位置，把实色圆底换成浅色底和彩色符号。回复、赞同与关注仍一眼能区分，但不压过下面的消息列表。',
      'The shortcuts stayed in place. Lighter backgrounds and colored symbols replaced the solid circles, so replies, likes, and follows stayed distinct without crowding the message list.',
    ],
  },
  {
    key: 'profile',
    name: ['个人页', 'Profile'],
    title: ['先看到身份和常用入口', 'Put identity and frequently used actions first'],
    decision: [
      '个人页撤掉大面积蓝色页头，用低对比背景分出账号、工具和内容。盐选仍留暖金，让会员权益有自己的识别，不必跟着社区颜色一起换。',
      'The large blue header was replaced with a quieter surface for the account, shortcuts, and content. Membership kept its warm gold so it remained distinct from the community interface.',
    ],
  },
  {
    key: 'refresh',
    name: ['刷新', 'Refresh'],
    title: ['同一个动作，给两个状态不同的反馈', 'Give a familiar gesture clearer feedback'],
    decision: [
      '下拉时先说明可以松开，进入刷新再用刘看山替代无表情的转圈。等待的反馈不盖住信息流，也不需要另开提示。',
      'The pull cue still tells people when to release. While the feed loads, Liu Kanshan takes the place of the generic spinner without covering the content or adding another prompt.',
    ],
  },
] as const;

export function SevenComparison({ zh }: { zh: boolean }) {
  const lang = zh ? 0 : 1;
  return (
    <div className="zhihu-seven-compare">
      {comparisons.map((current) => (
        <section key={current.key} aria-labelledby={`v7-screen-${current.key}`}>
          <div className="zhihu-compare-copy">
            <p className="zhihu-seven-note">{current.name[lang]}</p>
            <h3 id={`v7-screen-${current.key}`}>{current.title[lang]}</h3>
            <p>{current.decision[lang]}</p>
          </div>
          <div className="zhihu-compare-pair">
            {(['before', 'after'] as const).map((side) => {
              const src = `${zhihuVersionArt}/v7-${current.key}-${side}`;
              const caption =
                side === 'before'
                  ? zh
                    ? '改版前'
                    : 'Previous'
                  : zh
                    ? '7.0 设计提案'
                    : '7.0 proposal';
              return (
                <figure key={side}>
                  <img
                    src={`${src}.webp`}
                    srcSet={`${src}-360w.webp 360w, ${src}-690w.webp 690w, ${src}.webp 1125w`}
                    sizes="(max-width: 670px) 45vw, 210px"
                    width={1125}
                    height={current.key === 'refresh' && side === 'before' ? 2435 : 2437}
                    loading="lazy"
                    decoding="async"
                    alt={`${current.name[lang]} · ${caption}`}
                  />
                  <figcaption>{caption}</figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

// The four shapes use individual crops from the same Figma master at a shared scale.
const brandShapes = [
  [
    '对话框',
    'Speech frame',
    '空间充足时保留完整轮廓，让人先认出母形。',
    'Keep the full outline when there’s room for the signature shape.',
  ],
  [
    '标签',
    'Tag',
    '缩成实心容器，短标签也能保留对话框的转折。',
    'A filled container keeps the speech shape recognizable in a short label.',
  ],
  [
    '边角',
    'Corners',
    '只留下边角，强调一块内容，不把它整体框起来。',
    'Two corners pick out a block of content without boxing it in.',
  ],
  [
    '下划线',
    'Underline',
    '压成一条线，适合只需要轻轻提示的位置。',
    'A single line provides a quieter cue in a dense screen.',
  ],
] as const;

const wordmarkLeft =
  'M4.97461 2.85107C4.95631 2.91812 4.90723 2.99156 4.90723 3.07079H11.6572C11.9636 3.07081 12.2579 3.19224 12.4746 3.40966C12.6912 3.62709 12.8125 3.92252 12.8125 4.22997V5.33447H8.50098V10.0395C8.47668 10.4461 8.46485 10.8527 8.46484 11.2593H12.2285C12.5161 11.2657 12.7899 11.3862 12.9893 11.5942C13.1887 11.8023 13.2979 12.0819 13.293 12.3706V13.5483H8.26367C8.08258 15.0659 7.76074 16.5634 7.30273 18.021C6.80406 19.638 5.75266 21.8045 4.5791 22.9028C2.64999 24.7169 0.0126133 23.7191 0 23.7143C0.933969 22.9248 1.81519 22.0744 2.63867 21.1694C3.75569 19.834 4.61758 18.3032 5.18066 16.6538C5.51414 15.6411 5.74021 14.5959 5.85547 13.5356H0.34668C0.346691 12.9348 0.584121 12.3586 1.00684 11.9331C1.42972 11.5076 2.00368 11.2677 2.60254 11.2661H6.09277C6.11709 10.8878 6.15429 10.4725 6.1543 10.0454V5.34032H4.19629C4.17197 5.43796 4.14737 5.52393 4.12305 5.59716C3.78259 6.78057 3.35053 7.55509 2.40234 8.07372C1.73429 8.40382 1.00047 8.57911 0.255859 8.58642C0.273127 8.55142 1.2496 6.56924 1.64746 5.43212C1.89678 4.71206 2.30489 3.49143 2.75488 2.27099C2.91152 1.5869 3.32798 0.990917 3.91602 0.610832C4.51394 0.201795 5.22372 -0.0115449 5.94727 0.000480652C5.94727 0.000480652 5.20569 2.14931 4.97461 2.85107ZM12.1504 19.8755C12.4401 20.4392 12.5231 21.0872 12.3867 21.7065C12.3047 22.3682 12.1137 23.0121 11.8213 23.6108L7.56445 17.2339L9.54102 15.9517L12.1504 19.8755Z';
const wordmarkRight =
  'M24.5791 21.2974H20.5176L17.0508 23.5132L16.7041 21.2974H14.1562V3.04638H24.5791V21.2974ZM16.4736 19.0395H17.9326L18.127 20.3276L20.1523 19.0337H22.2021V5.31005H16.4736V19.0395Z';

const brandPalette = [
  ['经典蓝', 'Classic blue', '#104D82', 223, 440],
  ['知乎旧蓝', 'Previous blue', '#0084FF', 199, 466],
  ['知乎新蓝', 'New Zhihu blue', '#0066FF', 225, 490],
  ['克莱因蓝', 'Klein blue', '#002FA7', 257, 522],
] as const;

const interfaceColors = [
  ['品牌主色', 'Primary', '#0066FF', '主要操作与品牌识别', 'Primary actions and brand identity'],
  ['辅助色', 'Secondary', '#C6EEFF', '轻量强调与辅助操作', 'Accents and secondary actions'],
  ['互动色', 'Interactive', '#FF5A7C', '互动反馈', 'Interaction feedback'],
  ['分享色', 'Share', '#3AEAB6', '分享相关操作', 'Sharing actions'],
  ['亲和色', 'Friendly', '#FFD000', '轻量点缀与提示', 'Friendly accents'],
  ['盐选会员', 'Membership', '#DDA15E', '盐选会员身份', 'Yanxuan membership'],
] as const;

function SevenBrandPalette({ zh }: { zh: boolean }) {
  return (
    <figure className="zhihu-brand-palette">
      <figcaption>
        <h4>{zh ? '知乎蓝的选色与界面用色' : 'Choosing Zhihu blue and the interface palette'}</h4>
        <p>
          {zh
            ? '7.0 从 #0084FF 往更深的蓝紫移动，选定 #0066FF。辅助、互动、分享和会员各有自己的颜色。'
            : '7.0 moved from #0084FF toward a deeper blue, choosing #0066FF. Distinct colors mark secondary actions, interactions, sharing, and membership.'}
        </p>
      </figcaption>
      <div className="zhihu-palette-reading">
        <div className="zhihu-palette-wheel">
          <OriginalArt
            name="v7-color-wheel"
            width={741}
            height={741}
            alt=""
            className="zhihu-brand-wheel"
          />
          <svg
            viewBox="78 193 482 377"
            aria-label={zh ? '色轮和四种蓝色对照' : 'Color wheel and four blues'}
            role="img"
          >
            {brandPalette.map(([cn, en, hex, x, y], index) => {
              const labelY = [420, 458, 496, 534][index];
              return (
                <g key={hex} data-wheel-swatch={hex}>
                  <title>{`${zh ? cn : en} ${hex}`}</title>
                  <path
                    d={`M180 ${labelY}H187L${x} ${y}L410 346`}
                    fill="none"
                    stroke="#8093ae"
                    strokeWidth="1.05"
                  />
                  <circle cx={x} cy={y} r="10" fill={hex} stroke="#f2f6fd" strokeWidth="1.6" />
                </g>
              );
            })}
          </svg>
          <div className="zhihu-wheel-copy" aria-hidden="true">
            {brandPalette.map(([cn, en, hex], index) => (
              <span
                key={hex}
                className={index === 2 ? 'zhihu-brand-selected' : undefined}
                style={{ top: `${((420 + index * 38 - 193) / 377) * 100}%` }}
              >
                <span>{zh ? cn : en}</span>
                <code>{hex}</code>
              </span>
            ))}
          </div>
        </div>
        <ul
          className="zhihu-interface-colors"
          aria-label={zh ? '六种界面用色' : 'Six interface colors'}
        >
          {interfaceColors.map(([cn, en, hex, cnUse, enUse]) => (
            <li key={hex}>
              <span className="zhihu-interface-swatch" style={{ color: hex }} aria-hidden="true" />
              <div>
                <strong>{zh ? cn : en}</strong>
                <code>{hex}</code>
              </div>
              <p>{zh ? cnUse : enUse}</p>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

export function SevenVisualLanguage({ zh }: { zh: boolean }) {
  return (
    <div className="zhihu-brand-rules">
      <div className="zhihu-brand-extract">
        <div className="zhihu-brand-letter" aria-hidden="true">
          <svg viewBox="0 0 25 24">
            <path d={wordmarkLeft} fill="currentColor" fillOpacity={0.58} />
            <path d={wordmarkRight} fill="#0066ff" />
          </svg>
          <IconArrowRight size={30} stroke={1.4} />
          <OriginalArt name="v7-original-brand-1" width={200} height={174} alt="" />
        </div>
        <p>
          {zh
            ? '从字标的「知」，提取能单独使用的「口」。'
            : 'Extract a shape that works on its own from the character 知.'}
        </p>
      </div>
      <ul className="zhihu-brand-shapes">
        {brandShapes.map(([cn, en, cnBody, enBody], index) => (
          <li key={cn}>
            <OriginalArt name={`v7-original-brand-${index + 1}`} width={200} height={174} alt="" />
            <h4>{zh ? cn : en}</h4>
            <p>{zh ? cnBody : enBody}</p>
          </li>
        ))}
      </ul>
      <SevenBrandPalette zh={zh} />
    </div>
  );
}

function OriginalArt({
  name,
  width,
  height,
  alt,
  className,
}: {
  name: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
}) {
  return (
    <img
      className={className}
      src={`${zhihuVersionArt}/${name}.webp`}
      width={width}
      height={height}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}

const bottomOptions = [
  { key: 'A', samples: [1, 2], name: ['线性图标', 'Outline icons'] },
  { key: 'B', samples: [3, 4], name: ['用填充突出当前项', 'Filled active tab'] },
] as const;

function OptionLabel({ option, zh }: { option: string; zh: boolean }) {
  return (
    <figcaption className="zhihu-option-caption">
      {zh ? `方案 ${option}` : `Option ${option}`}
    </figcaption>
  );
}

const noticeLabels = [
  ['邀请回答', 'Answer requests'],
  ['赞同与喜欢', 'Likes and upvotes'],
  ['关注', 'Follows'],
  ['评论与转发', 'Replies and shares'],
] as const;

export function SevenNavigation({ zh }: { zh: boolean }) {
  const lang = zh ? 0 : 1;
  return (
    <div className="zhihu-navigation-layout">
      <section className="zhihu-design-panel zhihu-navigation-main">
        <h4>{zh ? '导航方案对比' : 'Navigation options'}</h4>
        <p className="zhihu-original-caption">{zh ? '底部导航' : 'Bottom navigation'}</p>
        <div className="zhihu-nav-source-grid" data-options="bottom">
          {bottomOptions.map(({ key, samples, name }) => (
            <figure className="zhihu-navigation-option" key={key}>
              {samples.map((n) => (
                <OriginalArt
                  key={n}
                  name={`v7-original-tab-${n}`}
                  width={697}
                  height={147}
                  alt={name[lang]}
                />
              ))}
              <OptionLabel option={key} zh={zh} />
            </figure>
          ))}
        </div>
        <p className="zhihu-original-caption">{zh ? '顶部导航' : 'Top navigation'}</p>
        <div className="zhihu-nav-source-grid" data-options="top">
          {[1, 2].map((n) => (
            <figure className="zhihu-navigation-option" key={n}>
              <OriginalArt
                name={`v7-original-top-${n}`}
                width={707}
                height={229}
                alt={zh ? '顶部导航' : 'Top navigation'}
              />
              <OptionLabel option={n === 1 ? 'A' : 'B'} zh={zh} />
            </figure>
          ))}
        </div>
      </section>
      <section className="zhihu-design-panel zhihu-refresh-demo">
        <h4>{zh ? '加载动效方案对比' : 'Loading animation options'}</h4>
        <div className="zhihu-mascot-originals" data-options="loading">
          {[
            [1, 2, 3],
            [4, 5, 6],
          ].map((frames, index) => (
            <figure className="zhihu-navigation-option" key={frames[0]}>
              <div className="zhihu-mascot-frames">
                {frames.map((n) => (
                  <OriginalArt
                    key={n}
                    name={`v7-original-mascot-${n}`}
                    width={n === 3 || n === 5 ? 165 : 164}
                    height={206}
                    alt=""
                  />
                ))}
              </div>
              <OptionLabel option={index === 0 ? 'A' : 'B'} zh={zh} />
            </figure>
          ))}
        </div>
      </section>
      <section className="zhihu-design-panel zhihu-message-demo">
        <h4>{zh ? '颜色用来分辨消息类型' : 'Distinguish message types with color'}</h4>
        <ul>
          {noticeLabels.map(([cn, en], i) => (
            <li key={cn}>
              <OriginalArt
                name={`v7-original-notice-${i + 1}`}
                width={i === 0 || i === 3 ? 160 : 159}
                height={167}
                alt=""
              />
              {zh ? cn : en}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const iconPrinciples = [
  {
    title: ['减法产生的断口', 'Omit a line when the shape reads without it'],
    body: [
      '轮廓仍能一眼认出时，可以去掉一小段连接线，让形状更简洁。',
      'Leave out a short connecting stroke when the silhouette still reads clearly.',
    ],
  },
  {
    title: ['组合产生的断口', 'Use a gap to show overlap'],
    body: [
      '通知铃与设置叠在一起，只断开后方的线。断口用来交代前后关系。',
      'When a settings symbol overlaps the bell, break only the line behind it to show which sits in front.',
    ],
  },
  {
    title: ['复杂图形里的断口', 'Simplify a more complex symbol'],
    body: [
      '手和爱心同时出现时，保留能认出动作的线条，省掉不必要的连接。指南不要求所有图标都带断口。',
      'For the hand and heart, retain the lines that explain the action and drop unnecessary connections. Gaps aren’t required on every icon.',
    ],
  },
] as const;

export function SevenIconSystem({ zh }: { zh: boolean }) {
  return (
    <ol className="zhihu-icon-principles">
      {iconPrinciples.map(({ title, body }, i) => (
        <li key={title[0]}>
          <OriginalArt name={`v7-guide-gap-${i + 1}`} width={282} height={280} alt="" />
          <h4>{title[zh ? 0 : 1]}</h4>
          <p>{body[zh ? 0 : 1]}</p>
        </li>
      ))}
    </ol>
  );
}

const launchReactions = [
  [
    '界面观感',
    'Interface',
    '察觉变得扁平抽象化了，观感显得「高级」了一些。',
    'It felt flatter and more abstract, and a little more refined.',
  ],
  [
    '下拉刷新',
    'Pull-to-refresh',
    '下拉会出现刘看山，好可爱',
    'Liu Kanshan appears when you pull down. So cute!',
  ],
  [
    '应用图标',
    'App icon',
    '知乎图标变了，你们发现了嘛？还挺好看的',
    'Zhihu changed its icon. Did you notice? It looks pretty good.',
  ],
] as const;

const surpriseReactions = [
  [
    '四周年 · 知乎想法',
    '4th anniversary · Zhihu',
    '转眼间，我已经入驻知乎宇宙4周年啦',
    'In the blink of an eye, it’s been four years since I joined the Zhihu universe.',
  ],
  [
    '七周年 · 即刻',
    '7th anniversary · Jike',
    '今天居然是注册知乎7周年，数据记录的比人更清楚。',
    'Today is my seventh Zhihu anniversary. The data remembers better than I do.',
  ],
  [
    '六周年 · 微博',
    '6th anniversary · Weibo',
    '熬夜刷知乎收到了注册六周年的弹窗',
    'I was up late browsing Zhihu when a pop-up marked six years since I signed up.',
  ],
] as const;

const postScreens = [
  ['v8-post-zhihu', 353, 738, '知乎想法', 'Zhihu Thoughts'],
  ['v8-post-jike', 345, 738, '即刻', 'Jike'],
  ['v8-post-weibo', 342, 738, '微博', 'Weibo'],
] as const;

export function ZhihuFeedback({ zh, version }: { zh: boolean; version: '7' | '8' }) {
  const reactions = version === '7' ? launchReactions : surpriseReactions;
  const title =
    version === '7'
      ? zh
        ? '上线后，用户留意到的变化'
        : 'What users noticed after launch'
      : zh
        ? '用户原帖'
        : 'User posts';
  return (
    <aside
      className="zhihu-launch-feedback"
      data-version={version}
      aria-labelledby={`zhihu-feedback-${version}`}
    >
      <h4 id={`zhihu-feedback-${version}`}>{title}</h4>
      <ul>
        {reactions.map(([cn, en, quoteZh, quoteEn], index) => (
          <li key={cn}>
            <figure>
              {version === '7' ? (
                <SevenFeedbackProof index={index} zh={zh} />
              ) : (
                <div className="zhihu-post-shot">
                  <OriginalArt
                    name={postScreens[index][0]}
                    width={postScreens[index][1]}
                    height={postScreens[index][2]}
                    alt={
                      zh
                        ? postScreens[index][3] + '的原帖截图'
                        : 'Original post on ' + postScreens[index][4]
                    }
                  />
                </div>
              )}
              <blockquote>
                <p lang={zh ? 'zh' : 'en'}>{zh ? `“${quoteZh}”` : `“${quoteEn}”`}</p>
              </blockquote>
              <figcaption>{zh ? cn : en}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {version === '7' && (
        <p>{zh ? '用户帖子节选。' : 'Excerpts from user posts, translated from Chinese.'}</p>
      )}
    </aside>
  );
}

function SevenFeedbackProof({ index, zh }: { index: number; zh: boolean }) {
  const src = `${zhihuVersionArt}/brand-app-icon.webp`;
  return (
    <div className="zhihu-feedback-proof" aria-hidden="true">
      {index === 0 ? (
        <OriginalArt
          name="v7-original-top-2"
          width={707}
          height={229}
          alt={zh ? '推荐信息流的导航' : 'Recommended feed navigation'}
        />
      ) : index === 1 ? (
        <OriginalArt name="v7-original-mascot-5" width={165} height={206} alt="" />
      ) : (
        <img src={src} width={260} height={263} loading="lazy" decoding="async" alt="" />
      )}
    </div>
  );
}
