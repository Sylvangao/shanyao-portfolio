'use client';
import { TextReveal } from './text-reveal';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ContactPopover } from './contact-popover';
import { observeScroll, prefersReducedMotion } from './motion/runtime';
export function SiteFooter({ lang, services }: { lang: 'zh' | 'en'; services?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [revealReady, setRevealReady] = useState(false);
  const zh = lang === 'zh';
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  useEffect(() => {
    const update = () => {
      const footer = ref.current;
      if (footer) {
        const rect = footer.getBoundingClientRect();
        const footerTravel = Math.min(window.innerHeight, rect.height);
        const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / footerTravel));
        // Wait for the footer shell to be visible; its translated content can
        // intersect the viewport while still covered by the preceding section.
        if (progress >= 0.55 || prefersReducedMotion()) setRevealReady(true);
        const eased = progress * progress * (3 - 2 * progress);
        const curveHeight = window.innerHeight * 0.1 * (1 - eased);
        const contentShift = -Math.min(210, window.innerHeight * 0.34) * (1 - eased);
        const buttonShift = -75 * (1 - eased);
        const chromeRaw = Math.max(0, Math.min(1, (progress - 0.12) / 0.48));
        const chromeReveal = chromeRaw * chromeRaw * (3 - 2 * chromeRaw);
        const clarityRaw = Math.max(0, Math.min(1, (progress - 0.55) / 0.28));
        const clarity = clarityRaw * clarityRaw * (3 - 2 * clarityRaw);
        footer.style.setProperty('--footer-curve-height', `${curveHeight}px`);
        footer.style.setProperty('--footer-content-shift', `${contentShift}px`);
        footer.style.setProperty('--footer-button-shift', `${buttonShift}px`);
        footer.style.setProperty('--footer-chrome-reveal', `${chromeReveal}`);
        footer.style.setProperty('--footer-text-clarity', `${clarity}`);
      }
    };
    return observeScroll(update);
  }, []);
  return (
    <footer className="site-footer" id="contact" ref={ref} data-reveal-ready={revealReady}>
      <div className="footer-curve" aria-hidden="true">
        <span />
      </div>
      <div className="footer-cta">
        <div className="footer-message">
          <div className="footer-heading">
            <img
              src={`${basePath}/profile/shanyao-rome-avatar.webp`}
              alt={zh ? '山药头像' : 'Portrait of Shanyao'}
            />
            <div className="footer-heading-copy">
              <h2>
                <TextReveal active={revealReady} granularity="line">
                  {zh ? '一起合作' : 'Let’s work together'}
                </TextReveal>
              </h2>
              <p className="footer-tagline">
                <TextReveal active={revealReady} granularity="line" delay={100}>
                  {zh ? '打造出色的产品与体验。' : 'to build excellent products and experiences.'}
                </TextReveal>
              </p>
            </div>
          </div>
          <div className="footer-divider">
            <div className="footer-rule" aria-hidden="true" />
            <ContactPopover lang={lang} variant="footer" revealReady={revealReady} />
          </div>
          {services}
          <div className="footer-contacts">
            <a href="mailto:nealgao@163.com" data-reveal-surface>
              <TextReveal active={revealReady} granularity="line" delay={200}>
                nealgao@163.com
              </TextReveal>
            </a>
            <a href="tel:+8615319925652" data-reveal-surface>
              <TextReveal active={revealReady} granularity="line" delay={300}>
                +86 153 1992 5652
              </TextReveal>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-meta">
        <div>
          <small>
            <TextReveal active={revealReady} granularity="line">
              {zh ? '版权' : 'COPYRIGHT'}
            </TextReveal>
          </small>
          <span>
            <TextReveal active={revealReady} granularity="line" delay={100}>
              © 2026 Shanyao Gao.
            </TextReveal>
          </span>
        </div>
        <div>
          <small>
            <TextReveal active={revealReady} granularity="line" delay={100}>
              {zh ? '权利声明' : 'LEGAL'}
            </TextReveal>
          </small>
          <span>
            <TextReveal active={revealReady} granularity="line" delay={200}>
              {zh ? '保留所有权利。' : 'All rights reserved.'}
            </TextReveal>
          </span>
        </div>
      </div>
    </footer>
  );
}
