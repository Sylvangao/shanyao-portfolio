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
  async function checkLaunchCover(language, width) {
    const state = () =>
      evaluate(`(() => {
      const stack = document.querySelector('.launch-cover-stack');
      const image = stack?.querySelector('[data-layer="0"] img');
      return { page: stack?.dataset.slide, src: image?.getAttribute('src'), loaded: image?.naturalWidth,
        crop: image && getComputedStyle(image).objectFit,
        label: document.querySelector('.launch-cover-controls button:last-child')?.getAttribute('aria-label'),
        link: stack?.closest('a')?.href };
    })()`);
    const press = (order) =>
      evaluate(`document.querySelectorAll('.launch-cover-controls button')[${order}]?.click()`);
    await evaluate(
      `document.querySelector('.launch-card-frame')?.scrollIntoView({ block: 'center' })`,
    );
    const playLabel = language === 'zh' ? '播放轮播' : 'Play slideshow';
    const pauseLabel = language === 'zh' ? '暂停轮播' : 'Pause slideshow';
    const waitLabel = async (label) => {
      let observed;
      for (let i = 0; i < 40; i++) {
        observed = (await state()).label;
        if (observed === label) return observed;
        await sleep(75);
      }
      return observed;
    };
    assert.equal(await waitLabel(playLabel), playLabel, 'Reduced motion should default to paused');
    for (let i = 1; i <= 12; i++) {
      const page = String(i).padStart(3, '0');
      let current;
      for (let attempt = 0; attempt < 35; attempt++) {
        current = await state();
        if (current.page === page && current.loaded === 2048) break;
        await sleep(80);
      }
      assert.equal(current.page, page);
      assert.equal(current.loaded, 2048);
      assert(current.src.endsWith(`/cover-slides/${page}.jpeg`));
      assert.equal(current.crop, 'contain');
      const link = new URL(current.link);
      assert(link.pathname.endsWith('/projects/robot-launch/'));
      assert.equal(link.searchParams.get('lang'), language);
      if (i < 12) await press(1);
    }
    await press(2);
    assert.equal(await waitLabel(pauseLabel), pauseLabel);
    let current = await state();
    for (let attempt = 0; attempt < 65 && current.page !== '001'; attempt++) {
      await sleep(100);
      current = await state();
    }
    assert.equal(current.page, '001', 'Autoplay should loop from 012 to 001');
    await press(2);
    assert.equal(await waitLabel(playLabel), playLabel);
    console.log(
      `Launch card: all 12 slides loaded in order, autoplay wraps at ${width}px (${language})`,
    );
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
        if (path === 'work/' && language === (width === 1440 ? 'en' : 'zh')) {
          await checkLaunchCover(language, width);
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
  await call('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await call('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
  });
  await call('Page.navigate', { url: new URL('work/?lang=en', root).href });
  const zoomState = (selector) =>
    evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    const card = el?.closest('a');
    if (!el || !card) return null;
    const { transform, transitionDuration, transitionTimingFunction } = getComputedStyle(el);
    const { x, y, width, height } = card.getBoundingClientRect();
    return {
      scale: new DOMMatrixReadOnly(transform === 'none' ? '' : transform).a,
      duration: transitionDuration, easing: transitionTimingFunction,
      mouse: [x + width / 2, y + height / 2],
      outer: Number(card.style.getPropertyValue('--project-hover-scale')) || 1,
    };
  })()`);
  let reference;
  for (const selector of ['.portfolio-cover-bleed', '.launch-cover-stack']) {
    await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 4, y: 4 });
    for (let attempt = 0; attempt < 45 && !(await zoomState(selector)); attempt++) await sleep(100);
    await evaluate(
      `document.querySelector(${JSON.stringify(selector)})?.closest('a')?.scrollIntoView({block:'center',behavior:'instant'})`,
    );
    await sleep(760);
    const rest = await zoomState(selector);
    assert(rest && Math.abs(rest.scale - 1.25) < 0.01, selector + ' resting zoom');
    const [x, y] = rest.mouse;
    await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await sleep(900);
    const hover = await zoomState(selector);
    assert(Math.abs(hover.scale - 1) < 0.01, selector + ' hover zoom');
    assert(Math.abs(hover.outer - 1.015) < 0.003, selector + ' outer spring zoom');
    const signature = [rest.duration, rest.easing];
    if (reference) assert.deepEqual(signature, reference, 'Identical timing and easing');
    reference = signature;
  }
  console.log('Home project cards: matched the Yunji cover zoom and outer-card spring.');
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
