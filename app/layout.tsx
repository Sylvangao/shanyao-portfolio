import type { Metadata } from 'next';
import './globals.css';
import { mediaStartup } from './media-startup';
import { siteUrl } from './seo';

const shareImage = new URL('og.png', siteUrl);

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: 'Shanyao — Designer',
  description:
    'Thoughtful design for useful things. Portfolio of Shanyao, an independent designer.',
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/favicon-rome.png`,
    shortcut: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/favicon-rome.png`,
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
      <head>
        <script dangerouslySetInnerHTML={{ __html: mediaStartup }} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
