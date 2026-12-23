// catalog.json을 올리기 전 검사: node tools/check-catalog.mjs <고치기 전 파일> [--main]
// 확장이 하는 검사와 같은 코드(models.js)로 보고, 고치기 전 파일과 견줍니다. 하나라도 어긋나면 1로 끝납니다.
// --main: 추천 모델(main)이나 역할(roles)을 바꿀 때만. 번역 품질을 비교하고 사용자가 정한 뒤에만 씁니다.
import { readFileSync } from 'node:fs';
import { checkCatalog } from './models.js';
export function compare(before, after, { main = false, today = new Date().toISOString().slice(0, 10) } = {}) {
  const bad = [...checkCatalog(after).errors], notes = [];
  if (bad.length) return { bad, notes };
  const old = new Map(before.models.map(m => [m.id, m])), now = new Map(after.models.map(m => [m.id, m]));
  if (now.size !== after.models.length) bad.push('같은 모델이 두 번 적혔습니다.');
  for (const id of old.keys()) if (!now.has(id)) bad.push(`${id}: 지우지 않습니다. 고르는 목록에서만 뺄 때는 "old": true를 적습니다.`);
  for (const [id, m] of now) {
    const o = old.get(id); if (!o) { notes.push(`새 모델 ${id}: $${m.price.in}/$${m.price.out}`); if (/^claude-/.test(id) && !m.off) bad.push(`${id}: Claude 모델은 생각 끄는 방법(off)을 적어야 합니다.`); continue; }
    for (const k of ['in', 'out']) { const a = o.price[k], b = m.price[k]; if (a !== b) notes.push(`${id} ${k}: $${a} → $${b}`); if (b > a * 3 || b < a / 3) bad.push(`${id}: ${k} 요금이 3배 넘게 바뀌었습니다($${a} → $${b}). 문서를 다시 확인합니다.`); }
    for (const k of ['off', 'effort', 'ends', 'old', 'name', 'note']) if (JSON.stringify(o[k]) !== JSON.stringify(m[k])) notes.push(`${id} ${k}: ${o[k] ?? '없음'} → ${m[k] ?? '없음'}`);
  }
  if (!main && (JSON.stringify(before.main) !== JSON.stringify(after.main) || JSON.stringify(before.roles) !== JSON.stringify(after.roles))) bad.push('추천 모델(main)과 역할(roles)은 비교를 마치고 사용자가 정한 뒤에만 바꿉니다.');
  if (notes.length && after.date <= before.date && after.date !== today) bad.push(`날짜(date)를 오늘(${today})로 바꿔야 합니다.`);
  if (after.date > today) bad.push('날짜가 앞날입니다.');
  return { bad, notes };
}
if (process.argv[1]?.endsWith('check-catalog.mjs')) {
  const read = (p) => JSON.parse(readFileSync(p, 'utf8')), r = compare(read(process.argv[2]), read(new URL('../catalog.json', import.meta.url)), { main: process.argv.includes('--main') });
  for (const n of r.notes) console.log(`바뀐 것  ${n}`); for (const b of r.bad) console.log(`막힘    ${b}`);
  console.log(r.bad.length ? '올리지 않습니다.' : r.notes.length ? '올려도 됩니다.' : '바뀐 것이 없습니다.'); process.exit(r.bad.length ? 1 : 0);
}
