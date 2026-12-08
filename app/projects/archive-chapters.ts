import type { ArchiveSlug } from './archive-cover';

const reading = {
  context: ['项目与系统', 'Context & system'],
  bookshelf: ['首页与阅读', 'Home & reading'],
  identity: ['品牌与权益', 'Brand & benefits'],
  'member-shop': ['会员购', 'Member Store'],
  'product-extensions': ['独立产品', 'Standalone products'],
} as const;

const community = {
  context: ['7.0 品牌方向', '7.0 Brand direction'],
  'proposal-comparison': ['7.0 界面与规范', '7.0 UI & guidelines'],
  'emotional-design': ['8.0 社区体验', '8.0 Community experience'],
  onboarding: ['8.0 引导与反馈', '8.0 Onboarding & feedback'],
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
