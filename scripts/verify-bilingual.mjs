import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { verifyMobileNetwork } from './verify-mobile-network.mjs';

const paths = [
  ['', 'Why me', '为什么是我'],
  ['work/', 'Projects', '精选项目'],
  ['resume/', 'Experience', '工作经历'],
  ['studio/', 'Selected work', '精选项目'],
  ['projects/yunji/', 'Key decision', '关键决策'],
  ['projects/product-experience/', 'Key decision', '关键决策'],
  ['projects/robot-launch/', 'Design decisions', '关键设计判断'],
  ['projects/hearing-health/', 'Research', '研究与首页'],
  ['projects/growth-experience/', 'Zhihu Yanxuan Membership', '知乎盐选会员'],
  ['projects/zhihu-7-8/', 'Zhihu 7.0 and 8.0', '知乎 7.0 与 8.0'],
  ['projects/flyme-archive/', 'Early Flyme Work', '魅族 Flyme 早期作品'],
];
const { values } = parseArgs({
  options: { route: { type: 'string', multiple: true } },
});
const requestedRoutes = (values.route ?? []).map((route) => route.replace(/^\/+|\/+$/g, ''));
for (const route of requestedRoutes) {
  assert(
    paths.some(([path]) => path.replace(/\/$/, '') === route),
    `Unknown route: /${route}`,
  );
}
const selectedPaths = requestedRoutes.length
  ? paths.filter(([path]) => requestedRoutes.includes(path.replace(/\/$/, '')))
  : paths;
const sections = {
  'projects/growth-experience/': '#bookshelf',
  'projects/zhihu-7-8/': '#onboarding',
  'projects/flyme-archive/': '#notes',
  'projects/robot-launch/': '#launch-expression',
  'projects/hearing-health/': '#hearing-flow',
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
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};
const liveUrl = process.env.PORTFOLIO_URL;
const liveRoot = liveUrl ? new URL(liveUrl) : null;
if (liveRoot) {
  assert(['http:', 'https:'].includes(liveRoot.protocol), 'PORTFOLIO_URL must use HTTP(S).');
  liveRoot.pathname = liveRoot.pathname.replace(/\/*$/, '/');
  liveRoot.search = '';
  liveRoot.hash = '';
} else {
  assert(
    existsSync(join(output, 'work', 'index.html')),
    'Run npm run build before local verification.',
  );
}
const prefix = liveRoot?.pathname ?? `${process.env.PORTFOLIO_BASE_PATH ?? ''}/`;
const imageFault = { enabled: false, responses: [] };
const server = liveRoot
  ? null
  : createServer(async (req, res) => {
      try {
        const url = new URL(req.url, 'http://localhost');
        const path = decodeURIComponent(url.pathname);
        if (!path.startsWith(prefix)) throw new Error('Unexpected base path');
        const local = path.slice(prefix.length);
        const file = resolve(output, local + (path.endsWith('/') ? 'index.html' : ''));
        if (!file.startsWith(output + '/')) throw new Error('Unexpected path');
        const content = await readFile(file);
        if (imageFault.enabled && /\/projects\/yunji\/s01-v2[.]png(?:-\d+w[.]webp)?$/.test(local)) {
          const status = url.searchParams.has('image-retry') ? 200 : 503;
          imageFault.responses.push(status);
          if (status === 503) {
            res.writeHead(503, { 'Cache-Control': 'no-store' }).end();
            return;
          }
        }
        res.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' });
        res.end(content);
      } catch {
        res.writeHead(404).end();
      }
    });
if (server) await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
const root = liveRoot?.href ?? `http://127.0.0.1:${server.address().port}${prefix}`;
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
let context = 'starting Chrome';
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
    let timer;
    try {
      const reply = new Promise((done, reject) => {
        pending.set(id, done);
        timer = setTimeout(() => reject(new Error(`${method} timed out after 15 seconds`)), 15000);
      });
      ws.send(JSON.stringify({ id, method, params }));
      const response = await reply;
      if (response.error) throw new Error(`${method}: ${response.error.message}`);
      return response.result;
    } finally {
      clearTimeout(timer);
      pending.delete(id);
    }
  }
  async function evaluate(expression) {
    const { result, exceptionDetails } = await call('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (exceptionDetails)
      throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result?.value;
  }
  const coverState = () =>
    evaluate(`(() => {
      const stack = document.querySelector('.launch-cover-stack');
      if (!stack) return null;
      const logo = stack.closest('a').querySelector('.launch-cover-logo');
      const composition = stack.parentElement;
      const image = stack.querySelector('.stack-card[data-top] img');
      const backs = [...stack.querySelectorAll('.stack-card:not([data-top], [data-departing]) .stack-card-content')];
      const card = stack.closest('a');
      const rect = card.getBoundingClientRect();
      return {
        page: stack.dataset.slide, rotating: stack.dataset.rotating, debug: {...stack.dataset}, target: document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2)?.className, nativeHover: card.matches(':hover'), next: [...stack.querySelectorAll('img')].map(img=>[img.getAttribute('src'),img.complete,img.naturalWidth]),
        src: image?.getAttribute('src'), currentSrc: image?.currentSrc, loaded: image?.naturalWidth, height: image?.clientHeight, width: image?.clientWidth,
        crop: image && getComputedStyle(image).objectFit,
        logo: logo && {
          loaded: logo.complete && logo.naturalWidth > 0,
          src: logo.currentSrc,
          dimensions: [logo.naturalWidth, logo.naturalHeight],
          ratio: parseFloat(getComputedStyle(logo).width) / parseFloat(getComputedStyle(logo).height),
          inset: [logo.offsetLeft / composition.clientWidth, logo.offsetTop / composition.clientHeight],
          height: logo.offsetHeight / composition.clientHeight,
          clearance: stack.offsetTop - stack.offsetHeight*.46 - logo.offsetTop - logo.offsetHeight,
          fixed: logo.parentElement.parentElement === card && !composition.contains(logo),
        },
        backs: backs.map(el => getComputedStyle(el).backgroundColor),
        rearOpacity: backs.map(el => el.querySelector('img') ? Number(getComputedStyle(el.querySelector('img')).opacity) : 0),
        controls: card.querySelectorAll('button').length, link: card.href,
        pointer: [rect.x + rect.width / 2, rect.y + rect.height / 2],
      };
    })()`);
  async function waitForCover(predicate, label) {
    let state;
    for (let i = 0; i < 55; i++) {
      state = await coverState();
      if (state && predicate(state)) return state;
      await sleep(80);
    }
    assert.fail(`${label}: ${JSON.stringify(state)}`);
  }
  function assertCover(state, language, page) {
    assert.equal(state.page, page);
    assert(
      state.loaded > 0 && state.currentSrc.includes('/responsive/'),
      'Launch cover uses the loaded CDN-sized WebP',
    );
    assert(state.height > 45, 'The slide has a visible rendered height');
    assert(
      Math.abs(state.width - (state.height * 2048) / 871) <= 2,
      'Image container fits the source aspect ratio without letterboxing',
    );
    assert(state.src.endsWith(`/cover-slides/${page}.jpeg`));
    assert.equal(state.crop, 'contain');
    assert(state.logo?.loaded, 'Launch logo loads as the original SVG');
    const english = language === 'en';
    const dimensions = english ? [545, 81] : [327, 70];
    assert(state.logo.src.endsWith(english ? '/cover-logo-en.svg' : '/cover-logo.svg'));
    assert.deepEqual(state.logo.dimensions, dimensions);
    assert(Math.abs(state.logo.ratio - dimensions[0] / dimensions[1]) < 0.2);
    assert(state.logo.fixed, 'Logo is outside the slide and tilt layers');
    assert(
      Math.abs(state.logo.inset[0] - 0.06625) < 0.005 &&
        Math.abs(state.logo.inset[1] - 0.07625) < 0.005,
      'Logo in matching upper-left position',
    );
    assert(
      Math.abs(state.logo.height - 0.050625) < 0.004,
      'Launch logo uses the smaller brand height',
    );
    assert(state.logo.clearance > 12, 'Logo does not overlap the slide stack');
    assert.equal(state.controls, 0, 'No manual carousel controls');
    const link = new URL(state.link);
    assert(link.pathname.endsWith('/projects/robot-launch/'));
    assert.equal(link.searchParams.get('lang'), language === 'zh' ? 'zh' : null);
    assert(state.backs.length >= 2);
    assert(state.backs.every((value) => value === 'rgb(230, 231, 233)'));
  }
  async function checkLaunchCover(language) {
    await evaluate(
      `document.querySelector('.launch-cover-stack')?.closest('a')?.scrollIntoView({ block: 'center' })`,
    );
    const state = await waitForCover(
      (cover) => cover.loaded > 0 && cover.logo?.loaded,
      'First slide loaded',
    );
    assertCover(state, language, state.page);
    assert(
      state.rearOpacity.every((opacity) => opacity === 0),
      'Rear card art is hidden',
    );
  }
  const assertCadence = (times, label, first = [800, 1450], rest = first) => {
    const gaps = times.slice(1).map((t, i) => Math.round(t - times[i]));
    assert(
      gaps.every((gap, i) => {
        const [min, max] = i === 0 ? first : rest;
        return gap >= min && gap <= max;
      }),
      label + ': ' + gaps.join(', ') + ' ms',
    );
    console.log(label + ': ' + gaps.join(', ') + ' ms');
  };
  async function measureDribbble() {
    await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 4, y: 4 });
    await call('Page.navigate', { url: new URL('work/?lang=zh', root).href });
    const locate = `(() => {
      const el = document.querySelector('.dribbble-action .social-trigger');
      if (!el) return null;
      const {x,y,width,height} = el.getBoundingClientRect();
      return [x+width/2,y+height/2];
    })()`;
    let point;
    for (let i = 0; !point && i < 50; i++) {
      point = await evaluate(locate);
      if (!point) await sleep(100);
    }
    assert(point, 'Dribbble trigger present');
    await sleep(500);
    const [x, y] = (await evaluate(locate)) ?? point;
    const times = [performance.now()];
    await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    let last;
    for (let i = 0; times.length < 4 && i < 140; i++) {
      const current = await evaluate(
        "document.querySelector('.dribbble-preview-stack[data-ready=true] .stack-card[data-top] img')?.getAttribute('src')",
      );
      if (current && current !== last) {
        if (last) times.push(performance.now());
        else assert(current.endsWith('/6207151.webp'), 'Dribbble starts with the first shot');
        last = current;
      }
      await sleep(40);
    }
    assert.equal(times.length, 4, 'Dribbble flipped three times on hover');
    assertCadence(times, 'Dribbble: hover-to-first flip, then each interval');
  }
  async function checkContinuousPlayback(lang = 'en', flips = 13) {
    await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 4, y: 4 });
    await call('Page.navigate', { url: new URL(`work/?lang=${lang}#portfolio-title`, root).href });
    await waitForCover(() => true, 'Homepage ready');
    await evaluate(
      `document.querySelector('.launch-cover-stack')?.closest('a')?.scrollIntoView({block:'center',behavior:'instant'})`,
    );
    const initial = await waitForCover(
      (cover) => cover.rotating === 'true' && cover.loaded > 0 && cover.logo?.loaded,
      'Playback starts without hover',
    );
    assert(!initial.nativeHover, 'Pointer starts outside the cover');
    assertCover(initial, lang, initial.page);
    const times = [];
    let page = initial.page;
    for (let i = 1; i <= flips; i++) {
      const expected = String((Number(page) % 12) + 1).padStart(3, '0');
      const slide = await waitForCover(
        (cover) => cover.page !== page,
        'Deck advances automatically',
      );
      times.push(performance.now());
      assertCover(slide, lang, expected);
      page = slide.page;
      if (i === 2 || i === 4) {
        // Deliberately enter/leave mid-cycle so a reset timer would be obvious.
        await sleep(495);
        const point =
          i === 2
            ? await evaluate(`(() => {
              const r = document.querySelector('.launch-cover-stack .stack').getBoundingClientRect();
              return [r.x + r.width/2, r.y + r.height/2];
            })()`)
            : [4, 4];
        const [x, y] = point;
        await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
        const crossed = await coverState();
        assert.equal(crossed.nativeHover, i === 2, 'Pointer crosses the project card');
        assert.equal(crossed.page, page, 'Pointer movement does not change the current slide');
        assert.equal(crossed.rotating, 'true', 'Playback is not interrupted');
      }
    }
    assertCadence(
      times,
      `Launch ${lang}: constant pace before, during, and after hover`,
      [785, 1280],
    );
    console.log(
      `Launch ${lang}: ${flips} sequential flips, correct proportions, gray backs, no controls.`,
    );
  }

  async function checkFlymePlayback() {
    const selector = '[data-archive-cover="flyme-archive"]';
    await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 4, y: 4 });
    await call('Page.navigate', { url: new URL('work/?lang=zh', root).href });
    const flymeState = () =>
      evaluate(`(() => {
      const cover = document.querySelector(${JSON.stringify(selector)});
      if (!cover) return null;
      const card = cover.closest('a');
      const stack = cover.querySelector('.launch-cover-stack');
      const logo = card.querySelector('.project-fixed-brand img');
      const slide = stack.querySelector('.stack-card[data-top] img');
      const { x, y, width, height } = card.getBoundingClientRect();
      return {
        active: stack.dataset.rotating === 'true',
        slide: slide?.getAttribute('src')?.split('/').at(-1),
        ready: slide?.complete && slide.naturalWidth > 0 && logo?.naturalWidth === 440,
        fitted: slide && Math.abs(slide.clientWidth - slide.clientHeight * 1.6) < 2,
        pointer: [x + width / 2, y + height / 2],
      };
    })()`);
    for (let attempt = 0; attempt < 55 && !(await flymeState()); attempt++) await sleep(80);
    await evaluate(
      `document.querySelector(${JSON.stringify(selector)})?.closest('a')?.scrollIntoView({block:'center',behavior:'instant'})`,
    );
    const expected = ['lifekit', 'weather', 'notes', 'maps', 'lifekit'].map(
      (name) => name + '.webp',
    );
    const observed = [];
    const times = [];
    for (let attempt = 0; attempt < 125 && observed.length < expected.length; attempt++) {
      const state = await flymeState();
      if (state?.active && state.ready && state.slide !== observed.at(-1)) {
        assert(state.fitted, 'Flyme artwork retains the 16:10 source ratio');
        observed.push(state.slide);
        times.push(performance.now());
        if (observed.length === 2 || observed.length === 4) {
          const [x, y] = observed.length === 2 ? state.pointer : [4, 4];
          await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
        }
      }
      await sleep(65);
    }
    assert.deepEqual(
      observed,
      expected,
      'Flyme starts on LifeKit and loops through the four selected slides',
    );
    assertCadence(times, 'Flyme continues its autoplay across hover and mouseout');
  }

  async function verifyCaseLanguageSwitch(
    project = 'hearing-health',
    section = '#hearing-illustrations',
  ) {
    const expectLang = async (language, name) => {
      const copyByCase = {
        'hearing-health': [
          '[data-hearing-outcome]',
          '现场反馈印证了什么？',
          'What did feedback from the community show?',
        ],
        'robot-launch': [
          '#launch-reflection-title',
          '让技术讲得懂',
          'Make the technology understandable',
        ],
        'growth-experience': [
          '#member-shop-title',
          '会员购：从导流变成一条完整的购买路径',
          'Member Store: from referrals to a full purchase journey',
        ],
      };
      const [selector, zh, en] = copyByCase[project];
      const text = language === 'zh' ? zh : en;
      const locale = language === 'zh' ? 'zh-CN' : 'en';
      for (let i = 0; i < 110; i++) {
        const state = await evaluate(`(() => ({
          query: new URLSearchParams(location.search).get('lang'),
          locale: document.querySelector('main')?.lang,
          root: document.documentElement?.lang,
          text: document.querySelector(${JSON.stringify(selector)})?.textContent,
          selected: [...document.querySelectorAll('[data-site-lang][aria-current=page]')].map(a => a.dataset.siteLang),
          path: location.pathname, hash: location.hash, timeOrigin: performance.timeOrigin,
          source: new URLSearchParams(location.search).get('utm_source')
        }))()`);
        if (
          state?.query === (language === 'zh' ? 'zh' : null) &&
          state.locale === locale &&
          state.root === locale &&
          state.text?.includes(text) &&
          state.selected.length === 2 &&
          state.selected.every((value) => value === language)
        )
          return state;
        await sleep(100);
      }
      assert.fail(name + ': stale page, content or selected language');
    };
    const clickVisible = async (selector, hover = false) => {
      let point;
      for (let i = 0; i < 70 && !point; i++) {
        point = await evaluate(`(() => {
          const a=document.querySelector(${JSON.stringify(selector)});
          if (!a || a.closest('[inert]')) return null;
          const {x,y,width,height}=a.getBoundingClientRect();
          const pt=[x+width/2,y+height/2];
          return a.contains(document.elementFromPoint(...pt)) ? pt : null;
        })()`);
        if (!point) await sleep(100);
      }
      assert(point, 'Control is clickable: ' + selector);
      const [x, y] = point;
      if (hover) {
        await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
        return;
      }
      await call('Input.dispatchMouseEvent', {
        type: 'mousePressed',
        button: 'left',
        x,
        y,
        clickCount: 1,
      });
      await call('Input.dispatchMouseEvent', {
        type: 'mouseReleased',
        button: 'left',
        x,
        y,
        clickCount: 1,
      });
    };
    for (const width of [1440, 390]) {
      await call('Emulation.setDeviceMetricsOverride', {
        width,
        height: 900,
        deviceScaleFactor: 1,
        mobile: false,
      });
      for (const [scope, anchor] of [
        ['.language-switch', ''],
        ['.header-case-language', section],
      ]) {
        const url = new URL(
          `projects/${project}/?lang=zh&utm_source=portfolio-test` + anchor,
          root,
        );
        await call('Page.navigate', { url: url.href });
        const initial = await expectLang('zh', 'Direct Chinese entry');
        assert.equal(initial.path, url.pathname);
        const trigger = scope + ' button[data-site-lang]';
        const openLanguage = async () => {
          await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 2, y: 2 });
          await clickVisible(trigger, width === 1440);
        };
        assert(
          await evaluate(
            `document.querySelector('${trigger}').getAttribute('aria-expanded') === 'false'`,
          ),
        );
        await openLanguage();
        const noOp = await expectLang('zh', 'Reveal keeps the current language');
        assert.equal(noOp.timeOrigin, initial.timeOrigin);
        for (const lang of ['en', 'zh']) {
          if (lang === 'zh') await openLanguage();
          await clickVisible(scope + ' a[data-site-lang=' + lang + ']');
          const current = await expectLang(lang, 'Round-trip language switch ' + width);
          assert.equal(
            current.timeOrigin,
            initial.timeOrigin,
            'No reload through the other language',
          );
          assert.equal(current.path, url.pathname);
          assert.equal(current.hash, anchor);
          assert.equal(current.source, 'portfolio-test');
        }
        console.log(
          'Actual clicks: Chinese → English → Chinese at ' + width + 'px, ' + (anchor || 'top'),
        );
        if (width === 390 && anchor) {
          const toggle = '.header-case-toggle';
          const chapter = '.header-case-links a';
          assert(await evaluate(`document.querySelector('${toggle}').offsetHeight >= 44`));
          await clickVisible(toggle);
          assert(
            await evaluate(
              `document.querySelector('${chapter}[aria-current=location]').getClientRects().length > 0`,
            ),
          );
          await call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
          await call('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape' });
          assert(
            await evaluate(`document.activeElement.matches('${toggle}[aria-expanded=false]')`),
          );
          await clickVisible(toggle);
          const otherChapter = chapter + ':nth-last-child(2)';
          const destination = await evaluate(`document.querySelector('${otherChapter}').hash`);
          await clickVisible(otherChapter);
          assert.equal(await evaluate('location.hash'), destination);
          let focused;
          for (let attempt = 0; attempt < 20 && !focused; attempt++) {
            focused = await evaluate(`'#' + document.activeElement.id === location.hash &&
              document.querySelector('${toggle}').getAttribute('aria-expanded') === 'false'`);
            if (!focused) await sleep(50);
          }
          assert(focused, 'Chapter jump moves focus to the destination and closes the disclosure');
          const back = '.header-case-back';
          await clickVisible(back);
          let ordered;
          for (let attempt = 0; attempt < 70 && !ordered; attempt++) {
            ordered = await evaluate(`location.hash === '#portfolio-title' &&
              new URLSearchParams(location.search).get('lang') === 'zh' &&
              document.querySelector('.value-section')?.nextElementSibling?.matches('.portfolio-section')`);
            if (!ordered) await sleep(100);
          }
          assert(ordered, 'Return to the selected work, after Why me, in the same language');
          console.log(
            'Mobile chapter disclosure: Escape, jump, focus and return to projects passed.',
          );
        }
      }
    }
  }

  const observe = `(() => {
    const main = document.querySelector('main');
    if (!main) return null;
    const visibleCopy = (node) => node?.innerText?.replace(/\\s+/g, ' ').trim() || '';
    const footer = main.querySelector(':scope > footer');
    const endNav = main.querySelector(':scope > .project-detail-return');
    const endLinks = [...(endNav?.querySelectorAll(':scope > a') || [])];
    const opposite = main.lang === 'en' ? 'zh' : 'en';
    const toggles = [...main.querySelectorAll('a')].filter(a => !a.closest('[inert]') && (a.dataset.siteLang || a.getAttribute('aria-label') === '切换到中文' || a.getAttribute('aria-label') === 'Switch to English'));
    return {
      stylesReady: [...document.querySelectorAll('link[rel="stylesheet"]')].every(link => !!link.sheet),
      path: location.pathname, language: main.lang, documentLanguage: document.documentElement.lang,
      end: endNav && {
        count: main.querySelectorAll('.project-detail-return').length,
        beforeFooter: endNav.nextElementSibling?.matches('footer.site-footer:last-child'),
        top: main.id,
        links: endLinks.map(a => ({
          label: visibleCopy(a).replace(/ ↑$/, ''),
          path: a.pathname, search: a.search, hash: a.hash,
          visible: a.getBoundingClientRect().height >= 44 && getComputedStyle(a).visibility === 'visible',
        })),
      },
      footer: footer && {
        labels: [...footer.querySelectorAll('.footer-contact-trigger')].map(visibleCopy),
        personalLinks: footer.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').length,
        qr: [...footer.querySelectorAll('.wechat-qr')].map(img => img.getAttribute('src')),
      },
      hash: location.hash, body: visibleCopy(main), title: visibleCopy(main.querySelector('h1')),
      overflow: document.documentElement.scrollWidth - innerWidth,
      structure: [...main.querySelectorAll('section[id], article[id], h1, h2, h3, h4')]
        .map(el => el.tagName + ':' + el.id),
      media: [...main.querySelectorAll('figure img:not(.yunji-image-tagline), iframe')]
        .map(el => el.getAttribute('src')),
      chapterLinks: [...main.querySelectorAll('.yunji-index a')].map(a => a.hash),
      togglesOK: toggles.length > 0 && toggles.every(a =>
        a.pathname === location.pathname && (!location.hash || a.hash === location.hash) &&
        new URL(a.href).searchParams.get('lang') === ((a.dataset.siteLang || opposite) === 'zh' ? 'zh' : null)),
      stickyVisible: [...main.querySelectorAll('.header-case-language')].some(a =>
        getComputedStyle(a).visibility === 'visible' && !a.closest('[inert]')),
      tag: visibleCopy(main.querySelector('.project-tag')),
      tencent: [...main.querySelectorAll('.resume-job [data-job-group]')].map((group) => ({
        key: group.dataset.jobGroup,
        title: visibleCopy(group.querySelector('h4')),
        points: [...group.querySelectorAll('li')].map(visibleCopy),
      })),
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
    for (const [path, en, zh] of selectedPaths) {
      const snapshots = [];
      for (const language of ['en', 'zh']) {
        const target = new URL(
          `${path}${language === 'zh' ? '?lang=zh' : ''}${sections[path] || ''}`,
          root,
        );
        context = `${target.href} at ${width}px`;
        if (language === 'zh' && sections[path]) {
          await evaluate(
            `document.querySelector('.header-case-language [data-site-lang=zh]')?.click()`,
          );
        } else {
          await call('Page.navigate', { url: target.href });
        }
        const expected = language === 'en' ? en : zh;
        const doc = language === 'en' ? 'en' : 'zh-CN';
        const finalPath = target.pathname;
        let state;
        for (let attempt = 0; attempt < 80; attempt++) {
          state = await evaluate(observe);
          if (
            state?.path === finalPath &&
            state.footer &&
            state.stylesReady &&
            state.language === doc &&
            state.documentLanguage === doc &&
            state.body.toLowerCase().includes(expected.toLowerCase()) &&
            state.togglesOK
          )
            break;
          await sleep(100);
        }
        const label = `${path || '/'} ${language} ${width}px`;
        const productionNote = state.body.match(
          /原作品集|原稿|Figma[\s·]*(?:原|归档|archive|interface overview)|Original (?:Figma|UI · Chinese)|portfolio (?:milestones|records)|Case material:|Data archive ·/iu,
        );
        assert(!productionNote, `${label} contains a production note: ${productionNote?.[0]}`);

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
        assert.deepEqual(
          state.footer,
          {
            labels: path === 'studio/' ? [] : [language === 'zh' ? '联系我' : 'Get in touch'],
            personalLinks: path === 'studio/' ? 3 : 2,
            qr: path === 'studio/' ? [] : [prefix + 'profile/shanyao-wechat-qr.svg'],
          },
          `${label} footer contact`,
        );
        if (['', 'work/', 'resume/', 'studio/', 'projects/hearing-health/'].includes(path)) {
          const photos = await evaluate(`(async () => {
            const avatars = [...document.querySelectorAll('main img[src$="/shanyao-rome-avatar.webp"]')];
            const photos = [...document.querySelectorAll('main img[src$="/shanyao-rome-640.webp"]')];
            const icon = document.querySelector('link[rel="icon"][href$="/favicon-rome.png"]');
            const favicon = new Image();
            favicon.src = icon?.href ?? '';
            await Promise.all([...avatars, ...photos, favicon].map(image => image.decode()));
            return {
              avatars: avatars.length,
              portraits: photos.length,
              crops: photos.every(p => {
                const box = p.getBoundingClientRect();
                return box.width > 0 && box.height > 0 && box.right <= innerWidth + 1 &&
                  Math.abs(p.naturalWidth / p.naturalHeight - 0.75) < 0.002 &&
                  p.srcset.split(',').length === 3;
              }),
              favicon: favicon.naturalWidth,
            };
          })()`);
          assert.deepEqual(
            photos,
            {
              avatars: path === '' || path === 'work/' ? 2 : 1,
              portraits: path === 'resume/' || path === 'studio/' ? 1 : 0,
              crops: true,
              favicon: 64,
            },
            label + ' current profile art and tab icon',
          );
        }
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
        if (path.startsWith('projects/')) {
          assert.deepEqual(
            state.end,
            {
              count: 1,
              beforeFooter: true,
              top: 'top',
              links: [
                {
                  label: language === 'zh' ? '返回全部作品' : 'Back to all projects',
                  path: prefix,
                  search: language === 'zh' ? '?lang=zh' : '',
                  hash: '#portfolio-title',
                  visible: true,
                },
                {
                  label: language === 'zh' ? '回到顶部' : 'Back to top',
                  path: finalPath,
                  search: language === 'zh' ? '?lang=zh' : '',
                  hash: '#top',
                  visible: true,
                },
              ],
            },
            `${label} must use the shared project end navigation before the footer`,
          );
        }
        if (path === '' || path === 'work/') {
          assert(
            await evaluate(
              'document.querySelectorAll("main h1").length === 1 && !!document.querySelector(".focus-clear[aria-hidden=true]")',
            ),
            `${label} has one semantic heading and keeps the decorative layer`,
          );
          if (liveRoot && width === 1440) {
            const covers = await evaluate(`(async () => {
              const cards = [...document.querySelectorAll('.portfolio-grid .project-card')];
              return Promise.all(cards.map(async (card) => {
                const image = card.querySelector('.portfolio-thumb .stack-card[data-top] img')
                  ?? card.querySelector('.portfolio-thumb img');
                if (!image) return { url: card.pathname, loaded: false };
                image.loading = 'eager';
                return { url: image.currentSrc || image.src, loaded: await image.decode().then(() => true, () => false) };
              }));
            })()`);
            assert.equal(covers.length, 6, `${label} expected one cover per project`);
            assert.deepEqual(
              covers.filter(({ loaded }) => !loaded),
              [],
              `${label} broken covers`,
            );
          }
          const casePaths = await evaluate(
            "Array.from(document.querySelectorAll('.portfolio-grid > a'), a => a.pathname)",
          );
          assert(
            casePaths.every((pathname) => paths.some(([entry]) => prefix + entry === pathname)),
            `${label} every linked project must be covered by the release checks`,
          );
          assert.deepEqual(
            casePaths,
            [
              'yunji',
              'robot-launch',
              'growth-experience',
              'zhihu-7-8',
              'hearing-health',
              'flyme-archive',
            ].map((slug) => prefix + 'projects/' + slug + '/'),
            label + ' homepage project order',
          );
        }
        if (path === 'projects/growth-experience/') {
          assert.deepEqual(
            state.chapterLinks,
            ['#context', '#bookshelf', '#identity', '#member-shop', '#product-extensions'],
            label,
          );
          const yanxuan = await evaluate(`(async () => {
            const story = document.querySelector('.yanxuan-story');
            const hero = document.querySelector('.yanxuan-hero-art');
            const media = [...story.querySelectorAll('.yanxuan-figure img, .yanxuan-button-guideline img')];
            await Promise.all(media.map((image) => { image.loading = 'eager'; return image.decode(); }));
            return {
              images: media.length,
              links: story.querySelectorAll('a').length,
              logo: Boolean(hero.querySelector('.project-cover-brand')),
              hero: hero.querySelectorAll('.yanxuan-ocean [data-cover-layer]').length === 3 && hero.querySelector('.yanxuan-mountain-canvas').dataset.pulseCount === '3',
              metrics: story.querySelectorAll('.yanxuan-chart-row').length,
              milestones: story.querySelectorAll('.yanxuan-milestones dt').length,
              phases: story.querySelectorAll('#member-shop .yanxuan-shop-cards > .tilt-card').length,
              system: story.querySelectorAll('.yanxuan-button-scroll img').length,
              stages: story.querySelectorAll('#context .yanxuan-context-cards > .tilt-card').length,
              versions: story.querySelectorAll('.yanxuan-iteration-grid img').length,
              appLogos: story.querySelectorAll('.yanxuan-app-logo').length,
              shelfScreens: [...story.querySelectorAll('.yanxuan-shelf-art img')].map(img=>{
                const r=img.getBoundingClientRect(); return img.naturalHeight >= 650 && getComputedStyle(img).objectFit==='contain' && Math.abs(r.height/r.width-img.naturalHeight/img.naturalWidth)<.02;
              }),
              individualScreens: story.querySelectorAll('.yanxuan-standalone-screens img').length,
              vi: story.querySelectorAll('.yanxuan-brand-gallery img').length,
              productEvidence: story.querySelectorAll('.yanxuan-yanyan-visuals img').length,
              appStoreFeature: Boolean(story.querySelector('#yanyan-stories .yanxuan-recognition > svg'))
                && getComputedStyle(story.querySelector('.yanxuan-recognition')).borderInlineStartWidth === '0px'
                && !story.querySelector('#yanyan-stories .yanxuan-app-forecast')
                && !/20%|3×/.test(story.querySelector('#yanyan-stories').innerText),
              redesignCards: story.querySelectorAll('.yanxuan-redesign-cards > .tilt-card').length,
              readoutFactors: story.querySelectorAll('.yanxuan-readout-factors > li').length,
              readoutAndSku: /3[.]5%/.test(story.querySelector('.yanxuan-readout-intro').textContent)
                && /31[.]4%/.test(story.querySelector('.yanxuan-readout-intro').textContent)
                && /A 和 B 都采用 Hybrid|Both A and B used a hybrid implementation/.test(story.querySelector('.yanxuan-readout-factors').textContent)
                && /约 10 种|about ten content types/.test(story.querySelector('#content-detail').textContent)
                && !/来鸭|Laiya/.test(story.querySelector('#product-extensions').textContent),
              award: Boolean(story.querySelector('#red-star-title')),
              firstScreens: story.querySelectorAll('#first-membership img').length,
              tierScreens: story.querySelectorAll('#tier-identity .yanxuan-tier-strip img').length,
              storyScreens: story.querySelectorAll('#story-reading-flow img').length,
              journey: story.querySelectorAll('.yanxuan-map-stage').length,
              numbers: story.querySelectorAll('.yanxuan-roll-value').length,
              productionLabelsAbsent: !/Figma 原稿|Figma archive:|Original Figma/.test(story.innerText),
              textOnlySpecsRemoved: !story.querySelector('.yanxuan-brand-specs'),
            };
          })()`);
          if (width === 1440) {
            assert(
              await evaluate(
                `(() => { const d=[...document.querySelectorAll('.yanxuan-milestone-item dd:first-of-type')];const y=d.map(el=>el.getBoundingClientRect().top);return d.length===2&&Math.abs(y[0]-y[1])<1;})()`,
              ),
              `${label}: the milestone values align even when descriptions wrap`,
            );
          }
          if (width === 1440) {
            const checkoutMargins = await evaluate(`(() => {
              const img=document.querySelector('.yanxuan-store-art img[src$="figma-store-checkout-centered.webp"]');
              const c=document.createElement('canvas'); c.width=img.naturalWidth;c.height=img.naturalHeight;
              const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
              const {data}=ctx.getImageData(0,0,c.width,c.height);
              let top=-1,bottom=-1;
              for(let y=0;y<c.height;y++){
                let dark=0;
                for(let x=24;x<c.width-24;x++){
                  const i=4*(y*c.width+x);
                  if(Math.max(data[i],data[i+1],data[i+2])<100)dark++;
                }
                if(dark>10){if(top<0)top=y;bottom=y;}
              }
              return [top,c.height-1-bottom];
            })()`);
            assert(
              checkoutMargins[0] >= 25 && Math.abs(checkoutMargins[0] - checkoutMargins[1]) <= 2,
              `${label}: equal phone margins ${checkoutMargins}`,
            );
          }
          assert(
            await evaluate(`(() => {
              const old=document.querySelector('.yanxuan-store-versions > figure:first-child img');
              const v=document.querySelector('.yanxuan-store-viewport');
              const image=v.querySelector('img');
              const match=Math.abs(old.getBoundingClientRect().height-v.getBoundingClientRect().height)<1.5;
              v.scrollTop=v.scrollHeight;
              const atBottom=Math.abs(v.scrollTop+v.clientHeight-v.scrollHeight)<=1;
              v.scrollTop=0;
              return match && atBottom && v.tabIndex===0 && Math.abs(image.naturalHeight/image.naturalWidth - 3513/375) < 0.08
                && image.getAttribute("width")==="1125" && image.srcset.includes("760w") && v.scrollHeight>v.clientHeight*4;
            })()`),
            `${label}: Store 2.0 displays the complete native-ratio artwork in a matching, focusable viewport`,
          );
          assert(
            await evaluate(`(() => {
            const version=document.querySelector('#first-membership');
            const award=document.querySelector('#red-star-title');
            const tier=document.querySelector('#tier-identity');
            const ui=[...document.querySelectorAll('#story-reading-flow img, #tier-identity img, #first-membership img')];
            return version.compareDocumentPosition(award)&Node.DOCUMENT_POSITION_FOLLOWING
              && /08/.test(version.querySelector('h3').textContent) && /08/.test(award.parentElement.textContent)
              && tier.getBoundingClientRect().height < 760 && ui.length===12
              && ui.every(img=>img.srcset.includes('420w') && img.srcset.includes('760w'));
          })()`),
            `${label}: Version 08 precedes its award, identity fits on one screen, and all phone proofs are responsive`,
          );
          const storeArtwork = await evaluate(`(() => {
            const images=[...document.querySelectorAll('.yanxuan-store-comparisons figure img')];
            return images.map(img=>{const box=img.getBoundingClientRect();return [box.width,box.height]});
          })()`);
          assert(
            storeArtwork.length === 2 &&
              Math.abs(storeArtwork[0][1] - storeArtwork[1][1]) < 1.5 &&
              storeArtwork[0][0] < storeArtwork[1][0],
            `${label}: store art matches height, not width: ${JSON.stringify(storeArtwork)}`,
          );
          assert.deepEqual(
            yanxuan,
            {
              images: 38,
              links: 0,
              logo: false,
              hero: true,
              metrics: 3,
              milestones: 2,
              phases: 3,
              system: 1,
              stages: 3,
              versions: 4,
              appLogos: 1,
              shelfScreens: [true, true, true, true],
              individualScreens: 5,
              vi: 2,
              productEvidence: 2,
              appStoreFeature: true,
              redesignCards: 3,
              readoutFactors: 2,
              readoutAndSku: true,
              award: true,
              firstScreens: 4,
              tierScreens: 3,
              storyScreens: 4,
              journey: 5,
              numbers: 5,
              productionLabelsAbsent: true,
              textOnlySpecsRemoved: true,
            },
            label,
          );
        }
        if (path === 'projects/zhihu-7-8/') {
          assert.deepEqual(state.chapterLinks, [
            '#context',
            '#proposal-comparison',
            '#emotional-design',
            '#onboarding',
          ]);
          const evidence = await evaluate(`(async () => {
            const ids=['context','brand-qualities','visual-language','mascot-ui','proposal-comparison',
              'icon-spec','version-seven-feedback','emotional-design','onboarding','community-feedback'];
            const inOrder=ids.map(id=>document.getElementById(id)).every((x,i,a)=>x && (i===0 || a[i-1].compareDocumentPosition(x)&Node.DOCUMENT_POSITION_FOLLOWING));
            const images=[...document.querySelectorAll('.zhihu-version-evidence img')];
            const fit=await Promise.all(images.map(async img=>{img.loading='eager'; await img.decode();const r=img.getBoundingClientRect();return r.width>0 && Math.abs(r.height/r.width-img.naturalHeight/img.naturalWidth)<0.05;}));
            const stages=document.querySelectorAll('.zhihu-journey-table thead th strong').length;
            const journeyDetails=Array.from(document.querySelectorAll('.zhihu-journey-table tbody tr')).map(row=>row.querySelectorAll('td').length);
            const rows=Object.values([...document.querySelectorAll('#onboarding .zhihu-version-evidence[data-layout=flow] img')].reduce((p,img)=>{const y=Math.round(img.getBoundingClientRect().top);p[y]=(p[y]??0)+1;return p;},{})).sort((a,b)=>b-a);
            const onboarding=document.querySelector('[data-metric=completion]')?.textContent;
            return {inOrder, media: images.length, fit:fit.every(Boolean), stages, journeyDetails, rows, onboarding};
          })()`);
          assert(
            evidence.inOrder &&
              evidence.media === 7 &&
              evidence.fit &&
              evidence.stages === 7 &&
              evidence.journeyDetails.length === 4 &&
              evidence.journeyDetails.every((count) => count === 7) &&
              /67/.test(evidence.onboarding),
            `${label}: fifth case evidence and version order ${JSON.stringify(evidence)}`,
          );
          assert.deepEqual(
            evidence.rows,
            width === 390 ? [3, 2] : [5],
            label + ': onboarding screens stay aligned in rows',
          );
          const revisions = await evaluate(`(async () => {
            const comparison=document.querySelector('.zhihu-seven-compare');
            const journey=document.querySelector('.zhihu-community-journey');
            const pairs=[...comparison.querySelectorAll('.zhihu-compare-pair')];
            const results=[];
            for(const pair of pairs){
              const images=[...pair.querySelectorAll('img')];
              for(const image of images) { image.loading='eager'; await image.decode(); }
              const heights=images.map(i=>i.getBoundingClientRect().height);
              results.push({files:images.map(i=>i.getAttribute('src').split('/').pop()),
                match:images.length===2&&Math.abs(heights[0]-heights[1])<=1&&heights[0]>0});
            }
            const stages=[...journey.querySelectorAll('.zhihu-journey-table thead tr:last-child th:not(:first-child)')];
            const visible=stages.filter(stage=>stage.getBoundingClientRect().height>0).length;
            const feedback=[...document.querySelectorAll('.zhihu-launch-feedback ul')].map(ul=>[...ul.children].map(q=>q.getBoundingClientRect().top));
            const moment=document.querySelector('.zhihu-moments-row');
            const screenshots=moment.querySelector('.zhihu-version-evidence').getBoundingClientRect();
            const comments=moment.querySelector('aside').getBoundingClientRect();
            const momentSameRow=screenshots.right<=comments.left+1 && Math.min(screenshots.bottom,comments.bottom)>Math.max(screenshots.top,comments.top);
            const momentImages=[...moment.querySelectorAll('img')].map(img=>img.getBoundingClientRect());
            const momentEqualHeight=momentImages.length===5 && momentImages.every(r=>r.height>0 && Math.abs(r.height-momentImages[0].height)<1);
            const momentTopAligned=momentImages.length===5 && momentImages.every(r=>Math.abs(r.top-momentImages[0].top)<1);
            const circles=[...journey.querySelectorAll('.zhihu-journey-dot')].map(dot=>dot.getBoundingClientRect());
            const originals=[...document.querySelectorAll('.zhihu-navigation-layout img, .zhihu-brand-rules img, .zhihu-icon-principles img, .zhihu-post-shot img')];
            const decoded=await Promise.all(originals.map(async img=>{img.loading='eager';await img.decode();return img.naturalWidth>0;}));
            const columnsAlign=circles.every((dot,i)=>{const stage=stages[i].getBoundingClientRect();return Math.abs(dot.left+dot.width/2-stage.left-stage.width/2)<2;});
            const tops=[...comparison.children].map(section=>Math.round(section.getBoundingClientRect().top));
            const gridRows=new Set(tops).size;
            const scroll=journey.querySelector('.zhihu-journey-table-scroll');
            return {results,visible,gridRows,columnsAlign,scrollWidth:scroll.scrollWidth,scrollClient:scroll.clientWidth,
              cut:!document.querySelector('#interaction-rules, .zhihu-onboarding-evolution'),
              originals:originals.length,decoded:decoded.every(Boolean),posts:document.querySelectorAll('.zhihu-post-shot img').length,
              controls:comparison.querySelectorAll('button,[role=tab]').length+journey.querySelectorAll('button,[role=tab]').length+document.querySelectorAll('.zhihu-icon-principles button').length,
              brand:document.querySelectorAll('.zhihu-brand-shapes li p').length,
              icon:document.querySelectorAll('.zhihu-icon-principles li').length,
              feedbackAligned:feedback.length===2 && feedback.every(row=>row.length===3) && new Set(feedback[0].map(Math.round)).size===${width === 390 ? 3 : 1},
              momentSameRow,momentEqualHeight,momentTopAligned,roundDots:circles.length===7&&circles.every(box=>box.width>0&&box.width===box.height),
              outcome:[...document.querySelectorAll('.zhihu-outcome-metrics [data-metric] > .yanxuan-roll-value > .sr-only')].map(n=>n.textContent.replace(/\\s/g, '')),
              signals:document.querySelectorAll('.zhihu-onboarding-signals li').length};
          })()`);
          assert(
            revisions.results.length === 4 && revisions.results.every((x) => x.match),
            label + ' four visible equal-height comparisons',
          );
          assert.equal(
            new Set(revisions.results.flatMap((x) => x.files)).size,
            8,
            label + ' all eight distinct comparison images decode',
          );
          assert.equal(revisions.visible, 7, label + ' all seven journey stages visible');
          assert.equal(revisions.controls, 0, label + ' evidence and journey are static');
          assert.equal(revisions.gridRows, width === 390 ? 4 : 2, label + ' comparison rows');
          assert.equal(revisions.brand, 4, label + ' four brand applications with captions');
          assert.equal(revisions.icon, 3, label + ' three illustrated icon principles');
          assert(
            revisions.feedbackAligned,
            label + ' 7.0 feedback stays paired with its design evidence',
          );
          assert.deepEqual(
            revisions.outcome,
            ['58.6%', '67%'],
            label + ' lift and full completion are distinct',
          );
          assert.equal(
            revisions.momentSameRow,
            width !== 390,
            label + ' 8.0 greeting and feedback share one desktop row',
          );
          assert(
            revisions.momentEqualHeight,
            label + ' five original greeting and post screenshots are equal-height',
          );
          if (width !== 390)
            assert(
              revisions.momentTopAligned,
              label + ' greeting designs and originals share a top edge',
            );
          assert(revisions.roundDots, label + ' seven circular nodes do not stretch');
          assert(revisions.columnsAlign, label + ' journey dots align with stage columns');
          if (width === 390) {
            assert(
              revisions.scrollWidth > revisions.scrollClient,
              label + ' journey scrolls internally on mobile',
            );
          }
          assert(revisions.cut, label + ' discarded sections do not render');
          assert(
            revisions.decoded && revisions.originals === 28 && revisions.posts === 3,
            label + ' replacement originals and three platform posts',
          );
          assert.equal(revisions.signals, 3, label + ' onboarding data connects to design goal');
        }
        if (path.startsWith('projects/')) {
          assert(
            await evaluate(`(() => {
            const paragraphs=[...document.querySelectorAll('.yunji-hero .yunji-intro > p')];
            return paragraphs.length>0 && paragraphs.every(p=>{
              const words=[...p.querySelectorAll('.text-reveal [data-reveal-token]')];
              return words.length>0 && words.every(w=>getComputedStyle(w).opacity==='1' && !w.getAnimations().length);
            });
          })()`),
            `${label}: hero introduction is immediately visible with reduced motion`,
          );
        }
        if (path === 'projects/flyme-archive/') {
          assert.deepEqual(state.chapterLinks, ['#lifekit', '#weather', '#notes', '#maps']);
          assert.deepEqual(
            await evaluate(`Array.from(
              document.querySelectorAll('.archive-facts[data-has-role] > div:last-child :is(dt, dd)'),
              (value) => value.textContent.trim(),
            )`),
            language === 'zh' ? ['角色', '主设计师'] : ['Role', 'Lead Designer'],
            label + ' Flyme project role',
          );
          const artwork = await evaluate(`(async () => {
            const images = [...document.querySelectorAll('.flyme-hero-art img, .archive-artwork img')];
            const panels = await Promise.all(images.map(async (image) => {
              image.loading = 'eager';
              await image.decode();
              const { width, height } = image.getBoundingClientRect();
              return {
                file: image.src.split('/').at(-1),
                correctlySized: Math.abs(width - height * 1.6) < 2,
                linked: !!image.closest('a'),
              };
            }));
            return {
              panels,
              descriptions: [...document.querySelectorAll('.archive-chapter > .yunji-copy p')].map(
                (paragraph) => paragraph.textContent.trim(),
              ),
              extraCopy: !!document.querySelector('.archive-story :is(.yunji-eyebrow, figcaption, .archive-sources, #retrospective)'),
            };
          })()`);
          assert.equal(artwork.descriptions.length, 4, label);
          assert(artwork.descriptions.every(Boolean), label);
          assert.equal(artwork.extraCopy, false, label);
          assert.deepEqual(
            artwork.panels,
            ['flyme', 'lifekit', 'lifekit-screens', 'weather', 'notes', 'maps'].map((name) => ({
              file: name + '.webp',
              correctlySized: true,
              linked: false,
            })),
            label,
          );
        }
        if (path === 'projects/hearing-health/') {
          const feathered = await evaluate(`(async () =>
            Promise.all([['12', 155], ['13', 176]].map(async ([file, firstClearRow]) => {
              const portrait = document.querySelector('.hearing-illustration-grid img[src$="/' + file + '.svg"]');
              portrait.loading = 'eager';
              await portrait.decode();
              const { width, height } = portrait.getBoundingClientRect();
              const canvas = document.createElement('canvas');
              canvas.width = portrait.naturalWidth;
              canvas.height = portrait.naturalHeight;
              const context = canvas.getContext('2d');
              context.drawImage(portrait, 0, 0);
              const hasAlpha = (y, rows) => context.getImageData(0, y, canvas.width, rows).data
                .some((value, index) => index % 4 === 3 && value > 0);
              return width > 0 && height > 0 && hasAlpha(0, 100)
                && !hasAlpha(firstClearRow, canvas.height - firstClearRow);
            })))()`);
          assert.deepEqual(
            feathered,
            [true, true],
            label + ' two portraits have transparent bottom edges',
          );
          assert.deepEqual(state.chapterLinks, [
            '#hearing-research',
            '#hearing-illustrations',
            '#hearing-flow',
            '#hearing-results',
            '#hearing-impact',
          ]);
          assert.equal(
            await evaluate("document.querySelectorAll('.hearing-concepts li').length"),
            6,
          );
          assert.equal(await evaluate("document.querySelectorAll('.hearing-flow > li').length"), 3);
          assert.deepEqual(
            await evaluate(`['#hearing-flow', '#hearing-results'].map(id =>
              [...document.querySelectorAll(id + ' > .hearing-paired-media [data-original-ui]')]
                .map(screen => screen.dataset.originalUi))`),
            [['speech'], ['report', 'simulator']],
            label,
          );
          const takeaways = await evaluate(
            "Array.from(document.querySelectorAll('.hearing-evidence [data-takeaway]'), node => node.textContent)",
          );
          assert.equal(takeaways.length, 2, label);
          assert(
            takeaways[1].includes(language === 'zh' ? '后续服务接起来' : 'handoff of results'),
            label,
          );
          assert.deepEqual(
            await evaluate(`(() => ({
              homeArtwork: document.querySelector('.hearing-home-illustration img')?.getAttribute('src'),
              references: document.querySelectorAll('#hearing-home-references li').length,
              illustrations: document.querySelectorAll('.hearing-illustration-grid img').length,
            }))()`),
            {
              homeArtwork: prefix + 'projects/hearing-health/home-research-art.webp',
              references: 13,
              illustrations: 18,
            },
            label,
          );
          const realScreens = await evaluate(
            "Array.from(document.querySelectorAll('[data-original-ui]'), node => node.dataset.originalUi)",
          );
          assert.deepEqual(
            realScreens,
            ['intro', 'prepare', 'respond', 'speech', 'report', 'simulator'],
            label,
          );
          assert.equal(
            await evaluate("document.querySelectorAll('.hearing-concept-screen').length"),
            6,
            label,
          );
          const methods = await evaluate(
            "Array.from(document.querySelectorAll('#hearing-method .hearing-principle-group'), node => [node.querySelector('h4').textContent, node.querySelectorAll('li').length])",
          );
          assert.equal(methods.length, 2, label);
          assert(
            methods.every(([title, count]) => title.trim() && count === 3),
            label,
          );
          assert(
            state.body.includes(
              language === 'zh'
                ? '现场反馈印证了什么？'
                : 'What did feedback from the community show?',
            ),
            label,
          );
          assert(
            !state.body.includes(language === 'zh' ? '下一轮怎么验证' : 'How to test it next'),
            label,
          );
          assert(state.body.includes('4.5:1') && state.body.includes('WCAG 2.1'), label);
        }
        if (path === 'resume/') {
          const [responsibilities, outcomes] = state.tencent;
          assert.deepEqual(
            state.tencent.map(({ key }) => key),
            ['responsibilities', 'outcomes'],
          );
          assert.equal(responsibilities.title, language === 'zh' ? '工作职责' : 'Responsibilities');
          assert.equal(outcomes.title, language === 'zh' ? '工作成绩' : 'Outcomes');
          assert.equal(responsibilities.points.length, 4, label);
          assert.deepEqual(
            outcomes.points.map((point) => point.slice(0, 4)),
            ['2023', '2024', '2025', '2026'],
          );
          assert(
            responsibilities.points[0].includes(language === 'zh' ? '智能表格' : 'smart tables'),
          );
          assert(
            outcomes.points[2].includes(language === 'zh' ? 'CSIG 核心业务' : 'core CSIG business'),
          );
          assert(
            outcomes.points[3].includes(
              language === 'zh' ? '营收持续增长' : 'revenue continued to grow',
            ),
          );
        }
        if (path === 'projects/robot-launch/') {
          assert.equal(state.media.filter((src) => src.includes('/slides/')).length, 11, label);
          assert(state.chapterLinks.includes('#launch-delivery'), label);
          assert(state.chapterLinks.includes('#launch-reflection'), label);
          const principles = await evaluate(
            "Array.from(document.querySelectorAll('#launch-reflection .yunji-reflection-points h3'), el => el.textContent)",
          );
          assert.equal(principles.length, 3, label);
          assert(
            principles[1].includes(
              language === 'zh' ? '把判断留给设计师' : 'not to make the judgment',
            ),
            label,
          );
        }
        if (path === 'work/' && language === (width === 1440 ? 'en' : 'zh')) {
          await checkLaunchCover(language);
        }
        snapshots.push(state);
      }
      const [first, second] = snapshots;
      assert.notEqual(first.body, second.body, `${path} same copy in both languages`);
      for (const field of ['structure', 'media', 'chapterLinks']) {
        assert.deepEqual(first[field], second[field], `${path} ${width}px ${field}`);
      }
      console.log(`Bilingual: ${path || '/'} at ${width}px`);
    }
  }
  async function verifyYanxuanVisuals() {
    const screenshotDir = process.env.YANXUAN_SCREENSHOTS;
    const path = 'projects/growth-experience/?lang=zh';
    async function jump(selector, block = 'start') {
      await evaluate(
        `document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:${JSON.stringify(block)},behavior:'instant'})`,
      );
      await sleep(400);
    }
    async function save(name) {
      if (screenshotDir) {
        const { data } = await call('Page.captureScreenshot', { format: 'png' });
        await writeFile(join(screenshotDir, `${name}.png`), Buffer.from(data, 'base64'));
      }
    }
    async function dialInkGaps(selector) {
      const groups =
        await evaluate(`[...document.querySelectorAll(${JSON.stringify(selector)})].map(e=>{
        const glyphs=[...e.querySelectorAll('.yanxuan-flap-front')];
        const items=[glyphs.findLast(el=>el.textContent==='0')??glyphs.at(-1),e.querySelector('.yanxuan-roll-unit, .yanxuan-roll-percent'),e.querySelector('.yanxuan-roll-arrow')];
        return items.map(el=>{const r=el.getBoundingClientRect();return {x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,color:getComputedStyle(el).color.match(/[0-9]+/g).slice(0,3).map(Number)};});
      })`);
      const results = [];
      for (const boxes of groups) {
        const x = Math.floor(Math.min(...boxes.map((b) => b.x)));
        const y = Math.floor(Math.min(...boxes.map((b) => b.y)));
        const width = Math.ceil(Math.max(...boxes.map((b) => b.x + b.width))) - x;
        const height = Math.ceil(Math.max(...boxes.map((b) => b.y + b.height))) - y;
        const { data } = await call('Page.captureScreenshot', {
          format: 'png',
          captureBeyondViewport: true,
          clip: { x, y, width, height, scale: 1 },
        });
        results.push(
          await evaluate(`(async()=>{
          const img=new Image();
          img.src="data:image/png;base64,${data}";
          await img.decode();
          const c=document.createElement('canvas');c.width=img.width;c.height=img.height;
          const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
          const boxes=${JSON.stringify(boxes.map((b) => ({ ...b, x: b.x - x, y: b.y - y })))};
          return boxes.map(box=>{
            const x=Math.max(0,Math.floor(box.x));const y=Math.max(0,Math.floor(box.y));
            const w=Math.min(c.width-x,Math.ceil(box.width));const h=Math.min(c.height-y,Math.ceil(box.height));
            const {data}=ctx.getImageData(x,y,w,h);
            for(let row=h-1;row>=0;row--){
              for(let col=0;col<w;col++){
                const i=(row*w+col)*4;
                if(box.color.every((v,j)=>Math.abs(data[i+j]-v)<37))return y+row;
              }
            }
            return null;
          });
        })()`),
        );
      }
      return results;
    }
    async function navigate(url, width) {
      await call('Emulation.setDeviceMetricsOverride', {
        width,
        height: width === 390 ? 880 : 1000,
        deviceScaleFactor: 1,
        mobile: width === 390,
      });
      await call('Page.navigate', { url: new URL(url, root).href });
      for (let i = 0; i < 60; i++) {
        if (await evaluate('document.readyState === "complete"')) break;
        await sleep(120);
      }
      await sleep(450);
    }
    await call('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
    });
    await navigate('work/?lang=zh', 1440);
    await jump('.yanxuan-ocean', 'center');
    await evaluate(
      'Promise.all([...document.querySelectorAll(".yanxuan-ocean img")].map(i=>i.decode())).then(()=>true)',
    );
    const layerState = await evaluate(`(() => {
      const scene = document.querySelector('.yanxuan-ocean');
      return {
        layers: [...scene.querySelectorAll('[data-cover-layer]')].map(e=>e.dataset.coverLayer),
        pulses: Number(scene.querySelector('canvas').dataset.pulseCount),
        particleCount: scene.querySelectorAll('.yanxuan-ocean-particles circle').length,
        mark: getComputedStyle(scene.querySelector('.yanxuan-ocean-mark')).animationName,
        diver: scene.querySelector('.yanxuan-ocean-diver').src.endsWith('/ocean-diver.svg')
      };
    })()`);
    assert.deepEqual(layerState, {
      layers: ['mountains', 'mark', 'water-activity'],
      pulses: 3,
      particleCount: 38,
      mark: 'none',
      diver: true,
    });
    await save('01-desktop-home');
    const canvasFrame = 'document.querySelector(".yanxuan-mountain-canvas").toDataURL()';
    const one = await evaluate(canvasFrame);
    assert.equal(
      await evaluate(`(()=>{
      const c = document.querySelector('.yanxuan-mountain-canvas');
      const top = c.getContext('2d').getImageData(0,Math.floor(c.height*.364),c.width,2).data;
      return top.some((alpha, index)=>index%4===3 && alpha!==0);
    })()`),
      false,
      'No wave geometry may be painted below the waterline',
    );
    const ridgeRegion = `(() => {const c=document.querySelector('.yanxuan-mountain-canvas');const r=c.getContext('2d').getImageData(Math.floor(c.width*.27),Math.floor(c.height*.17),Math.floor(c.width*.45),Math.floor(c.height*.185));return Array.from(r.data).filter((_,i)=>i%4===3);})()`;
    const beforeRidge = await evaluate(ridgeRegion);
    await sleep(900);
    assert.notEqual(
      await evaluate(canvasFrame),
      one,
      'Mountain echoes must spread between two frames',
    );
    const afterRidge = await evaluate(ridgeRegion);
    const visiblyChanged = afterRidge.reduce(
      (n, v, i) => n + Number(Math.abs(v - beforeRidge[i]) >= 10),
      0,
    );
    assert(
      visiblyChanged / afterRidge.length > 0.035,
      'A meaningful area of the mountain visibly changes, rather than a nearly static repaint',
    );
    await save('01b-desktop-home-motion');
    await evaluate(`new Promise((resolve,reject)=>{
      const o = document.createElement('object');
      o.id = 'qa-diver'; o.style = 'position:fixed;opacity:0;width:4px;height:4px';
      o.data = document.querySelector('.yanxuan-ocean-diver').src;
      o.onload = () => resolve(true); o.onerror = reject; document.body.append(o);
    })`);
    const finState = `(()=>{const d=document.querySelector('#qa-diver').contentDocument; return ['.body','.upper-fin','.lower-fin'].map(s=>d.defaultView.getComputedStyle(d.querySelector(s)).animationName);})()`;
    assert.deepEqual(await evaluate(finState), ['none', 'upper-kick', 'lower-kick']);
    await call('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
    assert.deepEqual(await evaluate(finState), ['none', 'none', 'none']);
    await sleep(150);
    const frozen = await evaluate(canvasFrame);
    await sleep(230);
    assert.equal(
      await evaluate(canvasFrame),
      frozen,
      'Reduced-motion mountain echoes must be static',
    );
    await call('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
    });
    await navigate(path, 1440);
    await jump('.yanxuan-hero-art', 'center');
    const heroState = await evaluate(`(() => {
      const hero = document.querySelector('.yanxuan-hero-art');
      const scene = hero.querySelector('.yanxuan-ocean');
      return {layers:[...scene.querySelectorAll('[data-cover-layer]')].map(e=>e.dataset.coverLayer),pulses:Number(scene.querySelector('canvas').dataset.pulseCount),corner:!!hero.querySelector('img[src$="/home-logo.svg"]'),ratio:scene.clientWidth/scene.clientHeight, old:!!hero.querySelector('.yanxuan-launch-scene')};
    })()`);
    assert.deepEqual(heroState.layers, layerState.layers);
    assert.equal(heroState.pulses, layerState.pulses);
    assert(
      !heroState.corner && !heroState.old && Math.abs(heroState.ratio - 4 / 3) < 0.01,
      'Detail shares the original scene, without a corner logo or stretching',
    );
    const detailFrame = await evaluate(canvasFrame);
    await sleep(480);
    assert.notEqual(
      await evaluate(canvasFrame),
      detailFrame,
      'The shared detail scene animates as well as the home scene',
    );
    await save('01c-detail-shared-cover');
    await jump('.yanxuan-context-cards', 'center');
    const pos = await evaluate(
      `(()=>{const r=document.querySelector('.yanxuan-context-cards li').getBoundingClientRect();return {x:r.x+r.width*.78,y:r.y+r.height*.3};})()`,
    );
    await call('Input.dispatchMouseEvent', { type: 'mouseMoved', ...pos });
    await sleep(360);
    assert(
      await evaluate(
        `(()=>{const c=document.querySelector('.yanxuan-context-cards li');return c.dataset.tiltHovered==='true' && Math.abs(parseFloat(c.style.getPropertyValue('--project-rotate-y')))>.1;})()`,
      ),
      'Yanxuan timeline tilt',
    );
    await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 4, y: 4 });
    await jump('.yanxuan-iteration-grid', 'center');
    assert(
      await evaluate(
        `Promise.all([...document.querySelectorAll('.yanxuan-iteration-grid .yanxuan-figure')].map(async e=>{ const image=e.querySelector('img'); image.loading='eager'; await image.decode(); const c=document.createElement('canvas'); c.width=image.naturalWidth; c.height=image.naturalHeight; const ctx=c.getContext('2d'); ctx.drawImage(image,0,0); return ctx.getImageData(0,0,1,1).data[3]<8 && getComputedStyle(e.querySelector('figcaption')).textAlign==='center'; })).then(a=>a.length===4&&a.every(Boolean))`,
      ),
      'Four interface images have transparent outer corners and centered captions',
    );
    await save('02-desktop-timeline');
    await jump('.yanxuan-redesign', 'center');
    const redesignPointer = await evaluate(
      `(()=> {const r=document.querySelector('.yanxuan-redesign-cards li').getBoundingClientRect(); return {x:r.left+r.width*.79,y:r.top+r.height*.35};})()`,
    );
    await call('Input.dispatchMouseEvent', { type: 'mouseMoved', ...redesignPointer });
    await sleep(220);
    assert(
      await evaluate(
        `document.querySelector('.yanxuan-redesign-cards li').dataset.tiltHovered==='true'`,
      ),
      'Home redesign cards use the shared pointer tilt',
    );
    await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 3, y: 3 });
    await save('02c-redesign-cards');
    await jump('#reading-research', 'center');
    await save('02d-full-shelf-screens');

    await jump('#red-star-title');
    await save('02a-certificate');
    await jump('#learning-journey-title');
    await save('02b-journey');
    await jump('#design-system');
    assert(
      await evaluate(
        `['会员身份与控件用色','Color and membership status'].includes(document.querySelector('.yanxuan-system-notes h4:first-child').textContent)`,
      ),
      'System notes start with the new subheading',
    );
    await save('03-desktop-system');
    await evaluate(
      `(() => {const e=document.querySelector('.yanxuan-button-scroll'); e.focus({preventScroll:true}); e.scrollTop=0;})()`,
    );
    await call('Input.dispatchKeyEvent', {
      type: 'keyDown',
      key: 'PageDown',
      code: 'PageDown',
      windowsVirtualKeyCode: 34,
    });
    await call('Input.dispatchKeyEvent', {
      type: 'keyUp',
      key: 'PageDown',
      code: 'PageDown',
      windowsVirtualKeyCode: 34,
    });
    await sleep(300);
    assert(
      await evaluate('document.querySelector(".yanxuan-button-scroll").scrollTop > 20'),
      'Member button board keyboard scroll',
    );
    await evaluate('document.activeElement.blur()');
    const motionState = `(() => [...document.querySelectorAll('.yanxuan-chart-row:first-child .yanxuan-chart-span')].map(el=>getComputedStyle(el).animationName))()`;
    const waitChart = async (value) => {
      for (let i = 0; i < 25; i++) {
        const actual = await evaluate(
          'document.querySelector(".yanxuan-experiment-chart").dataset.flipped === "true"',
        );
        if (actual === value) return;
        await sleep(70);
      }
      assert.fail('Chart did not ' + (value ? 'enter' : 'reset'));
    };
    await jump('#validation');
    await waitChart(true);
    assert.deepEqual(await evaluate(motionState), ['yanxuan-lift-replay', 'yanxuan-lift-replay']);
    assert.deepEqual(
      await evaluate(
        `[...document.querySelectorAll('.yanxuan-chart-figures span:nth-child(2)')].map(e=>e.textContent.trim())`,
      ),
      ['+3.5% B', '+3.4% B', '+9.2% B'],
    );
    await jump('#identity');
    await waitChart(false);
    assert(
      await evaluate(
        `!document.querySelector('.yanxuan-experiment-summary .yanxuan-roll-value').hasAttribute('data-flipped')`,
      ),
    );
    await jump('#validation');
    await waitChart(true);
    assert.deepEqual(await evaluate(motionState), ['yanxuan-lift-replay', 'yanxuan-lift-replay']);
    assert.equal(
      await evaluate(
        'getComputedStyle(document.querySelector(".yanxuan-flap-rotor")).animationName',
      ),
      'yanxuan-dial-turn',
    );
    assert.equal(
      await evaluate(
        'getComputedStyle(document.querySelector(".yanxuan-roll-arrow")).animationName',
      ),
      'yanxuan-dial-arrow',
    );
    assert(
      await evaluate(
        `[...document.querySelectorAll('.yanxuan-experiment-summary .yanxuan-roll-value > .sr-only')].every(e=>!e.textContent.includes('+'))`,
      ),
      'The three highlighted lifts do not repeat the increase marker',
    );
    await sleep(1100);
    const experimentInk = await dialInkGaps('.yanxuan-experiment-summary .yanxuan-roll-visual');
    assert(
      experimentInk.length === 3 &&
        experimentInk.every((y) => !y.includes(null) && Math.max(...y) - Math.min(...y) <= 2),
      `Experiment digits, percent and marker align optically: ${JSON.stringify(experimentInk)}`,
    );
    await save('04-desktop-chart');
    await jump('#validation-readout-title', 'center');
    await save('04b-desktop-readout');
    await jump('#identity');
    await evaluate(
      'Promise.all([...document.querySelectorAll(".yanxuan-brand-gallery img")].map(e=>e.decode()))',
    );
    assert(
      await evaluate(
        `(() => {const [a,b]=[...document.querySelectorAll('.yanxuan-brand-gallery img')].map(el=>el.getBoundingClientRect());return Math.abs(a.height-b.height)<2&&b.width>a.width;})()`,
      ),
      'VI images share a height, not a width',
    );
    await jump('#benefits');
    assert(
      await evaluate(
        `Promise.all([...document.querySelectorAll('.yanxuan-membership-screens img')].map(async e=>{e.loading='eager';await e.decode();return e.getAttribute('width')==='1125'&&e.getAttribute('height')==='2175'&&Math.abs(e.naturalHeight/e.naturalWidth - 2175/1125)<0.03&&getComputedStyle(e).borderTopWidth==='0px'}) ).then(a=>a.length===2&&a.every(Boolean))`,
      ),
      'Membership graphics are naturally sized with checkout removed',
    );
    await save('05a-desktop-membership');
    await jump('#content-detail');
    await save('05b-desktop-sku');
    await jump('#identity');
    await save('05-desktop-brand');
    await jump('#yanyan-stories');
    assert.equal(await evaluate('document.querySelector("#laiya")'), null);
    assert(
      await evaluate(
        `(() => {const [a,b]=Array.from(document.querySelectorAll('.yanxuan-yanyan-visuals img'),img=>img.getBoundingClientRect());return Math.abs(a.height-b.height)<2&&b.width>a.width;})()`,
      ),
      'Independent app evidence aligns by height',
    );
    await save('06-desktop-product');
    for (const [hash, file] of [
      ['#first-membership', '06a-desktop-first-membership'],
      ['#tier-identity', '06b-desktop-tier-identity'],
      ['#store-2-0', '06c-desktop-store-versions'],
      ['#story-reading-flow', '06d-desktop-story-reading-flow'],
    ]) {
      await jump(hash);
      await save(file);
    }
    await jump('#store-2-0');
    await evaluate("document.querySelector('.yanxuan-store-viewport').focus({preventScroll:true})");
    for (const [key, code] of [
      ['End', 35],
      ['Home', 36],
    ]) {
      for (const type of ['keyDown', 'keyUp']) {
        await call('Input.dispatchKeyEvent', {
          type,
          key,
          code: key,
          windowsVirtualKeyCode: code,
          nativeVirtualKeyCode: code,
        });
      }
      await sleep(350);
      assert(
        await evaluate(`(() => {
        const v=document.querySelector('.yanxuan-store-viewport');
        return ${key === 'End' ? 'v.scrollHeight-v.clientHeight-v.scrollTop<=2' : 'v.scrollTop<=2'};
      })()`),
        `The complete long Store image responds to ${key} inside its focusable viewport`,
      );
    }
    await evaluate('document.activeElement.blur()');
    await jump('#milestones');
    assert.equal(
      await evaluate(
        'getComputedStyle(document.querySelector(".yanxuan-milestones .yanxuan-flap-rotor")).animationName',
      ),
      'yanxuan-dial-turn',
    );
    await jump('#identity');
    await sleep(160);
    assert.equal(
      await evaluate(
        `document.querySelectorAll('.yanxuan-milestones .yanxuan-roll-value[data-flipped]').length`,
      ),
      0,
    );
    await jump('#milestones');
    await sleep(130);
    assert(
      await evaluate(
        `[...document.querySelectorAll('.yanxuan-milestones .yanxuan-roll-arrow')].every(e=>e.querySelector('path[fill="currentColor"]')&&getComputedStyle(e).animationName==='yanxuan-dial-arrow')`,
      ),
      'Rounded solid milestone triangles replay on return',
    );
    assert(
      await evaluate(
        `[...document.querySelectorAll('.yanxuan-milestones .yanxuan-roll-arrow')].every(e=>{const keyframes=e.getAnimations().flatMap(a=>a.effect.getKeyframes()); return parseFloat(getComputedStyle(e).width)<=15 && keyframes.some(k=>k.transform?.includes('translateY(6px) rotateX(-116deg)'))&&keyframes.some(k=>k.transform?.includes('rotateX(16deg)'));})`,
      ),
      'Small triangles flip upward and overshoot before settling',
    );
    await sleep(1100);
    await evaluate('document.fonts.ready.then(() => true)');
    await evaluate(
      `Promise.all([...document.querySelectorAll('.yanxuan-milestone-item img')].map(img=>img.decode())).then(()=>true)`,
    );
    const milestoneInk = await dialInkGaps('.yanxuan-milestones .yanxuan-roll-visual');
    assert(
      milestoneInk.length === 2 &&
        milestoneInk.every((y) => !y.includes(null) && Math.max(...y) - Math.min(...y) <= 2),
      `Milestone digits, units and markers align by visible ink: ${JSON.stringify(milestoneInk)}`,
    );
    await save('07-desktop-milestones');
    assert(
      await evaluate(
        `Array.from(document.querySelectorAll('.yanxuan-milestone-item .yanxuan-roll-value')).every(el=>{const sr=el.querySelector('.sr-only'),visual=el.querySelector('.yanxuan-roll-visual');return getComputedStyle(sr).position==='absolute' && visual.getBoundingClientRect().width<=el.closest('dd').clientWidth+1 && el.querySelectorAll('.yanxuan-flap').length>=1})`,
      ),
      'One readable milestone value, without overrun',
    );
    await call('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
    assert.equal((await evaluate(motionState))[0], 'none');
    assert.equal(
      await evaluate(
        'getComputedStyle(document.querySelector(".yanxuan-milestone-item figure")).animationName',
      ),
      'none',
    );
    await navigate(path, 390);
    await jump('#validation');
    await save('08-mobile-chart');
    await jump('#validation-readout-title', 'center');
    await save('08b-mobile-readout');
    await jump('#identity');
    await save('09-mobile-brand');
    await jump('#yanyan-stories');
    await save('10-mobile-product');
    for (const [hash, file] of [
      ['#first-membership', '10a-mobile-first-membership'],
      ['#tier-identity', '10b-mobile-tier-identity'],
      ['#store-2-0', '10c-mobile-store-versions'],
      ['#story-reading-flow', '10d-mobile-story-reading-flow'],
    ]) {
      await jump(hash);
      await save(file);
    }
    assert.equal(await evaluate('document.documentElement.scrollWidth'), 390);
    console.log(
      'Yanxuan: original assets, tilt, visual order, scroll response and reduced motion verified.',
    );
  }

  async function verifyZhihuDialReplay() {
    const url = new URL('projects/zhihu-7-8/?lang=zh', root).href;
    await call('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 940,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await call('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
    });
    await call('Page.navigate', { url });
    for (let i = 0; i < 80; i++) {
      if (
        await evaluate(
          `location.href===${JSON.stringify(url)} && document.readyState==="complete" && !!document.querySelector(".zhihu-outcome-metrics")`,
        )
      )
        break;
      await sleep(100);
    }
    const dial = '.zhihu-outcome-metrics .yanxuan-roll-value';
    for (let pass = 0; pass < 2; pass++) {
      await evaluate('window.scrollTo({top:0,behavior:"instant"});true');
      await sleep(250);
      assert.equal(
        await evaluate(`document.querySelectorAll("${dial}[data-flipped]").length`),
        0,
        'Zhihu dials reset offscreen',
      );
      await evaluate(
        'document.querySelector(".zhihu-outcome-metrics").scrollIntoView({block:"center",behavior:"instant"});true',
      );
      let state;
      for (let i = 0; i < 30; i++) {
        state = await evaluate(
          `(()=>{const first=document.querySelector(".zhihu-outcome-metrics"); const arrow=first.querySelector(".yanxuan-roll-arrow"); return {playing:first.querySelectorAll("[data-flipped=true]").length,digits:[...first.querySelectorAll(".yanxuan-flap-rotor")].map(e=>getComputedStyle(e).animationName),arrow:getComputedStyle(arrow).animationName,path:arrow.querySelector("path").getAttribute("fill")};})()`,
        );
        if (state?.playing === 2 && state.arrow === 'yanxuan-dial-arrow') break;
        await sleep(100);
      }
      assert.equal(state.playing, 2, 'Both Zhihu dials replay');
      assert.equal(state.digits.length, 5, 'five independent Zhihu digit flaps');
      assert(
        state.digits.every((name) => name === 'yanxuan-dial-turn'),
        'Zhihu reuses Yanxuan digit flaps',
      );
      assert.equal(state.arrow, 'yanxuan-dial-arrow', 'Zhihu lift arrow flips vertically');
      assert.equal(state.path, 'currentColor', 'Zhihu triangle follows number color');
    }
    await call('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
    await sleep(220);
    assert.equal(
      await evaluate(`document.querySelectorAll("${dial}[data-flipped]").length`),
      0,
      'Zhihu respects reduced motion',
    );
    console.log(
      'Zhihu onboarding: two automatic replays, independent digits, and lift-only triangle verified.',
    );
  }

  async function verifyInteractions() {
    context = `${new URL('work/?lang=en', root).href} at 1440px — cover hover and playback`;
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
    const logo = card.querySelector(':scope > .project-fixed-brand > *');
    const box = logo?.getBoundingClientRect();
    return {
      mark: box && [box.x, box.y, box.width, box.height],
      scale: new DOMMatrixReadOnly(transform === 'none' ? '' : transform).a,
      duration: transitionDuration, easing: transitionTimingFunction,
      mouse: [x + width / 2, y + height / 2],
      outer: Number(card.style.getPropertyValue('--project-hover-scale')) || 1,
      motionReady: card.style.getPropertyValue('--card-shift') !== '',
    };
  })()`);
    async function waitForZoom(selector, matches, label) {
      let state;
      for (let attempt = 0; attempt < 55; attempt++) {
        state = await zoomState(selector);
        if (state && matches(state)) return state;
        await sleep(80);
      }
      assert.fail(`${selector} ${label}, last state: ${JSON.stringify(state)}`);
    }
    let reference;
    for (const selector of [
      '.yunji-home-cover',
      '.launch-cover-composition',
      '.hearing-cover-card',
      '[data-archive-cover="growth-experience"]',
      '[data-archive-cover="zhihu-7-8"]',
      '[data-archive-cover="flyme-archive"]',
    ]) {
      const restingScale =
        selector === '[data-archive-cover="flyme-archive"]'
          ? 1.0625
          : selector === '[data-archive-cover="growth-experience"]'
            ? 1.125
            : 1.25;
      await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 4, y: 4 });
      await waitForZoom(selector, (state) => state.mark, 'cover and mark ready');
      await evaluate('document.fonts.ready.then(() => true)');
      await evaluate(
        `document.querySelector(${JSON.stringify(selector)})?.closest('a')?.scrollIntoView({block:'center',behavior:'instant'})`,
      );
      // Scrolling updates the card's parallax position and resets pointer tilt.
      let previousMark;
      let steadySamples = 0;
      const rest = await waitForZoom(
        selector,
        (state) => {
          if (
            !state.motionReady ||
            !state.mark ||
            Math.abs(state.scale - restingScale) >= 0.01 ||
            Math.abs(state.outer - 1) >= 0.003
          ) {
            steadySamples = 0;
            previousMark = undefined;
            return false;
          }
          const stable = previousMark?.every(
            (value, index) => Math.abs(value - state.mark[index]) < 0.1,
          );
          steadySamples = stable ? steadySamples + 1 : 0;
          previousMark = state.mark;
          return steadySamples >= 2;
        },
        `expected resting scale ${restingScale}, outer scale 1 and settled scroll position`,
      );
      const [x, y] = rest.mouse;
      await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      await waitForZoom(
        selector,
        (state) =>
          state.mark &&
          Math.abs(state.scale - 1) < 0.01 &&
          Math.abs(state.outer - 1.015) < 0.003 &&
          rest.mark.every((value, index) => Math.abs(value - state.mark[index]) < 0.5),
        `expected hovered scale 1, outer scale 1.015 and fixed mark ${JSON.stringify(rest.mark)}`,
      );
      const signature = [rest.duration, rest.easing];
      if (reference) assert.deepEqual(signature, reference, 'Identical timing and easing');
      reference = signature;
    }
    console.log('Home project cards: matched the Yunji cover zoom and outer-card spring.');
    await measureDribbble();
    await checkContinuousPlayback();
    context = 'Flyme cover autoplay';
    await checkFlymePlayback();
    await call('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    });
    await checkContinuousPlayback('zh', 5);
    console.log('Launch preview still changes slides in reduced-motion mode.');
    context = 'Hearing Health in-page language switch';
    await verifyCaseLanguageSwitch();
    context = 'Robot Launch in-page language switch';
    await verifyCaseLanguageSwitch('robot-launch', '#launch-reflection');
  }
  async function verifyHeroIntroEntrance() {
    await call('Page.enable');
    const { identifier } = await call('Page.addScriptToEvaluateOnNewDocument', {
      source: `
      (() => {
      window.__heroIntroMotion=[];
      const animate=Element.prototype.animate;
      Element.prototype.animate=function(frames, options) {
        const intro=this.matches('.yunji-intro > p:first-child [data-reveal-token]');
        const subtitle=this.matches('.yunji-hero h1 > span:last-child [data-reveal-token]');
        if (intro || subtitle) window.__heroIntroMotion.push({
          kind:intro?'intro':'subtitle', delay:options.delay,
          duration:options.duration, start:frames[0].opacity, end:frames.at(-1).opacity,
        });
        return animate.call(this,frames,options);
      };
      })();
    `,
    });
    try {
      await call('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
      });
      for (const [path] of selectedPaths.filter(([path]) => path.startsWith('projects/'))) {
        const widths = path === 'projects/growth-experience/' ? [1440, 390] : [1440];
        for (const width of widths) {
          const target = new URL(path + '?lang=' + (width === 390 ? 'en' : 'zh'), root);
          target.searchParams.set('heroMotionCheck', '1');
          context = `${target.href} at ${width}px — detail intro entrance`;
          await call('Emulation.setDeviceMetricsOverride', {
            width,
            height: 900,
            deviceScaleFactor: 1,
            mobile: false,
          });
          await call('Page.navigate', { url: target.href });
          for (let i = 0; i < 40; i++) {
            if (
              await evaluate(
                `location.pathname===${JSON.stringify(target.pathname)} && !!document.querySelector('.yunji-hero .yunji-intro p')`,
              )
            )
              break;
            await sleep(80);
          }
          await evaluate(
            `document.querySelector('.yunji-hero .yunji-intro p').scrollIntoView({block:'center',behavior:'instant'})`,
          );
          let result;
          for (let i = 0; i < 40; i++) {
            result = await evaluate(`(() => {
              const first=document.querySelector('.yunji-intro p [data-reveal-token]');
              const entries=window.__heroIntroMotion??[];
              const lines=[];
              for (const token of document.querySelectorAll('.yunji-intro > p:first-child [data-reveal-token]')) {
                const y=token.getBoundingClientRect().top;
                if(!lines.some(top=>Math.abs(top-y)<3)) lines.push(y);
              }
              return {intro:entries.filter(x=>x.kind==='intro'), subtitle:entries.filter(x=>x.kind==='subtitle'),
                lines:lines.length, samples:entries.length, state:first?.closest('.text-reveal')?.dataset.motionState, scroll:scrollY, reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,
                settled:first&&getComputedStyle(first).opacity==='1'&&!first.getAnimations().length};
            })()`);
            if (result?.intro?.length && result.subtitle.length && result.settled) break;
            await sleep(80);
          }
          assert(
            result.intro.length && result.subtitle.length && result.settled,
            context + ' did not play and settle: ' + JSON.stringify(result),
          );
          assert.equal(Math.min(...result.subtitle.map((x) => x.delay)), 220, context);
          assert.equal(Math.min(...result.intro.map((x) => x.delay)), 300, context);
          assert(
            result.intro.every((x) => x.start === 0.001 && x.end === 1 && x.duration === 400),
            context,
          );
          assert.deepEqual(
            [...new Set(result.intro.map((x) => x.delay))],
            Array.from({ length: result.lines }, (_, i) => 300 + i * 100),
            context + ' animates by each actual wrapped line',
          );
        }
      }
      console.log(
        'Detail heroes: subtitle and intro entrances, line timing and settled visibility verified.',
      );
    } finally {
      await call('Page.removeScriptToEvaluateOnNewDocument', { identifier });
    }
  }
  // The normal 1440/390 layout matrix cannot see the English tablet overflow
  // or an open, clipped footer popover. Exercise those actual interaction states.
  async function verifyAuditRepairs() {
    const included = (path) => selectedPaths.some(([value]) => value === path);
    async function until(expression) {
      for (let attempt = 0; attempt < 55; attempt++) {
        const value = await evaluate(expression);
        if (value) return value;
        await sleep(75);
      }
      assert.fail('Timed out waiting for ' + expression.slice(0, 140));
    }
    async function navigateForAudit(path, width, lang, reduced = true, height = 880) {
      const target = new URL(path + '?lang=' + lang, root);
      target.searchParams.set('audit', '1');
      context = target.href + ' at ' + width + 'px, approved audit fixes';
      await call('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width < 600 || height < 480,
      });
      await call('Emulation.setTouchEmulationEnabled', {
        enabled: width < 600 || height < 480,
        maxTouchPoints: 1,
      });
      await call('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }],
      });
      await call('Page.navigate', { url: target.href });
      await until(
        `location.href===${JSON.stringify(target.href)} && document.readyState==='complete' && document.querySelector('main')?.getAttribute('lang')===${JSON.stringify(lang === 'zh' ? 'zh-CN' : 'en')}`,
      );
      await evaluate('document.fonts.ready.then(()=>true)');
    }
    async function clickForAudit(selector, touch = false) {
      const point = await until(`(()=>{
        const node=document.querySelector(${JSON.stringify(selector)});
        if(!node || node.closest('[inert]'))return null;
        const b=node.getBoundingClientRect(), x=b.x+b.width/2, y=b.y+b.height/2;
        return node.contains(document.elementFromPoint(x,y))?[x,y]:null;
      })()`);
      const [x, y] = point;
      if (touch) {
        await call('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
        await call('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      } else {
        for (const type of ['mousePressed', 'mouseReleased'])
          await call('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
      }
    }
    for (const path of ['projects/growth-experience/', 'projects/zhihu-7-8/'].filter(included)) {
      await navigateForAudit(path, 768, 'en');
      const index = await evaluate(`(()=>{
        const links=[...document.querySelectorAll('.archive-index a')];
        return links.map(a=>{const r=a.getBoundingClientRect();return {
          y:Math.round(r.top), width:a.clientWidth, content:a.scrollWidth,
        };});
      })()`);
      assert(index.length >= 4 && new Set(index.map((r) => r.y)).size >= 2, context);
      assert(
        index.every((r) => r.content <= r.width + 1),
        context + ' index labels fit their columns',
      );
      await evaluate(`window.scrollTo(0,document.querySelector('.archive-index').offsetTop+240)`);
      await until(`document.querySelector('.site-header')?.dataset.caseNav==='true'`);
      assert(
        await evaluate(
          `document.documentElement.scrollWidth<=document.documentElement.clientWidth+1`,
        ),
        context + ' no page overflow',
      );
      await clickForAudit('.header-case-toggle');
      const last = await until(`(()=>{
        const box=document.querySelector('.header-case-links a:last-child');
        if(!box||!box.getClientRects().length)return null;
        const r=box.getBoundingClientRect();
        return r.left>=0 && r.right<=document.documentElement.clientWidth+1 ? box.hash : null;
      })()`);
      await clickForAudit('.header-case-links a:last-child');
      await until(
        `location.hash===${JSON.stringify(last)} && document.querySelector('.header-case-toggle').getAttribute('aria-expanded')==='false'`,
      );
      assert(
        await evaluate(
          `document.documentElement.scrollWidth<=document.documentElement.clientWidth+1`,
        ),
        context + ' after chapter jump',
      );
      if (path.includes('zhihu-7-8')) {
        assert(
          await evaluate(`(()=>{
          const panel=document.querySelector('.zhihu-journey-table-scroll');
          panel.scrollLeft=500;
          return panel.scrollLeft>0 && window.scrollX===0;
        })()`),
          context + ' journey still pans separately',
        );
      }
    }
    for (const [width, lang] of [
      [390, 'zh'],
      [320, 'en'],
    ]) {
      for (const path of ['work/', 'resume/', 'projects/hearing-health/'].filter(included)) {
        await navigateForAudit(path, width, lang);
        await evaluate(
          `document.querySelector('.footer-contact-trigger').scrollIntoView({block:'center',behavior:'instant'})`,
        );
        await clickForAudit('.footer-contact-trigger', true);
        await until(`(()=>{
          const button=document.querySelector('.footer-contact-trigger'), panel=document.querySelector('.footer-contact-popover'), qr=panel.querySelector('img');
          const b=panel.getBoundingClientRect(), q=qr.getBoundingClientRect();
          const copy=panel.querySelector('.contact-popover-copy');
          const w=document.documentElement.clientWidth;
          return button.getAttribute('aria-expanded')==='true' && getComputedStyle(panel).opacity==='1' && b.left>=15 && b.right<=w-15 && b.top>=0 && b.bottom<=innerHeight
            && Math.abs((b.left+b.right)/2-w/2)<2 && q.left>=b.left && q.right<=b.right && qr.complete && qr.naturalWidth>0
            && copy.scrollWidth<=copy.clientWidth+1;
        })()`);
        await call('Input.dispatchKeyEvent', {
          type: 'keyDown',
          key: 'Escape',
          code: 'Escape',
          windowsVirtualKeyCode: 27,
        });
        await until(
          `document.querySelector('.footer-contact-trigger').getAttribute('aria-expanded')==='false'`,
        );
        assert(
          await evaluate(
            `document.documentElement.scrollWidth===document.documentElement.clientWidth`,
          ),
          context + ' footer has no overflow',
        );
      }
    }
    if (included('work/')) {
      for (const [width, height] of [
        [844, 390],
        [667, 375],
      ]) {
        await navigateForAudit('work/', width, 'en', true, height);
        await evaluate(
          `document.querySelector('.footer-contact-trigger').scrollIntoView({block:'center',behavior:'instant'})`,
        );
        await clickForAudit('.footer-contact-trigger', true);
        await until(`(()=>{
          const el=document.querySelector('.footer-contact-popover');
          const b=el.getBoundingClientRect();
          const img=el.querySelector('img');
          return el.getAttribute('aria-hidden')==='false' && getComputedStyle(el).opacity==='1'
            && b.left>=15 && b.right<=innerWidth-15 && b.top>=15 && b.bottom<=innerHeight-15
            && img.complete && img.naturalWidth>0;
        })()`);
      }
    }
    if (included('projects/yunji/')) {
      for (const width of [601, 610]) {
        await navigateForAudit('projects/yunji/', width, 'en');
        assert(
          await evaluate(`(()=>{
          const grid = document.querySelector('.yunji-pillars');
          const right = grid.getBoundingClientRect().right;
          return grid.children.length === 3 && [...grid.children].every(card => card.getBoundingClientRect().right <= right + 1)
            && document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1;
        })()`),
          context + ' three pillar cards stay within the case',
        );
      }
    }
    if (included('work/')) {
      for (const [width, height] of [
        [320, 844],
        [390, 844],
        [667, 375],
        [760, 900],
        [761, 900],
        [844, 390],
        [1440, 960],
      ]) {
        for (const lang of ['zh', 'en']) {
          await navigateForAudit('work/', width, lang, true, height);
          assert(
            await evaluate(`(() => {
              const button = document.querySelector('.footer-contact-trigger');
              const label = button.querySelector('.contact-label');
              const arrow = button.querySelector('.footer-contact-arrow');
              const frame = button.getBoundingClientRect(), box = label.getBoundingClientRect();
              const round = Math.abs(frame.width - frame.height) < 0.5;
              const centered = Math.abs((box.left + box.right - frame.left - frame.right) / 2) < 1;
              const padded = box.left >= frame.left + 8 && box.right <= frame.right - 8;
              const iconVisible = getComputedStyle(arrow).display !== 'none';
              return round && centered && padded && iconVisible === ${width > 760};
            })()`),
            context +
              ' centered footer text stays within the circle and narrow screens drop the arrow',
          );
        }
      }
    }
    for (const path of ['projects/hearing-health/', 'projects/robot-launch/'].filter(included)) {
      for (const width of [320, 667, 761, 768, 844, 960]) {
        await navigateForAudit(path, width, 'en');
        assert(
          await evaluate(`(() => {
            const links = [...document.querySelectorAll('.yunji-index a')];
            return links.length >= 4 && links.every(link => {
              const bounds = link.getBoundingClientRect();
              const label = document.createRange();
              label.selectNodeContents(link);
              return [...label.getClientRects()].every(
                rect => rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1,
              );
            });
          })()`),
          context + ' chapter index labels fit within their link cells',
        );
      }
    }
    for (const [path, marker, count] of [
      ['projects/growth-experience/', '.yanxuan-map-dot', 8],
      ['projects/zhihu-7-8/', '.zhihu-journey-dot', 7],
    ]) {
      if (!included(path)) continue;
      for (const width of [320, 390, 760, 768, 1440]) {
        for (const lang of ['zh', 'en']) {
          await navigateForAudit(path, width, lang);
          const dots = await until(`(() => {
            const markers = [...document.querySelectorAll(${JSON.stringify(marker)})];
            if (!markers.length) return null;
            return markers.map(dot => {
              const { x, y, width, height } = dot.getBoundingClientRect();
              const svg = dot.parentElement.querySelector('svg');
              const point = new DOMPoint(
                parseFloat(dot.style.left) / 100 * svg.viewBox.baseVal.width,
                parseFloat(dot.style.top) / 100 * svg.viewBox.baseVal.height,
              ).matrixTransform(svg.getScreenCTM());
              return {
                round: width >= 7 && Math.abs(width - height) < 0.1,
                aligned: Math.abs(x + width / 2 - point.x) < 0.5 &&
                  Math.abs(y + height / 2 - point.y) < 0.5,
              };
            });
          })()`);
          assert.equal(dots.length, count, context + ' journey marker count');
          assert(
            dots.every(({ round, aligned }) => round && aligned),
            context + ' round markers centered on the path',
          );
        }
      }
    }
    if (included('studio/')) {
      for (const lang of ['zh', 'en']) {
        await navigateForAudit('studio/', 320, lang);
        assert(
          await evaluate(`(() => {
            const avatars = [...document.querySelectorAll('[data-studio-people] > i')];
            return avatars.length === 3 && avatars.every(avatar => {
              const { width, height } = avatar.getBoundingClientRect();
              return width >= 19 && Math.abs(width - height) < 0.1;
            });
          })()`),
          context + ' Studio avatars do not shrink beside text',
        );
      }
    }
    if (included('projects/growth-experience/')) {
      await navigateForAudit('projects/growth-experience/', 320, 'en');
      assert(
        await evaluate(`(()=>{
        const d=document.querySelector('.yanxuan-map-detours > div:last-child');
        const title=d.querySelector('strong').getBoundingClientRect(), p=d.querySelector('p').getBoundingClientRect();
        return p.top>=title.bottom && p.width>=d.clientWidth-1 && d.scrollWidth<=d.clientWidth+1
          && document.documentElement.scrollWidth===document.documentElement.clientWidth;
      })()`),
        context + ' membership detour answer reads on its own line',
      );
    }
    if (included('work/')) {
      for (const [width, height] of [
        [320, 844],
        [390, 844],
        [844, 390],
      ]) {
        for (const lang of ['zh', 'en']) {
          await navigateForAudit('work/', width, lang, true, height);
          assert(
            await evaluate(`(() => {
              const cards = [...document.querySelectorAll('.portfolio-grid .project-card')];
              return cards.length === 6 && cards.every(card => {
                const labels = card.querySelector('.project-independent-tags');
                const style = getComputedStyle(card);
                return getComputedStyle(labels).display === 'none' && labels.getClientRects().length === 0
                  && style.getPropertyValue('--project-clip-hover') === style.getPropertyValue('--project-clip-rest');
              });
            })()`),
            context + ' mobile cards hide tags and keep an unnotched outline',
          );
        }
      }
      for (const lang of ['zh', 'en']) {
        await navigateForAudit('work/', 1440, lang);
        for (let index = 0; index < 6; index++) {
          const selector = `.portfolio-grid > .project-card:nth-child(${index + 1})`;
          const center = await evaluate(`(() => {
            const card = document.querySelector(${JSON.stringify(selector)});
            card.scrollIntoView({ block: 'center', behavior: 'instant' });
            const bounds = card.getBoundingClientRect();
            return { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
          })()`);
          await call('Input.dispatchMouseEvent', { type: 'mouseMoved', ...center });
          await until(`(() => {
            const card = document.querySelector(${JSON.stringify(selector)});
            const tags = [...card.querySelectorAll('.project-tag')];
            const style = getComputedStyle(card);
            return tags.length === 3 && tags.every(tag => tag.textContent.trim() && getComputedStyle(tag).opacity === '1')
              && new Set(tags.map(tag => Math.round(tag.getBoundingClientRect().top))).size === 1
              && style.getPropertyValue('--project-clip-hover') !== style.getPropertyValue('--project-clip-rest');
          })()`);
        }
      }
      await call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 0, y: 0 });
      for (const lang of ['zh']) {
        await navigateForAudit('work/', 390, lang);
        if (lang === 'zh') {
          const cover = await evaluate(`(()=>{
            const el=document.querySelector('.zhihu-cover-native-stage');
            const img=el?.querySelector('.zhihu-cover-native-phones');
            if(!el || !img)return null;
            const frame=el.getBoundingClientRect(), phone=img.getBoundingClientRect();
            return {quiet:getComputedStyle(el).backgroundImage, source:img.getAttribute('src'),
              ratio:frame.width/frame.height, x:(phone.left-frame.left)/frame.width,
              y:(phone.top-frame.top)/frame.height,width:phone.width/frame.width,
              variants:img.srcset.split(',').length};
          })()`);
          assert(
            cover?.quiet.includes('cover-native-still.svg'),
            context + ' static vector for reduced motion',
          );
          assert(
            cover.source.endsWith('.png') && cover.variants === 4,
            context + ' responsive phone PNG',
          );
          assert(
            Math.abs(cover.ratio - 4 / 3) < 0.008 &&
              Math.abs(cover.x - 0.35519) < 0.003 &&
              Math.abs(cover.y - 0.22579) < 0.003 &&
              Math.abs(cover.width - 0.28097) < 0.003,
            context + ' cover ratio and native phone coordinates',
          );
          await call('Emulation.setEmulatedMedia', {
            features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
          });
          await until(
            `getComputedStyle(document.querySelector('.zhihu-cover-native-stage')).backgroundImage.includes('cover-native-float.svg')`,
          );
        }
      }
    }
    if (included('projects/zhihu-7-8/')) {
      for (const [lang, label] of [
        ['zh', '项目经理、设计 Owner'],
        ['en', 'Project Manager, Design Owner'],
      ]) {
        await navigateForAudit('projects/zhihu-7-8/', 390, lang);
        assert(
          await evaluate(
            `[...document.querySelectorAll('.archive-facts dd')].some(e=>e.textContent===${JSON.stringify(label)})`,
          ),
          context + ' updated project role',
        );
      }
    }
    console.log(
      'Audit repairs: tablet chapter jumps, phone contact and journey, homepage tags and project role verified.',
    );
    if (liveRoot) return;

    for (const [path] of selectedPaths.filter(
      ([value]) => value.startsWith('projects/') || value === 'studio/',
    )) {
      const studio = path === 'studio/';
      const heading = studio
        ? '[data-content-entrance="heading"]'
        : '.yunji-story [data-content-entrance="heading"]';
      const visual = studio
        ? 'article [data-content-entrance="visual"]'
        : '.yunji-story [data-content-entrance="visual"]';
      await navigateForAudit(path, 390, 'en', false);
      await until(
        `!!document.querySelector(${JSON.stringify(heading)}) && !!document.querySelector(${JSON.stringify(visual)})`,
      );
      if (!studio) {
        assert(
          await evaluate(`(()=>{
          const facts=[...document.querySelectorAll('.yunji-facts > div')];
          return facts.length>=3 && facts.every(f=>f.hasAttribute('data-reveal-surface')
            && f.querySelector('dt').closest('[data-reveal-surface]')===f
            && f.querySelector('dd').closest('[data-reveal-surface]')===f);
        })()`),
          context + ' each fact enters as one group',
        );
      }
      for (const selector of [heading, visual]) {
        const target = JSON.stringify(selector);
        await evaluate(
          `document.querySelector(${target}).scrollIntoView({block:'center',behavior:'instant'})`,
        );
        await until(
          `document.querySelector(${target}).dataset.entranceState==='visible' && getComputedStyle(document.querySelector(${target})).opacity==='1'`,
        );
      }
      await call('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
      });
      await until(
        `!document.querySelector('[data-entrance-state="waiting"],[data-entrance-state="entering"]')`,
      );
    }
    await call('Emulation.setTouchEmulationEnabled', { enabled: false });
    console.log(
      'All case studies and Studio: chapter and visual entrances settle; reduced motion reveals pending content.',
    );
  }
  await verifyAuditRepairs();
  if (liveRoot) {
    console.log(
      'Public route and asset checks passed. Animation timing is checked on the local export.',
    );
  } else {
    await verifyHeroIntroEntrance();
    if (requestedRoutes.length === 0 || requestedRoutes.includes('projects/zhihu-7-8'))
      await verifyZhihuDialReplay();
    if (requestedRoutes.length === 0) await verifyInteractions();
    if (selectedPaths.some(([path]) => path === 'projects/growth-experience/')) {
      if (process.env.YANXUAN_VISUAL_QA === '1') await verifyYanxuanVisuals();
      context = 'Yanxuan in-page language and mobile chapter navigation';
      await verifyCaseLanguageSwitch('growth-experience', '#member-shop');
    }
  }
  if (!liveRoot && requestedRoutes.length === 0) {
    context = 'cold-cache mobile network, image recovery and script failure';
    await verifyMobileNetwork({ call, evaluate, root, imageFault });
  }
} catch (error) {
  console.error(`Browser verification failed: ${context}`);
  throw error;
} finally {
  ws?.close();
  chrome.kill();
  await new Promise((done) => {
    if (chrome.exitCode !== null || chrome.signalCode !== null) done();
    else chrome.once('exit', done);
  });
  server?.closeAllConnections();
  server?.close();
  await rm(profile, { recursive: true, force: true });
}
