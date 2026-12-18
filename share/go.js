// Vivaldi 탭에서 열립니다. 받은 주소 끝에 '바로 번역' 표시(#recto-translate, 조각이 있으면 &recto-translate)를 붙여 그 페이지로 갑니다.
// Recto 확장(0.9.175 이상)이 이 표시를 보고 페이지 번역을 켜고 표시를 지웁니다. 표시 형식은 확장의 src/engine/trmark.js와 같아야 합니다.
(() => {
  const u = new URLSearchParams(location.search).get('u') || '';
  const msg = document.getElementById('msg');
  if (!/^https?:\/\/[^\s]+$/.test(u)) { msg.textContent = '열 주소가 없거나 웹 주소가 아닙니다.'; return; }
  const mark = /(?:^|[#&])recto-translate$/.test(u.includes('#') ? u.slice(u.indexOf('#')) : '') ? u : (u.includes('#') ? `${u}&recto-translate` : `${u}#recto-translate`);
  msg.textContent = '여는 중…';
  location.replace(mark);
})();
