// Builds a cut-out portrait from the square photo embedded in the CV.
// Flood-fills the plain studio background from the borders, feathers the matte
// and writes an optimised transparent WebP. Run:
//   node scripts/make-cutout.mjs <input> <output>
import sharp from "sharp";

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error("usage: node scripts/make-cutout.mjs <input> <output>");
  process.exit(1);
}

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h, channels } = info;
const idx = (x, y) => (y * w + x) * channels;

// Background reference from the top and upper side borders only: the lower
// border can contain the subject (shoulders), which would skew the estimate.
const samples = [];
const sampleAt = (x, y) => samples.push([data[idx(x, y)], data[idx(x, y) + 1], data[idx(x, y) + 2]]);
for (let x = 0; x < w; x += 3) sampleAt(x, 0);
for (let y = 0; y < h * 0.6; y += 3) {
  sampleAt(0, y);
  sampleAt(w - 1, y);
}
const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[sorted.length >> 1];
};
const mean = [0, 1, 2].map((c) => median(samples.map((s) => s[c])));
const mad = Math.sqrt(
  samples.reduce((sum, s) => sum + (s[0] - mean[0]) ** 2 + (s[1] - mean[1]) ** 2 + (s[2] - mean[2]) ** 2, 0) / samples.length,
);
const globalTol = Math.min(34, Math.max(24, mad * 2 + 10)); // tight: the studio background is uniform
const localTol = 10; // how fast the background may change from one pixel to the next

const dist = (i, ref) => Math.hypot(data[i] - ref[0], data[i + 1] - ref[1], data[i + 2] - ref[2]);
const localDist = (i, j) => Math.hypot(data[i] - data[j], data[i + 1] - data[j + 1], data[i + 2] - data[j + 2]);

const removed = new Uint8Array(w * h);
const queue = new Int32Array(w * h);
let qh = 0;
let qt = 0;
const push = (x, y) => {
  const p = y * w + x;
  if (removed[p]) return;
  const i = p * channels;
  if (dist(i, mean) > globalTol) return;
  removed[p] = 1;
  queue[qt++] = p;
};
for (let x = 0; x < w; x++) {
  push(x, 0);
  push(x, h - 1);
}
for (let y = 0; y < h; y++) {
  push(0, y);
  push(w - 1, y);
}
const neighbours = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];
while (qh < qt) {
  const p = queue[qh++];
  const x = p % w;
  const y = (p / w) | 0;
  for (const [dx, dy] of neighbours) {
    const nx = x + dx;
    const ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
    const np = ny * w + nx;
    if (removed[np]) continue;
    const ni = np * channels;
    const pi = p * channels;
    if (dist(ni, mean) > globalTol) continue;
    if (localDist(ni, pi) > localTol) continue;
    removed[np] = 1;
    queue[qt++] = np;
  }
}

// Matte: opaque inside, transparent outside, soft 1px edge.
const alpha = Buffer.alloc(w * h);
for (let p = 0; p < w * h; p++) alpha[p] = removed[p] ? 0 : 255;
const feathered = await sharp(alpha, { raw: { width: w, height: h, channels: 1 } })
  .blur(1.4)
  .raw()
  .toBuffer();

const rgba = Buffer.alloc(w * h * 4);
let kept = 0;
let soft = 0;
for (let p = 0; p < w * h; p++) {
  const a = feathered[p];
  rgba[p * 4] = data[p * channels];
  rgba[p * 4 + 1] = data[p * channels + 1];
  rgba[p * 4 + 2] = data[p * channels + 2];
  rgba[p * 4 + 3] = a;
  if (a > 128) kept++;
  if (a > 8 && a < 248) soft++;
}

await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
  .resize({ width: 900, withoutEnlargement: true })
  .webp({ quality: 88 })
  .toFile(output);

const removedPct = ((1 - kept / (w * h)) * 100).toFixed(1);
const softPct = ((soft / (w * h)) * 100).toFixed(2);
console.log(JSON.stringify({ background: mean.map((v) => Math.round(v)), mad: +mad.toFixed(1), globalTol: +globalTol.toFixed(1), removedPct: +removedPct, softEdgePct: +softPct, output }));
