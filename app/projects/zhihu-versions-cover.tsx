import type { Language } from '../use-language';

const art = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/projects/zhihu-7-8`;

export function ZhihuVersionsCover({ lang }: { lang: Language }) {
  return (
    <div
      className="archive-cover-art portfolio-cover-bleed zhihu-versions-cover"
      data-archive-cover="zhihu-7-8"
      aria-hidden="true"
    >
      <div className="zhihu-cover-grid" />
      <div className="zhihu-cover-orbit">
        <img
          src={`${art}/cover-orbit.webp`}
          alt=""
          width={940}
          height={919}
          loading="lazy"
          decoding="async"
        />
      </div>
      <svg className="zhihu-cover-motif" viewBox="0 0 202 254" fill="none" focusable="false">
        <path
          d="M19 18h162v178h-63l-52 40v-40H19V18Z"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        <path
          d="M41 39h118v135h-48l-25 19v-19H41V39Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="5 5"
        />
        <circle cx="19" cy="18" r="4" fill="currentColor" />
        <circle cx="181" cy="196" r="4" fill="currentColor" />
      </svg>
      <div className="zhihu-cover-versions">
        <div className="zhihu-cover-version zhihu-cover-seven">
          <b>7.0</b>
          <span>{lang === 'zh' ? '品牌换新' : 'BRAND REFRESH'}</span>
        </div>
        <div className="zhihu-cover-version zhihu-cover-eight">
          <b>8.0</b>
          <span>{lang === 'zh' ? '社区体验' : 'COMMUNITY EXPERIENCE'}</span>
        </div>
      </div>
      <div className="zhihu-cover-phones">
        <img
          src={`${art}/home-v7.webp`}
          alt=""
          width={440}
          height={898}
          loading="lazy"
          decoding="async"
        />
        <img
          src={`${art}/welcome-v8.webp`}
          alt=""
          width={440}
          height={901}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
