#!/usr/bin/env node
// Compresses the raw screen recordings in raw-videos/ for the website.
//
//   node scripts/compress-videos.mjs                 compress everything that changed
//   node scripts/compress-videos.mjs --force         redo everything
//   node scripts/compress-videos.mjs --only sof-student-app
//   node scripts/compress-videos.mjs --poster sof-student-app=5   poster frame at 5 seconds
//
// For raw-videos/<slug>.mp4 it writes
//   public/videos/<slug>.mp4              H.264, no audio, faststart, max 720px wide, max 30fps, under 5 MB
//   public/projects/<slug>-poster.webp    one still frame, max 720px wide
//
// Needs ffmpeg and ffprobe on the PATH. raw-videos/ is git-ignored and never copied into public/.

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(import.meta.url);
const ROOT = join(dirname(SCRIPT), '..');
const RAW_DIR = join(ROOT, 'raw-videos');
const VIDEO_DIR = join(ROOT, 'public', 'videos');
const POSTER_DIR = join(ROOT, 'public', 'projects');

const MAX_WIDTH = 720; // pixels (never upscaled)
const MAX_FPS = 30;
const START_CRF = 28; // higher = smaller file, lower quality
const MAX_CRF = 40;
const CRF_STEP = 2;
const MAX_BYTES = 5 * 1024 * 1024; // retry with a higher CRF while a file is bigger than this
const POSTER_QUALITY = 75;
const DEFAULT_POSTER_AT = 3; // seconds

// Per-video settings, keyed by the file name without its extension (raw-videos/<slug>.mp4).
//   posterAt   seconds into the video for the poster frame (default 3)
//   maxWidth   overrides MAX_WIDTH for this video
//   crop       { top, bottom } rows of the ORIGINAL frame to cut off, e.g. black bars baked into a screen recording
//   blur       boxes to blur in the PUBLISHED copy (and so in its poster). x, y, w, h are pixels of the
//              ORIGINAL frame. from/to are seconds; leave them out to blur the whole video. The raw file
//              is never touched.
const CONFIG = {
  // Phone recording, 572x1280. The Google sign-in screen (about 2.5s to 6.6s) shows two account emails
  // (one is a school address) and the project's sign-in URL, so those three lines are blurred.
  'sof-student-app': {
    posterAt: 0.5,
    blur: [
      { x: 30, y: 424, w: 470, h: 44, from: 2.5, to: 6.6 }, // sign-in URL
      { x: 94, y: 570, w: 250, h: 36, from: 2.5, to: 6.6 }, // first account email
      { x: 94, y: 680, w: 240, h: 36, from: 2.5, to: 6.6 }, // second account email
    ],
  },
  // Desktop recording, 1920x1080. The sidebar shows the admin's email address in every frame.
  'sof-admin-portal': {
    posterAt: 1,
    blur: [{ x: 18, y: 932, w: 170, h: 26 }],
    crop: { top: 50, bottom: 50 }, // black bars in the recording
  },
  // Desktop recording, 1920x1080, 67s. Shows only the signed-in browsing, filters and map search; the header shows
  // the display name "rasy" and no email. The landing page and login are not in this one.
  khbnb: { posterAt: 1, maxWidth: 1280 }, // dense UI text: 720px looked soft in the 1040px dialog
  'sof-organizer-portal': {
    posterAt: 1,
    crop: { bottom: 96 }, // black bar at the bottom of the recording
  },
};

// ---------------------------------------------------------------------------------------------

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const force = flag('--force');
const only = option('--only');
const posterOverrides = {};
args.forEach((a, i) => {
  if (a === '--poster' && args[i + 1]?.includes('=')) {
    const [slug, sec] = args[i + 1].split('=');
    posterOverrides[slug] = Number(sec);
  }
});

const run = (cmd, cmdArgs) => spawnSync(cmd, cmdArgs, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

function need(tool) {
  const r = run(tool, ['-version']);
  if (r.error || r.status !== 0) {
    console.error(`${tool} was not found. Install ffmpeg and make sure ${tool} is on your PATH.`);
    process.exit(1);
  }
}

const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const mb = (bytes) => (bytes / 1024 / 1024).toFixed(2) + ' MB';

function probe(file) {
  const r = run('ffprobe', [
    '-v', 'error',
    '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height,avg_frame_rate,r_frame_rate:format=duration',
    '-of', 'json',
    file,
  ]);
  if (r.status !== 0) throw new Error(`ffprobe failed on ${file}: ${r.stderr}`);
  const j = JSON.parse(r.stdout);
  const s = j.streams[0];
  const rate = (txt) => {
    const [n, d] = String(txt).split('/').map(Number);
    return d ? n / d : 0;
  };
  // variable-frame-rate phone recordings report a huge r_frame_rate, so trust the average
  const fps = rate(s.avg_frame_rate) || rate(s.r_frame_rate);
  return { width: s.width, height: s.height, fps, duration: Number(j.format.duration) };
}

// Builds the ffmpeg filter graph: blur boxes first (on the original pixels), then cap the frame rate,
// then scale down to an even width/height, then yuv420p.
function filterGraph(cfg, info, maxWidth) {
  const parts = [];
  let cur = '0:v';
  (cfg.blur ?? []).forEach((b, i) => {
    const radius = Math.max(2, Math.min(14, (Math.min(b.w, b.h) >> 1) - 1));
    const when = b.from != null || b.to != null ? `:enable='between(t,${b.from ?? 0},${b.to ?? 99999})'` : '';
    parts.push(
      `[${cur}]split=2[a${i}][b${i}]`,
      `[b${i}]crop=${b.w}:${b.h}:${b.x}:${b.y},boxblur=luma_radius=${radius}:luma_power=3:chroma_radius=${Math.max(1, radius >> 1)}:chroma_power=3[x${i}]`,
      `[a${i}][x${i}]overlay=${b.x}:${b.y}${when}[o${i}]`,
    );
    cur = `o${i}`;
  });
  const post = [];
  // cut off baked-in black bars (after the blur boxes, so their coordinates still refer to the original frame)
  const cut = (cfg.crop?.top ?? 0) + (cfg.crop?.bottom ?? 0);
  if (cut) post.push(`crop=iw:ih-${cut}:0:${cfg.crop?.top ?? 0}`);
  if (info.fps > MAX_FPS + 0.01) post.push(`fps=${MAX_FPS}`);
  post.push(`scale=w='min(${maxWidth},trunc(iw/2)*2)':h=-2:flags=lanczos`, 'format=yuv420p');
  parts.push(`[${cur}]${post.join(',')}[out]`);
  return parts.join(';');
}

function encode(src, out, graph, crf) {
  const r = run('ffmpeg', [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-i', src,
    '-filter_complex', graph,
    '-map', '[out]',
    '-an', // no audio track
    '-map_metadata', '-1', '-map_chapters', '-1', // drop the recording app's metadata
    '-fflags', '+bitexact', '-flags:v', '+bitexact',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p',
    '-fps_mode', 'vfr',
    '-movflags', '+faststart',
    out,
  ]);
  if (r.status !== 0) throw new Error(`ffmpeg failed:\n${r.stderr}`);
}

// the poster is cut from the compressed copy, so anything blurred in the video is blurred in the poster too
function poster(video, out, at, duration, maxWidth) {
  const t = Math.min(Math.max(0, at), Math.max(0, duration - 0.5));
  const r = run('ffmpeg', [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-ss', String(t), '-i', video,
    '-frames:v', '1',
    '-vf', `scale=w='min(${maxWidth},iw)':h=-2`,
    '-c:v', 'libwebp', '-quality', String(POSTER_QUALITY),
    out,
  ]);
  if (r.status !== 0) throw new Error(`poster extraction failed:\n${r.stderr}`);
  return t;
}

// ---------------------------------------------------------------------------------------------

need('ffmpeg');
need('ffprobe');

if (!existsSync(RAW_DIR)) {
  console.error(`No raw-videos/ folder at ${RAW_DIR}. Create it and drop your recordings in, named like sof-student-app.mp4.`);
  process.exit(1);
}
mkdirSync(VIDEO_DIR, { recursive: true });
mkdirSync(POSTER_DIR, { recursive: true });

const files = readdirSync(RAW_DIR)
  .filter((f) => /\.(mp4|mov|m4v|webm|mkv|avi)$/i.test(f))
  .sort();

if (files.length === 0) {
  console.log('raw-videos/ has no videos yet.');
  process.exit(0);
}

const rows = [];
const scriptTime = statSync(SCRIPT).mtimeMs;

for (const file of files) {
  const slug = slugify(basename(file, extname(file)));
  if (only && slug !== only) continue;
  const src = join(RAW_DIR, file);
  const out = join(VIDEO_DIR, `${slug}.mp4`);
  const posterOut = join(POSTER_DIR, `${slug}-poster.webp`);
  const cfg = CONFIG[slug] ?? {};
  if (!CONFIG[slug]) console.log(`note: ${slug} has no entry in CONFIG, using the defaults (poster at ${DEFAULT_POSTER_AT}s, no blur).`);

  const upToDate =
    !force && existsSync(out) && existsSync(posterOut) &&
    statSync(out).mtimeMs > Math.max(statSync(src).mtimeMs, scriptTime);
  if (upToDate && posterOverrides[slug] == null) {
    console.log(`skip ${slug} (already up to date, use --force to redo)`);
    continue;
  }

  const info = probe(src);
  const maxWidth = cfg.maxWidth ?? MAX_WIDTH;
  const graph = filterGraph(cfg, info, maxWidth);
  process.stdout.write(`${slug}: ${info.width}x${info.height}, ${info.fps.toFixed(1)} fps, ${info.duration.toFixed(1)}s ... `);

  let crf = START_CRF;
  if (!upToDate) {
    encode(src, out, graph, crf);
    while (statSync(out).size > MAX_BYTES && crf < MAX_CRF) {
      crf += CRF_STEP;
      process.stdout.write(`over ${mb(MAX_BYTES)}, retrying at CRF ${crf} ... `);
      encode(src, out, graph, crf);
    }
  } else {
    crf = START_CRF; // unchanged files are not re-encoded, so the CRF column is only informative
  }
  const outInfo = probe(out);
  const at = posterOverrides[slug] ?? cfg.posterAt ?? DEFAULT_POSTER_AT;
  const usedAt = poster(out, posterOut, at, outInfo.duration, maxWidth);

  const rawSize = statSync(src).size;
  const outSize = statSync(out).size;
  rows.push({ slug, rawSize, outSize, w: outInfo.width, h: outInfo.height, crf, poster: statSync(posterOut).size, at: usedAt, blurred: (cfg.blur ?? []).length });
  console.log('done');
  if (outSize > MAX_BYTES) console.warn(`  warning: ${slug} is still ${mb(outSize)} at CRF ${crf}. Trim the recording or lower maxWidth in CONFIG.`);
}

if (rows.length) {
  console.log('\nvideo'.padEnd(26) + 'before'.padStart(10) + 'after'.padStart(10) + 'saved'.padStart(7) + '  size'.padEnd(12) + 'CRF'.padStart(4) + '  poster'.padEnd(18) + 'blurred');
  for (const r of rows) {
    console.log(
      r.slug.padEnd(25) +
        mb(r.rawSize).padStart(10) +
        mb(r.outSize).padStart(10) +
        `${Math.round((1 - r.outSize / r.rawSize) * 100)}%`.padStart(7) +
        `  ${r.w}x${r.h}`.padEnd(12) +
        String(r.crf).padStart(4) +
        `  ${(r.poster / 1024).toFixed(0)} KB @ ${r.at}s`.padEnd(18) +
        (r.blurred ? `${r.blurred} region${r.blurred > 1 ? 's' : ''}` : '-'),
    );
  }
}
