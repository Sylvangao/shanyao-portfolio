import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';

const paths = [
  ['', 'Why me', '为什么是我'],
  ['work/', 'Projects', '精选项目'],
  ['resume/', 'Experience', '工作经历'],
  ['studio/', 'Selected work', '精选项目'],
  ['projects/yunji/', 'Key decision', '关键决策'],
  ['projects/product-experience/', 'Key decision', '关键决策'],
  ['projects/robot-launch/', 'Design decisions', '关键设计判断'],
  ['projects/digital-service/', 'Digital service', '数字化服务'],
  ['projects/enterprise-product/', 'Enterprise product', '企业产品'],
  ['projects/growth-experience/', 'Growth experience', '增长体验'],
  ['projects/ai-product/', 'AI product', 'AI 产品'],
];
const sections = {
  'projects/robot-launch/': '#launch-expression',
  'projects/yunji/': '#navigation',
  'projects/product-experience/': '#navigation',
};
const chromePath = [
  process.env.CHROME_BIN,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/chromium',
  '/usr/bin/google-chrome',
].find((file) => file && existsSync(file));
assert(chromePath, 'Set CHROME_BIN to your Chrome or Chromium executable.');
const output = resolve('out');
const prefix = '/shanyao-portfolio/';
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (!path.startsWith(prefix)) throw new Error('Unexpected base path');
    const local = path.slice(prefix.length);
    const file = resolve(output, local + (path.endsWith('/') ? 'index.html' : ''));
    if (!file.startsWith(output + '/')) throw new Error('Unexpected path');
    const content = await readFile(file);
    res.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' });
    res.end(content);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
const root = process.env.PORTFOLIO_URL || `http://127.0.0.1:${server.address().port}${prefix}`;
const profile = await mkdtemp(join(tmpdir(), 'portfolio-bilingual-'));
const chrome = spawn(
  chromePath,
  [
    '--headless',
    '--no-first-run',
    '--disable-background-networking',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);
const sleep = (ms) => new Promise((ready) => setTimeout(ready, ms));
let ws;
try {
  let port;
  for (let i = 0; i < 60 && !port; i++) {
    try {
      port = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0];
    } catch {
      if (chrome.exitCode !== null) break;
      await sleep(100);
    }
  }
  assert(port, 'Chrome did not start.');
  const [tab] = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((ready, fail) => {
    ws.onopen = ready;
    ws.onerror = fail;
  });
  let sequence = 0;
  const pending = new Map();
  ws.onmessage = ({ data }) => {
    const response = JSON.parse(data);
    pending.get(response.id)?.(response);
    pending.delete(response.id);
  };
  async function call(method, params = {}) {
    const id = ++sequence;
    const reply = new Promise((done) => pending.set(id, done));
    ws.send(JSON.stringify({ id, method, params }));
    const response = await reply;
    if (response.error) throw new Error(JSON.stringify(response.error));
    return response.result;
  }
  async function evaluate(expression) {
    return (await call('Runtime.evaluate', { expression, returnByValue: true })).result?.value;
  }
  const observe = `(() => {
    const main = document.querySelector('main');
    if (!main) return null;
    const visibleCopy = (node) => node?.innerText?.replace(/\\s+/g, ' ').trim() || '';
    const opposite = main.lang === 'en' ? 'zh' : 'en';
    const toggles = [...main.querySelectorAll('a')].filter(a => a.classList.contains('language-switch') ||
      a.classList.contains('header-case-language') || (a.getAttribute('aria-label') === '切换到中文' ||
      a.getAttribute('aria-label') === 'Switch to English'));
    return {
      path: location.pathname, language: main.lang, documentLanguage: document.documentElement.lang,
      hash: location.hash, body: visibleCopy(main), title: visibleCopy(main.querySelector('h1')),
      overflow: document.documentElement.scrollWidth - innerWidth,
      structure: [...main.querySelectorAll('section[id], article[id], h1, h2, h3, h4')]
        .map(el => el.tagName + ':' + el.id),
      media: [...main.querySelectorAll('figure img:not(.yunji-image-tagline), iframe')]
        .map(el => el.getAttribute('src')),
      chapterLinks: [...main.querySelectorAll('.yunji-index a')].map(a => a.hash),
      togglesOK: toggles.length > 0 && toggles.every(a =>
        a.pathname === location.pathname && a.hash === location.hash &&
        new URL(a.href).searchParams.get('lang') === opposite),
      stickyVisible: [...main.querySelectorAll('.header-case-language')].some(a =>
        getComputedStyle(a).visibility === 'visible' && !a.closest('[inert]')),
      tag: visibleCopy(main.querySelector('.project-tag')),
    };
  })()`;
  for (const width of [1440, 390]) {
    await call('Emulation.setDeviceMetricsOverride', {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await call('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
    for (const [path, en, zh] of paths) {
      const snapshots = [];
      for (const language of ['en', 'zh']) {
        const target = new URL(`${path}?lang=${language}${sections[path] || ''}`, root);
        if (language === 'zh' && sections[path]) {
          await evaluate(`document.querySelector('.header-case-language')?.click()`);
        } else {
          await call('Page.navigate', { url: target.href });
        }
        const expected = language === 'en' ? en : zh;
        const doc = language === 'en' ? 'en' : 'zh-CN';
        const finalPath = path ? target.pathname : new URL('work/', root).pathname;
        let state;
        for (let attempt = 0; attempt < 80; attempt++) {
          state = await evaluate(observe);
          if (
            state?.path === finalPath &&
            state.language === doc &&
            state.documentLanguage === doc &&
            state.body.toLowerCase().includes(expected.toLowerCase()) &&
            state.togglesOK
          )
            break;
          await sleep(100);
        }
        const label = `${path || '/'} ${language} ${width}px`;
        assert.equal(state?.path, finalPath, label);
        assert.equal(state.language, doc, label);
        assert.equal(state.documentLanguage, doc, label);
        assert(
          state.body.toLowerCase().includes(expected.toLowerCase()),
          `${label} missing ${expected}`,
        );
        assert(state.togglesOK, `${label} language control changes path or section`);
        for (let attempt = 0; state.overflow > 1 && attempt < 8; attempt++) {
          await sleep(100);
          state = await evaluate(observe);
        }
        assert(state.overflow <= 1, `${label} overflows by ${state.overflow}px`);
        if (sections[path]) {
          assert.equal(state.hash, sections[path], label);
          await evaluate(
            `document.querySelector(${JSON.stringify(sections[path])})?.scrollIntoView()`,
          );
          for (let i = 0; i < 10 && !state.stickyVisible; i++) {
            await sleep(80);
            state = await evaluate(observe);
          }
          assert(state.stickyVisible, `${label} missing sticky language control`);
        }
        if (path === 'projects/robot-launch/') {
          assert.equal(state.media.filter((src) => src.includes('/slides/')).length, 11, label);
          assert(state.chapterLinks.includes('#launch-delivery'), label);
        }
        snapshots.push(state);
      }
      const [first, second] = snapshots;
      assert.notEqual(first.body, second.body, `${path} same copy in both languages`);
      for (const field of ['structure', 'media', 'chapterLinks']) {
        assert.deepEqual(first[field], second[field], `${path} ${width}px ${field}`);
      }
      console.log(`Bilingual: ${path || '/ → work/'} at ${width}px`);
    }
  }
} finally {
  ws?.close();
  chrome.kill();
  await new Promise((done) => {
    if (chrome.exitCode !== null || chrome.signalCode !== null) done();
    else chrome.once('exit', done);
  });
  server.closeAllConnections();
  server.close();
  await rm(profile, { recursive: true, force: true });
}
