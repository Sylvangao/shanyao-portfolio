import type { CSSProperties } from 'react';
import type { Language } from '../../use-language';
import { ProjectCoverStack } from '../../project-cover-stack';
import { flymeArtwork } from '../flyme/flyme-artwork';
import { YanxuanMountainRings } from '../yanxuan/yanxuan-mountain-rings';
import { YanxuanDetailMotion } from '../yanxuan/yanxuan-detail-motion';
import { ZhihuVersionsCover } from '../zhihu-versions/zhihu-versions-cover';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const yanxuan = `${basePath}/projects/growth-experience`;

const design = {
  'growth-experience': {
    paper: '#fbf6ee',
    accent: '#ecd9b8',
    panels: [0, 2, 1],
  },
  'zhihu-7-8': {},
} as const;

export type ArchiveSlug = keyof typeof design | 'flyme-archive';

export function isArchiveSlug(slug: string): slug is ArchiveSlug {
  return slug === 'flyme-archive' || Object.hasOwn(design, slug);
}

export function ArchiveCoverBrand({ slug }: { slug: ArchiveSlug; lang: Language }) {
  if (slug === 'growth-experience') {
    return (
      <span className="project-cover-brand yanxuan-cover-brand">
        <img
          src={`${yanxuan}/cover-logo.png`}
          width={841}
          height={148}
          alt=""
          decoding="async"
          draggable={false}
        />
      </span>
    );
  }
  if (slug === 'flyme-archive') {
    return (
      <span className="project-cover-brand">
        <img
          src={flymeArtwork.logo}
          width={440}
          height={158}
          alt=""
          decoding="async"
          draggable={false}
        />
      </span>
    );
  }
  return (
    <span className="project-cover-brand zhihu-version-brand">
      <img
        src={`${basePath}/projects/zhihu-7-8/brand-app-icon.webp`}
        width={260}
        height={263}
        alt=""
        decoding="async"
        draggable={false}
      />
    </span>
  );
}

export function YanxuanHomeBrand() {
  return (
    <span className="project-cover-brand">
      <img
        src={`${yanxuan}/home-logo.svg`}
        width={185}
        height={86}
        alt=""
        decoding="async"
        draggable={false}
      />
    </span>
  );
}

export function YanxuanHomeCover() {
  return (
    <div
      className="portfolio-cover portfolio-cover-bleed yanxuan-cover yanxuan-ocean"
      data-archive-cover="growth-experience"
      aria-hidden="true"
    >
      <div className="yanxuan-ocean-back" data-cover-layer="mountains">
        <YanxuanMountainRings />
        <img
          className="yanxuan-ocean-layer"
          src={`${yanxuan}/ocean-water.svg`}
          width={2000}
          height={1500}
          alt=""
          draggable={false}
        />
      </div>
      <img
        className="yanxuan-ocean-layer yanxuan-ocean-mark"
        data-cover-layer="mark"
        src={`${yanxuan}/ocean-mark.svg`}
        width={2000}
        height={1500}
        alt=""
        draggable={false}
      />
      <div className="yanxuan-ocean-current" data-cover-layer="water-activity">
        <svg
          className="yanxuan-ocean-layer yanxuan-ocean-particles"
          viewBox="0 0 2000 1500"
          focusable="false"
        >
          {[
            {
              className: 'yanxuan-stream-deep',
              points: [
                [510, 949, 4],
                [558, 1031, 3.2],
                [596, 1118, 4.2],
                [697, 1180, 5],
                [753, 1220, 3],
                [817, 1247, 4.2],
                [916, 1192, 3],
                [1099, 1258, 5],
                [1180, 1184, 3.6],
                [1271, 1188, 5.4],
                [1350, 1115, 4.5],
                [1421, 1084, 3],
                [1470, 1000, 4.8],
              ],
            },
            {
              className: 'yanxuan-stream-left',
              points: [
                [567, 921, 5.2],
                [612, 997, 5.6],
                [653, 1027, 4],
                [721, 1071, 7],
                [752, 1109, 4.2],
                [826, 1145, 7],
                [864, 1198, 4.7],
                [942, 1217, 5.1],
                [976, 1258, 6.4],
              ],
            },
            {
              className: 'yanxuan-stream-right',
              points: [
                [1042, 1240, 5.4],
                [1054, 1183, 7.3],
                [1096, 1142, 4.6],
                [1144, 1123, 6.9],
                [1194, 1093, 4.3],
                [1231, 1050, 7.3],
                [1290, 1035, 4.2],
                [1339, 995, 7],
                [1362, 941, 3.7],
              ],
            },
            {
              className: 'yanxuan-stream-near',
              points: [
                [613, 1140, 7.4],
                [731, 1197, 9],
                [827, 1209, 5.3],
                [938, 1278, 8],
                [1187, 1214, 8.9],
                [1287, 1148, 6.1],
                [1390, 1112, 6.7],
              ],
            },
          ].map(({ className, points }, i) => (
            <g key={className} className={className}>
              {points.map(([cx, cy, r], j) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy={cy}
                  r={r}
                  style={{ animationDelay: `${-(j * 0.73 + i * 0.53)}s` }}
                />
              ))}
            </g>
          ))}
        </svg>
        <img
          className="yanxuan-ocean-layer yanxuan-ocean-diver"
          src={`${yanxuan}/ocean-diver.svg`}
          width={2000}
          height={1500}
          alt=""
          draggable={false}
        />
      </div>
    </div>
  );
}

export function YanxuanDetailScene() {
  return (
    <YanxuanDetailMotion>
      <svg className="yanxuan-launch-panorama" viewBox="0 0 684 470" focusable="false">
        <defs>
          <linearGradient id="yx-land" x2="0" y2="1">
            <stop stopColor="#4f96dd" stopOpacity=".59" />
            <stop offset="1" stopColor="#6ca9e4" stopOpacity=".15" />
          </linearGradient>
          <linearGradient id="yx-ice" x2="0" y2="1">
            <stop stopColor="#accff1" />
            <stop offset=".52" stopColor="#b5d7f7" />
            <stop offset="1" stopColor="#add0f2" />
          </linearGradient>
          <linearGradient id="yx-pages" x2="1" y2="1">
            <stop stopColor="#b5d8f8" />
            <stop offset="1" stopColor="#d3e9fd" />
          </linearGradient>
          <linearGradient id="yx-back-card" x2="0" y2="1">
            <stop stopColor="#badcf8" />
            <stop offset="1" stopColor="#98c6f0" />
          </linearGradient>
          <radialGradient id="yx-under-glow">
            <stop stopColor="#d5edff" stopOpacity=".31" />
            <stop offset="1" stopColor="#b7dafb" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="yx-horizon">
            <stop stopColor="#c2e3fe" stopOpacity="0" />
            <stop offset=".48" stopColor="#c8e6ff" stopOpacity=".62" />
            <stop offset="1" stopColor="#c2e3fe" stopOpacity="0" />
          </linearGradient>
          <clipPath id="yx-under">
            <path d="M0 501H684V840H0Z" />
          </clipPath>
          <path id="yx-launch-tip" d="M260 501l62-36q19-10 38 0l64 36Z" />
          <path
            id="yx-pine"
            d="M-2 0-2-7-15-7-10-14-13-14-9-19-11-19-6-25-9-25-4-31-5-31 0-40 5-31 4-31 9-25 6-25 11-19 9-19 13-14 10-14 15-7 2-7 2 0Z"
          />

          <path
            data-morph-shell="0"
            d="M260 501h164l32 19q18 12 18 36v100q0 24-18 38l-94 54q-20 12-41 0l-95-55q-17-13-17-36V554q0-21 17-33Z"
          />
          <path
            data-morph-shell="1"
            d="M169 550 320 457q20-12 33 5l77 159q10 21-7 37l-139 89q-19 12-32-6l-86-150q-14-23 3-41Z"
          />
          <path
            data-morph-shell="2"
            d="M262 501h110l78 119q13 21-7 39l-111 89q-22 15-35-3l-104-158q-16-25 5-43Z"
          />
          <path
            data-morph-pose="0"
            d="M 6 13L 8 13L 8 14L 10 14L 10 17L 15 17L 15 16L 16 16L 16 15L 18 15L 18 16L 17 16L 17 17L 19 17L 19 15L 20 15L 20 14L 22 14L 22 15L 24 15L 24 16L 25 16L 25 17L 29 17L 29 18L 31 18L 31 19L 32 19L 32 20L 33 20L 33 21L 34 21L 34 22L 35 22L 35 23L 37 23L 37 24L 38 24L 38 31L 39 31L 39 32L 42 32L 42 33L 44 33L 44 34L 47 34L 47 35L 50 35L 50 33L 51 33L 51 32L 52 32L 52 31L 53 31L 53 28L 57 28L 57 27L 58 27L 58 26L 59 26L 59 25L 60 25L 60 24L 61 24L 61 22L 63 22L 63 23L 79 23L 79 24L 83 24L 83 25L 84 25L 84 28L 85 28L 85 30L 84 30L 84 29L 76 29L 76 28L 70 28L 70 27L 67 27L 67 26L 64 26L 64 27L 63 27L 63 28L 61 28L 61 29L 60 29L 60 32L 61 32L 61 33L 69 33L 69 34L 73 34L 73 36L 71 36L 71 37L 69 37L 69 38L 68 38L 68 37L 63 37L 63 36L 59 36L 59 35L 57 35L 57 36L 56 36L 56 37L 55 37L 55 38L 54 38L 54 40L 53 40L 53 42L 52 42L 52 44L 51 44L 51 46L 44 46L 44 45L 41 45L 41 44L 38 44L 38 43L 36 43L 36 42L 34 42L 34 41L 33 41L 33 40L 31 40L 31 39L 29 39L 29 40L 25 40L 25 39L 22 39L 22 40L 16 40L 16 39L 15 39L 15 38L 14 38L 14 35L 15 35L 15 33L 14 33L 14 31L 13 31L 13 30L 12 30L 12 29L 11 29L 11 28L 10 28L 10 27L 8 27L 8 26L 9 26L 9 24L 10 24L 10 21L 8 21L 8 20L 7 20L 7 18L 6 18L 6 15L 7 15L 7 16L 8 16L 8 14L 6 14Z"
          />
          <path
            data-morph-pose="1"
            d="M 49 17L 50 17L 50 18L 53 18L 53 19L 55 19L 55 22L 54 22L 54 24L 53 24L 53 26L 52 26L 52 27L 54 27L 54 26L 55 26L 55 28L 56 28L 56 30L 55 30L 55 33L 56 33L 56 38L 55 38L 55 41L 54 41L 54 42L 53 42L 53 43L 52 43L 52 44L 51 44L 51 47L 50 47L 50 48L 49 48L 49 50L 48 50L 48 52L 44 52L 44 51L 42 51L 42 50L 40 50L 40 51L 39 51L 39 52L 38 52L 38 53L 37 53L 37 54L 36 54L 36 55L 35 55L 35 60L 36 60L 36 74L 35 74L 35 76L 34 76L 34 77L 33 77L 33 79L 32 79L 32 80L 31 80L 31 81L 30 81L 30 82L 28 82L 28 83L 27 83L 27 84L 26 84L 26 82L 27 82L 27 79L 28 79L 28 78L 29 78L 29 76L 30 76L 30 75L 31 75L 31 73L 32 73L 32 65L 31 65L 31 61L 30 61L 30 60L 28 60L 28 66L 27 66L 27 68L 26 68L 26 70L 25 70L 25 76L 23 76L 23 77L 21 77L 21 78L 19 78L 19 79L 18 79L 18 80L 17 80L 17 81L 15 81L 15 82L 14 82L 14 83L 13 83L 13 84L 11 84L 11 85L 10 85L 10 86L 9 86L 9 87L 7 87L 7 85L 8 85L 8 84L 9 84L 9 83L 10 83L 10 82L 11 82L 11 81L 12 81L 12 80L 13 80L 13 79L 14 79L 14 78L 15 78L 15 77L 16 77L 16 76L 17 76L 17 75L 19 75L 19 74L 20 74L 20 72L 21 72L 21 69L 22 69L 22 64L 23 64L 23 58L 24 58L 24 55L 25 55L 25 53L 26 53L 26 51L 27 51L 27 50L 28 50L 28 48L 29 48L 29 47L 30 47L 30 45L 31 45L 31 44L 32 44L 32 42L 33 42L 33 37L 34 37L 34 34L 32 34L 32 33L 31 33L 31 31L 30 31L 30 27L 32 27L 32 28L 33 28L 33 30L 34 30L 34 31L 36 31L 36 30L 38 30L 38 29L 39 29L 39 28L 41 28L 41 27L 42 27L 42 26L 43 26L 43 25L 44 25L 44 22L 43 22L 43 21L 42 21L 42 20L 43 20L 43 19L 45 19L 45 20L 47 20L 47 19L 48 19L 48 18L 49 18Z"
          />
          <path
            data-morph-pose="2"
            d="M 72 12L 75 12L 75 13L 76 13L 76 15L 75 15L 75 17L 74 17L 74 18L 73 18L 73 19L 72 19L 72 21L 74 21L 74 22L 75 22L 75 23L 76 23L 76 24L 78 24L 78 25L 83 25L 83 24L 84 24L 84 23L 86 23L 86 22L 87 22L 87 21L 88 21L 88 20L 89 20L 89 19L 92 19L 92 20L 91 20L 91 21L 90 21L 90 22L 88 22L 88 23L 87 23L 87 24L 86 24L 86 26L 85 26L 85 27L 84 27L 84 28L 82 28L 82 29L 80 29L 80 28L 77 28L 77 27L 73 27L 73 29L 72 29L 72 30L 71 30L 71 32L 70 32L 70 33L 69 33L 69 35L 68 35L 68 36L 67 36L 67 37L 66 37L 66 40L 65 40L 65 46L 64 46L 64 50L 63 50L 63 53L 62 53L 62 56L 61 56L 61 57L 60 57L 60 58L 58 58L 58 59L 53 59L 53 60L 47 60L 47 59L 46 59L 46 60L 43 60L 43 61L 42 61L 42 63L 41 63L 41 64L 40 64L 40 65L 39 65L 39 66L 37 66L 37 67L 36 67L 36 68L 34 68L 34 69L 32 69L 32 70L 30 70L 30 71L 27 71L 27 70L 25 70L 25 69L 24 69L 24 68L 25 68L 25 67L 27 67L 27 66L 28 66L 28 65L 30 65L 30 64L 32 64L 32 63L 34 63L 34 62L 35 62L 35 61L 36 61L 36 60L 37 60L 37 59L 38 59L 38 58L 39 58L 39 57L 40 57L 40 56L 41 56L 41 55L 43 55L 43 54L 44 54L 44 55L 46 55L 46 56L 48 56L 48 55L 51 55L 51 54L 54 54L 54 53L 55 53L 55 51L 56 51L 56 42L 55 42L 55 41L 54 41L 54 42L 53 42L 53 43L 51 43L 51 44L 49 44L 49 45L 47 45L 47 46L 45 46L 45 47L 42 47L 42 48L 40 48L 40 49L 38 49L 38 50L 36 50L 36 51L 35 51L 35 52L 34 52L 34 53L 33 53L 33 54L 32 54L 32 55L 30 55L 30 57L 29 57L 29 58L 28 58L 28 59L 27 59L 27 60L 26 60L 26 61L 25 61L 25 62L 24 62L 24 63L 23 63L 23 64L 22 64L 22 65L 21 65L 21 66L 19 66L 19 67L 18 67L 18 66L 17 66L 17 65L 16 65L 16 63L 15 63L 15 61L 14 61L 14 60L 15 60L 15 59L 16 59L 16 58L 17 58L 17 56L 19 56L 19 55L 20 55L 20 54L 22 54L 22 53L 24 53L 24 52L 27 52L 27 51L 29 51L 29 50L 30 50L 30 49L 31 49L 31 48L 33 48L 33 47L 34 47L 34 46L 35 46L 35 45L 37 45L 37 44L 38 44L 38 43L 39 43L 39 42L 41 42L 41 41L 43 41L 43 40L 44 40L 44 39L 45 39L 45 38L 46 38L 46 37L 47 37L 47 36L 48 36L 48 35L 49 35L 49 34L 50 34L 50 33L 51 33L 51 32L 52 32L 52 31L 53 31L 53 30L 54 30L 54 29L 53 29L 53 28L 52 28L 52 26L 53 26L 53 24L 54 24L 54 23L 55 23L 55 21L 56 21L 56 19L 57 19L 57 18L 58 18L 58 16L 57 16L 57 14L 58 14L 58 13L 60 13L 60 14L 65 14L 65 15L 68 15L 68 16L 69 16L 69 15L 70 15L 70 14L 71 14L 71 13L 72 13Z"
          />
        </defs>
        <g transform="translate(0 -350)">
          <ellipse cx="343" cy="593" rx="322" ry="169" fill="url(#yx-under-glow)" />
          <g data-morph-sky="0">
            <g className="yanxuan-launch-ridges">
              <path
                fill="url(#yx-land)"
                d="M143 501q17-20 30-42 15-24 27-7 18 23 45-12 16-21 32-8 16 12 29 30 12 16 27 12 13-4 27-23 16-22 33-16 10 4 27 22 13 15 26-10 13-22 30-2l40 56Z"
              />
              <path
                fill="url(#yx-land)"
                opacity=".76"
                d="M173 501q16-19 30-34 12-14 24-8 14 9 33-22 15-22 30-8 12 10 25 35 11 20 28 10 12-5 23-18 13-17 29-19 16-4 31 12 13 13 25 13 21 0 48 39Z"
              />
            </g>
          </g>
          <g data-morph-sky="1">
            <g fill="url(#yx-land)" className="yanxuan-launch-forest">
              {[
                [125, 30],
                [153, 62],
                [169, 43],
                [182, 65],
                [197, 48],
                [218, 81],
                [239, 72],
                [256, 57],
                [271, 81],
                [288, 64],
                [306, 93],
                [323, 70],
                [346, 92],
                [363, 68],
                [381, 82],
                [400, 98],
                [416, 67],
                [437, 87],
                [454, 71],
                [472, 56],
                [493, 62],
                [513, 48],
                [536, 59],
              ].map(([x, h], i) => (
                <use
                  key={x}
                  href="#yx-pine"
                  transform={`translate(${x} 501) scale(${0.62 + (i % 3) * 0.1} ${h / 40})`}
                  opacity={i % 3 === 0 ? 0.64 : 0.9}
                />
              ))}
            </g>
          </g>
          <g data-morph-sky="2">
            <g className="yanxuan-launch-village">
              <path
                d="M153 501h33v-13l28-16h27l10 13h31v-15l33-10 25 19h43v-10l22-7 22 17h35v-11l19-6 32 21h34v18Z"
                fill="url(#yx-land)"
              />
              <path
                d="M182 502v-32l30-3v36m-64-29q32-2 60-12l69 8m-51 7 52 8m83 18v-39l11-4v43m-46-26 43-12q39 14 77 13m-36 26v-34l8-4v37m-36-25 34-8 74 9m-18 25v-28l10-4v32"
                fill="none"
                stroke="#639fd8"
                strokeWidth="1.3"
                opacity=".74"
              />
            </g>
          </g>
          <path d="M4 501H680" stroke="url(#yx-horizon)" strokeWidth="1.5" />
          <use href="#yx-launch-tip" fill="#f9fcff" />
          <g clipPath="url(#yx-under)">
            <g data-morph-depth="1">
              <g className="yanxuan-detail-book-leaves">
                <path d="M342 501h81l61 34q15 13 2 30l-56 37-20 46Z" fill="#badbf8" />
                <path d="M352 501h71l55 41q10 7-1 15l-46 31Z" fill="url(#yx-pages)" />
                <path d="M351 501h44l78 65-40 26Z" fill="#a5cef2" />
                <path
                  d="M344 501h43l69 77q-14 6-25 28Z"
                  fill="url(#yx-pages)"
                  stroke="#a0c9ef"
                  strokeWidth="1.2"
                />
                <path
                  d="M341 501h23l70 96-12 22Z"
                  fill="#d1e8fc"
                  stroke="#95bfe8"
                  strokeWidth="1.2"
                />
              </g>
            </g>
            <g data-morph-depth="2">
              <g className="yanxuan-detail-card-back">
                <path
                  d="M400 501l55 16 79 49q17 13 9 31l-67 119q-12 22-31 14l-125-76q-18-10-8-29Z"
                  fill="url(#yx-back-card)"
                />
                <circle cx="445" cy="625" r="44" fill="#c7e3f9" />
                <path
                  d="M419 633l35-35 13 14-36 36Zm2-14 10-11 30 30-10 10Zm21-22 10-9 27 26-10 10Z"
                  fill="#a1c9ec"
                />
                <path d="M420 509l24 11-16 35-11-13-16 3Z" fill="#daecfb" opacity=".62" />
              </g>
            </g>
            <path
              data-morph-main=""
              d="M260 501h164l32 19q18 12 18 36v100q0 24-18 38l-94 54q-20 12-41 0l-95-55q-17-13-17-36V554q0-21 17-33Z"
              fill="url(#yx-ice)"
            />
            <g data-morph-icon="0">
              <path
                d="M273 577l34 32 35-71 37 72 31-34v79q0 12-12 12H285q-12 0-12-12Z"
                fill="#c8e3fc"
              />
              <path
                d="M276 654l65-117 66 117q5 13-9 13H285q-13 0-9-13Z"
                fill="#d2e8fc"
                opacity=".82"
              />
            </g>
            <g data-morph-icon="1">
              <circle cx="297" cy="611" r="56" fill="#cee6fb" />
              <path d="M270 606l36-21q7-4 7 4v41q0 7-7 4l-36-20q-7-4 0-8Z" fill="#aad0f3" />
            </g>
            <g data-morph-icon="2">
              <path d="M345 501h40l21 43-18-7-7 19Z" fill="#dceeff" opacity=".49" />
              <circle cx="300" cy="567" r="44" fill="#cce6fb" />
              <g transform="rotate(-29 301 569)" fill="#a7cdf0">
                <circle cx="294" cy="555" r="10" />
                <path d="M276 587q3-15 20-17h10q11 1 12 10v7Z" />
                <path d="M312 556l7 1-2 16h-7Zm1-8h7v6h-7Z" />
              </g>
              <circle cx="354" cy="654" r="43" fill="#cde6fb" />
              <path
                d="M350 635q16-10 27 2 10 12-1 24l-7 5q-4 4-4 11l-8-7q-9 1-17-5-15-15 10-30Zm25 40q15-6 17-19 5 13-8 24l-2 7Z"
                fill="#a9d0f0"
              />
            </g>
          </g>
          <g className="yanxuan-launch-bubbles" fill="#eef8ff">
            {[
              [113, 614, 1.7],
              [143, 637, 2.8],
              [171, 598, 2.6],
              [197, 646, 2],
              [206, 712, 3],
              [244, 744, 1.6],
              [279, 757, 3.7],
              [300, 792, 1.9],
              [334, 777, 2.4],
              [365, 762, 1.5],
              [401, 785, 2.4],
              [430, 755, 1.7],
              [463, 742, 3.9],
              [485, 684, 2.2],
              [498, 602, 3.2],
              [518, 639, 2.2],
              [542, 674, 1.6],
              [563, 611, 1.5],
              [502, 734, 2.2],
              [173, 772, 1.6],
            ].map(([cx, cy, r], i) => (
              <circle
                key={cx}
                cx={cx}
                cy={cy}
                r={r}
                opacity={i % 4 === 0 ? 0.43 : 0.92}
                style={{ animationDelay: `${-i * 0.29}s` }}
              />
            ))}
          </g>

          <image
            className="yanxuan-morph-static-diver"
            href={`${yanxuan}/launch-diver-1.svg`}
            x="377"
            y="696"
            width="92"
            height="55"
          />
          <path data-morph-diver="" fill="#2c7fca" />
        </g>
      </svg>
    </YanxuanDetailMotion>
  );
}

export function ArchiveCover({ slug, lang }: { slug: ArchiveSlug; lang: Language }) {
  if (slug === 'zhihu-7-8') return <ZhihuVersionsCover />;
  if (slug === 'flyme-archive') {
    return (
      <ProjectCoverStack
        archiveSlug={slug}
        width={flymeArtwork.width}
        height={flymeArtwork.height}
        slides={Object.values(flymeArtwork.sections).map(([{ src, alt }]) => ({
          src,
          alt: alt[lang === 'zh' ? 0 : 1],
        }))}
      />
    );
  }
  const { paper, accent, panels } = design[slug];
  const source = `${basePath}/projects/archive-2023/${slug}.webp`;
  return (
    <div
      className="archive-cover-art portfolio-cover-bleed"
      data-archive-cover={slug}
      style={
        {
          '--archive-paper': paper,
          '--archive-accent': accent,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      <div className="archive-cover-devices">
        {panels.map((panel) => (
          <div className="archive-cover-device" key={panel}>
            <img
              src={source}
              width={1440}
              height={720}
              style={
                {
                  '--archive-strip-offset': `${-((212 + panel * 360) / 296) * 100}%`,
                } as CSSProperties
              }
              alt=""
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
