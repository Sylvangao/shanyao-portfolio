import type { Metadata } from 'next';
import './globals.css';

const siteUrl = new URL('https://sylvangao.github.io/shanyao-portfolio/');
const shareImage = new URL('og.png', siteUrl);

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: 'Shanyao — Designer',
  description:
    'Thoughtful design for useful things. Portfolio of Shanyao, an independent designer.',
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/favicon-avatar-circle-v2.svg`,
    shortcut: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/favicon-avatar-circle-v2.svg`,
  },
  openGraph: {
    title: 'Shanyao — Designer',
    description: 'Thoughtful design for useful things.',
    type: 'website',
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shanyao — Designer',
    description: 'Thoughtful design for useful things.',
    images: [shareImage],
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Browser extensions can add attributes to these two tags before React hydrates.
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
