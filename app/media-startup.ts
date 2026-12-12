// Run before the body so initial reveals can start without flashing. If the
// application scripts stall, the static document becomes readable on its own.
export const mediaStartup = `
(() => {
  const root = document.documentElement;
  root.setAttribute('data-reveal-boot', '');
  setTimeout(() => root.removeAttribute('data-reveal-boot'), 4000);

  const attempts = new WeakMap();
  const pending = new Set();
  const retry = (image) => {
    if (!image.isConnected || image.naturalWidth) {
      pending.delete(image);
      return;
    }
    if (!navigator.onLine) return;
    pending.delete(image);
    const attempt = (attempts.get(image) || 0) + 1;
    attempts.set(image, attempt);
    const retryUrl = (source) => {
      const url = new URL(source, location.href);
      url.searchParams.set('image-retry', attempt);
      return url.href;
    };
    if (image.srcset) {
      image.srcset = image.srcset.split(',').map((candidate) => {
        const [url, descriptor] = candidate.trim().split(/\\s+/);
        return [retryUrl(url), descriptor].filter(Boolean).join(' ');
      }).join(', ');
    }
    image.src = retryUrl(image.src);
  };
  addEventListener('error', (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.src ||
        new URL(image.currentSrc || image.src).origin !== location.origin ||
        (attempts.get(image) || 0) >= 2 || pending.has(image)) return;
    pending.add(image);
    setTimeout(() => pending.has(image) && retry(image), attempts.has(image) ? 2000 : 600);
  }, true);
  addEventListener('online', () => pending.forEach(retry));
})();
`;
