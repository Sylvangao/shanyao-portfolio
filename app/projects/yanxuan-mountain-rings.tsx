'use client';

import { useEffect, useRef } from 'react';

const LOGICAL_WIDTH = 2000;
const LOGICAL_HEIGHT = 1500;
// Same three staggered pulses and six-second period as the hearing cover.
const pulseCount = 3;
const cycleSeconds = 6;
const origin = { x: 990, y: 536 };
// The split SVGs retain both original contours, gradients and Gaussian blur values:
// foreground 1.8 design units, background 4.8. The animation moves those assets only.
const source = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/projects/growth-experience`;
const layers = [
  { file: 'ocean-ridge-far.svg', strength: 0.93, dx: -30, span: 0.82, rise: 0.67 },
  { file: 'ocean-ridge-near.svg', strength: 0.98, dx: 13, span: 0.64, rise: 0.88 },
  { file: 'ocean-ridge-far.svg', strength: 0.78, dx: 43, span: 0.73, rise: 0.81 },
] as const;

function smooth(start: number, end: number, t: number) {
  const x = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return x * x * (3 - 2 * x);
}

function geometry(ctx: CanvasRenderingContext2D, seconds: number, ridges: HTMLImageElement[]) {
  ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, LOGICAL_WIDTH, origin.y + 1);
  ctx.clip();

  function draw(img: HTMLImageElement, x: number, y: number, opacity: number, dx = 0) {
    if (!img.complete || !img.naturalWidth) return;
    ctx.save();
    ctx.translate(origin.x + dx, origin.y);
    ctx.scale(x, y);
    ctx.translate(-origin.x, -origin.y);
    ctx.globalAlpha = opacity;
    ctx.drawImage(img, 0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    ctx.restore();
  }

  // Let the moving silhouettes carry the scene. The near contour is only a faint anchor.
  const pulses = layers.map((layer, i) => ({
    ...layer,
    ridge: ridges[i],
    phase: (seconds / cycleSeconds + i / pulseCount + 0.19) % 1,
  }));
  for (const { ridge, phase, strength, dx, span, rise } of pulses.sort(
    (a, b) => b.phase - a.phase,
  )) {
    const envelope = smooth(0, 0.13, phase) * (1 - smooth(0.46, 0.94, phase));
    draw(ridge, 0.88 + phase * span, 0.88 + phase * rise, strength * envelope, dx * (0.48 + phase));
  }
  draw(ridges[1], 0.96, 0.91, 0.26);
  ctx.restore();
}

export function YanxuanMountainRings() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = ref.current;
    const ctx = node?.getContext('2d');
    if (!node || !ctx) return;
    const ridges = layers.map(() => new Image());
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let time = 0;
    let last = 0;
    let frame = 0;
    const paint = () => {
      ctx.setTransform(node.width / LOGICAL_WIDTH, 0, 0, node.height / LOGICAL_HEIGHT, 0, 0);
      geometry(ctx, preference.matches ? 0 : time, ridges);
    };
    function tick(now: number) {
      frame = 0;
      if (preference.matches || !visible || document.hidden) return;
      if (last) time += Math.min(0.08, (now - last) / 1000);
      last = now;
      paint();
      frame = requestAnimationFrame(tick);
    }
    const sync = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      paint();
      if (visible && !preference.matches && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const w = Math.max(
        640,
        Math.min(1600, Math.round(node.clientWidth * Math.min(2, window.devicePixelRatio))),
      );
      node.width = w;
      node.height = Math.round(w * 0.75);
      paint();
    };
    ridges.forEach((image, i) => {
      image.onload = paint;
      image.src = `${source}/${layers[i].file}`;
    });
    const ro = new ResizeObserver(resize);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    ro.observe(node);
    io.observe(node);
    resize();
    preference.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      ridges.forEach((image) => {
        image.onload = null;
      });
      ro.disconnect();
      io.disconnect();
      preference.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return (
    <canvas
      className="yanxuan-ocean-layer yanxuan-mountain-canvas"
      data-pulse-count={pulseCount}
      width={1000}
      height={750}
      ref={ref}
      aria-hidden="true"
    />
  );
}
