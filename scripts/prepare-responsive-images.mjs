import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';
import sharp from 'sharp';

const root = 'public';
const groups = [
  [/^projects\/yunji\/cover-home[.]png$/, [640, 1280], 0, 87],
  [
    /^projects\/yunji\/(?:s01-v2|s03-v2|workspace-layers|workspace-focused|editor-toolbar|team-knowledge-hub)[.]png$/,
    [780, 1560, 2000],
    0,
    88,
  ],
  [/^projects\/robot-launch\/cover-slides\//, [640, 1280], 0, 86],
  [/^projects\/robot-launch\/slides\//, [720, 1440], 0, 87],
  [
    /^projects\/robot-launch\/(?:deck-overview[.]png|launch-stage-retouched[.]webp)$/,
    [800, 1600],
    0,
    87,
  ],
  [/^projects\/hearing-health\/home-cover[.]webp$/, [700, 1400], 0, 87],
  [
    /^projects\/yunji\/(?:color-guidelines|font-guidelines-content|sharing-[0-9]+|launch-[0-9]+)[.]webp$/,
    [780, 1200, 1800],
    120 * 1024,
    92,
    true,
  ],
  [/^projects\/hearing-health\//, [640, 960], 60 * 1024, 92, true],
  [/^projects\/flyme-archive\//, [760, 1520], 48 * 1024, 87],
  [
    /^projects\/growth-experience\/(?:story-(?:discover|rank|collection|reader)|first-(?:university|courses|ebooks|live)|tier-(?:super|yanxuan|guest)|membership-(?:standard|super)-comparison|super-ads|store-v[12]-(?:home|feed))[.]webp$/,
    [420, 760],
    0,
    92,
    true,
  ],
  [/^projects\/(?:growth-experience|archive-2023)\//, [760, 1520], 115 * 1024, 88],
  [/^profile\/awards-collage-optimized[.]png$/, [720, 1450], 0, 87],
  [/^dribbble\//, [500, 900], 0, 84],
];
async function walk(directory) {
  const nodes = await readdir(directory, { withFileTypes: true });
  const paths = await Promise.all(
    nodes
      .filter(({ name }) => name !== 'responsive' && !name.startsWith('.'))
      .map((node) => {
        const path = posix.join(directory, node.name);
        return node.isDirectory() ? walk(path) : [path];
      }),
  );
  return paths.flat();
}
const inventory = {};
const outputs = {};
let sourceBytes = 0;
let compactBytes = 0;
let largestBytes = 0;
for (const file of (await walk(root)).sort()) {
  const original = file.slice(root.length + 1);
  const extension = posix.extname(original).toLowerCase();
  if (!/^\.(?:png|jpe?g|webp|svg|avif|gif)$/.test(extension)) continue;
  const { size } = await stat(file);
  const stats = (inventory[extension] ??= { files: 0, bytes: 0 });
  stats.files++;
  stats.bytes += size;
  const group = groups.find(([pattern]) => pattern.test(original));
  if (!group || extension === '.svg' || size < group[2]) continue;
  const [, targets, , quality, preserveFullResolution] = group;
  const { width: native, pages } = await sharp(file).metadata();
  if (!native || native < 600 || (pages ?? 1) > 1) continue;
  const variants = [];
  for (const width of [...new Set(targets.map((target) => Math.min(target, native)))]) {
    const buffer = await sharp(file)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, alphaQuality: 100, effort: 5, smartSubsample: true })
      .toBuffer();
    if (buffer.length >= size * 0.9) continue;
    const url = `/responsive/${original}-${width}w.webp`;
    const output = `${root}${url}`;
    await mkdir(posix.dirname(output), { recursive: true });
    const saved = await readFile(output).catch(() => null);
    if (!saved?.equals(buffer)) await writeFile(output, buffer);
    variants.push({ url, width, bytes: buffer.length });
  }
  if (!variants.length) continue;
  // If encoding the biggest requested size offers no saving, preserve the original
  // as a high-density option instead of substituting a smaller blurry image.
  const largest = variants.at(-1);
  if (largest.width < (preserveFullResolution ? native : Math.min(targets.at(-1), native))) {
    variants.push({ url: `/${original}`, width: native, bytes: size });
  }
  outputs[`/${original}`] = variants.map(({ url, width }) => ({ url, width }));
  sourceBytes += size;
  compactBytes += variants[0].bytes;
  largestBytes += variants.at(-1).bytes;
}
await writeFile('app/responsive-images.generated.json', `${JSON.stringify(outputs, null, 2)}\n`);
console.log(
  JSON.stringify(
    { inventory, adapted: Object.keys(outputs).length, sourceBytes, compactBytes, largestBytes },
    null,
    2,
  ),
);
