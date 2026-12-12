import { ArchiveCaseStudy } from '../archive/archive-case-study';
import { isArchiveSlug } from '../archive/archive-cover';
import { HearingCaseStudy } from '../hearing/hearing-case-study';
import { RobotLaunchCaseStudy } from '../robot-launch/robot-launch-case-study';
import type { Metadata } from 'next';
import { YunjiCaseStudy } from '../yunji/yunji-case-study';
import { notFound } from 'next/navigation';
import { projects } from '../../project-data';
import { canonical, siteUrl } from '../../seo';
import { ProjectDetailClient } from './project-detail-client';

const caseSharing: Readonly<Partial<Record<string, { description: string; image: string }>>> = {
  yunji: {
    image: '/projects/yunji/cover-home.png',
    description:
      'How Shanyao Gao led early product design for Tencent Yunji, bringing documents, tasks and databases into a shared enterprise collaboration workspace.',
  },
  'growth-experience': {
    image: '/projects/growth-experience/app-store-feature-aligned.webp',
    description:
      'How Zhihu Yanxuan grew from paid content into a membership service with a dedicated reading experience, community benefits, and a member store.',
  },
  'robot-launch': {
    image: '/projects/robot-launch/launch-stage-retouched.webp',
    description:
      'How Shanyao Gao designed the key visual, imagery, and Keynote motion for X Square Robot’s WALL-B launch, delivering over 110 slides in about a week.',
  },
  'zhihu-7-8': {
    image: '/projects/zhihu-7-8/cover-detail-1280.webp',
    description:
      'How Zhihu 7.0 brought a refreshed brand into everyday interactions and Zhihu 8.0 improved onboarding and made the community experience more human.',
  },
  'hearing-health': {
    image: '/projects/hearing-health/home-cover.webp',
    description:
      'A Tencent SSV WeChat Mini Program for older adults, designed to make hearing screening easier to start, follow, and discuss with family.',
  },
  'flyme-archive': {
    image: '/projects/flyme-archive/flyme.webp',
    description:
      'Selected interface work by Shanyao Gao for Meizu Flyme from 2014 to 2016, covering LifeKit smart-device controls, Weather, Notes, and Maps.',
  },
};

export function generateStaticParams() {
  return [...projects.map(({ slug }) => ({ slug })), { slug: 'product-experience' }];
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === 'yunji' || slug === 'product-experience') return <YunjiCaseStudy />;
  if (slug === 'robot-launch') return <RobotLaunchCaseStudy />;
  if (slug === 'hearing-health') return <HearingCaseStudy />;
  if (isArchiveSlug(slug)) return <ArchiveCaseStudy slug={slug} />;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <ProjectDetailClient project={project} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = slug === 'product-experience' ? 'yunji' : slug;
  const project = projects.find((item) => item.slug === canonicalSlug);
  if (!project) return { title: 'Project — Shanyao' };

  const path = `/projects/${project.slug}/`;
  const title =
    project.slug === 'yunji'
      ? 'Tencent Yunji | Enterprise Collaboration UX Case Study'
      : `${project.en} — Shanyao`;
  const sharing = caseSharing[project.slug];
  if (!sharing) return { title, alternates: canonical(path) };

  const { description, image } = sharing;
  const images = [{ url: new URL(image, siteUrl), alt: project.en }];
  return {
    title,
    description,
    alternates: canonical(path),
    openGraph: { title, description, images, url: new URL(path, siteUrl), type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
