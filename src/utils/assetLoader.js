import { BACKGROUNDS, BASE_SKINS, OUTFITS, MOUTHS, EYES, HAIR_STYLES, ACCESSORIES } from '../data/traitData';

// Global memory cache for HTMLImageElements
const imageCache = new Map();
let idlePreloadStarted = false;

/**
 * Gets or creates a cached HTMLImageElement for a given URL with version hash
 */
export function getCachedImage(url) {
  if (!url) return null;

  // Append cache buster version param for pristine restored base skins, calibrated eyes & fitted accessories
  const versionedUrl = url.includes('?') ? url : `${url}?v=10.3`;

  if (imageCache.has(versionedUrl)) {
    return imageCache.get(versionedUrl);
  }

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.decoding = 'async';
  img.src = versionedUrl;
  imageCache.set(versionedUrl, img);
  return img;
}

/**
 * Loads a single image returning a promise
 */
export function loadImageAsync(url) {
  if (!url) return Promise.resolve(null);

  const cached = getCachedImage(url);
  if (cached.complete && cached.naturalWidth > 0) {
    return Promise.resolve(cached);
  }

  return new Promise((resolve) => {
    cached.addEventListener('load', () => resolve(cached), { once: true });
    cached.addEventListener(
      'error',
      () => {
        console.warn(`Failed to load asset: ${url}`);
        resolve(null);
      },
      { once: true }
    );
  });
}

/**
 * Loads a list of image URLs in parallel and returns loaded elements in order
 */
export async function loadImagesBatch(urls) {
  return Promise.all(urls.map(url => loadImageAsync(url)));
}

/**
 * Low-concurrency background preloader so we never saturate the browser connection pool on initial page load
 */
function preloadQueue(urls, concurrency = 2) {
  let index = 0;
  const runWorker = async () => {
    while (index < urls.length) {
      const url = urls[index++];
      if (url) {
        await loadImageAsync(url);
      }
    }
  };
  const workers = Array.from({ length: Math.min(concurrency, urls.length) }, () => runWorker());
  return Promise.all(workers);
}

/**
 * Schedules a gentle idle preload of lightweight trait layers after the first canvas render completes
 */
export function scheduleIdlePreload() {
  if (idlePreloadStarted) return;
  idlePreloadStarted = true;

  // Order lightweight/fast layers first; avoid flooding giant files on initial load
  const orderedTraits = [
    ...MOUTH_OUTFIT_ACC(),
    ...EYES,
    ...HAIR_STYLES,
    ...BASE_SKINS,
    ...BACKGROUNDS
  ];

  const urls = orderedTraits
    .filter(trait => trait.file && !trait.comingSoon)
    .map(trait => trait.file);

  const start = () => {
    preloadQueue(urls, 2);
  };

  if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
    window.requestIdleCallback(() => setTimeout(start, 600), { timeout: 2500 });
  } else {
    setTimeout(start, 1200);
  }
}

function MOUTH_OUTFIT_ACC() {
  return [...MOUTHS, ...OUTFITS, ...ACCESSORIES];
}

// Keep legacy export name as a safe idle scheduler so no callers can trigger an eager network flood
export function preloadAllAssets() {
  scheduleIdlePreload();
}
