import type { ArchiveSlug } from './archive-cover';

const reading = {
  context: ['背景与研究', 'Context & research'],
  bookshelf: ['续读与验证', 'Reading & testing'],
  'content-detail': ['内容详情', 'Content details'],
  'design-system': ['系统与权益', 'System & benefits'],
  retrospective: ['项目复盘', 'Retrospective'],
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
  notes: ['便签与地图', 'Notes & maps'],
  retrospective: ['项目复盘', 'Retrospective'],
} as const;

export const archiveChapterLabels: Record<
  ArchiveSlug,
  Partial<Record<string, readonly [string, string]>>
> = {
  'growth-experience': reading,
  'zhihu-7-8': community,
  'flyme-archive': flyme,
};
