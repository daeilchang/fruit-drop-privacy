/* 기억 카드 서비스 워커
   · 앱 화면(앱 셸)만 캐시해 두어 두 번째부터 빠르게 뜨고, 인터넷이 약해도 화면이 열립니다.
   · 구글 드라이브(Apps Script, script.google.com) 요청은 절대 가로채지 않고 그대로 네트워크로 보냅니다.
     (카드·사진·이용 기록은 늘 최신 드라이브 값이어야 합니다.) */
var CACHE = 'memory-cards-admin-v1';
var SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      // 하나라도 없더라도 설치를 막지 않습니다.
      return Promise.all(SHELL.map(function (u) {
        return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (err) { return; }

  // 다른 곳(script.google.com 등)으로 가는 요청은 손대지 않고 네트워크로 통과시킵니다.
  if (url.origin !== self.location.origin) return;

  // 화면 이동은 「네트워크 먼저」 — 늘 새 화면을 받고, 끊겼을 때만 저장해 둔 화면을 보여 줍니다.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        var cp = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, cp); }).catch(function () {});
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true })
          .then(function (hit) { return hit || caches.match('./index.html'); })
          .then(function (hit) { return hit || caches.match('./'); });
      })
    );
    return;
  }

  // 아이콘·매니페스트 같은 앱 셸 파일은 저장해 둔 것을 먼저 보여 줍니다.
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var cp = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, cp); }).catch(function () {});
        }
        return res;
      });
    })
  );
});
