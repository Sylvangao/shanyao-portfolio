import type { Metadata } from 'next';
import { canonical, siteUrl } from '../seo';

export const metadata: Metadata = {
  title: 'Shanyao Gao | Product Design Resume',
  description:
    'Product design resume of Shanyao Gao, with experience at Tencent, Zhihu, Meizu and Baidu. Explore his roles, skills and selected work.',
  alternates: canonical('/resume/'),
};

const profile = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: new URL('resume/', siteUrl).href,
  mainEntity: {
    '@type': 'Person',
    name: 'Shanyao Gao',
    alternateName: '山药',
    jobTitle: 'Independent Product Designer',
    description:
      'Independent product designer with 13 years of experience building products at Tencent, Zhihu, Meizu, and Baidu.',
    image: new URL('profile/shanyao-rome-1120.webp', siteUrl).href,
    sameAs: ['https://dribbble.com/nealgao'],
  },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }}
      />
      {children}
    </>
  );
}
