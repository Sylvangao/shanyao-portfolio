export function HearingCover({ zh, card = false }: { zh: boolean; card?: boolean }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  return (
    <div className={`hearing-cover${card ? ' hearing-cover-card' : ''}`} aria-hidden="true">
      <span className="hearing-cover-rings" />
      <div className="hearing-cover-type">
        <span>TENCENT SSV</span>
        <strong>
          {zh ? (
            '银发听力健康'
          ) : (
            <>
              Hearing care
              <br />
              for older adults
            </>
          )}
        </strong>
        <small>{zh ? '微信小程序 · 适老化设计' : 'Accessible design · WeChat'}</small>
      </div>
      <div className="hearing-cover-phone hearing-cover-phone-back">
        <img
          src={`${base}/projects/hearing-health/product-response.webp`}
          width="375"
          height="812"
          alt=""
          decoding="async"
          draggable={false}
        />
      </div>
      <div className="hearing-cover-phone hearing-cover-phone-front">
        <img
          src={`${base}/projects/hearing-health/cover-home.webp`}
          width="375"
          height="812"
          alt=""
          decoding="async"
          draggable={false}
        />
      </div>
    </div>
  );
}
