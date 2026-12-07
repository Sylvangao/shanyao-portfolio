'use client';

import { imageSizes, responsiveImage } from './responsive-image';
import { useEffect, useRef, useState } from 'react';
import Stack from './components/react-bits/stack';
import { PREVIEW_STACK_INTERVAL_MS } from './preview-stack-timing';

const slideId = (index: number) => String(index + 1).padStart(3, '0');

export function ProjectCoverStack({
  slides,
  width,
  height,
  archiveSlug,
}: {
  slides: readonly { src: string; alt: string }[];
  width: number;
  height: number;
  archiveSlug?: string;
}) {
  const total = slides.length;
  const stack = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set());
  const [pageVisible, setPageVisible] = useState(false);
  const [inView, setInView] = useState(false);
  const next = (index + 1) % total;
  const upcoming = (index + 2) % total;

  useEffect(() => {
    const target = stack.current;
    if (!target) return;
    const sync = () => setPageVisible(!document.hidden);
    sync();
    document.addEventListener('visibilitychange', sync);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(target);
    return () => {
      document.removeEventListener('visibilitychange', sync);
      observer.disconnect();
    };
  }, []);

  const recordLoad = (i: number) => {
    setLoaded((current) => (current.has(i) ? current : new Set(current).add(i)));
  };
  const rotating = pageVisible && inView && loaded.has(index) && loaded.has(next);

  return (
    <div className="launch-cover-composition" data-archive-cover={archiveSlug}>
      <div
        className="launch-cover-stack"
        ref={stack}
        style={{ aspectRatio: width / height }}
        data-slide={slideId(index)}
        data-rotating={rotating}
        data-ready={loaded.has(index) && loaded.has(next)}
        data-in-view={inView}
        data-page-visible={pageVisible}
      >
        <Stack
          layout="fan"
          visible={3}
          frame={0}
          interactive={false}
          autoplay={rotating}
          autoplayDelay={PREVIEW_STACK_INTERVAL_MS}
          onChange={setIndex}
          cards={slides.map(({ src, alt }, i) =>
            i === index || i === next || i === upcoming || loaded.has(i) ? (
              <img
                key={i}
                src={src}
                {...responsiveImage(src, imageSizes.card)}
                width={width}
                height={height}
                alt={alt}
                decoding="async"
                loading={inView && (i === index || i === next || i === upcoming) ? 'eager' : 'lazy'}
                draggable={false}
                onLoad={() => recordLoad(i)}
                ref={(image) => {
                  if (image?.complete && image.naturalWidth) recordLoad(i);
                }}
              />
            ) : null,
          )}
        />
      </div>
    </div>
  );
}
