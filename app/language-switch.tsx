'use client';

import { useId, useRef, useState } from 'react';
import { TextReveal } from './text-reveal';
import { changePageLanguage, useLanguageHref, type Language } from './use-language';

const labels = { en: 'EN', zh: '中文' } as const;

export function LanguageSwitch({
  lang,
  fallback,
  chapter,
  inactive,
}: {
  lang: Language;
  fallback: string;
  chapter?: string;
  inactive?: boolean;
}) {
  const alternate = lang === 'en' ? 'zh' : 'en';
  const href = useLanguageHref(alternate, fallback);
  const destination = chapter && !href.includes('#') ? `${href}#${chapter}` : href;
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const expanded = open && !inactive;

  return (
    <div
      className={chapter === undefined ? 'language-switch' : 'header-case-language'}
      inert={inactive}
      aria-hidden={inactive || undefined}
      aria-label={lang === 'zh' ? '切换语言' : 'Choose language'}
      role="group"
      data-language-open={expanded}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse' && !event.currentTarget.querySelector(':focus-visible'))
          setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !expanded) return;
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
      }}
    >
      <button
        type="button"
        ref={trigger}
        data-site-lang={lang}
        aria-current="page"
        aria-expanded={expanded}
        aria-controls={id}
        aria-label={lang === 'zh' ? '切换语言（当前：中文）' : 'Choose language (current: English)'}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') setOpen(true);
        }}
        onClick={(event) => {
          const pointer = event.nativeEvent;
          const mouse =
            event.detail > 0 && pointer instanceof PointerEvent && pointer.pointerType === 'mouse';
          setOpen(mouse || !expanded);
        }}
      >
        <TextReveal active={!inactive} delay={100}>
          {labels[lang]}
        </TextReveal>
      </button>
      <a
        id={id}
        data-site-lang={alternate}
        href={destination}
        lang={alternate === 'zh' ? 'zh-CN' : 'en'}
        hrefLang={alternate === 'zh' ? 'zh-CN' : 'en'}
        aria-label={alternate === 'en' ? 'English' : '中文'}
        aria-hidden={!expanded || undefined}
        tabIndex={expanded ? 0 : -1}
        onClick={(event) => {
          changePageLanguage(event);
          if (event.defaultPrevented) {
            setOpen(false);
            trigger.current?.focus({ preventScroll: true });
          }
        }}
      >
        {labels[alternate]}
      </a>
    </div>
  );
}
