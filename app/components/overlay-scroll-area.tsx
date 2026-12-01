'use client';

import { useCallback, useEffect, useRef } from 'react';
import type { ComponentPropsWithoutRef, PointerEvent } from 'react';

export function OverlayScrollArea({
  children,
  className = '',
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const drag = useRef<{ startY: number; startScroll: number; scrollPerPixel: number }>(null);

  const syncThumb = useCallback(() => {
    const area = viewport.current;
    const rail = track.current;
    const handle = thumb.current;
    if (!area || !rail || !handle) return;

    const maxScroll = area.scrollHeight - area.clientHeight;
    rail.hidden = maxScroll <= 0;
    if (rail.hidden) return;

    const trackHeight = rail.clientHeight;
    const height = Math.min(
      trackHeight,
      Math.max(24, (area.clientHeight / area.scrollHeight) * trackHeight),
    );
    const progress = Math.max(0, Math.min(1, area.scrollTop / maxScroll));
    handle.style.height = `${height}px`;
    handle.style.transform = `translateY(${progress * (trackHeight - height)}px)`;
  }, []);

  useEffect(() => {
    const area = viewport.current;
    const inner = content.current;
    if (!area || !inner) return;
    const observer = new ResizeObserver(syncThumb);
    observer.observe(area);
    observer.observe(inner);
    syncThumb();
    return () => {
      observer.disconnect();
      clearTimeout(hideTimer.current);
    };
  }, [syncThumb]);

  const onScroll = () => {
    const rail = track.current;
    if (!rail) return;
    syncThumb();
    rail.dataset.scrolling = '';
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => delete rail.dataset.scrolling, 650);
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    const area = viewport.current;
    const rail = track.current;
    if (event.button !== 0 || !event.isPrimary || !area || !rail) return;
    const travel = rail.clientHeight - event.currentTarget.getBoundingClientRect().height;
    if (travel <= 0) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    rail.dataset.dragging = '';
    drag.current = {
      startY: event.clientY,
      startScroll: area.scrollTop,
      scrollPerPixel: (area.scrollHeight - area.clientHeight) / travel,
    };
  };

  return (
    <div className="overlay-scroll-area">
      <div
        {...props}
        ref={viewport}
        className={`overlay-scroll-viewport ${className}`.trimEnd()}
        tabIndex={0}
        role="region"
        onScroll={onScroll}
      >
        <div ref={content}>{children}</div>
      </div>
      <div ref={track} className="overlay-scroll-track" aria-hidden="true" hidden>
        <div
          ref={thumb}
          className="overlay-scroll-thumb"
          onPointerDown={startDrag}
          onPointerMove={(event) => {
            const area = viewport.current;
            if (!area || !drag.current || !event.currentTarget.hasPointerCapture(event.pointerId))
              return;
            const { startY, startScroll, scrollPerPixel } = drag.current;
            area.scrollTop = startScroll + (event.clientY - startY) * scrollPerPixel;
          }}
          onLostPointerCapture={() => {
            drag.current = null;
            if (track.current) delete track.current.dataset.dragging;
          }}
        />
      </div>
    </div>
  );
}
