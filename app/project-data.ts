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
  labels: string[];
};

export const projects: readonly Project[] = [
  {
    slug: 'yunji',
    company: 'TENCENT',
    companyZh: '腾讯',
    period: '2023—2025',
    cover: '/projects/yunji/cover-v2.png',
    coverLayout: 'bleed',
    en: 'Yunji · Content collaboration',
    zh: '云迹 · 企业内容协作',
    labels: ['SaaS', 'Product', 'Design system'],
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
    labels: ['Visual design', 'Presentation', 'Motion'],
    tone: 'coral',
  },
  {
    slug: 'digital-service',
    en: 'Digital service',
    zh: '数字化服务',
    labels: ['Website', 'Product'],
    tone: 'green',
  },
  {
    slug: 'enterprise-product',
    en: 'Enterprise product',
    zh: '企业产品',
    labels: ['SaaS', 'Enterprise', 'Design system'],
    tone: 'violet',
  },
  {
    slug: 'growth-experience',
    en: 'Growth experience',
    zh: '增长体验',
    labels: ['Product', 'Growth'],
    tone: 'amber',
  },
  {
    slug: 'ai-product',
    en: 'AI product',
    zh: 'AI 产品',
    labels: ['AI', 'Product', 'SaaS'],
    tone: 'cyan',
  },
] as const;
