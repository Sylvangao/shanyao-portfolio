'use client';

import { TiltCard } from '../components/tilt-card';
import { useEffect } from 'react';
import { languageQuery, useLanguage } from '../use-language';
import { whenFontsReady } from '../motion/runtime';
import { useWorkMotion } from '../motion/use-work-motion';
import { TextReveal } from '../text-reveal';
import { SiteHeader } from '../site-header';
import { FocusHeadline } from '../focus-headline';
import { ContactPopover } from '../contact-popover';
import { SiteFooter } from '../site-footer';
import { GlassSection } from '../glass-section';
import { projects } from '../project-data';
import { ProjectCard } from '../project-card';
import { ArchiveCover, ArchiveCoverBrand, isArchiveSlug, YanxuanHomeBrand, YanxuanHomeCover } from '../projects/archive/archive-cover';
import { HearingHomeBrand, HearingHomeCover } from '../projects/hearing/hearing-cover';
import { YunjiHomeBrand, YunjiHomeCover } from '../projects/yunji/yunji-home-cover';
import { LaunchProjectStack } from '../launch-project-stack';

const advantages = [
  {
    en: 'Ownership',
    zh: '亲自负责',
    enCopy: 'One senior designer from the first conversation to the final detail. No handoffs, no outsourcing—one accountable partner.',
    zhCopy: '从首次沟通到最后一个细节，始终由同一位资深设计师负责。不转手，不外包，对结果负责。',
  },
  {
    en: 'Experience',
    zh: '经验广度',
    enCopy: 'Consumer intuition meets enterprise depth. I move comfortably between growth products, complex systems, SaaS and AI.',
    zhCopy: '既理解消费产品的用户与增长，也熟悉复杂系统、SaaS 与 AI 产品的设计方法。',
  },
  {
    en: 'Clarity',
    zh: '化繁为简',
    enCopy: 'I structure ambiguity, expose the real problem and turn complex workflows into decisions your team can confidently build.',
    zhCopy: '梳理模糊信息，找到真正问题，再将复杂流程转化为团队能够落地的清晰决策。',
  },
];

const services = [
  {
    title: ['产品全链路体验设计', 'End-to-end product design'],
    copy: [
      '从零做新产品，或打磨已有产品的关键体验。',
      'Design a product from scratch or refine the experience that already exists.',
    ],
    cases: [
      ['yunji', '腾讯云迹', 'Tencent Yunji'],
      ['growth-experience', '知乎盐选会员', 'Zhihu Yanxuan Membership'],
      ['zhihu-7-8', '知乎 7.0 / 8.0 改版', 'Zhihu 7.0 and 8.0'],
    ],
  },
  {
    title: ['小程序体验设计', 'Mini program design'],
    copy: [
      '围绕具体使用场景，把小程序的关键流程做得更清楚、更易用。',
      'Make key mini program flows clearer and easier to use in real situations.',
    ],
    cases: [['hearing-health', '银发听力健康', 'Hearing care for older adults']],
  },
  {
    title: ['软硬件发布会设计', 'Software and hardware launches'],
    copy: [
      '把产品讲清楚，从发布会叙事到主视觉、演示页面与动效。',
      'Tell the product story through the launch narrative, key visuals, slides, and motion.',
    ],
    cases: [['robot-launch', '自变量机器人发布会', 'X Square Robot launch']],
  },
  {
    title: ['设计咨询', 'Design consulting'],
    copy: [
      '一起梳理产品点子、体验问题和接下来该做什么，也欢迎独立开发者来聊。',
      'Let’s talk through a product idea, an experience problem, or what to build next. Independent developers are welcome.',
    ],
    cases: [],
  },
] as const;

export default function WorkPage() {
  const lang = useLanguage();
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('theme') !== 'dark') return;
    document.documentElement.dataset.previewTheme = 'dark';
    return () => { delete document.documentElement.dataset.previewTheme; };
  }, []);
  useEffect(() => {
    let active = true;
    const reveal = () => {
      if (active) document.documentElement.classList.add('fonts-ready');
    };
    whenFontsReady().then(reveal);
    return () => {
      active = false;
      document.documentElement.classList.remove('fonts-ready');
    };
  }, []);
  useWorkMotion();

  const zh = lang === 'zh';
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  return (
    <main className="work-page" lang={lang === 'zh' ? 'zh-CN' : 'en'}>
      <SiteHeader active="work" lang={lang} />
      <section className="work-hero">
        <div className="ambient-feather" aria-hidden="true" />
        <div className="hero-copy">
          <FocusHeadline words={zh ? ['化繁为简，','设计真正有效的产品。'] : ['Complexity made clear.','Designing products that work.']} label={zh ? '化繁为简，设计真正有效的产品' : 'Complexity made clear. Designing products that work'} href={`/${languageQuery(lang)}`} emphasis={zh ? ['化繁为简', '有效', '产品'] : ['Complexity', 'clear', 'work']} />
          <div className="intro-row" data-reveal-scope>
            <img data-reveal-media className="profile-avatar" src={`${basePath}/profile/shanyao-rome-avatar.webp`} width="58" height="58" alt={zh ? '山药的头像' : 'Portrait of Shanyao'} />
            <div className="hero-note"><p className="hero-introduction">
              <span className="intro-line intro-greeting"><TextReveal delay={450} syncMedia>{zh ? '我是山药' : 'I’m Shanyao'}</TextReveal>{' '}<span className="waving-hand" role="img" aria-label={zh ? '挥手' : 'Waving hand'}><TextReveal delay={500}>👋</TextReveal></span></span>
              <span className="intro-line intro-description"><TextReveal delay={550}>{zh ? '一名独立产品设计师。' : 'An independent product designer.'}</TextReveal>{' '}<TextReveal delay={650}>{zh ? '拥有 13 年经验，曾就职于百度、魅族、知乎与腾讯。' : 'I’ve spent 13 years designing at Baidu, Meizu, Zhihu and Tencent.'}</TextReveal>{' '}<TextReveal delay={850}>{zh ? '我做互联网产品的全链路体验设计，也接软硬件发布会设计和设计咨询。' : 'I design digital products end to end, create launch presentations, and consult on design.'}</TextReveal></span>
            </p>

            </div>
          </div>
          <div className="hero-bottom-actions">
            <ContactPopover lang={lang} />
            <a className="hero-resume-link" data-reveal-surface href={`${basePath}/resume/${languageQuery(lang)}`} aria-label={zh ? '查看我的简历' : 'View my resume'}
              onPointerMove={(event) => {
                if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                const rect = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty('--resume-label-x', `${((event.clientX - rect.left) / rect.width - .5) * 10}px`);
                event.currentTarget.style.setProperty('--resume-label-y', `${((event.clientY - rect.top) / rect.height - .5) * 8}px`);
              }}
              onPointerLeave={(event) => {
                event.currentTarget.style.setProperty('--resume-label-x', '0px');
                event.currentTarget.style.setProperty('--resume-label-y', '0px');
              }}>
              <span className="hero-resume-label"><TextReveal delay={1100}>{zh ? '简历' : 'Resume'}</TextReveal><svg className="hero-resume-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 15.5l11-11M5.5 4.5h10v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
            </a>
          </div>
        </div>
      </section>
      <GlassSection className="value-section" id="value-title" title={zh ? '为什么是我' : 'Why me'}>
        <div className="value-cards">
          {advantages.map((item) => (
            <TiltCard
              as="article"
              className="value-card"
              key={item.en}
              data-backdrop={zh ? '为什么是我' : 'Why me'}
              style={{
                backdropFilter: 'blur(72px) saturate(112%) brightness(1.08)',
                WebkitBackdropFilter: 'blur(72px) saturate(112%) brightness(1.08)',
              }}
            >
              <h3><TextReveal>{zh ? item.zh : item.en}</TextReveal></h3>
              <p><TextReveal delay={150}>{zh ? item.zhCopy : item.enCopy}</TextReveal></p>
            </TiltCard>
          ))}
        </div>
      </GlassSection>
      <GlassSection className="portfolio-section" id="portfolio-title" title={zh ? '精选项目' : 'Projects'}>
        <div className="portfolio-grid">
          {projects.map((project) => project.slug === 'robot-launch' ? (
            <LaunchProjectStack key={project.slug} project={project} lang={lang} basePath={basePath} />
          ) : (
            <ProjectCard key={project.slug} project={project} lang={lang} basePath={basePath}
              brand={project.slug === 'yunji' ? <YunjiHomeBrand basePath={basePath} />
                : project.slug === 'hearing-health' ? <HearingHomeBrand basePath={basePath} />
                : project.slug === 'growth-experience' ? <YanxuanHomeBrand />
                : project.slug === 'flyme-archive' || project.slug === 'zhihu-7-8' ? <ArchiveCoverBrand slug={project.slug} /> : undefined}
              preview={project.slug === 'yunji' && project.cover ? (
                <YunjiHomeCover basePath={basePath} cover={project.cover} />
              ) : project.slug === 'hearing-health' ? <HearingHomeCover basePath={basePath} /> : project.slug === 'growth-experience' ? <YanxuanHomeCover /> : isArchiveSlug(project.slug) ? <ArchiveCover slug={project.slug} lang={lang} /> : undefined}
            />
          ))}
        </div>
      </GlassSection>
      <SiteFooter
        lang={lang}
        services={
          <div className="footer-services" id="project-services">
            {services.map(({ title, copy, cases }) => (
              <div className="footer-service" key={title[1]}>
                <h3>{title[zh ? 0 : 1]}</h3>
                <p>{copy[zh ? 0 : 1]}</p>
                {cases.length > 0 && (
                  <ul>
                    {cases.map(([slug, zhName, enName]) => (
                      <li key={slug}>
                        <a href={`${basePath}/projects/${slug}/${languageQuery(lang)}`}>
                          {zh ? zhName : enName}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        }
      />
    </main>
  );
}
