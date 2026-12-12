import { OverlayScrollArea } from '../../components/overlay-scroll-area';
import { TiltCard } from '../../components/tilt-card';
import { TextReveal } from '../../text-reveal';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function YunjiMobileEvidence({ zh }: { zh: boolean }) {
  return (
    <div className="yunji-mobile-evidence">
      <div className="yunji-mobile-summary">
        <TiltCard as="section" className="yunji-evidence-card" data-reveal-surface>
          <p className="yunji-eyebrow">{zh ? '持续的数据建设' : 'ONGOING MEASUREMENT'}</p>
          <h3>
            <TextReveal>{zh ? '持续跟踪使用行为。' : 'Track usage over time.'}</TextReveal>
          </h3>
          <p>
            {zh
              ? '搭建移动端数据看板，整理 1—9 月的月度数据及阶段性使用行为记录，包含首页交互数据导出与错误数据过滤记录。'
              : 'Built the mobile dashboard and organized January–September monthly records and usage-behavior data, including home interaction exports and records of data-error filtering.'}
          </p>
          <dl className="yunji-research-stats">
            {[
              [zh ? '1—9 月' : 'Jan–Sep', zh ? '月度记录' : 'Monthly records'],
              [zh ? '行为数据' : 'Usage', zh ? '移动端跟踪' : 'Mobile tracking'],
              ['CSV / XLSX', zh ? '数据整理' : 'Data exports'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="yunji-evidence-preview">
            <OverlayScrollArea
              className="yunji-data-scroll"
              aria-label={
                zh
                  ? '移动端月度使用数据，可滚动浏览'
                  : 'Monthly mobile usage data, scroll to browse'
              }
            >
              <img
                src={`${basePath}/projects/yunji/mobile-data-archive.webp`}
                width="1426"
                height="1126"
                alt={
                  zh
                    ? '移动端月度数据与使用行为整理文件列表'
                    : 'Monthly mobile usage records and behavior reports'
                }
                loading="lazy"
              />
            </OverlayScrollArea>
            <span>
              {zh ? '月度使用数据 · 图内滚动 ↓' : 'Monthly usage data · Scroll to browse ↓'}
            </span>
          </div>
        </TiltCard>
        <TiltCard as="section" className="yunji-evidence-card" data-reveal-surface>
          <p className="yunji-eyebrow">
            {zh ? '用户研究 · 2025.09.30' : 'USER RESEARCH · SEPT 30, 2025'}
          </p>
          <h3>
            <TextReveal>{zh ? '验证高频任务体验。' : 'Validate frequent tasks.'}</TextReveal>
          </h3>
          <p>
            {zh
              ? '针对 8 月 18 日至 9 月 29 日期间的小程序正式版本，测试高频操作的可用性与易用性，输出研究报告与优化建议。'
              : 'Tested the usability of frequent tasks in the released mini program during August 18–September 29, producing a research report and recommendations.'}
          </p>
          <dl className="yunji-research-stats">
            {[
              ['21', zh ? '测试用户' : 'Participants'],
              ['87.07%', zh ? '任务成功率' : 'Task success'],
              ['4', zh ? '体验问题' : 'Issues'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <figure className="yunji-report-preview">
            <img
              src={`${basePath}/projects/yunji/mini-program-research-preview.webp`}
              width="900"
              height="1814"
              alt={
                zh
                  ? '用户调研报告模糊概览，不展示原文细节'
                  : 'Blurred overview of the research report; source details are withheld'
              }
              loading="lazy"
            />
            <figcaption>
              {zh
                ? '小程序高频任务可用性测试报告'
                : 'Usability report on frequent Mini Program tasks'}
            </figcaption>
          </figure>
        </TiltCard>
      </div>
      <p className="yunji-research-note">
        {zh
          ? '报告计分口径：操作卡顿或有疑问计 50%，无法自主完成计 0%；上述数据为测试结果，并非优化后的提升幅度。'
          : 'Report scoring: hesitation or uncertainty counted as 50%; inability to complete independently counted as 0%. These are test results, not post-improvement gains.'}
      </p>
    </div>
  );
}
