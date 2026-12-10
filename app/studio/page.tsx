'use client';

import type { CSSProperties } from 'react';
import styles from './studio.module.css';
import { languageQuery, useLanguage, useLanguageHref } from '../use-language';
import { useContentEntrance } from '../motion/use-content-entrance';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const cases = [
  {
    name: ['云迹', 'Yunji'],
    subtitle: [
      '让分散的知识，成为团队共同的工作现场。',
      'A shared workspace for scattered knowledge.',
    ],
    type: ['腾讯 · 企业知识与协作', 'Tencent · Enterprise knowledge and collaboration'],
    year: '2023—2026',
    copy: [
      '从内部实验到可用产品，独立负责早期设计。围绕复杂组织的信息结构、文档创作与协作，建立产品体验和设计基础，后续持续迭代至乐享 2.0。',
      'I led the early design from internal experiment to usable product, shaping information architecture and document collaboration for complex organizations. Later iterations continued through Lexiang 2.0.',
    ],
    kind: 'knowledge',
    tags: [
      ['产品孵化', 'Product incubation'],
      ['知识管理', 'Knowledge management'],
      ['设计系统', 'Design system'],
    ],
  },
  {
    name: ['知乎', 'Zhihu'],
    subtitle: [
      '连接内容价值与持续使用的理由。',
      'Connect valuable content with reasons to keep coming back.',
    ],
    type: ['会员、教育与内容体验', 'Membership, education and content experience'],
    year: '2016—2023',
    copy: [
      '跨越内容消费、付费会员与创作者工具，在持续演进的平台里，连接用户体验、业务目标与团队协作。',
      'I connected user experience, business goals and team collaboration across content consumption, paid membership and creator tools.',
    ],
    kind: 'content',
    tags: [
      ['消费产品', 'Consumer products'],
      ['会员体验', 'Membership experience'],
      ['设计管理', 'Design management'],
    ],
  },
  {
    name: ['独立设计', 'Independent design'],
    subtitle: ['走进不同的场景，把问题重新看清。', 'See the problem afresh in each setting.'],
    type: ['委托项目与探索', 'Client work and explorations'],
    year: ['精选整理中', 'Selected work in preparation'],
    copy: [
      '从听障沟通到碳账户，探索不同人群、使用情境与服务之间的关系。完整案例正在整理。',
      'From accessible communication to carbon accounts, I explored how people use services in different settings. The full cases are in preparation.',
    ],
    kind: 'independent',
    tags: [
      ['无障碍', 'Accessibility'],
      ['服务体验', 'Service experience'],
      ['产品设计', 'Product design'],
    ],
  },
];

function Artwork({ kind, zh }: { kind: string; zh: boolean }) {
  const t = (cn: string, en: string) => (zh ? cn : en);
  if (kind === 'knowledge')
    return (
      <div className={styles.knowledge} aria-hidden="true">
        <div className={styles.sidebar}>
          <b>{t('云迹', 'Yunji')}</b>
          <span>{t('工作空间', 'Workspace')}</span>
          <i>{t('产品与设计', 'Product & design')}</i>
          <span>{t('团队知识库', 'Team hub')}</span>
          <span>{t('项目资料', 'Project files')}</span>
          <span>{t('共享文档', 'Shared docs')}</span>
          <small>{t('让知识在团队中流动', 'Share what your team knows')}</small>
        </div>
        <div className={styles.document}>
          <div className={styles.docMeta}>
            {t('产品与设计 / 知识库', 'Product & design / Knowledge base')}
          </div>
          <h3>
            {t('好想法，需要一个', 'Good ideas need')}
            <br />
            {t('共同生长的地方。', 'a place to grow.')}
          </h3>
          <p>{t('连接信息、文档与每一位协作者。', 'Connect information, documents and people.')}</p>
          <div className={styles.docTiles}>
            <div>
              <b>{t('团队空间', 'Team space')}</b>
              <span>{t('为复杂组织建立清晰边界', 'Give complex teams clear boundaries')}</span>
            </div>
            <div>
              <b>{t('知识库', 'Knowledge base')}</b>
              <span>
                {t('把分散的资料变成共享积累', 'Turn scattered files into shared knowledge')}
              </span>
            </div>
          </div>
          <div className={styles.docLines}>
            <i />
            <i />
            <i />
          </div>
          <div className={styles.people} data-studio-people>
            <i>山</i>
            <i>林</i>
            <i>陈</i>
            <span>{t('一起，让知识产生新的价值', 'Build knowledge together')}</span>
          </div>
        </div>
      </div>
    );
  if (kind === 'content')
    return (
      <div className={styles.contentArt} aria-hidden="true">
        <div className={styles.zhihuMark}>知</div>
        <div className={styles.storyCard}>
          <span>{t('每一次好奇，都值得被认真对待', 'Every question deserves attention')}</span>
          <h3>
            {t('从一个问题，', 'It starts with a question.')}
            <br />
            {t('走向更大的世界。', 'See where it takes you.')}
          </h3>
          <div className={styles.storyTopics}>
            <span>{t('发现', 'Discover')}</span>
            <span>{t('阅读', 'Read')}</span>
            <span>{t('理解', 'Understand')}</span>
          </div>
          <div className={styles.storyBars}>
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className={styles.floatingNote}>
          {t('好的内容', 'Good content')}
          <br />
          <b>{t('也需要好的体验。', 'deserves a good experience.')}</b>
        </div>
      </div>
    );
  return (
    <div className={styles.independentArt} aria-hidden="true">
      <div className={styles.bubble}>
        {t('听见，不止一种方式。', 'There’s more than one way to listen.')}
      </div>
      <div className={styles.bubble}>
        {t('理解，始于靠近。', 'Understanding starts with getting closer.')}
      </div>
      <div className={styles.signal}>
        {[18, 35, 58, 82, 52, 32, 64, 90, 62, 38, 20].map((h, i) => (
          <i key={i} style={{ height: h } as CSSProperties} />
        ))}
      </div>
      <span>{t('设计，让不同的世界彼此连接。', 'Design connects different worlds.')}</span>
    </div>
  );
}

export default function StudioPage() {
  const lang = useLanguage();
  const content = useContentEntrance('studio');
  const zh = lang === 'zh';
  const t = (cn: string, en: string) => (zh ? cn : en);
  const languageHref = useLanguageHref(zh ? 'en' : 'zh', `${basePath}/studio/`);
  return (
    <main ref={content} className={styles.page} lang={zh ? 'zh-CN' : 'en'}>
      <a href="#projects" className={styles.skip}>
        {t('跳到项目', 'Skip to projects')}
      </a>
      <header className={styles.header}>
        <a className={styles.wordmark} href="#top">
          {t('山药', 'Shanyao')}
          <span>Shanyao Gao</span>
        </a>
        <nav aria-label={t('主导航', 'Primary navigation')}>
          <a href="#projects">{t('项目', 'Projects')}</a>
          <a href="#about">{t('关于', 'About')}</a>
          <a href={`${basePath}/resume/${languageQuery(lang)}`}>{t('简历', 'Resume')}</a>
          <a
            className={styles.languageSwitch}
            href={languageHref}
            aria-label={t('Switch to English', '切换到中文')}
          >
            <span lang={zh ? 'en' : 'zh-CN'}>{t('EN', '中文')}</span>
          </a>
        </nav>
        <a className={styles.contactLink} href="mailto:nealgao@163.com">
          {t('聊聊你的项目', 'Tell me about your project')}
          <span className={styles.status} />
        </a>
      </header>
      <section className={styles.hero} id="top">
        <div className={styles.heroIntro}>
          <span className={styles.role}>{t('独立产品设计师', 'Independent product designer')}</span>
          <h1>
            {t('把复杂留给思考，', 'I work through complexity')}
            <br />
            {t('把清晰交给用户。', 'so users get clarity.')}
          </h1>
          <p>
            {t(
              '我是山药。在腾讯、知乎、魅族与百度的 13 年设计实践中，',
              'I’m Shanyao. Over 13 years of design at Tencent, Zhihu, Meizu and Baidu,',
            )}
            <br className={styles.desktopBreak} />
            {t(
              '我一直在做同一件事：让复杂的产品，变得清晰而有用。',
              'I’ve focused on making complex products clear and useful.',
            )}
          </p>
          <div className={styles.heroActions}>
            <a href="#projects" className={styles.primary}>
              {t('看精选项目', 'See selected work')}
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M10 3v13m-5-5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
            <a href={`${basePath}/resume/${languageQuery(lang)}`}>
              {t('了解我的经历', 'See my experience')}
            </a>
          </div>
        </div>
        <div className={styles.heroPortrait} data-case-block>
          <img
            src={`${basePath}/profile/shanyao-rome-640.webp`}
            srcSet={`${basePath}/profile/shanyao-rome-640.webp 640w, ${basePath}/profile/shanyao-rome-768.webp 768w, ${basePath}/profile/shanyao-rome-1120.webp 1120w`}
            sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 1360px) 42vw, 540px"
            alt={t('山药在罗马斗兽场前的照片', 'Shanyao in front of the Colosseum in Rome')}
            width="1120"
            height="1493"
            fetchPriority="high"
          />
          <div className={styles.portraitCaption}>
            <span>
              {t(
                '设计产品，也保持对世界的好奇。',
                'I design products and stay curious about the world.',
              )}
            </span>
            <span>{t('山药 / Shanyao', 'Shanyao Gao')}</span>
          </div>
        </div>
        <div className={styles.companies}>
          <span>{t('曾一起工作的团队', 'Teams I’ve worked with')}</span>
          <div>{t('腾讯', 'Tencent')}</div>
          <div>{t('知乎', 'Zhihu')}</div>
          <div>{t('魅族', 'Meizu')}</div>
          <div>{t('百度', 'Baidu')}</div>
        </div>
      </section>
      <section className={styles.projects} id="projects">
        <div className={styles.sectionHeading}>
          <h2>{t('精选项目', 'Selected work')}</h2>
          <p>
            {t(
              '不同的场景，同样关注问题的本质。',
              'Different settings, the same focus on the problem.',
            )}
          </p>
        </div>
        {cases.map((project, i) => (
          <article key={project.kind} className={styles.case} id={`case-${i}`}>
            <div className={styles.caseArt} data-case-block>
              <Artwork kind={project.kind} zh={zh} />
              <span className={styles.artCaption}>
                {t(
                  '设计叙事示意 · 完整项目素材整理中',
                  'Case illustration · Full materials in preparation',
                )}
              </span>
            </div>
            <div className={styles.caseInfo}>
              <div className={styles.caseMeta}>
                <span>{t(project.type[0], project.type[1])}</span>
                <span>
                  {typeof project.year === 'string'
                    ? project.year
                    : t(project.year[0], project.year[1])}
                </span>
              </div>
              <h3>{t(project.name[0], project.name[1])}</h3>
              <h4>{t(project.subtitle[0], project.subtitle[1])}</h4>
              <p>{t(project.copy[0], project.copy[1])}</p>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span key={tag[0]}>{t(tag[0], tag[1])}</span>
                ))}
              </div>
              <a
                href={`mailto:nealgao@163.com?subject=${encodeURIComponent(t(`想了解「${project.name[0]}」项目`, `Project inquiry: ${project.name[1]}`))}`}
                className={styles.caseLink}
              >
                {t('聊聊这个项目', 'Talk about this project')}
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </a>
            </div>
          </article>
        ))}
      </section>
      <section className={styles.about} id="about">
        <div>
          <span className={styles.role}>{t('关于我的工作方式', 'How I work')}</span>
          <h2>
            {t('不仅把界面做好，', 'I design the interface')}
            <br />
            {t('也把事情想清楚。', 'and clarify the problem behind it.')}
          </h2>
          <a className={styles.caseLink} href={`${basePath}/resume/${languageQuery(lang)}`}>
            {t('查看完整简历', 'View my full resume')}
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>
        </div>
        <div className={styles.principles}>
          <div>
            <h3>{t('先理解，再设计', 'Understand before designing')}</h3>
            <p>
              {t(
                '从用户的真实任务与业务约束出发，让每一个界面决定都有来由。',
                'I start with real user tasks and business constraints so every interface decision has a reason.',
              )}
            </p>
          </div>
          <div>
            <h3>{t('从结构到细节', 'From structure to detail')}</h3>
            <p>
              {t(
                '在复杂的信息架构和具体的交互之间来回推敲，让产品保持一致、易懂。',
                'I work between information architecture and interaction detail to keep products coherent and understandable.',
              )}
            </p>
          </div>
          <div>
            <h3>{t('一起把产品做出来', 'Build the product together')}</h3>
            <p>
              {t(
                '与产品、研发和业务紧密协作，关注方案如何落地，也关注上线之后的体验。',
                'I work closely with product, engineering and business teams, from implementation through the experience after launch.',
              )}
            </p>
          </div>
        </div>
      </section>
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <img src={`${basePath}/profile/shanyao-rome-avatar.webp`} alt="" width="64" height="64" />
          <div>
            <h2>
              {t('下一个好产品，', 'The next good product')}
              <br />
              {t('从一次对话开始。', 'starts with a conversation.')}
            </h2>
            <p>
              {t(
                'Let’s work together to make great things.',
                'Let’s work together to build something useful.',
              )}
            </p>
          </div>
          <a href="mailto:nealgao@163.com" className={styles.footerButton}>
            {t('聊聊合作', 'Discuss working together')}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>
        </div>
        <div className={styles.footerBottom}>
          <a href="mailto:nealgao@163.com">nealgao@163.com</a>
          <a href="tel:+8615319925652">+86 153 1992 5652</a>
          <span>© 2026 Shanyao Gao</span>
          <a href="#top">{t('回到顶部', 'Back to top')}</a>
        </div>
      </footer>
    </main>
  );
}
