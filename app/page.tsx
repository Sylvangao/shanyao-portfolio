'use client';

import { useEffect } from 'react';
import { useLanguage } from './use-language';

const workPath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/work/`;

export default function Home() {
  const lang = useLanguage();
  useEffect(() => {
    const { search, hash } = window.location;
    window.location.replace(`${workPath}${search}${hash}`);
  }, []);

  return (
    <main lang={lang === 'zh' ? 'zh-CN' : 'en'}>
      <a href={`${workPath}?lang=${lang}`}>{lang === 'zh' ? '山药的作品' : 'Shanyao — Work'}</a>
    </main>
  );
}
