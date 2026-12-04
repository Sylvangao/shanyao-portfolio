'use client';

import { useLanguage } from '../use-language';
import { SiteHeader } from '../site-header';
import { SiteFooter } from '../site-footer';
import { ProjectBack, ProjectMeta } from './project-chrome';
import { HearingCover } from './hearing-cover';
import {
  hearingAssets,
  hearingFacts,
  hearingSections,
  homeStudies,
  reportLayers,
  researchCriteria,
  type LocalCopy,
} from './hearing-content';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const assetRoot = `${base}/projects/hearing-health`;
const navigation = { triggerId: 'hearing-index', links: hearingSections };
type Copy = (value: LocalCopy) => string;

function Shot({
  asset,
  copy,
  crop,
}: {
  asset: (typeof hearingAssets)[keyof typeof hearingAssets];
  copy: Copy;
  crop?: string;
}) {
  const src = `${assetRoot}/${asset.file}`;
  return (
    <figure className="hearing-shot">
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        data-crop={crop}
        aria-label={copy(['打开完整设计图：', 'Open full design image: ']) + copy(asset.caption)}
      >
        <img
          src={src}
          width={asset.width}
          height={asset.height}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </a>
      <figcaption>{copy(asset.caption)}</figcaption>
    </figure>
  );
}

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
        <HearingCover zh={zh} basePath={base} />
        <figcaption>
          {copy([
            '原始产品设计稿：小程序首页与测听界面。项目文字为本页实时排版。',
            'Original design screens: Mini Program home and hearing test. The case title is live web text.',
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
                  <img
                    src={`${assetRoot}/home-${i + 1}.webp`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <span>0{i + 1}</span>
                  <h4>{copy(label)}</h4>
                  <p>{copy(finding)}</p>
                </li>
              ))}
            </ol>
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
            <Shot asset={hearingAssets.home} copy={copy} crop="home" />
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
            {(
              [
                [['理解任务', 'Understand the task'], hearingAssets.intro],
                [['完成准备', 'Get ready'], hearingAssets.prepare],
                [['听声作答', 'Listen and respond'], hearingAssets.respond],
              ] as const
            ).map(([label, asset], i) => (
              <li key={asset.file}>
                <p className="hearing-kicker">0{i + 1}</p>
                <h3>{copy(label)}</h3>
                <Shot asset={asset} copy={copy} />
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
            <Shot asset={hearingAssets.speech} copy={copy} />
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
            <Shot asset={hearingAssets.report} copy={copy} crop="report" />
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
            <Shot asset={hearingAssets.simulator} copy={copy} />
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
          <div className="hearing-evidence">
            <section>
              <span>2022.09</span>
              <h3>{copy(['微信小程序正式发布', 'WeChat Mini Program launched'])}</h3>
              <p>
                {copy([
                  '把听力筛查、听力科普和听损模拟接入同一产品。',
                  'Screening, hearing education and simulation were brought into one product.',
                ])}
              </p>
            </section>
            <section>
              <span>80,000+</span>
              <h3>{copy(['长者在 2023 年接受测试', 'Older adults tested in 2023'])}</h3>
              <p>
                {copy([
                  '腾讯 ESG 报告披露的是服务触达，不是改版前后的效果对比。',
                  'Tencent’s ESG report measures service reach, not the effect of a redesign.',
                ])}
              </p>
              <a href={sources[1][0]} target="_blank" rel="noreferrer">
                {copy(sources[1][1])} ↗
              </a>
            </section>
            <section>
              <span>2024.03</span>
              <h3>{copy(['西丽社区现场筛查', 'Community screening in Xili'])}</h3>
              <p>
                {copy([
                  '南方科技大学医院记录了近百位社区长者参与的公益筛查。',
                  'SUSTech Hospital documented free screening for nearly 100 older residents.',
                ])}
              </p>
              <a href={sources[2][0]} target="_blank" rel="noreferrer">
                {copy(sources[2][1])} ↗
              </a>
            </section>
          </div>
          <div className="hearing-reflection">
            <p className="hearing-kicker">{copy(['设计复盘', 'Reflection'])}</p>
            <h3>
              {copy([
                '从「看得见」继续验证到「能独立完成」',
                'Test beyond visibility: can people complete the task independently?',
              ])}
            </h3>
            <p>
              {copy([
                '下一轮应分开观察自助和协助场景：是否选对入口、卡在哪一步、何时求助，以及能否复述报告和下一步。访谈能揭示理解障碍，服务人数能说明覆盖范围；要判断设计有没有降低负担，还需要任务观察与前后对照。',
                'A follow-up should observe independent and assisted use separately: which entry people choose, where they stall, when they ask for help and whether they can explain the result and next action. Interviews uncover comprehension issues; usage counts show reach. Task observation and a comparison are needed to establish reduced burden.',
              ])}
            </p>
            <p className="hearing-note">
              {copy([
                '案例素材：2022 年 AI 测听设计提案、首页方案访谈报告、产品设计工作稿及志愿者手册。研究指标仅作设计参照。',
                'Case material: the 2022 AI hearing-test proposal, home-concept interview report, product design files and volunteer guides. Research criteria were design references only.',
              ])}{' '}
              <a href={sources[0][0]} target="_blank" rel="noreferrer">
                {copy(sources[0][1])} ↗
              </a>
            </p>
          </div>
        </Chapter>
      </article>
      <SiteFooter lang={lang} />
    </main>
  );
}
