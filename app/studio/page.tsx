import type { CSSProperties } from 'react';
import styles from './studio.module.css';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const cases = [
  {
    name: '云迹',
    subtitle: '让分散的知识，成为团队共同的工作现场。',
    type: '腾讯 · 企业知识与协作',
    year: '2023—2024',
    copy: '从内部实验到可用产品，独立负责早期设计。围绕复杂组织的信息结构、文档创作与协作，建立产品体验和设计基础。',
    kind: 'knowledge',
    tags: ['产品孵化', '知识管理', '设计系统'],
  },
  {
    name: '知乎',
    subtitle: '连接内容价值与持续使用的理由。',
    type: '会员、教育与内容体验',
    year: '2016—2023',
    copy: '跨越内容消费、付费会员与创作者工具，在持续演进的平台里，连接用户体验、业务目标与团队协作。',
    kind: 'content',
    tags: ['消费产品', '会员体验', '设计管理'],
  },
  {
    name: '独立设计',
    subtitle: '走进不同的场景，把问题重新看清。',
    type: '委托项目与探索',
    year: '精选整理中',
    copy: '从听障沟通到碳账户，探索不同人群、使用情境与服务之间的关系。完整案例正在整理。',
    kind: 'independent',
    tags: ['无障碍', '服务体验', '产品设计'],
  },
];

function Artwork({ kind }: { kind: string }) {
  if (kind === 'knowledge')
    return (
      <div className={styles.knowledge} aria-hidden="true">
        <div className={styles.sidebar}>
          <b>云迹</b>
          <span>工作空间</span>
          <i>产品与设计</i>
          <span>团队知识库</span>
          <span>项目资料</span>
          <span>共享文档</span>
          <small>让知识在团队中流动</small>
        </div>
        <div className={styles.document}>
          <div className={styles.docMeta}>产品与设计 / 知识库</div>
          <h3>
            好想法，需要一个
            <br />
            共同生长的地方。
          </h3>
          <p>连接信息、文档与每一位协作者。</p>
          <div className={styles.docTiles}>
            <div>
              <b>团队空间</b>
              <span>为复杂组织建立清晰边界</span>
            </div>
            <div>
              <b>知识库</b>
              <span>把分散的资料变成共享积累</span>
            </div>
          </div>
          <div className={styles.docLines}>
            <i />
            <i />
            <i />
          </div>
          <div className={styles.people}>
            <i>山</i>
            <i>林</i>
            <i>陈</i>
            <span>一起，让知识产生新的价值</span>
          </div>
        </div>
      </div>
    );
  if (kind === 'content')
    return (
      <div className={styles.contentArt} aria-hidden="true">
        <div className={styles.zhihuMark}>知</div>
        <div className={styles.storyCard}>
          <span>每一次好奇，都值得被认真对待</span>
          <h3>
            从一个问题，
            <br />
            走向更大的世界。
          </h3>
          <div className={styles.storyTopics}>
            <span>发现</span>
            <span>阅读</span>
            <span>理解</span>
          </div>
          <div className={styles.storyBars}>
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className={styles.floatingNote}>
          好的内容
          <br />
          <b>也需要好的体验。</b>
        </div>
      </div>
    );
  return (
    <div className={styles.independentArt} aria-hidden="true">
      <div className={styles.bubble}>听见，不止一种方式。</div>
      <div className={styles.bubble}>理解，始于靠近。</div>
      <div className={styles.signal}>
        {[18, 35, 58, 82, 52, 32, 64, 90, 62, 38, 20].map((h, i) => (
          <i key={i} style={{ height: h } as CSSProperties} />
        ))}
      </div>
      <span>设计，让不同的世界彼此连接。</span>
    </div>
  );
}

export default function StudioPage() {
  return (
    <main className={styles.page} lang="zh-CN">
      <a href="#projects" className={styles.skip}>
        跳到项目
      </a>
      <header className={styles.header}>
        <a className={styles.wordmark} href="#top">
          山药<span>Shanyao Gao</span>
        </a>
        <nav aria-label="主导航">
          <a href="#projects">项目</a>
          <a href="#about">关于</a>
          <a href={`${basePath}/resume/?lang=zh`}>简历</a>
        </nav>
        <a className={styles.contactLink} href="mailto:nealgao@163.com">
          聊聊你的项目
          <span className={styles.status} />
        </a>
      </header>
      <section className={styles.hero} id="top">
        <div className={styles.heroIntro}>
          <span className={styles.role}>独立产品设计师</span>
          <h1>
            把复杂留给思考，
            <br />
            把清晰交给用户。
          </h1>
          <p>
            我是山药。在腾讯、知乎、魅族与百度的 13 年设计实践中，
            <br className={styles.desktopBreak} />
            我一直在做同一件事：让复杂的产品，变得清晰而有用。
          </p>
          <div className={styles.heroActions}>
            <a href="#projects" className={styles.primary}>
              看精选项目
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M10 3v13m-5-5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
            <a href={`${basePath}/resume/?lang=zh`}>了解我的经历</a>
          </div>
        </div>
        <div className={styles.heroPortrait}>
          <img
            src={`${basePath}/profile/shanyao-portrait-optimized.jpg`}
            alt="山药在山林公路前的照片"
            width="1620"
            height="1080"
            fetchPriority="high"
          />
          <div className={styles.portraitCaption}>
            <span>设计产品，也保持对世界的好奇。</span>
            <span>山药 / Shanyao</span>
          </div>
        </div>
        <div className={styles.companies}>
          <span>曾一起工作的团队</span>
          <div>腾讯</div>
          <div>知乎</div>
          <div>魅族</div>
          <div>百度</div>
        </div>
      </section>
      <section className={styles.projects} id="projects">
        <div className={styles.sectionHeading}>
          <h2>精选项目</h2>
          <p>不同的场景，同样关注问题的本质。</p>
        </div>
        {cases.map((project, i) => (
          <article key={project.name} className={styles.case} id={`case-${i}`}>
            <div className={styles.caseArt}>
              <Artwork kind={project.kind} />
              <span className={styles.artCaption}>设计叙事示意 · 完整项目素材整理中</span>
            </div>
            <div className={styles.caseInfo}>
              <div className={styles.caseMeta}>
                <span>{project.type}</span>
                <span>{project.year}</span>
              </div>
              <h3>{project.name}</h3>
              <h4>{project.subtitle}</h4>
              <p>{project.copy}</p>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                href={`mailto:nealgao@163.com?subject=${encodeURIComponent('想了解' + project.name + '项目')}`}
                className={styles.caseLink}
              >
                聊聊这个项目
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
          <span className={styles.role}>关于我的工作方式</span>
          <h2>
            不仅把界面做好，
            <br />
            也把事情想清楚。
          </h2>
          <a className={styles.caseLink} href={`${basePath}/resume/?lang=zh`}>
            查看完整简历
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>
        </div>
        <div className={styles.principles}>
          <div>
            <h3>先理解，再设计</h3>
            <p>从用户的真实任务与业务约束出发，让每一个界面决定都有来由。</p>
          </div>
          <div>
            <h3>从结构到细节</h3>
            <p>在复杂的信息架构和具体的交互之间来回推敲，让产品保持一致、易懂。</p>
          </div>
          <div>
            <h3>一起把产品做出来</h3>
            <p>与产品、研发和业务紧密协作，关注方案如何落地，也关注上线之后的体验。</p>
          </div>
        </div>
      </section>
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <img
            src={`${basePath}/profile/shanyao-avatar-optimized.svg`}
            alt=""
            width="64"
            height="64"
          />
          <div>
            <h2>
              下一个好产品，
              <br />
              从一次对话开始。
            </h2>
            <p>Let’s work together to make great things.</p>
          </div>
          <a href="mailto:nealgao@163.com" className={styles.footerButton}>
            聊聊合作
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>
        </div>
        <div className={styles.footerBottom}>
          <a href="mailto:nealgao@163.com">nealgao@163.com</a>
          <a href="tel:+8615319925652">+86 153 1992 5652</a>
          <span>© 2026 Shanyao Gao</span>
          <a href="#top">回到顶部</a>
        </div>
      </footer>
    </main>
  );
}
