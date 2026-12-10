import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { selectComposition, renderStill, renderMedia } from '@remotion/renderer';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);
const installed = path.resolve(root, '../node_modules/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell');
const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || (fs.existsSync(installed) ? installed : undefined);
const p = JSON.parse(fs.readFileSync('src/data/production.json', 'utf8'));
const serveUrl = await bundle({ entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public') });
const composition = await selectComposition({ serveUrl, id: 'Finance1012', browserExecutable });
console.log(JSON.stringify({ frames: composition.durationInFrames, seconds: composition.durationInFrames / 30, width: composition.width, height: composition.height }));
if (process.argv.includes('--stills')) {
  const frames = [...new Set([55, ...p.scenes.flatMap(s => s.starts.map(f => Math.min(s.to - 2, s.from + f + 23))), p.durationInFrames - 1])];
  fs.writeFileSync('out/preview-frames.json', JSON.stringify(frames));
  for (const frame of frames) { await renderStill({ serveUrl, composition, browserExecutable, frame, scale: .5, output: `out/frame-${frame}.png`, imageFormat: 'png' }); console.log('Preview', frame); }
} else {
  let prior = -1;
  await renderMedia({ serveUrl, composition, browserExecutable, codec: 'h264', pixelFormat: 'yuv420p', x264Preset: 'veryfast', concurrency: 3, outputLocation: 'out/1012.mp4', onProgress: ({ progress }) => { const n = Math.floor(progress * 10); if (n !== prior) { prior = n; console.log(`${n * 10}%`); } } });
  console.log('Video complete: out/1012.mp4');
}
