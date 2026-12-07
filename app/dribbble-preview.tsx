'use client';

import { imageSizes, responsiveImage } from './responsive-image';
import Stack from './components/react-bits/stack';
import { dribbbleShots } from './dribbble-shots';
import { attachProjectTilt } from './motion/project-tilt';
import { PREVIEW_STACK_INTERVAL_MS } from './preview-stack-timing';
import { useCallback, useEffect, useId, useRef, useState } from 'react';

const profileUrl = 'https://dribbble.com/nealgao';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

function DribbbleDeck() {
  const [loadedShots, setLoadedShots] = useState<ReadonlySet<number>>(() => new Set());
  const [currentIndex, setCurrentIndex] = useState(0);
  const nextIndex = (currentIndex + 1) % dribbbleShots.length;
  const ready = loadedShots.has(0);

  return (
    <div className="dribbble-preview-stack" aria-hidden="true" data-ready={ready}>
      <Stack
        layout="fan"
        visible={3}
        frame={3}
        interactive={false}
        autoplay={ready && loadedShots.has(nextIndex)}
        autoplayDelay={PREVIEW_STACK_INTERVAL_MS}
        onChange={setCurrentIndex}
        cards={dribbbleShots.map((shot, index) =>
          (index - currentIndex + dribbbleShots.length) % dribbbleShots.length < 3 ||
          loadedShots.has(index) ? (
            <img
              key={shot.id}
              src={`${basePath}${shot.src}`}
              {...responsiveImage(`${basePath}${shot.src}`, imageSizes.popover)}
              alt={shot.title}
              decoding="async"
              draggable={false}
              onLoad={() => setLoadedShots((loaded) => new Set(loaded).add(index))}
              ref={(image) => {
                if (image?.complete && image.naturalWidth) {
                  setLoadedShots((loaded) =>
                    loaded.has(index) ? loaded : new Set(loaded).add(index),
                  );
                }
              }}
            />
          ) : null,
        )}
      />
    </div>
  );
}

export function DribbblePreview({ zh }: { zh: boolean }) {
  const [open, setOpen] = useState(false);
  const [below, setBelow] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const panel = useRef<HTMLAnchorElement>(null);
  const attachPreviewTilt = useCallback((node: HTMLAnchorElement | null) => {
    panel.current = node;
    if (!node) return;
    const detach = attachProjectTilt(node);
    return () => {
      detach();
      panel.current = null;
    };
  }, []);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const id = useId();
  const cancelClose = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = undefined;
  }, []);
  const dismiss = useCallback(() => {
    cancelClose();
    setOpen(false);
  }, [cancelClose]);
  const show = () => {
    cancelClose();
    setOpen(true);
  };
  useEffect(() => cancelClose, [cancelClose]);
  useEffect(() => {
    if (!open) return;
    const place = () => {
      if (trigger.current && panel.current) {
        setBelow(trigger.current.getBoundingClientRect().top < panel.current.offsetHeight + 16);
      }
    };
    const onOutsidePointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) dismiss();
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, { passive: true });
    document.addEventListener('pointerdown', onOutsidePointer);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place);
      document.removeEventListener('pointerdown', onOutsidePointer);
    };
  }, [open, dismiss]);
  return (
    <div
      className="dribbble-action"
      ref={root}
      data-open={open}
      data-placement={below ? 'below' : 'above'}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') show();
      }}
      onPointerLeave={() => {
        cancelClose();
        timer.current = setTimeout(() => {
          if (!root.current?.contains(document.activeElement)) dismiss();
        }, 140);
      }}
      onFocusCapture={show}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) dismiss();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          trigger.current?.focus();
          dismiss();
          event.stopPropagation();
        }
      }}
    >
      <a
        className="social-trigger"
        ref={trigger}
        data-reveal-media
        href={profileUrl}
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
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
        >
          <div className="dribbble-preview-surface project-tilt-surface">
            <DribbbleDeck />
            <span className="dribbble-preview-link">
              {zh ? '查看我的 Dribbble 主页' : 'View my Dribbble profile'}
            </span>
          </div>
        </a>
      )}
    </div>
  );
}
