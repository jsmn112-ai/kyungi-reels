// 만든 영상을 실제 웹 주소(.../dl/파일)로 내려받게 해 주는 도우미.
// 일부 안드로이드 브라우저는 blob: 주소 다운로드에 실패해서 이 방식을 씀.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || !u.pathname.includes("/dl/")) return;
  e.respondWith(caches.open("kyungi-dl").then(c => c.match(u.pathname)).then(r => r || new Response("영상을 다시 만들어 주세요.", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } })));
});
