export function YunjiHomeCover({ cover, basePath }: { cover: string; basePath: string }) {
  return (
    <div className="yunji-home-cover portfolio-cover-bleed" aria-hidden="true">
      <img src={`${basePath}${cover}`} alt="" width="4000" height="3000" loading="lazy" />
      <img
        className="yunji-home-logo"
        src={`${basePath}/projects/yunji/cover-logo-horizontal.svg`}
        alt=""
        width="321"
        height="91"
        decoding="async"
      />
    </div>
  );
}
