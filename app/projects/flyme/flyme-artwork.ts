const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const directory = `${basePath}/projects/flyme-archive`;

export const flymeArtwork = {
  width: 2880,
  height: 1800,
  logo: `${directory}/cover-logo.svg`,
  hero: `${directory}/flyme.webp`,
  sections: {
    lifekit: [
      { src: `${directory}/lifekit.webp`, alt: ['LifeKit 烤箱计时器', 'LifeKit oven timer'] },
      {
        src: `${directory}/lifekit-screens.webp`,
        alt: ['LifeKit 设备控制与数据界面', 'LifeKit device controls and data views'],
      },
    ],
    weather: [
      {
        src: `${directory}/weather.webp`,
        alt: ['Flyme 5 天气应用的五种天气界面', 'Five weather conditions in Flyme 5 Weather'],
      },
    ],
    notes: [
      {
        src: `${directory}/notes.webp`,
        alt: ['Flyme 5 便签的分组、列表与编辑界面', 'Flyme 5 Notes groups, list, and editor'],
      },
    ],
    maps: [
      {
        src: `${directory}/maps.webp`,
        alt: [
          'Flyme 5 地图的路线规划、浏览和导航界面',
          'Flyme 5 Maps route planning, browsing, and navigation',
        ],
      },
    ],
  },
} as const;
