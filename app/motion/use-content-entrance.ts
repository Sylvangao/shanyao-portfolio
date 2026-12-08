'use client';

import { useLayoutEffect, useRef } from 'react';
import { motion, observeEntrance, observeMotionPreference, prefersReducedMotion } from './runtime';

// Reveal editorial groups, not every screen or every moving part. Existing
// word reveals, prototype interactions and repeatable charts keep their owners.
const heading = [
  '.yunji-story .yunji-chapter-heading',
  '.yunji-story .archive-topic-heading',
  '.yunji-story :is(h2, h3, h4)',
  '.launch-selected h2',
  '.launch-video h2',
].join(', ');
const copy = '.yunji-story .yunji-copy > p, .launch-video > p';
const visual = [
  '[data-case-block]',
  '.archive-hero-art',
  '.launch-stage',
  '.launch-video-frame',
  '.hearing-hero-figure',
  '.launch-slide-grid',
  '.yunji-story :is(figure, .archive-artwork, .hearing-paired-media, .yunji-mobile-evidence, .hearing-concept-screen)',
].join(', ');
const managed = '[data-reveal-surface], [data-reveal-media], .text-reveal';
const textDelay = { heading: 0, copy: 75, visual: 135 } as const;

export function useContentEntrance(page: 'case' | 'studio' = 'case') {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const main = root.current;
    if (!main || prefersReducedMotion()) return;
    const textHeadings = page === 'studio' ? 'section :is(h1,h2,h3,h4), footer h2' : heading;
    const textParagraphs = page === 'studio' ? 'section p, footer p' : copy;
    const media = page === 'studio' ? '[data-case-block]' : visual;
    const candidates = Array.from(
      main.querySelectorAll<HTMLElement>([textHeadings, textParagraphs, media].join(', ')),
    ).filter((item) => !item.closest(managed) && !item.querySelector(managed));
    const selected = new Set<HTMLElement>();
    const cleanups: (() => void)[] = [];
    const showOnFocus = new Map<HTMLElement, () => void>();
    for (const item of candidates) {
      // An entire image group shall enter as one unit. Skip children of a
      // selected group so nested text and media do not fade twice.
      let nested = false;
      for (
        let parent = item.parentElement;
        parent && parent !== main;
        parent = parent.parentElement
      ) {
        if (selected.has(parent)) {
          nested = true;
          break;
        }
      }
      if (nested) continue;
      selected.add(item);
      const kind = item.matches(media) ? 'visual' : item.matches(textHeadings) ? 'heading' : 'copy';
      item.dataset.contentEntrance = kind;
      item.dataset.entranceState = 'waiting';
      let animation: Animation | undefined;
      const finish = () => {
        unobserve();
        animation?.cancel();
        item.dataset.entranceState = 'visible';
        showOnFocus.delete(item);
      };
      const show = () => {
        if (item.dataset.entranceState !== 'waiting') return;
        if (prefersReducedMotion() || item.matches(':focus-within')) return finish();
        item.dataset.entranceState = 'entering';
        // Individual translate does not overwrite a crop, tilt or transformed
        // child; tall maps avoid a costly composited blur.
        const isLarge = item.offsetHeight > innerHeight * 1.2;
        animation = item.animate(
          [
            { opacity: 0, translate: '0 8px', ...(isLarge ? {} : { filter: 'blur(5px)' }) },
            { opacity: 1, translate: 'none', ...(isLarge ? {} : { filter: 'blur(0)' }) },
          ],
          {
            duration: motion.revealDuration,
            delay: textDelay[kind],
            easing: motion.easing,
            fill: 'both',
          },
        );
        animation.finished.then(finish, () => {});
      };
      const unobserve = observeEntrance(item, show);
      showOnFocus.set(item, finish);
      cleanups.push(() => {
        finish();
        delete item.dataset.contentEntrance;
        delete item.dataset.entranceState;
      });
    }
    const focus = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const group = target.closest<HTMLElement>('[data-content-entrance]');
      if (group) showOnFocus.get(group)?.();
    };
    main.addEventListener('focusin', focus);
    const stopMotion = observeMotionPreference((reduced) => {
      if (reduced) showOnFocus.forEach((finish) => finish());
    });
    return () => {
      main.removeEventListener('focusin', focus);
      stopMotion();
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [page]);
  return root;
}
