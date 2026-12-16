// 예전 다운로드 도우미를 스스로 지우는 파일 (더 이상 쓰지 않음)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.registration.unregister().then(() => caches.delete("kyungi-dl"))));
