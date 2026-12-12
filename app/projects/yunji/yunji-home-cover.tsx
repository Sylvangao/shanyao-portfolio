import { imageSizes, responsiveImage } from '../../responsive-image';
export function YunjiHomeCover({ cover, basePath }: { cover: string; basePath: string }) {
  return (
    <div className="yunji-home-cover portfolio-cover-bleed" aria-hidden="true">
      <img
        src={`${basePath}${cover}`}
        {...responsiveImage(`${basePath}${cover}`, imageSizes.card)}
        alt=""
        width="4000"
        height="3000"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
export function YunjiHomeBrand({ basePath }: { basePath: string }) {
  return (
    <div className="project-cover-brand yunji-home-brand">
      <img
        className="yunji-home-logo"
        src={`${basePath}/projects/yunji/cover-logo-horizontal.svg`}
        alt=""
        width="321"
        height="91"
        decoding="async"
      />
      <img
        className="yunji-home-lexiang-logo"
        src={`${basePath}/projects/yunji/tencent-lexiang-logo.svg`}
        alt=""
        width="120"
        height="30"
        decoding="async"
      />
    </div>
  );
}
