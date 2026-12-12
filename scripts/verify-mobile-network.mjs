import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';

export async function verifyMobileNetwork({ call, evaluate, root, imageFault }) {
  const target = new URL('projects/yunji/', root);
  const selector = '.yunji-opening-image img[srcset]';
  const network = {
    offline: false,
    latency: 150,
    downloadThroughput: 500_000,
    uploadThroughput: 125_000,
  };
  await call('Network.enable');
  await call('Network.setCacheDisabled', { cacheDisabled: true });
  await call('Network.emulateNetworkConditions', network);
  await call('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 3,
    mobile: true,
  });
  await call('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
  });
  try {
    for (const scenario of ['cold-cache', 'image-recovery', 'script-failure']) {
      await call('Page.navigate', { url: 'about:blank' });
      target.searchParams.set('network-test', scenario);
      imageFault.enabled = scenario === 'image-recovery';
      imageFault.responses.length = 0;
      await call('Network.setBlockedURLs', {
        urls: scenario === 'script-failure' ? ['*/_next/static/*.js'] : [],
      });
      await call('Page.navigate', { url: target.href });
      let state;
      const deadline = Date.now() + 20_000;
      do {
        state = await evaluate(`(() => {
          if (location.href !== ${JSON.stringify(target.href)}) return null;
          const image = document.querySelector(${JSON.stringify(selector)});
          const heading = document.querySelector('main h1');
          const visible = (node) => {
            if (!node?.getBoundingClientRect().width) return false;
            for (let element = node; element; element = element.parentElement) {
              const style = getComputedStyle(element);
              if (Number(style.opacity) < 0.01 || style.visibility === 'hidden') return false;
            }
            return true;
          };
          return {
            heading: visible(heading) && [...heading.querySelectorAll('.text-reveal-token')].every(visible),
            image: Boolean(image?.naturalWidth && visible(image)),
            candidate: image?.currentSrc,
            hasSourceSet: Boolean(image?.srcset),
            boot: document.documentElement.hasAttribute('data-reveal-boot'),
          };
        })()`).catch(() => null);
        if (
          state?.heading &&
          state.image &&
          state.hasSourceSet &&
          (scenario !== 'script-failure' || !state.boot)
        )
          break;
        await delay(100);
      } while (Date.now() < deadline);
      assert(
        state?.heading && state.image && state.hasSourceSet,
        `${scenario}: ${JSON.stringify(state)}`,
      );
      if (scenario === 'image-recovery') {
        assert(imageFault.responses.includes(503), 'Expected the selected image request to fail');
        assert(imageFault.responses.includes(200), 'Expected the retry to reach the fixture');
        assert.equal(new URL(state.candidate).searchParams.get('image-retry'), '1');
      }
      if (scenario === 'script-failure') {
        assert(!state.boot, 'Static visibility timeout did not release hidden content');
        const scripts = await evaluate(
          "performance.getEntriesByType('resource').filter(({name}) => /\\/_next\\/static\\/.+\\.js$/.test(name)).map(({decodedBodySize}) => decodedBodySize)",
        );
        assert(
          scripts.length && scripts.every((bytes) => bytes === 0),
          'Expected application scripts to be blocked',
        );
      }
      console.log(`Mobile network ${target.pathname}: ${scenario} passed`);
    }
  } finally {
    imageFault.enabled = false;
    await call('Network.setBlockedURLs', { urls: [] });
    await call('Network.setCacheDisabled', { cacheDisabled: false });
    await call('Network.emulateNetworkConditions', {
      offline: false,
      latency: 0,
      downloadThroughput: -1,
      uploadThroughput: -1,
    });
  }
}
