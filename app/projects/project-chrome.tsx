'use client';

import { TextReveal } from '../text-reveal';

// Shared project chrome: icon and label reveal as one surface, and metadata
// stays limited to company + period. Future cases supply their own values.
export function ProjectBack({
  href,
  zh,
  className,
}: {
  href: string;
  zh: boolean;
  className: string;
}) {
  return (
    <a href={href} className={className} data-reveal-surface>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M16 10H4m5-5-5 5 5 5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <TextReveal>{zh ? '全部作品' : 'All projects'}</TextReveal>
    </a>
  );
}

export function ProjectMeta({
  company,
  period,
  className,
}: {
  company?: string;
  period?: string;
  className?: string;
}) {
  const text = [company, period].filter(Boolean).join(' · ');
  if (!text) return null;
  return (
    <p className={className}>
      <TextReveal delay={80}>{text}</TextReveal>
    </p>
  );
}
