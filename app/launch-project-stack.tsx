'use client';

import { ProjectCoverStack } from './project-cover-stack';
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
        <ProjectCoverStack
          width={2048}
          height={871}
          slides={slides.map((copy, index) => ({
            src: `${basePath}/projects/robot-launch/cover-slides/${slideId(index)}.jpeg`,
            alt: copy[lang === 'zh' ? 0 : 1],
          }))}
        />
      }
    />
  );
}
