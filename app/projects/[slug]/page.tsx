import { ArchiveCaseStudy } from '../archive-case-study';
import { isArchiveSlug } from '../archive-cover';
import { HearingCaseStudy } from '../hearing-case-study';
import { RobotLaunchCaseStudy } from '../robot-launch-case-study';
import type { Metadata } from 'next';
import { YunjiCaseStudy } from '../yunji-case-study';
import { notFound } from 'next/navigation';
import { projects } from '../../project-data';
import { canonical } from '../../seo';
import { ProjectDetailClient } from './project-detail-client';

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
  if (slug === 'yunji' || slug === 'product-experience')
    return {
      title: 'Tencent Yunji | Enterprise Collaboration UX Case Study',
      description:
        'How Shanyao Gao led early product design for Tencent Yunji, bringing documents, tasks and databases into a shared enterprise collaboration workspace.',
      alternates: canonical('/projects/yunji/'),
    };
  const project = projects.find((item) => item.slug === slug);
  return {
    title: `${project?.en ?? 'Project'} — Shanyao`,
    alternates: project ? canonical(`/projects/${project.slug}/`) : undefined,
  };
}
