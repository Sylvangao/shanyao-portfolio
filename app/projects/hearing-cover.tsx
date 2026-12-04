import type { LocalCopy } from './hearing-content';
import { HearingEntry, HearingListening } from './hearing-visuals';

export function HearingCover({ zh, card = false }: { zh: boolean; card?: boolean }) {
  const copy = (text: LocalCopy) => text[zh ? 0 : 1];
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
        <HearingListening copy={copy} />
      </div>
      <div className="hearing-cover-phone hearing-cover-phone-front">
        <HearingEntry copy={copy} compact />
      </div>
    </div>
  );
}
