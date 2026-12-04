'use client';

import { useLanguage } from '../use-language';
import { SiteHeader } from '../site-header';
import { SiteFooter } from '../site-footer';
import { ProjectBack, ProjectMeta } from './project-chrome';
import { HearingCover } from './hearing-cover';
import { HearingConceptScreen, HearingScreen } from './hearing-visuals';
import {
  screeningSteps,
  hearingFacts,
  hearingPrincipleGroups,
  hearingSections,
  homeStudies,
  reportLayers,
  researchCriteria,
  type LocalCopy,
} from './hearing-content';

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
    <main
      id="top"
      className="project-detail-page yunji-case hearing-case"
      lang={zh ? 'zh-CN' : 'en'}
    >
      <SiteHeader
        active="work"
        lang={lang}
        languagePath="/projects/hearing-health/"
        caseNavigation={navigation}
      />
      <div className="yunji-ambient hearing-ambient" aria-hidden="true" />
      <header className="yunji-hero yunji-width hearing-hero">
        <ProjectBack href={`../../work/?lang=${lang}`} className="yunji-back" zh={zh} />
        <ProjectMeta company="Tencent SSV" period="2022" />
        <h1>{copy(['银发听力健康', 'Hearing care for older adults'])}</h1>
        <p className="launch-subtitle">
          {copy([
            '为长者设计的微信听力筛查体验',
            'A WeChat hearing-screening experience designed for older adults',
          ])}
        </p>
        <div className="yunji-intro">
          <p>
            {copy([
              '测听已经需要集中注意力，界面不该再让人猜入口、记步骤或自己解读专业图表。我的设计工作是把这些判断拆开：先找到合适的测试，测听时专注于声音，测完能理解结果和下一步。',
              'Listening takes concentration. The interface should not add guesswork about where to start, what to remember or how to read a chart. My design work separated those decisions: find the right test, focus on listening, then understand the result and what comes next.',
            ])}
          </p>
        </div>
        <dl className="yunji-facts">
          {hearingFacts.map(([label, value]) => (
            <div key={label[1]}>
              <dt>{copy(label)}</dt>
              <dd>{copy(value)}</dd>
            </div>
          ))}
        </dl>
      </header>
      <figure className="yunji-width hearing-hero-figure">
        <HearingCover zh={zh} />
        <figcaption>
          {copy([
            '小程序首页与测听原稿。保留真实界面；案例讲解和图注随语言切换。',
            'Original Chinese-language home and listening screens. Case-study commentary and captions follow the selected language.',
          ])}
        </figcaption>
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
            '看得见入口，也要认得出功能。',
            'Seeing a control isn’t the same as knowing what it does.',
          ]}
          intro={[
            '前期从辨读、理解和点击三类障碍出发，把适老化规范转成具体检查项。2022 年 8 月，4 名 57–62 岁受访者线上看了 6 套首页，反馈集中在图标能否辨认、图文是否对应、入口是否明确。没有一版得到一致偏好。',
            'Early research turned three barriers—reading, understanding and tapping—into concrete checks. In August 2022, four participants aged 57–62 compared six home screens remotely. Feedback centered on recognizable icons, how well visuals matched labels and how easy it was to find the test. No single concept was preferred by everyone.',
          ]}
        >
          <ul className="hearing-principles">
            {researchCriteria.map(([label, text]) => (
              <li key={label[1]}>
                <h3>{copy(label)}</h3>
                <p>{copy(text)}</p>
              </li>
            ))}
          </ul>
          <div className="hearing-panel">
            <h3>{copy(['六套首页，留下哪些线索？', 'What did the six home concepts tell us?'])}</h3>
            <ol className="hearing-concepts">
              {homeStudies.map(([label, finding], i) => (
                <li key={label[1]}>
                  <HearingConceptScreen index={i} label={label} copy={copy} />
                  <span>0{i + 1}</span>
                  <h4>{copy(label)}</h4>
                  <p>{copy(finding)}</p>
                </li>
              ))}
            </ol>
            <p className="hearing-note">
              {copy([
                '保留六套真实首页，方便对照图标、色彩与入口的差异。图中是当时的中文产品界面，访谈结论在图下。',
                'The original Chinese-language concepts show differences in icons, color and entry points. Interview takeaways appear below the screens.',
              ])}
            </p>
            <p className="hearing-note">
              {copy([
                '这轮是定性访谈，仅用于发现首页理解问题；不能说明哪版测听完成率高，也不是适老化合规评测。',
                'These qualitative interviews helped identify comprehension issues on the home screen. They did not compare completion rates or validate accessibility compliance.',
              ])}
            </p>
          </div>
          <div className="hearing-split">
            <div>
              <p className="hearing-kicker">{copy(['设计判断 01', 'Design decision 01'])}</p>
              <h3>
                {copy([
                  '用图形吸引注意，用文字说明区别',
                  'Use visuals to draw attention and words to clarify differences',
                ])}
              </h3>
              <p>
                {copy([
                  '首页按评估、科普和训练分组。图标负责扫读，简短用途说明区分「听觉敏感度」和「言语识别度」，按钮写清具体动作。与其只选一种画风，先让长者知道哪个入口适合眼下的任务。',
                  'The home screen groups assessment, learning and training. Icons help people scan, short descriptions distinguish auditory sensitivity from speech recognition, and buttons name the action. Getting people to the right task mattered more than picking a favorite visual style.',
                ])}
              </p>
            </div>
            <HearingScreen screen="home" framing="home" copy={copy} />
          </div>
        </Chapter>
        <Chapter
          index={1}
          copy={copy}
          title={['测听时，把注意力还给声音。', 'During the test, leave attention for listening.']}
          intro={[
            '一页说明可以少点几次，但第一次使用的人要边听边回想规则。把理解任务、调整音量和实际作答拆开，多几次点击，换来每一步更明确。',
            'One page of instructions takes fewer taps, but first-time users must remember those rules while listening. Separating the introduction, volume setup and response adds a few taps and gives each screen one clear task.',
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
          <div className="hearing-split hearing-split-reverse">
            <div>
              <p className="hearing-kicker">{copy(['设计判断 02', 'Design decision 02'])}</p>
              <h3>
                {copy([
                  '生肖可以辅助辨认，作答必须能核对',
                  'Use illustrations as cues, not as the answer',
                ])}
              </h3>
              <p>
                {copy([
                  '言语识别测的是听到的词和顺序，不是认图。题面保留生肖名称，插画退为辅助；已选词按序留在顶部。「没听清」是独立动作，不要求用户用猜测完成。',
                  'Speech recognition tests the words heard and their sequence, not image recognition. Keep the zodiac names as text and illustrations secondary, show selected words in order, and provide an explicit “I couldn’t hear clearly” action.',
                ])}
              </p>
            </div>
            <HearingScreen screen="speech" copy={copy} />
          </div>
        </Chapter>
        <Chapter
          index={2}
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
              <p className="hearing-kicker">{copy(['设计判断 03', 'Design decision 03'])}</p>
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
              <p className="hearing-kicker">{copy(['报告之后', 'Beyond the report'])}</p>
              <h3>
                {copy([
                  '让家属先从熟悉的场景理解听损',
                  'Give families a familiar way into the topic',
                ])}
              </h3>
              <p>
                {copy([
                  '听损模拟室用买菜、做饭等日常情境解释抽象分级。把「生活场景」与「受损级别」做成两组选项，家属可以一次只改变一个条件。',
                  'The simulator grounds abstract levels in recognizable situations, such as shopping or cooking. Separating the setting from the level of hearing loss lets families change one variable at a time.',
                ])}
              </p>
            </div>
            <HearingScreen screen="simulator" copy={copy} />
          </div>
        </Chapter>
        <Chapter
          index={3}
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
            <section>
              <span>80,000+</span>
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
            </section>
            <section>
              <span>2024.03</span>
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
            </section>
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
                '从完成筛查，到理解自己的听力状况',
                'From completing a screening to understanding your hearing',
              ])}
            </h3>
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
                  '这印证了我在报告设计上的取舍：专业数据要保留，但先给通俗结论和明确的下一步，结果才能成为一次有效沟通。这也是我从项目中提炼出两组设计原则的出发点。',
                  'That experience supported the decision behind the results screen: keep the technical data, but lead with a plain-language conclusion and a clear next step so the result can support a conversation. This is the starting point for the two sets of principles below.',
                ])}
              </p>
            </div>
            {hearingPrincipleGroups.map(({ id, title, points }) => (
              <section className="hearing-principle-group" key={id} aria-labelledby={id}>
                <h4 id={id}>{copy(title)}</h4>
                <ol className="hearing-method-grid">
                  {points.map(([label, explanation], index) => (
                    <li key={label[1]}>
                      <span className="hearing-method-number">0{index + 1}</span>
                      <h5>{copy(label)}</h5>
                      <p>{copy(explanation)}</p>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
            <p className="hearing-note">
              {copy([
                '案例素材：2022 年 AI 测听设计提案、首页访谈与产品工作稿、志愿者手册。设计检查参考 WCAG 2.1：普通文本对比度至少 4.5:1，相关操作不能只靠颜色传达状态。它是设计参照，不代表产品已做合规认证。',
                'Case material: the 2022 hearing-test proposal, home interviews, product design files and volunteer guides. WCAG 2.1 informed checks such as 4.5:1 minimum contrast for normal text and not relying on color alone. This was a design reference, not a compliance certification.',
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
      <SiteFooter lang={lang} />
    </main>
  );
}
