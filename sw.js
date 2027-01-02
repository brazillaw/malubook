const CACHE_NAME = 'malubook-unificado-2027-v11';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './timbrado.jpg',
  './kit_data.js',
  './dicionario_exames.js',
  './leitor_exames.js',
  './mod_neonatologia.js',
  './mod_pediatria_1.js',
  './mod_pediatria_2.js',
  './mod_adulto.js',
  './mod_go.js',
  './mod_sala_vermelha_1.js',
  './mod_sala_vermelha_2.js',
  './mod_puericultura.js',
  './mod_consultorio.js',
  './mod_ferramentas.js',
  './mod_guias_a4.js'
];

const OPTIONAL_EXTERNAL_ASSETS = [
  'https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/forge/1.3.1/forge.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Cacheia cada arquivo individualmente para não falhar caso algum módulo opcional esteja em atualização
      await Promise.allSettled(
        CORE_ASSETS.map((url) =>
          fetch(url, { cache: 'reload' }).then((res) => {
            if (res && res.ok) return cache.put(url, res);
          })
        )
      );
      await Promise.allSettled(
        OPTIONAL_EXTERNAL_ASSETS.map((url) =>
          fetch(url, { mode: 'cors' }).then((res) => {
            if (res && res.ok) return cache.put(url, res);
          })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function isCacheableExternal(url) {
  return (
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.hostname.includes('cdnjs.cloudflare.com') ||
    url.hostname.includes('cdn.jsdelivr.net') ||
    url.pathname.endsWith('.traineddata') ||
    url.pathname.endsWith('.traineddata.gz') ||
    url.pathname.endsWith('.wasm')
  );
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Nunca interceptar funções serverless, APIs do Gemini ou Google Apps Script
  if (
    url.pathname.startsWith('/.netlify/') ||
    url.hostname.includes('script.google.com') ||
    url.hostname.includes('script.googleusercontent.com') ||
    url.hostname.includes('generativelanguage.googleapis.com') ||
    url.hostname.includes('memed.com.br')
  ) {
    return;
  }

  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !isCacheableExternal(url)) return;

  // Fontes, WASM e modelos OCR (.traineddata): Cache-first para máxima velocidade e uso offline no plantão
  if (!sameOrigin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // Arquivos do aplicativo: Stale-while-revalidate rápido com fallback offline total
  event.respondWith(
    caches.match(req).then((cached) => {
      const netFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => null);

      if (cached) return cached;
      return netFetch.then((res) => {
        if (res) return res;
        if (req.mode === 'navigate') return caches.match('./index.html');
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      });
    })
  );
});
