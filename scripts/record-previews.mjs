// Records the five-second previews that play on the project cards, by driving
// each real app in headless Chrome. Needs ffmpeg and playwright-core:
//   npm i --no-save playwright-core
//   node scripts/record-previews.mjs [outDir] [name ...]
import { createServer } from 'node:http';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = await import(process.env.PLAYWRIGHT || 'playwright-core');
const here = path.dirname(fileURLToPath(import.meta.url));
const pub = path.resolve(here, '../public');
const [outArg, ...only] = process.argv.slice(2);
const out = path.resolve(outArg || path.join(pub, 'previews'));
fs.mkdirSync(out, { recursive: true });
const SIZE = { width: 1360, height: 896 };
const SECONDS = 5.5;
// Never hang on a page that will not load.
setTimeout(() => { console.log('timed out'); process.exit(1); }, 75000);

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json' };
const server = createServer((req, res) => {
  let file = path.join(pub, decodeURI(req.url.split('?')[0]));
  if (req.url.split('?')[0].endsWith('/')) file = path.join(file, 'index.html');
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function moveTo(p, target, steps = 14) {
  const b = await target.boundingBox();
  await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps });
}
async function click(p, target) { await moveTo(p, target); await wait(120); await p.mouse.down(); await wait(60); await p.mouse.up(); }
async function scroll(p, dy, ms) {
  const n = Math.round(ms / 33);
  for (let i = 0; i < n; i++) { await p.mouse.wheel(0, dy / n); await wait(30); }
}

// setup runs before the camera rolls, play while it does.
const CLIPS = {
  'roi-pot': {
    url: `${base}/roi-pot/`,
    async setup(p) {
      const dishes = p.locator('.dish-add');
      for (const i of [1, 3, 4, 6, 7, 2, 8, 0, 5, 3, 1, 4]) { await dishes.nth(i).click(); await wait(130); }
      await p.evaluate(() => scrollTo(0, 0));
      await wait(1500);
    },
    async play(p) { for (const i of [0, 2]) await click(p, p.locator('.dish-add').nth(i)); await wait(4000); },
  },
  arrivals: {
    url: `${base}/arrivals/`,
    async play(p) {
      await wait(200);
      await click(p, p.locator('.shot-link').nth(1)); await wait(550);
      await click(p, p.getByRole('link', { name: 'Passport' })); await wait(450);
      await click(p, p.getByRole('link', { name: 'Cities', exact: true })); await wait(300);
      await scroll(p, 600, 900);
    },
  },
  netflix: {
    url: `${base}/netflix-case-study/`,
    async play(p) {
      await click(p, p.getByText('The Recruiter')); await wait(200);
      await p.getByText('Skip', { exact: false }).first().click(); await wait(700);
      await scroll(p, 420, 700); await wait(200);
      await click(p, p.locator('.card').first()); await wait(500);
      await scroll(p, 500, 900);
    },
  },
  'hokie-house': {
    url: `${base}/hokie-house-swiper/`,
    async play(p) {
      await click(p, p.getByText('Start swiping')); await wait(500);
// Drag each card off the deck, the way a thumb would.
      for (const dx of [420, -420, 420]) {
        const b = await p.locator('.swipe-buttons').boundingBox();
        const y = b.y - 200;
        await p.mouse.move(620, y, { steps: 6 }); await p.mouse.down();
        await p.mouse.move(620 + dx, y - 20, { steps: 14 }); await p.mouse.up();
        await wait(450);
      }
    },
  },
  // The real thing needs a camera and two hands, so this shows what it does with
  // them instead: each sign, and the character it calls up, from the app's own art.
  jjk: {
    url: `${base}/jjk/`,
    noCursor: true,
    async setup(p) {
      await p.evaluate(async () => {
        const signs = [['gojo', 'Gojo'], ['megumi', 'Megumi'], ['yuta', 'Yuta'], ['sukuna', 'Sukuna'], ['malevolent_shrine', 'Malevolent Shrine']];
        document.body.innerHTML = `<style>
          body { margin: 0; background: #14121b; color: #f2eef8; font: 600 34px "Segoe UI", sans-serif; }
          .s { position: fixed; inset: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 28px; padding: 150px 60px; box-sizing: border-box; visibility: hidden; }
          .s.on { visibility: visible; }
          figure { margin: 0; display: flex; flex-direction: column; gap: 18px; min-height: 0; text-align: center; }
          .s img { flex: 1; min-height: 0; width: 100%; object-fit: cover; border-radius: 14px; background: #1d1a27; }
          figcaption { color: #9a94ab; } .n { color: #ff5876; }
          .logo { position: fixed; top: 34px; left: 50%; height: 84px; transform: translateX(-50%); }
        </style><img class="logo" src="assets/logo.png">` + signs.map(([id, name]) => `<div class="s"><figure><img src="assets/instructions/${id}.webp"><figcaption>Throw the sign</figcaption></figure><figure><img src="assets/characters/${id}.gif"><figcaption class="n">${name}</figcaption></figure></div>`).join('');
        await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
        document.querySelector('.s').classList.add('on');
      });
      await wait(300);
    },
    async play(p) {
      for (let i = 1; i < 5; i++) {
        await wait(1080);
        await p.evaluate((n) => document.querySelectorAll('.s').forEach((s, k) => s.classList.toggle('on', k === n)), i);
      }
    },
  },
  'qr-tree': {
    url: 'https://josephnguyen010-prog.github.io/qr-tree/',
    async setup(p) { await p.locator('[data-s="autumn"]').click(); await wait(2500); },
    async play(p) {
      await wait(500);
      await click(p, p.locator('[data-s="winter"]')); await wait(1300);
      await click(p, p.locator('#flip')); await wait(3000);
    },
  },
  venus: {
    url: 'https://www.joinvenusapp.com/',
    async play(p) { await wait(500); await scroll(p, 2600, 5000); },
  },
  'wild-west': {
    noCursor: true,
    url: `${base}/joes-wild-west-game/`,
    async setup(p) { await p.locator('#start').click(); await wait(1500); },
    async play(p) {
      await p.mouse.move(680, 448);
      await p.keyboard.down('KeyW'); await p.keyboard.down('ShiftLeft'); await wait(1300);
      await p.mouse.move(820, 440, { steps: 20 });
      for (let i = 0; i < 4; i++) { await p.mouse.down(); await wait(80); await p.mouse.up(); await wait(450); await p.mouse.move(820 - i * 70, 440, { steps: 10 }); }
      await wait(800);
    },
  },
};

// Headless Chrome draws no pointer, so the page gets one.
const CURSOR = () => addEventListener('DOMContentLoaded', () => {
  const c = document.createElement('div');
  c.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;width:26px;height:26px;transform:translate(-99px,-99px)';
  c.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 2l15 11-7 1-4 7z" fill="#111" stroke="#fff" stroke-width="1.6"/></svg>';
  document.documentElement.appendChild(c);
  addEventListener('mousemove', (e) => { c.style.transform = `translate(${e.clientX - 4}px,${e.clientY - 2}px)`; }, true);
});

const browser = await chromium.launch({ channel: 'chrome', args: ['--mute-audio'] });
async function record(name) {
  const clip = CLIPS[name];
  const page = await (await browser.newContext({ viewport: SIZE, colorScheme: 'light' })).newPage();
  if (!clip.noCursor) await page.addInitScript(CURSOR);
  page.setDefaultTimeout(6000);
  await page.goto(clip.url, { waitUntil: 'load' });
  await wait(1500);
  if (clip.setup) await clip.setup(page);
  const cdp = await page.context().newCDPSession(page);
  const frames = [];
  cdp.on('Page.screencastFrame', (f) => {
    frames.push([f.metadata.timestamp, f.data]);
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90 });
  const until = Date.now() + SECONDS * 1000 + 300;
  let trouble = '';
  await Promise.race([clip.play(page).catch((e) => { trouble = e.message.split('\n')[0]; }), wait(until - Date.now())]);
  await wait(Math.max(0, until - Date.now()));
  await cdp.send('Page.stopScreencast');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'preview-'));
  let list = '';
  frames.forEach(([t, data], i) => {
    fs.writeFileSync(path.join(dir, `${i}.jpg`), Buffer.from(data, 'base64'));
    const next = frames[i + 1]?.[0] ?? t + SECONDS; // a still page sends no frames, so hold the last
    list += `file '${i}.jpg'\nduration ${Math.max(next - t, 0.001).toFixed(4)}\n`;
  });
  // concat ignores the last duration unless the file is named again after it.
  list += `file '${frames.length - 1}.jpg'\n`;
  fs.writeFileSync(path.join(dir, 'list.txt'), list);
  const file = path.join(out, `${name}.mp4`);
  const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-i', path.join(dir, 'list.txt'), '-t', String(SECONDS),
    '-vf', 'fps=24,scale=850:560:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-movflags', '+faststart', '-an', file], { encoding: 'utf8' });
  fs.rmSync(dir, { recursive: true });
  console.log(name, frames.length, 'frames', r.stderr || '', fs.existsSync(file) ? `${Math.round(fs.statSync(file).size / 1024)} KB` : 'no file', trouble);
  await page.context().close();
}

const names = only.length ? only : Object.keys(CLIPS);
// Two at a time: more than that and the busy pages start dropping frames.
await Promise.all([0, 1].map(async () => {
  while (names.length) { const n = names.shift(); await record(n).catch((e) => console.log(n, 'failed:', e.message.split('\n')[0])); }
}));
process.exit(0);
