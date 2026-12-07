'use client';

import { useEffect, useRef, useState } from 'react';
import Stack from './components/react-bits/stack';
import { PREVIEW_STACK_INTERVAL_MS } from './preview-stack-timing';
import { ProjectCard } from './project-card';
import type { Project } from './project-data';

const slides = [
  ['发布会主视觉：一个家庭成员的诞生', 'Opening visual: The Birth of a Family Member'],
  ['四肢发达，头脑简单', 'Physically capable, limited in reasoning'],
  [
    '5.4 亿年前，地球生物第一次有了视觉',
    'The presentation introduces the emergence of vision 540 million years ago',
  ],
  ['同一个玻璃杯在四种环境中的样子', 'The same glass in four different settings'],
  [
    '只会背答案的考生，永远无法考试及格',
    'An exam-paper analogy for the limits of memorizing answers',
  ],
  ['模仿是 VLA 的天花板', 'Imitation is the ceiling for vision-language-action models'],
  ['多模态输入与输出图解', 'A diagram of multimodal inputs and outputs'],
  [
    '机器人本体感知：身高、体积、宽度和臂展',
    'Robot body awareness: height, volume, width and reach',
  ],
  ['更强的场景适应性', 'Adapting to more varied environments'],
  ['原生多模态记忆，持续自我更新', 'Native multimodal memory that keeps updating'],
  ['发布会场景：机器人在厨房洗碗', 'Launch illustration: a robot washing dishes'],
  ['让一个硅基智能体成为家庭的一员', 'Inviting a silicon-based intelligence into the family'],
] as const;
const coverLogos = {
  zh: { file: 'cover-logo.svg', width: 327, height: 70 },
  en: { file: 'cover-logo-en.svg', width: 545, height: 81 },
} as const;

const total = slides.length;
const slideId = (index: number) => String(index + 1).padStart(3, '0');

export function LaunchProjectStack({
  project,
  lang,
  basePath,
}: {
  project: Project;
  lang: 'zh' | 'en';
  basePath: string;
}) {
  const logo = coverLogos[lang];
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
    <ProjectCard
      project={project}
      lang={lang}
      basePath={basePath}
      brand={
        <img
          className="launch-cover-logo"
          src={`${basePath}/projects/robot-launch/${logo.file}`}
          width={logo.width}
          height={logo.height}
          alt=""
          decoding="async"
          draggable={false}
        />
      }
      preview={
        <div className="launch-cover-composition">
          <div
            className="launch-cover-stack"
            ref={stack}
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
              cards={slides.map((copy, i) =>
                i === index || i === next || i === upcoming || loaded.has(i) ? (
                  <img
                    key={i}
                    src={`${basePath}/projects/robot-launch/cover-slides/${slideId(i)}.jpeg`}
                    width="2048"
                    height="871"
                    alt={copy[lang === 'zh' ? 0 : 1]}
                    decoding="async"
                    loading={
                      i === index || (inView && (i === next || i === upcoming)) ? 'eager' : 'lazy'
                    }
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
      }
    />
  );
}
