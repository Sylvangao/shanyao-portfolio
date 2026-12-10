import type { Metadata } from 'next';

export const siteUrl = new URL('https://shanyaogao.github.io/');

export function canonical(path: string): Metadata['alternates'] {
  // An absolute string preserves the target path for routes with a canonical alias.
  return { canonical: new URL(path, siteUrl).href };
}

export const homeMetadata: Metadata = {
  title: 'Shanyao Gao | Independent Product Designer for B2B SaaS',
  description:
    'Shanyao Gao is an independent product designer with 13 years of experience, designing complex B2B SaaS workflows, collaboration tools and design systems.',
  alternates: canonical('/'),
};
