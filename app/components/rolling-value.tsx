'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

export function useReplayOnView<T extends HTMLElement>(threshold = 0.48) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.04 || preference.matches) {
          delete el.dataset.flipped;
        } else if (entry.intersectionRatio >= threshold) {
          el.dataset.flipped = 'true';
        }
      },
      { threshold: [0, 0.04, threshold] },
    );
    const refresh = () => {
      delete el.dataset.flipped;
      observer.unobserve(el);
      observer.observe(el);
    };
    preference.addEventListener('change', refresh);
    observer.observe(el);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', refresh);
    };
  }, [threshold]);
  return ref;
}

// Align rendered ink, not the CSS boxes: small CJK units descend further than most digits.
let dialMeasure: CanvasRenderingContext2D | null | undefined;

function alignDialInk(root: HTMLElement) {
  dialMeasure ??= document.createElement('canvas').getContext('2d');
  const ctx = dialMeasure;
  const digit = root.querySelector<HTMLElement>('.yanxuan-flap-front');
  if (!ctx || !digit) return;

  const descent = (el: HTMLElement, sample: string) => {
    const style = getComputedStyle(el);
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    return ctx.measureText(sample).actualBoundingBoxDescent || 0;
  };
  const zero = descent(digit, '0');
  root.style.setProperty('--dial-arrow-offset', `${zero}px`);
  for (const node of root.querySelectorAll<HTMLElement>(
    '.yanxuan-roll-unit, .yanxuan-roll-percent',
  )) {
    const offset = zero - descent(node, node.textContent ?? '');
    node.style.setProperty('--dial-label-offset', `${offset}px`);
  }
}

export function RollingValue({
  value,
  unit,
  arrow = false,
}: {
  value: string;
  unit?: string;
  arrow?: boolean;
}) {
  const ref = useReplayOnView<HTMLSpanElement>();
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const align = () => alignDialInk(node);
    const observer = new ResizeObserver(align);
    observer.observe(node);
    document.fonts?.addEventListener('loadingdone', align);
    align();
    return () => {
      observer.disconnect();
      document.fonts?.removeEventListener('loadingdone', align);
    };
  }, [ref, value, unit]);

  return (
    <span className="yanxuan-roll-value" ref={ref}>
      <span className="sr-only">{unit ? `${value} ${unit}` : value}</span>
      <span className="yanxuan-roll-visual" aria-hidden="true">
        {[...value].map((c, i) =>
          /[0-9]/.test(c) ? (
            <span key={i} className="yanxuan-flap" style={{ '--digit-index': i } as CSSProperties}>
              <span className="yanxuan-flap-baseline">0</span>
              <span className="yanxuan-flap-rotor">
                <span className="yanxuan-flap-front">{c}</span>
                <span className="yanxuan-flap-back">{(Number(c) + 9) % 10}</span>
              </span>
            </span>
          ) : (
            <span key={i} className={c === '%' ? 'yanxuan-roll-percent' : undefined}>
              {c === ' ' ? '\u00a0' : c}
            </span>
          ),
        )}
        {unit && <span className="yanxuan-roll-unit">{unit}</span>}
        {arrow && (
          <svg
            className="yanxuan-roll-arrow"
            width="16"
            height="14"
            viewBox="0 0 16 14"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M6.7 3.1a1.5 1.5 0 0 1 2.6 0l5 8.7a1.5 1.5 0 0 1-1.3 2.2H3a1.5 1.5 0 0 1-1.3-2.2z"
            />
          </svg>
        )}
      </span>
    </span>
  );
}
