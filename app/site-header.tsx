'use client';

import { useId, useEffect, useRef, useState } from 'react';
import { TextReveal } from './text-reveal';
import { observeScroll } from './motion/runtime';
import { changePageLanguage, useLanguageHref } from './use-language';

export type CaseNavigation = {
  triggerId: string;
  links: readonly { id: string; zh: string; en: string }[];
};

export function SiteHeader({
  active,
  lang,
  languagePath,
  caseNavigation,
}: {
  active: 'work' | 'resume';
  lang: 'zh' | 'en';
  languagePath?: string;
  caseNavigation?: CaseNavigation;
}) {
  const headerRef = useRef<HTMLElement>(null);
  const [caseMode, setCaseMode] = useState(false);
  const [chapter, setChapter] = useState('');
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const chapterListId = useId();
  const chapterButton = useRef<HTMLButtonElement>(null);
  const currentChapter = caseNavigation?.links.find((link) => link.id === chapter);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    return observeScroll(() => {
      header.dataset.compact = `${window.scrollY > 10}`;
      if (!caseNavigation) return;
      const trigger = document.getElementById(caseNavigation.triggerId);
      const edge = header.getBoundingClientRect().bottom;
      const sticky = !!trigger && trigger.getBoundingClientRect().top <= edge + 16;
      setCaseMode(sticky);
      if (!sticky) setChaptersOpen(false);
      let current = caseNavigation.links[0]?.id ?? '';
      for (const link of caseNavigation.links) {
        const section = document.getElementById(link.id);
        if (!section) continue;
        // Anchor scrolling stops at scroll-margin-top. Use that same boundary
        // for scroll tracking so a completed jump activates its own chapter.
        const anchorOffset = parseFloat(getComputedStyle(section).scrollMarginTop) || edge;
        if (section.getBoundingClientRect().top <= anchorOffset + 2) current = link.id;
      }
      setChapter(current);
    });
  }, [caseNavigation]);
  const suffix = lang === 'zh' ? '?lang=zh' : '?lang=en';
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const zh = lang === 'zh';
  const fallback = `${basePath}${languagePath ?? `/${active}/`}`;
  const zhHref = useLanguageHref('zh', fallback);
  const enHref = useLanguageHref('en', fallback);
  const languageControls = (compact: boolean) => (
    <>
      {(['en', 'zh'] as const).map((target) => {
        const href = target === 'en' ? enHref : zhHref;
        const targetHref = compact && chapter && !href.includes('#') ? `${href}#${chapter}` : href;
        return (
          <a
            key={target}
            className={target === lang ? 'selected' : undefined}
            href={targetHref}
            lang={target === 'zh' ? 'zh-CN' : 'en'}
            hrefLang={target === 'zh' ? 'zh-CN' : 'en'}
            aria-label={target === 'en' ? 'English' : '中文'}
            aria-current={target === lang ? 'page' : undefined}
            data-site-lang={target}
            onClick={changePageLanguage}
          >
            {target === 'en' ? 'EN' : '中文'}
          </a>
        );
      })}
    </>
  );
  return (
    <header
      ref={headerRef}
      className="site-header shape-header"
      data-case-nav={caseNavigation ? caseMode : undefined}
    >
      <a
        inert={caseMode}
        aria-hidden={caseMode || undefined}
        className="wordmark"
        href={`${basePath}/work/${suffix}`}
        aria-label={zh ? '山药的作品' : 'Shanyao’s work'}
      >
        <b>
          <TextReveal>Shanyao</TextReveal>
        </b>
      </a>
      <nav
        inert={caseMode}
        aria-hidden={caseMode || undefined}
        className={`page-tabs active-${active}`}
        aria-label={zh ? '主导航' : 'Primary navigation'}
      >
        <span className="tab-glider" aria-hidden="true" />
        <a
          className={active === 'work' ? 'active' : ''}
          data-reveal-nav={active === 'work' ? '' : undefined}
          aria-current={active === 'work' ? 'page' : undefined}
          href={`${basePath}/work/${suffix}`}
        >
          <TextReveal delay={50}>{zh ? '作品' : 'Work'}</TextReveal>
        </a>
        <a
          className={active === 'resume' ? 'active' : ''}
          data-reveal-nav={active === 'resume' ? '' : undefined}
          aria-current={active === 'resume' ? 'page' : undefined}
          href={`${basePath}/resume/${suffix}`}
        >
          <TextReveal delay={100}>{zh ? '简历' : 'Resume'}</TextReveal>
        </a>
      </nav>
      <div
        className="language-switch"
        inert={caseMode}
        aria-hidden={caseMode || undefined}
        aria-label={lang === 'zh' ? '切换语言' : 'Choose language'}
        role="group"
      >
        {languageControls(false)}
      </div>
      {caseNavigation && (
        <nav
          className="header-case-navigation"
          inert={!caseMode}
          aria-hidden={!caseMode || undefined}
          aria-label={lang === 'zh' ? '项目导航' : 'Project navigation'}
        >
          <a className="header-case-back" href={`${basePath}/work/${suffix}#portfolio-title`}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M16 10H4m5-5-5 5 5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{lang === 'zh' ? '全部作品' : 'All projects'}</span>
          </a>
          <div
            className="header-case-chapters"
            data-open={chaptersOpen}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setChaptersOpen(false);
            }}
            onKeyDown={(event) => {
              if (event.key !== 'Escape' || !chaptersOpen) return;
              setChaptersOpen(false);
              chapterButton.current?.focus();
            }}
          >
            <button
              ref={chapterButton}
              className="header-case-toggle"
              type="button"
              aria-expanded={chaptersOpen}
              aria-controls={chapterListId}
              onClick={() => setChaptersOpen(!chaptersOpen)}
            >
              <span>
                {currentChapter
                  ? zh
                    ? currentChapter.zh
                    : currentChapter.en
                  : zh
                    ? '目录'
                    : 'Chapters'}
              </span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="m4 6 4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div className="header-case-links" id={chapterListId}>
              {caseNavigation.links.map((link, index) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={chapter === link.id ? 'location' : undefined}
                  onClick={(event) => {
                    if (
                      !chaptersOpen ||
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.altKey
                    )
                      return;
                    setChaptersOpen(false);
                    requestAnimationFrame(() => {
                      const target = document.getElementById(link.id);
                      if (!target) return;
                      target.tabIndex = -1;
                      target.focus({ preventScroll: true });
                    });
                  }}
                >
                  <span className="header-case-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  {zh ? link.zh : link.en}
                </a>
              ))}
            </div>
          </div>
          <div
            className="header-case-language"
            role="group"
            aria-label={lang === 'zh' ? '切换语言' : 'Choose language'}
          >
            {languageControls(true)}
          </div>
        </nav>
      )}
    </header>
  );
}
