import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';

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
  ['projects/zhihu-7-8/', 'Zhihu 7.0 / 8.0', '知乎 7.0 / 8.0'],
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
const server = liveRoot
  ? null
  : createServer(async (req, res) => {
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
        src: image?.getAttribute('src'), loaded: image?.naturalWidth, height: image?.clientHeight, width: image?.clientWidth,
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
    assert.equal(state.loaded, 2048);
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
    assert.equal(link.searchParams.get('lang'), language);
    assert(state.backs.length >= 2);
    assert(state.backs.every((value) => value === 'rgb(230, 231, 233)'));
  }
  async function checkLaunchCover(language) {
    await evaluate(
      `document.querySelector('.launch-cover-stack')?.closest('a')?.scrollIntoView({ block: 'center' })`,
    );
    const state = await waitForCover(
      (cover) => cover.loaded === 2048 && cover.logo?.loaded,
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
      (cover) => cover.rotating === 'true' && cover.loaded === 2048 && cover.logo?.loaded,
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
        slide: slide?.currentSrc.split('/').at(-1),
        ready: slide?.complete && slide.naturalWidth === 2880 && logo?.naturalWidth === 440,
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
      const selector =
        project === 'hearing-health' ? '[data-hearing-outcome]' : '#launch-reflection-title';
      const text =
        project === 'hearing-health'
          ? language === 'zh'
            ? '现场反馈印证了什么？'
            : 'What did feedback from the community show?'
          : language === 'zh'
            ? '让技术讲得懂'
            : 'Make the technology understandable';
      const locale = language === 'zh' ? 'zh-CN' : 'en';
      for (let i = 0; i < 110; i++) {
        const state = await evaluate(`(() => ({
          query: new URLSearchParams(location.search).get('lang'),
          locale: document.querySelector('main')?.lang,
          root: document.documentElement.lang,
          text: document.querySelector(${JSON.stringify(selector)})?.textContent,
          selected: [...document.querySelectorAll('[data-site-lang][aria-current=page]')].map(a => a.dataset.siteLang),
          path: location.pathname, hash: location.hash, timeOrigin: performance.timeOrigin
        }))()`);
        if (
          state?.query === language &&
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
        const url = new URL(`projects/${project}/?lang=zh` + anchor, root);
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
        new URL(a.href).searchParams.get('lang') === (a.dataset.siteLang || opposite)),
      stickyVisible: [...main.querySelectorAll('.header-case-language')].some(a =>
        getComputedStyle(a).visibility === 'visible' && !a.closest('[inert]')),
      tag: visibleCopy(main.querySelector('.project-tag')),
      tencent: [...main.querySelectorAll('.resume-job [data-job-group]')].map((group) => ({
        key: group.dataset.jobGroup,
        title: visibleCopy(group.querySelector('h5')),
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
        const target = new URL(`${path}?lang=${language}${sections[path] || ''}`, root);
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
        assert.deepEqual(
          state.footer,
          {
            labels: path === 'studio/' ? [] : [language === 'zh' ? '联系我' : 'Get in touch'],
            personalLinks: path === 'studio/' ? 3 : 2,
            qr: path === 'studio/' ? [] : [prefix + 'profile/shanyao-wechat-qr.svg'],
          },
          `${label} footer contact`,
        );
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
                  path: prefix + 'work/',
                  search: `?lang=${language}`,
                  hash: '#portfolio-title',
                  visible: true,
                },
                {
                  label: language === 'zh' ? '回到顶部' : 'Back to top',
                  path: finalPath,
                  search: `?lang=${language}`,
                  hash: '#top',
                  visible: true,
                },
              ],
            },
            `${label} must use the shared project end navigation before the footer`,
          );
        }
        if (path === 'work/') {
          if (liveRoot && width === 1440) {
            const covers = await evaluate(`(async () => {
              const images = [...document.querySelectorAll(
                '.hearing-cover-card .hearing-cover-image, .archive-cover-art img, ' +
                '[data-archive-cover="flyme-archive"] .stack-card[data-top] img'
              )];
              const sources = [...new Map(images.map((image) => [image.src, image])).values()];
              return Promise.all(sources.map(async (image) => {
                image.loading = 'eager';
                return { url: image.src, loaded: await image.decode().then(() => true, () => false) };
              }));
            })()`);
            assert.equal(
              covers.length,
              4,
              `${label} expected the hearing and three archive covers`,
            );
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
          assert.equal(
            await evaluate("document.querySelectorAll('.portfolio-grid > a')[2]?.pathname"),
            prefix + 'projects/hearing-health/',
            label,
          );
        }
        if (path === 'projects/flyme-archive/') {
          assert.deepEqual(state.chapterLinks, ['#lifekit', '#weather', '#notes', '#maps']);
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
          assert(state.body.includes(language === 'zh' ? '4.5:1' : 'minimum contrast'), label);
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
      console.log(`Bilingual: ${path || '/ → work/'} at ${width}px`);
    }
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
      const restingScale = selector === '[data-archive-cover="flyme-archive"]' ? 1.0625 : 1.25;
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
  if (liveRoot) {
    console.log(
      'Public route and asset checks passed. Animation timing is checked on the local export.',
    );
  } else if (requestedRoutes.length === 0) {
    await verifyInteractions();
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
