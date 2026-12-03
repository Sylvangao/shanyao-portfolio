'use client';

import { useEffect, useSyncExternalStore } from 'react';
export type Language = 'zh' | 'en';
const serverLanguage = (): Language => 'en';
const browserLanguage = (): Language =>
  new URLSearchParams(window.location.search).get('lang') === 'zh' ? 'zh' : 'en';
function subscribe(callback: () => void) {
  window.addEventListener('popstate', callback);
  return () => window.removeEventListener('popstate', callback);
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
      query.set('lang', target);
      return `${pathname}?${query}${hash}`;
    },
    () => `${fallbackPath}?lang=${target}`,
  );
}
