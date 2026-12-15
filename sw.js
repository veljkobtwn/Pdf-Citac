// PDF Čitač service worker – bump VERSION when you upload a new index.html
const VERSION = 'pdfcitac-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './vendor/pdf.min.js', './vendor/pdf.worker.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function openDb(){
  return new Promise((res, rej) => {
    const r = indexedDB.open('pdfcitac', 1);
    r.onupgradeneeded = () => { const d = r.result;
      d.createObjectStore('docs', {keyPath:'id'}); d.createObjectStore('files'); d.createObjectStore('tr'); d.createObjectStore('inbox'); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // PDF shared from another app (Android share sheet → PDF Čitač)
  if(e.request.method === 'POST' && url.origin === location.origin && url.pathname.endsWith('/share')){
    e.respondWith((async () => {
      try{
        const form = await e.request.formData();
        const f = form.get('pdf');
        if(f && f.size){
          const d = await openDb();
          await new Promise((res, rej) => { const tx = d.transaction('inbox', 'readwrite'); tx.objectStore('inbox').put(f, 'shared'); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
        }
      }catch(err){}
      return Response.redirect('./?shared=1', 303);
    })());
    return;
  }
  if(e.request.method !== 'GET' || url.origin !== location.origin) return; // translation & online voice go straight to the network
  // app files: network first (so updates arrive), cache when offline
  e.respondWith(
    fetch(e.request).then(r => {
      if(r.ok){ const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch:true}).then(r => r || caches.match('./index.html')))
  );
});
