export function YunjiHomeCover({
  lang,
  cover,
  basePath,
}: {
  lang: 'en' | 'zh';
  cover: string;
  basePath: string;
}) {
  return (
    <div className="yunji-home-cover portfolio-cover-bleed" aria-hidden="true">
      <img src={`${basePath}${cover}`} alt="" width="4000" height="3000" loading="lazy" />
      <img
        className="yunji-home-logo"
        src={`${basePath}/projects/yunji/cover-logo-${lang}.svg?v=2`}
        alt=""
        width={lang === 'zh' ? 542 : 1030}
        height="90"
        decoding="async"
      />
    </div>
  );
}
