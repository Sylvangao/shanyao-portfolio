# Shanyao portfolio

A static Next.js portfolio published at [shanyaogao.github.io](https://shanyaogao.github.io/) from `main:/docs` in the public Pages mirror. The original project URL remains live with a compatible build.

## Local development

- `npm ci` installs the locked dependencies (Node 22.13+).
- `npm run dev` starts Next.js at http://localhost:5173/work/.
- `npm run build` creates the production static export in `out/`, at the root path by default.
- `npm run preview` serves that exact export at http://localhost:4173/.
- `npm run check` runs lint, TypeScript, shared-motion tests and formatting checks.
- `npm test` checks shared entrance observation, font readiness, reduced motion and scroll batching.
- `npm run format` formats maintained source files.

## Image delivery

Run `node scripts/prepare-responsive-images.mjs` after updating a supported
cover or case image. It audits public images and generates smaller WebP
variants under `public/responsive/` plus a shared size manifest. Keep the
full-resolution source for images that open in a separate tab. The static
export validator checks every `srcset` link.

- Keep the original screenshots for full-size links. Select responsive preview
  sizes with `responsiveImage` and retain a full-resolution candidate for dense
  screenshots when smaller variants would reduce legibility.
- The startup script limits same-origin image retries to two. To verify a media
  change, force the first image request to fail and check that it recovers.
  Block the application JavaScript separately and confirm that the static
  headings and lead images become visible.

## Publishing

Commit source changes on `main` in `shanyaogao/shanyao-portfolio`, then run `npm run deploy`.
The deploy command validates the root export, publishes its static files to the separate
`shanyaogao.github.io` Pages repository, and refreshes the compatible `/shanyao-portfolio/`
export in the source repository. It waits for both deployments and verifies their public
pages. The root mirror contains only static output; no unpublished source files are copied.

For local root output, use `npm run build && npm run preview`. To check the companion
project-path export locally, set `PORTFOLIO_BASE_PATH=/shanyao-portfolio` for the build,
preview and browser verifier.

## Project cover rules

- Homepage covers use the shared `ProjectCard` reveal, clip, tilt and keyboard behavior. Full-frame compositions use the same centered 4:3 crop, easing and touch fallback. Keep artwork and the brand row in that same moving layer.
- Use the shared brand treatment for paired marks. Yunji uses a top-left row; Hearing Health uses an optically balanced top-right row; center the visible phone artwork beneath it without counting the source image’s uneven transparent margins. Keep each SVG's intrinsic aspect ratio and tune its optical **height** individually for whitespace, symbol size and visual weight. Do not force matching widths. Check Yunji / Lexiang and Hearing Health / Tencent SSV side by side at desktop and mobile sizes.
- The Hearing Health card and case hero use the same alpha WebP and staggered line-only ripple. The artwork and ripple backgrounds are transparent; the homepage still uses its shared glass surface. Reduced-motion users see static rings. The case hero uses the Tencent SSV asset above its bold title and stacks the artwork below the copy on small screens.

## Search and link previews

- English is the default at clean URLs. Chinese links use `?lang=zh`, and existing `?lang=en` URLs still open in English. The language switch preserves the current route, other query parameters, and the section anchor.
- The homepage and its Work alias share Open Graph and Twitter metadata from `app/seo.ts`. The resume emits `ProfilePage` JSON-LD from `app/resume/layout.tsx` using public profile information.
- Case pages define their SEO descriptions and share cards in `app/projects/[slug]/page.tsx`. Use an existing exported project image and keep Open Graph and Twitter titles and descriptions aligned with the page metadata. The old Yunji route shares the canonical URL and card of the current route.
- Both exports point canonical links and the sitemap to the account homepage. Next.js generates `robots.txt` and `sitemap.xml` from `app/`. Keep the Google ownership verification metadata on the homepage and use Search Console to check indexing and sitemap reads.

## Bilingual release checks

- Edit English and Chinese copy together, including titles, chapter labels, captions, links, and dates. Keep one shared structure and the same source artwork in both languages.
- After a build, run `npm run check:bilingual`. It opens every public route in both languages at desktop and mobile widths, compares section and media order, and checks that the language control keeps the current case and section. Set `CHROME_BIN` if Chrome or Chromium is not installed at its standard location.
- Before pushing either Pages deployment, `npm run deploy` runs the full browser
  suite for the root and compatible exports. It covers desktop and mobile
  language switching, chapter navigation, focus, image zoom, and key animation
  and cover playback behavior.
- Full local runs also test the Yunji lead image in Chrome at 390 px and 3× DPR
  with a cold cache, 4 Mbps download bandwidth, and 150 ms latency. The local
  server returns HTTP 503 for the original responsive image request, then
  serves the retry. A separate run blocks the application scripts and checks
  that the heading and image still become visible. These checks run against
  each export's own asset prefix.
- For quick iteration after a build, run `npm run check:bilingual -- --route projects/hearing-health/`. Repeat `--route` to select multiple pages. Scoped runs check both languages and widths for those pages. Run the full suite for release and for the separate cover-hover, playback, and language-switch interaction checks.
- To retry public verification after Pages has deployed, run `PORTFOLIO_URL=https://shanyaogao.github.io/ npm run check:bilingual`. Public verification checks pages and key images. Timing-sensitive interaction checks run on the local export before deployment.
- A final editorial pass still needs to compare the meaning of both versions. The browser check compares structure and checks selected copy.

## Code ownership

- `app/globals.css` is the ordered stylesheet entry. The files under `app/styles/`
  retain the existing cascade order; change the relevant rule rather than adding
  a second override at the end of the entry file.
- `foundation.css`: base typography, hero, contacts and responsive foundations.
- `sections.css`: Why me, project grid, and footer.
- Case-study modules live under `app/projects/` by case. The dynamic route owns
  route dispatch and metadata. `projects/shared/project-chrome.tsx` owns the
  case header, chapter navigation hookup, end navigation and entrance setup.
- Keep case styles next to their modules. The archive template shares its
  base styles across Yanxuan, Zhihu versions and Flyme. The launch and
  Yanxuan styles follow their shared styles in `globals.css` to preserve the cascade.
- Route image candidate formatting through `app/responsive-image.ts`. The
  manifest and case-specific crops both use it. Own the custom animation
  timelines within their cases and reuse the shared entrance runtime.
- `page-layouts.css`: ambient background and resume layouts.
- `shared-controls.css`: navigation, common frost, reveals and disclosure states.
- `theme-preview.css`: optional `?theme=dark` local design study.
- `interactions.css`: current project shapes, hero actions and media entrances.
- Use `OverlayScrollArea` for scrollable case-study previews. It shares the
  thumb color, inset, and visibility rules across projects.
- `app/motion/runtime.ts`: shared font readiness, one-shot viewport observer,
  reduced-motion subscription, reveal timing and keyframes.
- `TextReveal` and `RevealImage` use those services. Surface/media attributes keep
  labels, icons, backgrounds and portraits on the same entrance trigger.
- `useLanguage` supplies a consistent static-export-safe query language.
- `ProjectCard` measures its tags and shares a single path between the clipped
  glass and its separate shadow. Do not clip an ancestor around that shadow.
- `SiteHeader`, `SiteFooter` and `ContactPopover` are shared between pages. The Work page passes its bilingual service and case links into the footer’s optional services slot.
- Use `ProjectCaseHero` for the three featured case-study headers so the back link, project metadata, titles and reveal order follow Yunji.
- Use `ProjectFactLabel` for case-study facts. It pairs the label reveal with a 19 px Tabler outline icon using a 1.5 stroke. Choose the icon by meaning, not by column position.

When changing motion or layout, check Work and Resume at desktop and mobile sizes,
both languages, patent open/close, keyboard focus, and reduced motion. Check the
production export as well as development before publishing a structural change.
