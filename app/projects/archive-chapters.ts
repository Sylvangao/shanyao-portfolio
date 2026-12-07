import type { ArchiveSlug } from './archive-cover';

const reading = {
  context: ['项目与系统', 'Context & system'],
  bookshelf: ['首页与阅读', 'Home & reading'],
  identity: ['品牌与权益', 'Brand & benefits'],
  'member-shop': ['会员购', 'Member Store'],
  'product-extensions': ['独立产品', 'Standalone products'],
} as const;

const community = {
  context: ['项目背景', 'Context'],
  'visual-language': ['视觉语言', 'Visual system'],
  'emotional-design': ['社区表达', 'Community expression'],
  onboarding: ['引导与验证', 'Onboarding'],
  retrospective: ['项目复盘', 'Retrospective'],
} as const;

const flyme = {
  lifekit: ['智能设备', 'Smart devices'],
  weather: ['天气', 'Weather'],
  notes: ['便签', 'Notes'],
  maps: ['地图', 'Maps'],
} as const;

export const archiveChapterLabels: Record<
  ArchiveSlug,
  Partial<Record<string, readonly [string, string]>>
> = {
  'growth-experience': reading,
  'zhihu-7-8': community,
  'flyme-archive': flyme,
};
