'use client';

import { useEffect, useSyncExternalStore, type MouseEvent } from 'react';
export type Language = 'zh' | 'en';

export function languageQuery(language: Language) {
  return language === 'zh' ? '?lang=zh' : '';
}

const languageChange = 'portfolio:languagechange';
const serverLanguage = (): Language => 'en';
const browserLanguage = (): Language =>
  new URLSearchParams(window.location.search).get('lang') === 'zh' ? 'zh' : 'en';
function subscribe(callback: () => void) {
  window.addEventListener('popstate', callback);
  window.addEventListener(languageChange, callback);
  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener(languageChange, callback);
  };
}
// The server snapshot keeps static-export hydration stable; all pages resolve
// the query consistently, without a separate language-setting effect.
export function useLanguage(): Language {
  const language = useSyncExternalStore(subscribe, browserLanguage, serverLanguage);
  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  }, [language]);
  return language;
}

function subscribeLocation(callback: () => void) {
  const unsubscribe = subscribe(callback);
  window.addEventListener('hashchange', callback);
  return () => {
    unsubscribe();
    window.removeEventListener('hashchange', callback);
  };
}

export function useLanguageHref(target: Language, fallbackPath: string) {
  return useSyncExternalStore(
    subscribeLocation,
    () => {
      const { pathname, search, hash } = window.location;
      const query = new URLSearchParams(search);
      if (target === 'zh') query.set('lang', target);
      else query.delete('lang');
      return `${pathname}${query.size ? `?${query}` : ''}${hash}`;
    },
    () => `${fallbackPath}${languageQuery(target)}`,
  );
}

export function changePageLanguage(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return;
  const target = new URL(event.currentTarget.href);
  const here = new URL(window.location.href);
  if (target.origin !== here.origin || target.pathname !== here.pathname) return;
  event.preventDefault();
  if (target.href === here.href) return;
  window.history.pushState(window.history.state, '', target.pathname + target.search + target.hash);
  window.dispatchEvent(new Event(languageChange));
}
