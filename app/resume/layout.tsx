import type { Metadata } from 'next';
import { canonical } from '../seo';

export const metadata: Metadata = {
  title: 'Shanyao Gao | Product Design Resume',
  description:
    'Product design resume of Shanyao Gao, with experience at Tencent, Zhihu, Meizu and Baidu. Explore his roles, skills and selected work.',
  alternates: canonical('/resume/'),
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
