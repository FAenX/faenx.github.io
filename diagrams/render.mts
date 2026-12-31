#!/usr/bin/env node
/**
 * Render diagram compositions to animated WebP with a transparent background.
 *
 * Remotion's native GIF codec feeds ffmpeg a fixed palette filter chain that
 * drops the alpha channel, and any MP4 route has no alpha at all. To keep
 * transparency we render PNG frames (alpha-preserving) via renderFrames,
 * then encode animated WebP (libwebp_anim) ourselves. WebP keeps alpha
 * without thresholding it and is far smaller than GIF at this canvas size.
 *
 * Usage:
 *   npm run diagrams             render all compositions
 *   npm run diagrams -- rusha    render one composition by id
 */
import { bundle } from '@remotion/bundler';
import { renderFrames, selectComposition } from '@remotion/renderer';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const require = createRequire(import.meta.url);
const ffmpegPath = require('ffmpeg-static');

const __filename = new URL(import.meta.url).pathname;
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.resolve(ROOT, 'public/blog/diagrams');
const ENTRY = path.resolve(__dirname, 'Root.tsx');

const DIAGRAMS = [
  { id: 'metrics-exporter', gif: path.join(OUT_DIR, 'why-we-deleted-our-metrics-exporter.webp') },
  { id: 'records', gif: path.join(OUT_DIR, 'your-engineering-records-are-a-production-system.webp') },
  { id: 'golden-path', gif: path.join(OUT_DIR, 'your-golden-path-is-only-as-good-as-its-exceptions.webp') },
];

const only = process.argv[2];

/** Derive an ffmpeg input pattern (%0Nd) from the first frame file on disk. */
function framePattern(dir) {
  const first = fs.readdirSync(dir).find((f) => f.endsWith('.png'));
  if (!first) throw new Error(`No PNG frames rendered in ${dir}`);
  const pad = first.match(/(\d+)\.png$/)[1].length;
  const base = first.replace(/\d+\.png$/, '');
  return { input: `${base}%0${pad}d.png`, count: fs.readdirSync(dir).filter((f) => f.endsWith('.png')).length };
}

async function renderOne(serveUrl, d) {
  const composition = await selectComposition({ serveUrl, id: d.id, inputProps: {} });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `diagram-${d.id}-`));

  console.log(`  rendering ${composition.durationInFrames} PNG frames...`);
  await renderFrames({
    composition,
    serveUrl,
    outputDir: tmp,
    imageFormat: 'png',
    inputProps: {},
    onFrameUpdate: (f) => process.stdout.write(`\r  ${d.id}: frame ${f}/${composition.durationInFrames}`),
  });
  process.stdout.write('\n');

  const { input } = framePattern(tmp);
  // Animated WebP keeps the alpha channel (unlike the GIF palette route, which
  // had to threshold it) at a fraction of the GIF size. libwebp_anim must be
  // present in the ffmpeg build (ffmpeg-static includes it).
  execFileSync(ffmpegPath, [
    '-y',
    '-framerate', String(composition.fps),
    '-i', path.join(tmp, input),
    '-c:v', 'libwebp_anim',
    '-lossless', '0',
    '-q:v', '82',
    '-compression_level', '6',
    '-loop', '0',
    '-an',
    '-vsync', '0',
    d.gif,
  ], { stdio: 'inherit' });

  fs.rmSync(tmp, { recursive: true, force: true });

  const sizeKB = Math.round(fs.statSync(d.gif).size / 1024);
  console.log(`  ${d.id}: ${d.gif} (${sizeKB}KB)`);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  console.log('Bundling Remotion project...');
  const bundleLocation = await bundle({ entryPoint: ENTRY });

  const rendered: string[] = [];
  for (const d of DIAGRAMS) {
    if (only && d.id !== only) continue;
    console.log(`\n${d.id}:`);
    await renderOne(bundleLocation, d);
    rendered.push(path.basename(d.gif));
  }

  if (rendered.length === 0) {
    console.error(`No composition matched "${only}". Known ids: ${DIAGRAMS.map((d) => d.id).join(', ')}`);
    process.exit(1);
  }

  // Verification gate — a GIF that fails analysis does not ship.
  console.log('\nRunning analysis gate...');
  execFileSync('python3', [path.join(__dirname, 'analyze.py'), ...rendered], { stdio: 'inherit' });

  console.log('\nAll diagrams rendered and verified.');
}

main().catch((err) => { console.error(err); process.exit(1); });
