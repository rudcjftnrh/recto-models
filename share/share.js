// 공유받은 글에서 웹 주소를 찾아, Vivaldi(안드로이드)에서 go.html을 거쳐 그 주소를 '바로 번역' 표시와 함께 엽니다.
// 공유하는 앱마다 주소를 url, text, title 가운데 어디에 넣는지가 달라 셋을 다 봅니다(text에 글과 주소가 섞여 오는 앱이 많음).
(() => {
  const $ = (id) => document.getElementById(id);
  const q = new URLSearchParams(location.search);
  // 글 끝의 마침표·쉼표는 떼고, 닫는 괄호는 짝이 없을 때만 뗍니다(위키백과 주소 'Seoul_(city)'처럼 괄호가 주소의 일부인 경우).
  const findUrl = (s) => {
    let u = (String(s || '').match(/https?:\/\/[^\s<>"']+/) || [''])[0].replace(/[.,;!?]+$/, '');
    while (u.endsWith(')') && (u.match(/\(/g) || []).length < (u.match(/\)/g) || []).length) u = u.slice(0, -1).replace(/[.,;!?]+$/, '');
    return u;
  };
  const shared = findUrl(q.get('url')) || findUrl(q.get('text')) || findUrl(q.get('title'));
  if (shared) $('u').value = shared;
  const goUrl = (u) => new URL(`go.html?u=${encodeURIComponent(u)}`, location.href).href;
  // 안드로이드 인텐트 주소: Vivaldi(com.vivaldi.browser)에 열라고 정해 보냅니다. Vivaldi가 없으면 브라우저가 go.html을 그대로 엽니다.
  const intentUrl = (u) => {
    const g = new URL(goUrl(u));
    return `intent://${g.host}${g.pathname}${g.search}#Intent;scheme=https;package=com.vivaldi.browser;S.browser_fallback_url=${encodeURIComponent(g.href)};end`;
  };
  const valid = (u) => /^https?:\/\/[^\s]+$/.test(u);
  const isAndroid = /Android/i.test(navigator.userAgent);
  const refresh = () => {
    const u = $('u').value.trim();
    $('go').href = valid(u) ? (isAndroid ? intentUrl(u) : goUrl(u)) : '#';
    $('here').href = valid(u) ? goUrl(u) : '#';
    $('msg').textContent = !u ? '' : valid(u) ? '' : 'http:// 또는 https://로 시작하는 주소를 넣어 주세요.';
  };
  $('u').addEventListener('input', refresh);
  refresh();
  if (shared) $('msg').textContent = isAndroid ? "'Vivaldi에서 번역해 열기'를 누르세요." : '주소를 받았습니다.';
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { /* 설치만 못 할 뿐 쓰는 데는 지장 없음 */ });
})();
