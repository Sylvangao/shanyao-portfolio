import { archiveCases } from './projects/archive-content';

export type Project = {
  slug: string;
  en: string;
  zh: string;
  tone: string;
  company?: string;
  companyZh?: string;
  period?: string;
  cover?: string;
  coverLayout?: 'bleed';
  labels: readonly (readonly [string, string])[];
};

export const projects: readonly Project[] = [
  {
    slug: 'yunji',
    company: 'TENCENT',
    companyZh: '腾讯',
    period: '2023—2026',
    cover: '/projects/yunji/cover-home.png',
    coverLayout: 'bleed',
    en: 'Yunji · Content collaboration',
    zh: '云迹 · 企业内容协作',
    labels: [
      ['SaaS', 'SaaS'],
      ['Product', '产品设计'],
      ['Design system', '设计系统'],
    ],
    tone: 'blue',
  },
  {
    slug: 'robot-launch',
    cover: '/projects/robot-launch/cover-draft.png',
    company: 'X SQUARE ROBOT',
    companyZh: '自变量机器人',
    period: '2026',
    en: 'X Square Robot · Launch presentation',
    zh: '自变量机器人 · 发布会演示设计',
    labels: [
      ['Visual design', '视觉设计'],
      ['Presentation', '演示设计'],
      ['Motion', '动效'],
    ],
    tone: 'coral',
  },
  {
    slug: 'hearing-health',
    company: 'TENCENT SSV',
    companyZh: '腾讯 SSV',
    period: '2022',
    en: 'Hearing care for older adults',
    zh: '银发听力健康',
    labels: [
      ['Product design', '产品设计'],
      ['Accessibility', '适老化'],
      ['Mini Program', '小程序'],
    ],
    tone: 'green',
  },
  ...archiveCases.map(({ slug, title, company, period, labels, tone }): Project => ({
    slug,
    en: title[1],
    zh: title[0],
    company: company[1],
    companyZh: company[0],
    period,
    tone,
    labels: labels.map(([zh, en]) => [en, zh]),
  })),
] as const;
