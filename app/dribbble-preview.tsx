'use client';

import Stack from './components/react-bits/stack';
import { dribbbleShots } from './dribbble-shots';
import { attachProjectTilt } from './motion/project-tilt';
import { useCallback, useEffect, useId, useRef, useState } from 'react';

export function DribbblePreview({ zh }: { zh: boolean }) {
  const [open, setOpen] = useState(false);
  const [cycling, setCycling] = useState(false);
  const [below, setBelow] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const attachPreviewTilt = useCallback((node: HTMLAnchorElement | null) => {
    if (node) return attachProjectTilt(node);
  }, []);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = useId();
  const cancelClose = () => {
    if (timer.current) clearTimeout(timer.current);
  };
  const show = () => {
    cancelClose();
    setOpen(true);
    setCycling(true);
  };
  const close = () => {
    cancelClose();
    setCycling(false);
    timer.current = setTimeout(() => setOpen(false), 140);
  };
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  useEffect(() => {
    if (!open) return;
    const place = () => {
      const trigger = root.current?.querySelector('a');
      const panel = root.current?.querySelector<HTMLElement>('.dribbble-preview');
      if (trigger && panel) setBelow(trigger.getBoundingClientRect().top < panel.offsetHeight + 16);
    };
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, { passive: true });
    document.addEventListener('pointerdown', dismiss);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, [open]);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  return (
    <div
      className="dribbble-action"
      ref={root}
      data-open={open}
      data-placement={below ? 'below' : 'above'}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') show();
      }}
      onPointerLeave={close}
      onFocusCapture={show}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          cancelClose();
          setOpen(false);
          event.stopPropagation();
        }
      }}
    >
      <a
        className="social-trigger"
        data-reveal-media
        href="https://dribbble.com/nealgao"
        target="_blank"
        rel="noreferrer"
        aria-label={zh ? '在 Dribbble 查看山药的作品' : 'View Shanyao on Dribbble'}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
      >
        <img src={`${basePath}/icons/dribbble.svg`} alt="" aria-hidden="true" />
      </a>
      {open && (
        <a
          className="dribbble-preview"
          ref={attachPreviewTilt}
          id={id}
          href="https://dribbble.com/nealgao"
          target="_blank"
          rel="noreferrer"
          aria-label={zh ? '查看 Dribbble 作品主页' : 'View Dribbble portfolio'}
        >
          <div className="dribbble-preview-surface project-tilt-surface">
            <div className="dribbble-preview-stack" aria-hidden="true">
              <Stack
                layout="fan"
                visible={3}
                spread={0.5}
                depth={0.5}
                radius={16}
                frame={3}
                interactive={false}
                autoplay={cycling}
                autoplayDelay={1000}
                pauseOnHover={false}
                cards={dribbbleShots.map((shot) => (
                  <img
                    key={shot.id}
                    src={shot.src.startsWith('/') ? `${basePath}${shot.src}` : shot.src}
                    alt={shot.title}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    draggable={false}
                  />
                ))}
              />
            </div>
            <span className="dribbble-preview-link">
              {zh ? '在 Dribbble 探索更多作品' : 'Explore more work on Dribbble'}
            </span>
          </div>
        </a>
      )}
    </div>
  );
}
