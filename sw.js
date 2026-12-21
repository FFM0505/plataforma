// Recibe la constancia que se comparte desde Yape o Plin (Android) y abre la plataforma con ella.
// No guarda nada más: la imagen queda en la caché del teléfono solo hasta que la página la toma.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'POST' || !url.pathname.endsWith('/compartir')) return;
  e.respondWith((async () => {
    try {
      const datos = await e.request.formData();
      const f = datos.get('constancia');
      if (f && f.type && f.type.indexOf('image/') === 0) {
        const c = await caches.open('compartido');
        await c.put('/__constancia_compartida', new Response(f, { headers: { 'Content-Type': f.type } }));
      }
    } catch (_) {}
    return Response.redirect(new URL('./?compartido=1', self.registration.scope).href, 303);
  })());
});
