/* global AOF_BUILD */
importScripts('/aof-build-version.js');

const prefix = 'aof-academy:';
const shellKey = prefix + AOF_BUILD + ':shell';
const courseKey = prefix + AOF_BUILD + ':courses';
const courses = new Set(['python', 'algorithms', 'structures', 'math', 'ai']);
const coursePath = id => '/content/' + id;
const shellPath = '/';
const own = path => new URL(path, self.location.origin);
const isAsset = pathname => pathname.startsWith('/_next/static/');
const storageVersion = AOF_BUILD;

async function checkedFetch(path) {
  const response = await fetch(path, { cache: 'reload' });
  if (!response.ok) throw new Error('İndirme tamamlanamadı.');
  return response;
}

async function saveCourse(id) {
  if (!courses.has(id)) throw new Error('Bilinmeyen ders.');
  const url = coursePath(id);
  const response = await checkedFetch(url);
  const body = await response.clone().arrayBuffer();
  await (await caches.open(courseKey)).put(url, response);
  const metadata = { id, bytes: body.byteLength, at: Date.now(), version: storageVersion };
  await (await caches.open(courseKey)).put(url + '?metadata', Response.json(metadata));
  return metadata;
}

self.addEventListener('install', event => event.waitUntil((async () => {
  const shell = await caches.open(shellKey);
  const home = await checkedFetch(shellPath);
  const html = await home.clone().text();
  const files = new Set();
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = own(match[1]);
    if (url.origin === self.location.origin && isAsset(url.pathname)) files.add(url.pathname);
  }
  const entries = await Promise.all([...files].map(async path => [path, await checkedFetch(path)]));
  await Promise.all([[shellPath, home], ...entries].map(([path, response]) => shell.put(path, response)));
  for (const key of await caches.keys()) {
    if (!key.startsWith(prefix) || !key.endsWith(':courses') || key === courseKey) continue;
    const cache = await caches.open(key);
    await Promise.allSettled([...courses].map(async id => {
      if (await cache.match(coursePath(id))) await saveCourse(id);
    }));
  }
})()));

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && url.pathname === '/') {
    event.respondWith(caches.open(shellKey).then(cache => cache.match(shellPath)).then(response => response || fetch(request)));
  } else if (isAsset(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(shellKey);
      const cached = await cache.match(request);
      if (cached) return cached;
      const remote = await fetch(request);
      if (remote.ok) await cache.put(request, remote.clone()).catch(() => {});
      return remote;
    })());
  } else if ([...courses].some(id => coursePath(id) === url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(courseKey);
      const downloaded = await cache.match(url.pathname);
      return downloaded || fetch(request);
    })());
  }
});

self.addEventListener('message', event => {
  const { type, id } = event.data ?? {};
  if (type === 'ACTIVATE') {
    event.waitUntil(self.skipWaiting());
    return;
  }
  const port = event.ports[0];
  if (!port) return;
  event.waitUntil((async () => {
    const cache = await caches.open(courseKey);
    if (type === 'DOWNLOAD') return saveCourse(id);
    if (type === 'REMOVE' && courses.has(id)) {
      for (const key of await caches.keys()) {
        if (!key.startsWith(prefix) || !key.endsWith(':courses')) continue;
        const previous = await caches.open(key);
        await Promise.all([previous.delete(coursePath(id)), previous.delete(coursePath(id) + '?metadata')]);
      }
      return true;
    }
    if (type === 'STATUS') {
      const rows = await Promise.all([...courses].map(async course => {
        const found = await cache.match(coursePath(course) + '?metadata');
        return found ? found.json() : null;
      }));
      const shell = await caches.open(shellKey);
      return { courses: rows.filter(Boolean), labs: Boolean(await shell.match('/lab-pack-ready')), version: storageVersion };
    }
    if (type === 'LABS') {
      const paths = Array.isArray(event.data.paths) ? event.data.paths : [];
      const shell = await caches.open(shellKey);
      for (const path of paths) {
        const url = own(path);
        if (url.origin !== self.location.origin || !isAsset(url.pathname)) continue;
        if (!(await shell.match(url.pathname))) await shell.put(url.pathname, await checkedFetch(url.pathname));
      }
      await shell.put('/lab-pack-ready', new Response(AOF_BUILD));
      return true;
    }
    throw new Error('Bilinmeyen çevrimdışı işlem.');
  })().then(value => port.postMessage({ value }), error => port.postMessage({ error: error.message })));
});
