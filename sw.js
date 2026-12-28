// Keeps the game on the device, so it opens without a connection.
// tools/build-web.mjs fills in the list: every file with its SHA-256.
// A version is stored complete or not at all, so old and new files never mix.
const FILES = {
 "version": "3922efc040c5",
 "list": {
  "index.html": "sha256-VTy25yBWLWMulMMIFYWvxVMuuYK7MejxZeSMwDYVhJg=",
  "privacy.html": "sha256-gCGfZQqxUD/++AXUr94AB2IOekOwgux4HIyK5PONXs0=",
  "reading.css": "sha256-opWemLPzd70dpevzzxtDAngZY37QxHsdMqxeqcVfPj0=",
  "site.webmanifest": "sha256-8QiQwaZjHZNNmkShMawqXlutYAvLBLDTOJI/GkWMkqw=",
  "icon-192.png": "sha256-XmH/Xy2p3F8xMpWr//kdZmhnC31k8NX0F63OJpRUUO4=",
  "icon-512.png": "sha256-HbpIhNva05prPBtNLyuWen8qlJE+RqqR4EFyJ9F223s=",
  "icon-maskable.png": "sha256-XONU5nvir/V5KtNgVp8P+hIYbuc75fzZ4v5dj2bU1PM=",
  "apple-touch-icon.png": "sha256-OkZub3Psat/CZ7kiUaQ5FXpjMtDP/DD1jol0vqyX3UM=",
  "v-0d869742f5/audio/he/start.mp3": "sha256-Qxy3ci2JiWpnf6HZmq8VvrmxaSMwl23snUoPBE16j4M=",
  "v-0d869742f5/audio/he/listen.mp3": "sha256-lxzFnPRh1TJo5GwQkOkLvgi25uERIWwixdI7L8qcvDY=",
  "v-0d869742f5/audio/he/your-turn.mp3": "sha256-ghHDubM3dnQyFhlnP/oMCCW7EDzFH3n9hxsUIutQR0w=",
  "v-0d869742f5/audio/he/free-play.mp3": "sha256-Yvx2sPb2s2Vjpe5Pq0xSl/ADWuGSF50fjnl8w291b2w=",
  "v-0d869742f5/audio/he/praise-1.mp3": "sha256-bmW1U/oNiZGuBfFRYM6GqVwaYKtVWWOI5s565ZCEMyg=",
  "v-0d869742f5/audio/he/praise-2.mp3": "sha256-iBO6uryvwCeozcO0sdnuf8KpV+ZQb+wYHruLwCmzz1A=",
  "v-0d869742f5/audio/he/praise-3.mp3": "sha256-0KkwS6lI82sjpghFLp3TI2gn4n8n59zhjfp3C79tXOo=",
  "v-0d869742f5/audio/he/gentle-again.mp3": "sha256-XoefwUV9oHtnm0JFJVcJ/kRBaahEArW8NpM8xL+7wwE=",
  "v-0d869742f5/audio/he/level-done.mp3": "sha256-zXb9YN5y3LpYJ/ndmha+GTbMcQ8Wq2TIzsh4F3mm+y4=",
  "v-0d869742f5/audio/he/game-done.mp3": "sha256-IB9GpaZp7jmmJUvLznr2/d6Saely5YfAJcQjxuyXxUU=",
  "v-0d869742f5/audio/he/next-level-1.mp3": "sha256-ANX2LtFkNH/DIQHHkWqdC0J3jXZjDCUfI/hSzixozRI=",
  "v-0d869742f5/audio/he/next-level-2.mp3": "sha256-gXTj0bUebw5fWiXn11mFB9oJz2avpqOTB1Jdo1irTGU=",
  "v-0d869742f5/audio/he/next-level-3.mp3": "sha256-fLwZEEih+wjoKxNV7ykc3qaHGpdQMwcumqfArMNFB14=",
  "v-0d869742f5/audio/he/name-pot.mp3": "sha256-EOnhIT/TTmYGYEcM/p6Vh4OcQkdSTz2MQ/DIUZIXG4Y=",
  "v-0d869742f5/audio/he/name-plate.mp3": "sha256-blWJYmIaijKrQU3CMIIxZ35t19DE6D+a8vsSuGyaWpc=",
  "v-0d869742f5/audio/he/name-bottle.mp3": "sha256-29S9RKUoqjzOVwolfbPH2+BXdFZgi0gHFQmXO4F0D+Y=",
  "v-0d869742f5/audio/he/name-carrot.mp3": "sha256-1hP1jZGIv2POnsvQkRCutVEdBbnWgOGX7slWQGBudTY=",
  "v-0d869742f5/audio/he/hint-pot.mp3": "sha256-5aQ2JFFSNUrTgsXW8u1n8neXdVrcBRkLMp8ylPN1cQk=",
  "v-0d869742f5/audio/he/hint-plate.mp3": "sha256-NrB3Lbp0cegFDCrctqlEC41QCsTDOBzxXpLbKSyPhpM=",
  "v-0d869742f5/audio/he/hint-bottle.mp3": "sha256-fuKYfssno9e/I8XNcz3/33n1UgvnXyHFVjlAER0ckh8=",
  "v-0d869742f5/audio/he/hint-carrot.mp3": "sha256-Z/KrTdbfOCZVa0ZO7zP4J95as3HUVuH0bY466uI5x6k=",
  "v-0d869742f5/audio/he/button-start.mp3": "sha256-3HVWlOE9t3qzo+f3pPyRqZ4CUi56f41mzY68WWzpucQ=",
  "v-0d869742f5/audio/he/button-again.mp3": "sha256-I4w3GyfaVFxUcsYNrn8yj/2TYRPgd/KA4mA376Ut45A=",
  "v-0d869742f5/audio/he/button-listen.mp3": "sha256-aaMjOOnyPadBZIC4kQ1Jy885ladNmaIv8tWLbZE13A4=",
  "v-0d869742f5/audio/he/button-mute.mp3": "sha256-kIZTXXU5WDr8dEOdxPnVRZLLFva7yxB+ZHp4nxXXDsk=",
  "v-0d869742f5/audio/he/button-sound.mp3": "sha256-eIgAIKRPtjTLUerJLIYOLdhVMHzmx9se2TamKVjn6lI=",
  "v-0d869742f5/audio/he/button-free.mp3": "sha256-t4WqHIvdZ2tRD1JI8lSE6yrpSzdqTY4kO/H6c17hD/I=",
  "v-0d869742f5/img/bg-tall.webp": "sha256-NyS3MnRC9YC6IhotnatlMCl7Nm859nzb3x1CpciAe2c=",
  "v-0d869742f5/img/bg-wide.webp": "sha256-L09mJmm8CjUCQgF6YYxuwJR641d8iFVyiaMycgZf+yM=",
  "v-0d869742f5/img/bottle.webp": "sha256-7nNaH+vIKhA2IBmrRmkJqMsv5N3wuprKloQ3X9QYn2Y=",
  "v-0d869742f5/img/carrot.webp": "sha256-d2kPqOT46XKaEVL5R6PfAXySAx/7iXP4S6nSj5Bng5Y=",
  "v-0d869742f5/img/conduct.webp": "sha256-ELRpYyAbu9/AoaY6jcmjVA0HMVVv4l/m7/UVpFeMwZE=",
  "v-0d869742f5/img/dance.webp": "sha256-Z2T7/vIbP1e1Bmz1CI+at/6YjNJr/7Ou880HHzU5i7E=",
  "v-0d869742f5/img/plate.webp": "sha256-iX+t0RgNuEhB84VMwQx3uyisEDEOPXSt4uemJnJsqNQ=",
  "v-0d869742f5/img/pot.webp": "sha256-bqxrVMBaqBCD2SSDSGAeMHT5auzE1Z1uBbJquxFJJe0=",
  "v-0d869742f5/img/speaker.webp": "sha256-5Wg1SZ/Q792nlk/nHOzx2bDLqmg/FPznxpPIYlVK7go=",
  "v-0d869742f5/img/star.webp": "sha256-/OMh8dIAjzgr49mPqpqpnZZq2nj5QawLde1YZjHlIl4=",
  "v-0d869742f5/img/sticker.webp": "sha256-IAmKCk4jhRhg5aFPRzFlG6Q1iY3WzDp0qj8Fc+BIqZc=",
  "v-0d869742f5/img/think.webp": "sha256-Hpftl/YhfwxkABKYomc3l2DSQ8rD9Qi6STldDETcUBQ="
 }
};
const NAME = 'messy-orchestra-'; // this address is shared with other games: touch only our own
const CACHE = `${NAME}${FILES.version}`;

// Takes over at once. An open page is not disturbed: it has already loaded all
// its files. Waiting for a message from the page instead is not reliable: Chrome
// sometimes never lets the waiting version in.
self.addEventListener('install', (event) => event.waitUntil(store().then(() => self.skipWaiting())));
async function store() {
  const cache = await caches.open(CACHE);
  try {
    await Promise.all(
      // A file that does not match its fingerprint fails here, and the old version stays.
      Object.entries(FILES.list).map(async ([path, integrity]) => cache.put(path, await fetch(new Request(path, { cache: 'reload', integrity })))),
    );
  } catch (e) {
    await caches.delete(CACHE);
    throw e;
  }
}

self.addEventListener('activate', (event) =>
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(NAME) && k !== CACHE).map((k) => caches.delete(k))))),
);

// Asked by the page, which reloads itself when its own version is older.
self.addEventListener('message', (event) => event.data === 'version' && event.ports[0]?.postMessage(FILES.version));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const home = new URL('./', self.location.href);
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== home.origin || !url.pathname.startsWith(home.pathname)) return;
  const path = url.pathname.slice(home.pathname.length).replace(/(^|\/)$/, '$1index.html');
  if (!Object.prototype.hasOwnProperty.call(FILES.list, path)) return;
  event.respondWith(caches.open(CACHE).then((c) => c.match(path)).then((hit) => hit || fetch(request)));
});
