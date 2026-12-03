'use client';

import { useEffect, useRef, useState } from 'react';
import {
  IconChevronLeft,
  IconChevronRight,
  IconPlayerPause,
  IconPlayerPlay,
} from '@tabler/icons-react';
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
const total = slides.length;
const slideId = (index: number) => String(index + 1).padStart(3, '0');
const wrap = (index: number) => (index + total) % total;

export function LaunchProjectStack({
  project,
  lang,
  basePath,
}: {
  project: Project;
  lang: 'zh' | 'en';
  basePath: string;
}) {
  const zh = lang === 'zh';
  const stack = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [play, setPlay] = useState<boolean | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const playing = play ?? !reduceMotion;

  useEffect(() => {
    const target = stack.current;
    if (!target) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReduceMotion(media.matches);
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncMotion();
    syncVisibility();
    media.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(target);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);
  useEffect(() => {
    if (!(playing && inView && pageVisible)) return;
    const timer = window.setInterval(() => setIndex((old) => wrap(old + 1)), 3600);
    return () => window.clearInterval(timer);
  }, [playing, inView, pageVisible]);

  function step(delta: number) {
    setPlay(false);
    setIndex((old) => wrap(old + delta));
  }

  return (
    <ProjectCard
      project={project}
      lang={lang}
      basePath={basePath}
      preview={
        <div className="launch-cover-stack" ref={stack} data-slide={slideId(index)}>
          {slides.map((copy, i) => {
            const distance = wrap(i - index);
            const layer = distance === total - 1 ? -1 : distance;
            // Keep the current slide, two below it and the one flipping away.
            if (layer > 2) return null;
            return (
              <div
                className="launch-cover-sheet"
                data-layer={layer}
                key={i}
                aria-hidden={distance !== 0}
              >
                <img
                  src={`${basePath}/projects/robot-launch/cover-slides/${slideId(i)}.jpeg`}
                  width="2048"
                  height="871"
                  alt={distance === 0 ? copy[zh ? 0 : 1] : ''}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            );
          })}
        </div>
      }
      controls={
        <div
          className="launch-cover-controls"
          role="group"
          aria-label={zh ? '发布会演示预览' : 'Launch slideshow'}
        >
          <button
            type="button"
            aria-label={zh ? '上一张' : 'Previous slide'}
            onClick={() => step(-1)}
          >
            <IconChevronLeft size={15} aria-hidden="true" />
          </button>
          <span aria-live={playing ? 'off' : 'polite'}>{`${index + 1} / ${total}`}</span>
          <button type="button" aria-label={zh ? '下一张' : 'Next slide'} onClick={() => step(1)}>
            <IconChevronRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={
              playing ? (zh ? '暂停轮播' : 'Pause slideshow') : zh ? '播放轮播' : 'Play slideshow'
            }
            onClick={() => setPlay(!playing)}
          >
            {playing ? (
              <IconPlayerPause size={14} aria-hidden="true" />
            ) : (
              <IconPlayerPlay size={14} aria-hidden="true" />
            )}
          </button>
        </div>
      }
    />
  );
}
