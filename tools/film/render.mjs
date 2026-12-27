// Renders the home page's film: node tools/film/render.mjs [wide|tall] [--stills 1,2.5]
// Each cut can render at the same time as the other: run it once for each.
// Needs Playwright (PLAYWRIGHT=its module's folder, CHROME=a browser, when it cannot find its own), the Adwaita Sans font and ffmpeg.
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createRequire} from 'node:module';
import {dirname, join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), out = join(here, '../../assets/film');
const {chromium} = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? 'playwright');
const FPS = 60, PAGES = 4, POSTER = 8.9;
const at = process.argv.indexOf('--stills');
const stills = at > 0 ? process.argv[at + 1].split(',').map(Number) : null;
const only = ['wide', 'tall'].find(cut => process.argv.includes(cut));
const browser = await chromium.launch({executablePath: process.env.CHROME, args: ['--allow-file-access-from-files']});

async function encode(name, frames, args) {
  const ffmpeg = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', ...args, name], {stdio: ['pipe', 'inherit', 'inherit']});
  for (const frame of frames) if (!ffmpeg.stdin.write(frame)) await once(ffmpeg.stdin, 'drain');
  ffmpeg.stdin.end();
  const [code] = await once(ffmpeg, 'close');
  if (code) throw new Error(`ffmpeg could not write ${name}`);
}

for (const [cut, width, height] of [['wide', 1920, 1080], ['tall', 1080, 1350]].filter(([cut]) => !only || cut === only)) {
  const pages = await Promise.all(Array.from({length: PAGES}, async () => {
    const page = await browser.newPage({viewport: {width, height}});
    page.on('pageerror', error => { throw error; });
    await page.goto(pathToFileURL(join(here, 'index.html')).href + (cut === 'tall' ? '?tall' : ''));
    await page.evaluate(() => window.ready);
    return page;
  }));
  const shoot = async (page, time, options = {type: 'jpeg', quality: 97}) => { await page.evaluate(t => window.seek(t), time); return page.screenshot(options); };
  if (stills) { for (const time of stills) await shoot(pages[0], time, {path: `/tmp/film-${cut}-${time}.png`}); continue; }
  const length = await pages[0].evaluate(() => window.LENGTH), frames = Array(Math.round(length * FPS));
  let next = 0;
  await Promise.all(pages.map(async page => { while (next < frames.length) { const i = next++; frames[i] = await shoot(page, i / FPS); } }));
  const plain = ['-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709'];
  await encode(join(out, `${cut}.mp4`), frames, ['-c:v', 'libx264', '-preset', 'veryslow', '-crf', '21', '-profile:v', 'high', ...plain, '-movflags', '+faststart']);
  await encode(join(out, `${cut}.webp`), [await shoot(pages[0], POSTER)], ['-frames:v', '1', '-c:v', 'libwebp', '-quality', '84']);
  console.log(`${cut}: ${frames.length} frames`);
}
await browser.close();
