import type { Metadata } from 'next';

export const siteUrl = new URL('https://shanyaogao.github.io/');

export function canonical(path: string): Metadata['alternates'] {
  // An absolute string preserves the target path for routes with a canonical alias.
  return { canonical: new URL(path, siteUrl).href };
}

const homeTitle = 'Shanyao Gao | Independent Product Designer for B2B SaaS';
const homeDescription =
  'Shanyao Gao is an independent product designer with 13 years of experience, designing complex B2B SaaS workflows, collaboration tools and design systems.';
const homeImages = [new URL('og.png', siteUrl)];

export const homeMetadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: canonical('/'),
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: siteUrl,
    type: 'website',
    images: homeImages,
  },
  twitter: {
    card: 'summary_large_image',
    title: homeTitle,
    description: homeDescription,
    images: homeImages,
  },
};
