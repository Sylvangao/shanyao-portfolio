'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type Point = readonly [number, number];
const secondsPerAct = 6;
const steady = 0.49;
const count = 76;
const ease = (n: number) => n * n * (3 - 2 * n);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const toNumber = (n: number) => Math.round(n * 10) / 10;
function sample(path: SVGPathElement, normalize: boolean) {
  const length = path.getTotalLength();
  const box = path.getBBox();
  const scale = normalize ? 86 / Math.max(1, box.width, box.height) : 1;
  return Array.from({ length: count }, (_, i) => {
    const p = path.getPointAtLength((i / count) * length);
    return normalize
      ? ([(p.x - box.x - box.width / 2) * scale, (p.y - box.y - box.height / 2) * scale] as const)
      : ([p.x, p.y] as const);
  });
}
function signedArea(points: Point[]) {
  return points.reduce((area, [x, y], i) => {
    const [nx, ny] = points[(i + 1) % count];
    return area + x * ny - nx * y;
  }, 0);
}
function pair(from: Point[], to: Point[]) {
  const target = Math.sign(signedArea(from)) === Math.sign(signedArea(to)) ? to : [...to].reverse();
  let best = 0,
    distance = Infinity;
  for (let offset = 0; offset < count; offset++) {
    let next = 0;
    for (let i = 0; i < count; i++) {
      const [x, y] = from[i],
        [xx, yy] = target[(i + offset) % count];
      next += (x - xx) ** 2 + (y - yy) ** 2;
    }
    if (next < distance) {
      distance = next;
      best = offset;
    }
  }
  return Array.from({ length: count }, (_, i) => target[(i + best) % count]);
}
function contour(from: Point[], to: Point[], w: number) {
  const p = from.map(([x, y], i) => [mix(x, to[i][0], w), mix(y, to[i][1], w)] as const);
  const last = p[count - 1];
  let d = `M${toNumber((last[0] + p[0][0]) / 2)} ${toNumber((last[1] + p[0][1]) / 2)}`;
  for (let i = 0; i < count; i++) {
    const [x, y] = p[i],
      [nx, ny] = p[(i + 1) % count];
    d += `Q${toNumber(x)} ${toNumber(y)} ${toNumber((x + nx) / 2)} ${toNumber((y + ny) / 2)}`;
  }
  return d + 'Z';
}
function bezier(from: Point, c1: Point, c2: Point, to: Point, t: number): Point {
  const a = 1 - t,
    a2 = a * a,
    t2 = t * t;
  return [
    a2 * a * from[0] + 3 * a2 * t * c1[0] + 3 * a * t2 * c2[0] + t2 * t * to[0],
    a2 * a * from[1] + 3 * a2 * t * c1[1] + 3 * a * t2 * c2[1] + t2 * t * to[1],
  ];
}
const poses: Point[] = [
  [424, 724],
  [464, 679],
  [244, 685],
];
const handles: [Point, Point][] = [
  [
    [450, 746],
    [503, 712],
  ],
  [
    [470, 735],
    [306, 766],
  ],
  [
    [265, 742],
    [380, 768],
  ],
];

export function YanxuanDetailMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const main = node.querySelector<SVGPathElement>('[data-morph-main]');
    const diver = node.querySelector<SVGPathElement>('[data-morph-diver]');
    const shell = [...node.querySelectorAll<SVGPathElement>('[data-morph-shell]')].map((p) =>
      sample(p, false),
    );
    const swimmer = [...node.querySelectorAll<SVGPathElement>('[data-morph-pose]')].map((p) =>
      sample(p, true),
    );
    const depth = [...node.querySelectorAll<SVGGElement>('[data-morph-depth]')];
    const icons = [...node.querySelectorAll<SVGGElement>('[data-morph-icon]')];
    const sky = [...node.querySelectorAll<SVGGElement>('[data-morph-sky]')];
    if (!main || !diver || shell.length !== 3 || swimmer.length !== 3) return;
    const nextShell = shell.map((shape, i) => pair(shape, shell[(i + 1) % 3]));
    const nextSwimmer = swimmer.map((shape, i) => pair(shape, swimmer[(i + 1) % 3]));
    let frame = 0,
      last = 0,
      seconds = 0,
      visible = false;
    const draw = () => {
      const clock = preference.matches ? 0 : seconds % (3 * secondsPerAct);
      const act = Math.floor(clock / secondsPerAct);
      const next = (act + 1) % 3;
      const t = (clock % secondsPerAct) / secondsPerAct;
      const weight = ease(Math.max(0, (t - steady) / (1 - steady)));
      const [a, b] = handles[act];
      const [x, y] = bezier(poses[act], a, b, poses[next], weight);
      main.setAttribute('d', contour(shell[act], nextShell[act], weight));
      diver.setAttribute('d', contour(swimmer[act], nextSwimmer[act], weight));
      const drift = preference.matches ? 0 : Math.sin(clock * 3.6) * 1.55;
      const tilt = preference.matches ? 0 : Math.sin(clock * 2.6) * 3;
      diver.setAttribute(
        'transform',
        `translate(${toNumber(x)},${toNumber(y + drift)}) rotate(${toNumber(tilt)})`,
      );
      node.dataset.sequenceAct = String(act + 1);
      node.dataset.sequenceMix = weight.toFixed(3);
      for (const layers of [sky, depth, icons]) {
        for (const layer of layers) {
          const scene = Number(
            layer.dataset.morphSky ?? layer.dataset.morphDepth ?? layer.dataset.morphIcon,
          );
          const v = scene === act ? 1 - weight : scene === next ? weight : 0;
          layer.style.visibility = v > 0.008 ? 'visible' : 'hidden';
          if (layer.dataset.morphSky != null) {
            layer.setAttribute(
              'transform',
              `translate(342 501) scale(${mix(0.86, 1, v)} ${Math.max(0.005, v)}) translate(-342 -501)`,
            );
          } else if (layer.dataset.morphDepth != null) {
            layer.setAttribute(
              'transform',
              `translate(347 501) rotate(${(scene === act ? 1 : -1) * (1 - v) * 12}) scale(${Math.max(0.005, v)}) translate(-347 -501)`,
            );
          } else {
            const s = Math.max(0.003, ease(v));
            layer.setAttribute(
              'transform',
              `translate(340 615) scale(${s} ${s}) translate(-340 -615)`,
            );
          }
        }
      }
    };
    const tick = (now: number) => {
      frame = 0;
      if (preference.matches || document.hidden || !visible) return;
      if (last) seconds += Math.min(0.07, (now - last) / 1000);
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      draw();
      if (visible && !document.hidden && !preference.matches) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio > 0.05;
        sync();
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    preference.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    draw();
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div
      ref={root}
      className="portfolio-cover yanxuan-cover yanxuan-detail-scene yanxuan-launch-scene"
      data-detail-cover="growth-experience"
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
