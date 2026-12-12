import { imageSizes, responsiveImage } from '../../responsive-image';
const coverAssets = '/projects/hearing-health';

function HearingArtwork({ basePath }: { basePath: string }) {
  return (
    <div className="hearing-cover-art">
      <div className="hearing-cover-ripples">
        <span />
        <span />
        <span />
      </div>
      <img
        className="hearing-cover-image"
        src={`${basePath}${coverAssets}/home-cover.webp`}
        {...responsiveImage(`${basePath}${coverAssets}/home-cover.webp`, imageSizes.card)}
        loading="lazy"
        width="2400"
        height="1899"
        alt=""
        decoding="async"
        draggable={false}
      />
    </div>
  );
}

export function HearingHomeCover({ basePath }: { basePath: string }) {
  return (
    <div className="hearing-cover-card portfolio-cover-bleed" aria-hidden="true">
      <HearingArtwork basePath={basePath} />
    </div>
  );
}

export function HearingHomeBrand({ basePath }: { basePath: string }) {
  return (
    <div className="project-cover-brand hearing-home-brand">
      <img
        className="hearing-home-product-logo"
        src={`${basePath}${coverAssets}/hearing-health-logo.svg`}
        width="820"
        height="135"
        alt=""
        decoding="async"
      />
      <img
        className="hearing-home-ssv-logo"
        src={`${basePath}${coverAssets}/tencent-ssv-logo.svg`}
        width="304"
        height="75"
        alt=""
        decoding="async"
      />
    </div>
  );
}

export function HearingCover({ zh }: { zh: boolean }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  return (
    <div className="hearing-cover" aria-hidden="true">
      <HearingArtwork basePath={basePath} />
      <div className="hearing-cover-type">
        <img
          src={`${basePath}${coverAssets}/tencent-ssv-logo.svg`}
          width="304"
          height="75"
          alt=""
          decoding="async"
        />
        <strong>{zh ? '银发听力健康' : 'Hearing care for older adults'}</strong>
        <small>{zh ? '微信小程序 · 适老化设计' : 'Accessible design · WeChat'}</small>
      </div>
    </div>
  );
}
