'use client';

import {
  IconArrowUpRight,
  IconCalendar,
  IconChevronDown,
  IconDeviceMobile,
  IconTools,
  IconUsers,
} from '@tabler/icons-react';

import { TiltCard } from '../components/tilt-card';
import { useLanguage } from '../use-language';
import { SiteHeader } from '../site-header';
import { TextReveal } from '../text-reveal';
import { ProjectCaseHero, ProjectDetailShell, ProjectFactLabel } from './project-chrome';
import { HearingCover } from './hearing-cover';
import { HearingConceptScreen, HearingScreen } from './hearing-visuals';
import {
  screeningSteps,
  hearingFacts,
  hearingPrincipleGroups,
  hearingSections,
  hearingIllustrationGroups,
  homeStudies,
  reportLayers,
  homeInterviewMethod,
  homeAccessibilityReferences,
  homeDesignSynthesis,
  type LocalCopy,
} from './hearing-content';

const factIcons = [IconUsers, IconDeviceMobile, IconTools, IconCalendar] as const;
const navigation = { triggerId: 'hearing-index', links: hearingSections };
type Copy = (value: LocalCopy) => string;

function Chapter({
  index,
  title,
  intro,
  copy,
  children,
}: {
  index: number;
  title: LocalCopy;
  intro: LocalCopy;
  copy: Copy;
  children: React.ReactNode;
}) {
  const section = hearingSections[index];
  return (
    <section
      id={section.id}
      className="yunji-chapter hearing-chapter"
      aria-labelledby={`${section.id}-title`}
    >
      <header className="yunji-chapter-heading">
        <p className="yunji-eyebrow">
          0{index + 1} / {copy([section.zh, section.en])}
        </p>
        <h2 id={`${section.id}-title`}>{copy(title)}</h2>
      </header>
      <div className="yunji-copy">
        <p>{copy(intro)}</p>
      </div>
      <div className="hearing-chapter-body">{children}</div>
    </section>
  );
}

export function HearingCaseStudy() {
  const lang = useLanguage();
  const zh = lang === 'zh';
  const copy: Copy = (value) => value[zh ? 0 : 1];
  const sources = [
    ['https://www.w3.org/TR/2018/REC-WCAG21-20180605/', ['W3C · WCAG 2.1', 'W3C · WCAG 2.1']],
    [
      'https://static.www.tencent.com/uploads/2024/05/29/64c2c411b5694a79bbd8ef4db73d6e57.pdf#page=94',
      ['腾讯 2023 年 ESG 报告 · 第 93 页', 'Tencent 2023 ESG report · p. 93'],
    ],
    [
      'https://www.sustech-hospital.cn/Item/7966.aspx',
      ['南方科技大学医院 · 西丽社区筛查', 'SUSTech Hospital · Xili community screening'],
    ],
  ] as const;
  return (
    <ProjectDetailShell lang={lang} className="yunji-case hearing-case">
      <SiteHeader
        active="work"
        lang={lang}
        languagePath="/projects/hearing-health/"
        caseNavigation={navigation}
      />
      <div className="yunji-ambient hearing-ambient" aria-hidden="true" />
      <ProjectCaseHero
        lang={lang}
        company="Tencent SSV"
        period="2022"
        title={copy(['银发听力健康', 'Hearing care for older adults'])}
        subtitle={copy([
          '为长者设计的微信听力筛查体验',
          'A WeChat hearing-screening experience designed for older adults',
        ])}
      >
        <div className="yunji-intro">
          <p>
            <TextReveal delay={300} granularity="line">
              {copy([
                '听力筛查的门槛从按下「开始」之前就存在。我用亲和、易懂的提示帮助长者进入测试，让他们作答时专注于声音，测完后还能和家人一起理解结果。',
                'The barriers to hearing screening begin before anyone taps Start. I used approachable, clear prompts to help older adults start the test, focus on listening while answering, and make sense of the results with their family afterward.',
              ])}
            </TextReveal>
          </p>
        </div>
        <dl className="yunji-facts">
          {hearingFacts.map(([label, value], index) => (
            <div key={label[1]}>
              <ProjectFactLabel icon={factIcons[index]}>{copy(label)}</ProjectFactLabel>
              <dd>{copy(value)}</dd>
            </div>
          ))}
        </dl>
      </ProjectCaseHero>
      <figure className="yunji-width hearing-hero-figure" aria-hidden="true">
        <HearingCover zh={zh} />
      </figure>
      <nav
        id="hearing-index"
        className="yunji-index yunji-width"
        aria-label={copy(['案例章节', 'Case study sections'])}
      >
        {hearingSections.map((section, i) => (
          <a key={section.id} href={`#${section.id}`}>
            <span>0{i + 1}</span>
            {copy([section.zh, section.en])}
          </a>
        ))}
      </nav>
      <article className="yunji-story yunji-width">
        <Chapter
          index={0}
          copy={copy}
          title={[
            '看得见入口，\n也要认得出功能。',
            'Seeing a control isn’t the same as knowing what it does.',
          ]}
          intro={[
            '我的审美和手机使用习惯与长者有明显差异。为了不凭自己的偏好做判断，我先做了六版首页草稿，请长者对照，并聊聊他们平时怎么用手机。我想知道，他们第一次打开小程序时，能不能认出功能、找到测试入口。',
            'My visual preferences and the way I use my phone differ from those of older adults. Rather than rely on my own judgment, I made six rough home-screen concepts and asked older adults to compare them and talk about how they use their phones. I wanted to see whether they could recognize the features and find the hearing test on their first visit.',
          ]}
        >
          <section
            className="hearing-interview"
            id="hearing-interview"
            aria-labelledby="hearing-interview-title"
          >
            <h3 id="hearing-interview-title">
              {copy(['首页方案访谈', 'Home-screen concept interviews'])}
            </h3>
            <dl className="hearing-study-method">
              {homeInterviewMethod.map(([label, detail]) => (
                <div key={label[1]}>
                  <dt>{copy(label)}</dt>
                  <dd>{copy(detail)}</dd>
                </div>
              ))}
            </dl>
            <p className="hearing-interview-summary">
              {copy([
                '访谈记录里，除方案 4 外，其余五版都有人喜欢，没有一版明显胜出。真正能指导设计的是：哪些图文容易理解、哪些文字看得清、测试入口好不好找。',
                'The interview notes show that five concepts received positive feedback, with concept 4 the exception. There was no clear favorite. What mattered for the design was which images and labels people understood, which text they could read, and how easily they could find the test.',
              ])}
            </p>
            <section className="hearing-concept-review" aria-labelledby="hearing-concepts-title">
              <h4 id="hearing-concepts-title">
                {copy(['六套首页对照', 'Six home-screen concepts'])}
              </h4>
              <ol className="hearing-concepts">
                {homeStudies.map(([label, finding], i) => (
                  <TiltCard as="li" key={label[1]}>
                    <HearingConceptScreen index={i} label={label} copy={copy} />
                    <span>0{i + 1}</span>
                    <h4>{copy(label)}</h4>
                    <p>{copy(finding)}</p>
                  </TiltCard>
                ))}
              </ol>
              <footer className="hearing-concept-notes">
                <p className="hearing-note">
                  {copy([
                    '上图为当时的中文方案，按报告顺序排列。来源：《纯音测试小程序界面访谈报告》（2022 年 8 月），第 2–3、5–7、10–11 页。',
                    'Original Chinese-language concepts, shown in report order. Source: Pure-tone Mini Program interface interview report (August 2022), pp. 2–3, 5–7 and 10–11.',
                  ])}
                </p>
                <p className="hearing-note">
                  {copy([
                    '这轮定性访谈用于发现首页理解问题。受访者主要看设计图并讨论，未测量实际任务完成率。',
                    'The qualitative interviews helped identify comprehension issues. Participants reviewed and discussed mockups; the study did not measure task completion.',
                  ])}
                </p>
              </footer>
            </section>
          </section>
          <section
            className="hearing-home-layout"
            id="hearing-interview-decisions"
            aria-labelledby="hearing-home-layout-title"
          >
            <div className="hearing-home-illustration">
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/projects/hearing-health/home-research-art.webp`}
                width="1174"
                height="1948"
                alt={copy([
                  '手机中的银发听力健康首页，展示听力检测、听力自查和科普入口。',
                  'The Hearing Health home screen on a phone, showing screening, self-check and learning entry points.',
                ])}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="hearing-home-copy">
              <h3 id="hearing-home-layout-title">
                {copy(['从六版草稿到最终首页', 'From six concepts to the final home screen'])}
              </h3>
              {homeDesignSynthesis.map((paragraph) => (
                <p key={paragraph[1]}>{copy(paragraph)}</p>
              ))}
              <details className="hearing-home-references" id="hearing-home-references">
                <summary>
                  <span>
                    {copy([
                      '适老化与无障碍设计参考',
                      'Age-friendly and accessible design references',
                    ])}
                    <span className="hearing-reference-count">
                      {homeAccessibilityReferences.length}
                      {copy([' 项', ' sources'])}
                    </span>
                  </span>
                  <span className="hearing-reference-toggle" aria-hidden="true">
                    <span className="hearing-reference-closed">
                      {copy(['查看明细', 'View details'])}
                    </span>
                    <span className="hearing-reference-open">
                      {copy(['收起明细', 'Hide details'])}
                    </span>
                    <IconChevronDown size={16} stroke={1.65} />
                  </span>
                </summary>
                <div className="hearing-reference-panel">
                  <p>
                    {copy([
                      '这些资料用于辅助设计判断，不代表产品通过无障碍认证。',
                      'These sources informed the design; they do not indicate accessibility certification.',
                    ])}
                  </p>
                  <ol>
                    {homeAccessibilityReferences.map(([title, href]) => (
                      <li key={title[1]}>
                        {href ? (
                          <a href={href} target="_blank" rel="noreferrer">
                            <span>{copy(title)}</span>
                            <IconArrowUpRight size={16} stroke={1.65} aria-hidden="true" />
                          </a>
                        ) : (
                          <span>{copy(title)}</span>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </details>
            </div>
          </section>
        </Chapter>
        <Chapter
          index={1}
          copy={copy}
          title={[
            '先让人愿意开始，再把每一步画清楚。',
            'Make the test approachable, then show each step clearly.',
          ]}
          intro={[
            '我让插画占据说明和准备页面的主要位置。熟悉的人物、耳机和手机让筛查显得更亲近，减轻第一次测听的顾虑。每个阶段分别设计图示，只在需要示范动作时加提示动效，让长者用更少的阅读和推断就能完成操作。',
            'I gave illustrations a prominent place in the instructions and setup. Familiar people, headphones and phones make a first screening feel less intimidating. I designed visuals for each stage and reserved motion for actions that benefit from a demonstration, so older adults have less to read and infer.',
          ]}
        >
          <ol className="hearing-flow">
            {screeningSteps.map(([label, detail, action], i) => (
              <li key={label[1]}>
                <p className="hearing-kicker">0{i + 1}</p>
                <h3>{copy(label)}</h3>
                <HearingScreen screen={(['intro', 'prepare', 'respond'] as const)[i]} copy={copy} />
                <p>{copy(detail)}</p>
                <p className="hearing-step-action">
                  {copy(['界面主操作', 'Primary label'])} · {copy(action)}
                </p>
              </li>
            ))}
          </ol>
          <section
            className="hearing-illustration-library"
            aria-labelledby="hearing-illustration-library"
          >
            <h3 id="hearing-illustration-library">
              {copy(['用插画把流程讲清楚', 'Illustrations that explain the flow'])}
            </h3>
            <p>
              {copy([
                '我把插画做成界面里的主要提示：先让人看懂场景，再让人看清下一步怎么做。下面是实际用在产品中的 18 张插画。',
                'I made illustrations a primary cue in the interface: first show the situation, then make the next action clear. These 18 illustrations were used in the product.',
              ])}
            </p>
            {hearingIllustrationGroups.map(({ title, description, items }) => (
              <div className="hearing-illustration-group" key={title[1]}>
                <h4>{copy(title)}</h4>
                <p>{copy(description)}</p>
                <ul className="hearing-illustration-grid">
                  {items.map(([number, label]) => (
                    <li key={number}>
                      <figure>
                        <div className="hearing-illustration-preview">
                          <img
                            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/projects/hearing-health/illustrations/${String(number).padStart(2, '0')}.svg`}
                            alt=""
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <figcaption>{copy(label)}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        </Chapter>
        <Chapter
          index={2}
          copy={copy}
          title={[
            '生肖是提示，大字让答案一眼可辨。',
            'Zodiac silhouettes are cues. Large labels identify the answers.',
          ]}
          intro={[
            '言语测听要求长者按顺序选出听到的生肖。手机上要同时容纳 12 个大选项、已选顺序和底部操作，所以每个选项都要容易点、容易区分，也要让用户能直接核对听到的词。',
            'The speech test asks older adults to select the zodiac names they heard, in order. On a phone, 12 large choices share space with the answer sequence and bottom controls. Each option had to be easy to tap, easy to distinguish and clear enough to verify against the word heard.',
          ]}
        >
          <div className="hearing-split hearing-split-reverse">
            <div>
              <h3>
                {copy([
                  '从完整动物插画，改成大字加剪影',
                  'From full animal illustrations to large text and silhouettes',
                ])}
              </h3>
              <p>
                {copy([
                  '早期我为每个生肖都画了完整的动物插画。考虑到长者在小屏和测听压力下可能难以辨别相近动物，我最终把大字作为主要识别依据，辅以区分度高的底色和淡色动物剪影。剪影保留了选项的设计感，文字用来确认答案。',
                  'I originally drew a full illustration for each animal. Similar animals can be hard to tell apart on a small screen while concentrating on listening, so I made the large written names the primary cue. Distinct background colors and faint silhouettes keep the choices visually distinct, while the text makes the answer explicit.',
                ])}
              </p>
              <p className="hearing-note">
                {copy([
                  '已选内容按顺序留在顶部，可核对和撤回。「没听清」单独保留，用户可以如实作答。',
                  'Selections stay in order at the top for review or removal. A separate “I couldn’t hear clearly” action lets users report uncertainty directly.',
                ])}
              </p>
            </div>
            <HearingScreen screen="speech" copy={copy} />
          </div>
        </Chapter>
        <Chapter
          index={3}
          copy={copy}
          title={[
            '先看懂结果，再决定下一步。',
            'Understand the result before deciding what to do next.',
          ]}
          intro={[
            '听力图对需要细节的人有价值，但放大图表并不能替代解释。报告保留原始数据，把文字结论、日常例子和后续入口做成另一层信息，让长者与协助者都能使用。',
            'A hearing chart is useful for people who need details, but making it bigger does not make it self-explanatory. The report keeps the underlying data and adds written results, everyday examples and follow-up options for both older adults and people helping them.',
          ]}
        >
          <div className="hearing-split">
            <div>
              <h3>{copy(['同一份报告，分三层阅读', 'One report, three ways to read it'])}</h3>
              <ol className="hearing-layers">
                {reportLayers.map(([label, text]) => (
                  <li key={label[1]}>
                    <h4>{copy(label)}</h4>
                    <p>{copy(text)}</p>
                  </li>
                ))}
              </ol>
            </div>
            <HearingScreen screen="report" framing="report" copy={copy} />
          </div>
          <div className="hearing-split hearing-split-reverse">
            <div>
              <h3>
                {copy([
                  '让家属听见同一个场景里的差异',
                  'Let families hear how the same situation can sound different',
                ])}
              </h3>
              <p>
                {copy([
                  '家属即使知道长者听不清，也很难想象在买菜、做饭时具体听到了什么。听觉模拟室把「生活场景」和「受损级别」分开，让家属固定同一个场景，切换级别亲耳比较，再和长者聊哪些日常交流最费力。',
                  'Even when relatives know someone has trouble hearing, it can be hard to imagine what they hear while shopping or cooking. The simulator separates the setting from the level of hearing loss. Relatives can hold the setting constant, listen to the difference, and talk with the older adult about which everyday conversations take the most effort.',
                ])}
              </p>
            </div>
            <HearingScreen screen="simulator" copy={copy} />
          </div>
        </Chapter>
        <Chapter
          index={4}
          copy={copy}
          title={[
            '筛查也是人与人之间的交接。',
            'Screening also means handing off to another person.',
          ]}
          intro={[
            '志愿者手册展示了另一种使用方式：志愿者协助长者找到评估入口、完成筛查并查看结果。社区活动又多了一步，由工作人员当面解释，并为有需要的长者指引后续服务。',
            'The volunteer guide shows an assisted use case: facilitators find the entry point, help complete the screening and review the results with older adults. Community sessions add a further step: staff explain results in person and direct people to follow-up services where appropriate.',
          ]}
        >
          <p className="hearing-launch-note">
            {copy([
              '2022 年 9 月，小程序上线，把听力筛查、科普和模拟放进同一个产品。下面两条公开记录分别回答：服务触达了多少人，以及在社区现场怎么用。',
              'The Mini Program launched in September 2022, bringing screening, education and simulation together. Two public records show how many people it reached and how it was used in a community setting.',
            ])}
          </p>
          <div className="hearing-evidence">
            <TiltCard as="section" className="case-detail-card">
              <span className="hearing-evidence-stat">80,000+</span>
              <h3>{copy(['2023 年：小程序服务触达', '2023: reach of the Mini Program'])}</h3>
              <p>
                {copy([
                  '腾讯披露，2023 年有 8 万多名长者通过小程序接受听力测试。同一个入口还提供听力科普、听损模拟与听觉训练，筛查之后不必另找工具才能继续了解和练习。',
                  'Tencent reports that more than 80,000 older adults took a hearing test through the Mini Program in 2023. The same product also offered education, hearing-loss simulation and auditory training, so there was somewhere to continue after the test.',
                ])}
              </p>
              <p className="hearing-evidence-takeaway" data-takeaway>
                <strong>{copy(['这说明什么', 'What this shows'])}</strong>
                {copy([
                  '筛查不再只是一次测听。长者在同一入口里可以继续了解结果、听损和训练。8 万多名是报告披露的服务触达。',
                  'Screening was a starting point: older adults could keep learning about their hearing and find training in the same product. The 80,000+ figure describes service reach.',
                ])}
              </p>
              <a className="hearing-source" href={sources[1][0]} target="_blank" rel="noreferrer">
                {copy(sources[1][1])} ↗
              </a>
            </TiltCard>
            <TiltCard as="section" className="case-detail-card">
              <span className="hearing-evidence-stat">2024.03</span>
              <h3>
                {copy([
                  '西丽社区：从筛查到后续服务',
                  'Xili community: from screening to follow-up',
                ])}
              </h3>
              <p>
                {copy([
                  '3 月 12 日，活动为近百位长者提供免费筛查。筛查员用小程序一对一测听，再结合结果当面解释；需要进一步检查的人由现场人员指引到医院。院方记录，不少长者活动后表示对自己的听力状况有了更清楚的了解。',
                  'On March 12, nearly 100 older residents were offered free screening. Facilitators used the Mini Program one-to-one, discussed the results in person and directed people who needed further assessment to the hospital. The hospital reported that many participants left with a clearer understanding of their hearing.',
                ])}
              </p>
              <p className="hearing-evidence-takeaway" data-takeaway>
                <strong>{copy(['这说明什么', 'What this shows'])}</strong>
                {copy([
                  '小程序承担初筛，工作人员用结果做当面解释和就诊指引。可读的报告在这里不是流程的终点，而是把长者和后续服务接起来的工具。',
                  'The Mini Program supported initial screening and the handoff of results. Staff used the results to explain what they meant and guide next steps. The report was a tool for connecting people to follow-up, not the end of the process.',
                ])}
              </p>
              <a className="hearing-source" href={sources[2][0]} target="_blank" rel="noreferrer">
                {copy(sources[2][1])} ↗
              </a>
            </TiltCard>
          </div>
          <section
            className="hearing-reflection"
            id="hearing-method"
            aria-labelledby="hearing-method-title"
          >
            <p className="hearing-kicker">
              {copy(['设计复盘 / 从应用结果提炼原则', 'Reflection / principles from real use'])}
            </p>
            <h3 id="hearing-method-title">
              {copy([
                '从一个人完成筛查，到一家人理解听损',
                'From individual screening to shared understanding at home',
              ])}
            </h3>
            <div className="hearing-reflection-notes">
              <div className="hearing-method-limit" data-hearing-outcome>
                <h4>
                  {copy(['现场反馈印证了什么？', 'What did feedback from the community show?'])}
                </h4>
                <p>
                  {copy([
                    '当初我的判断是：长者不该一边专注听声音，一边费力理解界面；测完还应该能知道结果意味着什么。西丽的一对一筛查把这条链跑通了：长者在协助下完成测听，现场人员用结果解释和指引后续，不少参与者反馈对自己的听力状况更清楚了。',
                    'My initial assumption was that older adults should be able to focus on listening rather than deciphering the interface, and finish with an understanding of what the result means. The Xili sessions put that journey into practice: participants completed the screening with help, staff discussed results and guided follow-up, and many participants reported a clearer understanding of their hearing.',
                  ])}
                </p>
                <p>
                  {copy([
                    '反馈让我更确定报告需要先给通俗结论和下一步。公开记录描述的是有工作人员协助的筛查，独立使用和家庭沟通的变化没有在这次活动中测量。',
                    'That feedback supported leading with a plain-language conclusion and a next step. The public record describes assisted screening. Independent use and changes in communication at home were outside what the event measured.',
                  ])}
                </p>
              </div>
              <section className="hearing-method-limit" aria-labelledby="hearing-family-reflection">
                <h4 id="hearing-family-reflection">
                  {copy([
                    '一起听，才有具体的体验可以讨论',
                    'Shared listening gives families a starting point',
                  ])}
                </h4>
                <p>
                  {copy([
                    '和长者接触时，我感受到有些人听不清，也未必愿意把自己归为「老人」，更不愿把一次测试当成对年龄的定义。家属则很难从「听力下降」四个字体会长者在日常交流中有多费力。这让我更重视用亲和的画面开启筛查，用明确的图文和可核对的选项把判断交还给长者。',
                    'In conversations with older adults, I met people who struggled to hear but did not identify as old or want a test to define them by their age. Relatives, meanwhile, could struggle to imagine the effort everyday conversations took. That made it more important to invite people in with approachable visuals and leave decisions in their hands through clear prompts and answers they could review.',
                  ])}
                </p>
                <p>
                  {copy([
                    '听觉模拟给了两边一个可以一起听、一起讨论的例子。对我来说，这是项目从个人筛查走向家庭理解的一步：长者可以说出具体哪里听得费力，家属也有了理解和回应的起点。',
                    'The simulator gives both sides an example they can listen to and discuss together. For me, that extended the project from individual screening to shared understanding: older adults can describe when listening is difficult, and relatives have a starting point for understanding and responding.',
                  ])}
                </p>
              </section>
            </div>
            {hearingPrincipleGroups.map(({ id, title, points }) => (
              <section className="hearing-principle-group" key={id} aria-labelledby={id}>
                <h4 id={id}>{copy(title)}</h4>
                <ol className="hearing-method-grid">
                  {points.map(([label, explanation], index) => (
                    <TiltCard as="li" className="case-detail-card" key={label[1]}>
                      <span className="hearing-method-number">0{index + 1}</span>
                      <h5>{copy(label)}</h5>
                      <p>{copy(explanation)}</p>
                    </TiltCard>
                  ))}
                </ol>
              </section>
            ))}
            <p className="hearing-note">
              {copy([
                '案例素材：2022 年 AI 测听设计提案、首页访谈、Figma 界面总览与志愿者手册。设计检查参考 WCAG 2.1：普通文本对比度至少 4.5:1，相关操作不能只靠颜色传达状态。它是设计参照，不代表产品已做合规认证。',
                'Case material: the 2022 hearing-test proposal, home-screen interviews, the Figma interface overview and the volunteer guide. WCAG 2.1 informed checks such as 4.5:1 minimum contrast for normal text and not relying on color alone. This was a design reference, not a compliance certification.',
              ])}{' '}
              <a href={sources[0][0]} target="_blank" rel="noreferrer">
                {copy(sources[0][1])} ↗
              </a>{' '}
              <a href="https://www.w3.org/WAI/older-users/" target="_blank" rel="noreferrer">
                {copy(['W3C · 长者与网页无障碍', 'W3C · Older users and web accessibility'])} ↗
              </a>
            </p>
          </section>
        </Chapter>
      </article>
    </ProjectDetailShell>
  );
}
