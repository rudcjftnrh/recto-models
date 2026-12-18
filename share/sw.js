// 설치할 수 있는 웹 앱이 되려면 서비스 워커가 있어야 하는 브라우저가 있어 둡니다. 저장(캐시)은 하지 않고 그대로 네트워크로 보냅니다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
