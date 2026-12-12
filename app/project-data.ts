import { type ArchiveSlug } from './projects/archive/archive-cover';
import { archiveCases } from './projects/archive/archive-content';

type Tag = readonly [en: string, zh: string];
type ProjectTags = readonly [Tag, Tag, Tag];

const archiveTags = {
  'growth-experience': [
    ['Subscriptions', '订阅体验'],
    ['Growth', '会员增长'],
    ['Design system', '设计系统'],
  ],
  'zhihu-7-8': [
    ['Rebrand', '品牌焕新'],
    ['Emotional UX', '情感化设计'],
    ['Onboarding', '新手引导'],
  ],
  'flyme-archive': [
    ['UI design', '界面设计'],
    ['System apps', '系统应用'],
    ['Smart home', '智能家居'],
  ],
} as const satisfies Record<ArchiveSlug, ProjectTags>;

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
  labels: ProjectTags;
};

function archiveProject(slug: ArchiveSlug): Project {
  const project = archiveCases.find((entry) => entry.slug === slug);
  if (!project) throw new Error(`Missing archive project: ${slug}`);
  const { title, company, period, tone } = project;
  return {
    slug,
    en: title[1],
    zh: title[0],
    company: company[1],
    companyZh: company[0],
    period,
    tone,
    labels: archiveTags[slug],
  };
}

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
      ['Collaboration', '内容协作'],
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
      ['Keynote', '发布会演示'],
      ['Storytelling', '技术叙事'],
      ['Motion', '动效设计'],
    ],
    tone: 'coral',
  },
  archiveProject('growth-experience'),
  archiveProject('zhihu-7-8'),
  {
    slug: 'hearing-health',
    company: 'TENCENT SSV',
    companyZh: '腾讯 SSV',
    period: '2022',
    en: 'Hearing care for older adults',
    zh: '银发听力健康',
    labels: [
      ['Hearing care', '听力健康'],
      ['Age-friendly', '适老化设计'],
      ['Mini app', '小程序'],
    ],
    tone: 'green',
  },
  archiveProject('flyme-archive'),
] as const;
