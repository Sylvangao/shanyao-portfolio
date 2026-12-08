import type { CSSProperties } from 'react';

const art = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/projects/zhihu-7-8`;

export function ZhihuVersionsCover() {
  return (
    <div
      className="archive-cover-art portfolio-cover-bleed zhihu-versions-cover"
      data-archive-cover="zhihu-7-8"
      aria-hidden="true"
    >
      <div
        className="zhihu-cover-artwork zhihu-cover-native-stage"
        style={
          {
            '--zhihu-cover-motion-art': `url("${art}/cover-native-float.svg")`,
            '--zhihu-cover-still-art': `url("${art}/cover-native-still.svg")`,
          } as CSSProperties
        }
      >
        <img
          className="zhihu-cover-native-phones"
          src={`${art}/cover-native-phones-560.png`}
          srcSet={`${art}/cover-native-phones-384.png 384w, ${art}/cover-native-phones-560.png 560w, ${art}/cover-native-phones-768.png 768w, ${art}/cover-native-phones-1080.png 1080w`}
          sizes="(max-width: 760px) 41vw, (max-width: 1200px) 20vw, 250px"
          alt=""
          width={1787}
          height={3389}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}

export function ZhihuVersionsDetailHero({ zh }: { zh: boolean }) {
  return (
    <figure
      className="yunji-width archive-hero-art zhihu-versions-hero"
      data-language={zh ? 'zh' : 'en'}
    >
      <img
        className="zhihu-versions-hero-art"
        src={`${art}/cover-detail-2048.webp`}
        srcSet={`${art}/cover-detail-900.webp 900w, ${art}/cover-detail-1280.webp 1280w, ${art}/cover-detail-2048.webp 2048w`}
        sizes="(max-width: 650px) 132vw, (max-width: 1220px) 100vw, 1180px"
        alt={
          zh
            ? '知乎首页与生日惊喜界面，两台手机旁是站在星球上的刘看山'
            : 'Zhihu’s home feed and birthday surprise screens, beside Liu Kanshan on a planet'
        }
        width={2048}
        height={905}
        decoding="async"
        fetchPriority="high"
      />
      <figcaption className="zhihu-versions-hero-type">
        <img
          className="zhihu-versions-hero-mark"
          src={`${art}/brand-app-icon.webp`}
          width={260}
          height={263}
          alt={zh ? '知乎' : 'Zhihu'}
          decoding="async"
        />
        <strong className="zhihu-versions-hero-title">
          <span>{zh ? '7.0 品牌焕新' : '7.0 Brand refresh'}</span>
          <span>{zh ? '8.0 情感体验' : '8.0 Emotional UX'}</span>
        </strong>
        <p>
          {zh
            ? '7.0 统一了品牌与界面的视觉语言。8.0 从新手引导到生日惊喜，让社区体验更有温度。'
            : '7.0 unified the brand and interface. 8.0 brought a warmer touch to onboarding and community moments like birthdays.'}
        </p>
      </figcaption>
    </figure>
  );
}
