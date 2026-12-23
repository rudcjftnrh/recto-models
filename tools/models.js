// 모델 정보표(12-23, docs/design/2026-12-23-model-updates.md): 요금, 생각을 끄는 방법, 역할별 추천 모델을 한곳에 둡니다.
// 회사마다 모델 목록은 API로 받을 수 있지만 요금은 어느 회사도 API로 주지 않아 이 표가 필요합니다.
// 같은 모양의 JSON을 공개 저장소에 두면 확장을 새로 깔지 않고 고칠 수 있습니다(checkCatalog를 지난 줄만 씀). 저장소와 네트워크는 모릅니다.
//
// 칸: id(뒤에 '-날짜'가 붙은 이름도 같은 모델), name, note(고르는 목록에 덧붙이는 말), price(100만 토큰당 달러: in 입력, out 출력, cw 캐시 쓰기, cr 캐시 읽기),
//     long(입력이 over를 넘을 때의 요금), off('끔'을 청할 때 보낼 것), effort(한 번에 옮기기의 강도. 재서 정한 것만), old(고르는 목록에 내지 않음), ends(그만두는 날).
// off: between_tools·disabled는 그 thinking.type을 보냄. low는 끌 수 없는 모델이라 강도 low와 출력 여유를 보냄. none은 원래 꺼져 있어 아무것도 보내지 않음.
// 같은 계열에서는 새 모델을 위에 둡니다(표에 없는 새 모델의 요금을 그 계열의 첫 줄로 어림하므로).
const P = (i, o, cw, cr) => ({ in: i, out: o, cw, cr });
export const CATALOG = {
  format: 1,
  date: '2026-12-23',
  models: [
    // Claude: 2026-12-23 모델 개요, 요금, 생각 설정 문서. 4.x와 5의 캐시 값은 문서의 배율(쓰기 1.25배, 읽기 0.1배)로 셈했습니다.
    { id: 'claude-fable-5-2', name: 'Claude Fable 5.2', off: 'low', price: P(8, 40, 10, 0.2) },
    { id: 'claude-opus-5-6', name: 'Claude Opus 5.6', off: 'low', price: P(4, 20, 5, 0.2) },
    { id: 'claude-opus-5-5', name: 'Claude Opus 5.5', off: 'low', price: P(4, 20, 5, 0.2) },
    { id: 'claude-sonnet-5-6', name: 'Claude Sonnet 5.6', off: 'low', effort: 'medium', price: P(2, 10, 2.5, 0.1) }, // 강도와 추천: 12-23 측정(dev/holdout/spec.md). xhigh는 품질이 더 높지만 비용 1.84배, 시간 1.51배
    { id: 'claude-sonnet-5-5', name: 'Claude Sonnet 5.5', off: 'between_tools', price: P(2, 10, 2.5, 0.1) },
    { id: 'claude-haiku-5-5', name: 'Claude Haiku 5.5', off: 'disabled', price: P(0.1, 0.5, 0.125, 0.01), long: { over: 100000, ...P(0.5, 2.5, 0.625, 0.05) } },
    { id: 'claude-fable-5-1', name: 'Claude Fable 5.1', off: 'low', price: P(10, 50, 12.5, 1), old: true },
    { id: 'claude-fable-5', name: 'Claude Fable 5', off: 'low', price: P(10, 50, 12.5, 1), old: true },
    { id: 'claude-mythos-5-2', name: 'Claude Mythos 5.2', off: 'low', price: P(8, 40, 10, 0.2), old: true },
    { id: 'claude-mythos-5-1', name: 'Claude Mythos 5.1', off: 'low', price: P(10, 50, 12.5, 1), old: true },
    { id: 'claude-mythos-5', name: 'Claude Mythos 5', off: 'low', price: P(10, 50, 12.5, 1), old: true },
    { id: 'claude-opus-5', name: 'Claude Opus 5', off: 'disabled', price: P(5, 25, 6.25, 0.5), old: true },
    { id: 'claude-sonnet-5', name: 'Claude Sonnet 5', off: 'disabled', price: P(2, 10, 2.5, 0.2), old: true },
    { id: 'claude-opus-4-8', name: 'Claude Opus 4.8', off: 'none', price: P(5, 25, 6.25, 0.5), old: true },
    { id: 'claude-opus-4-7', name: 'Claude Opus 4.7', off: 'none', price: P(5, 25, 6.25, 0.5), old: true },
    { id: 'claude-opus-4-6', name: 'Claude Opus 4.6', off: 'none', price: P(5, 25, 6.25, 0.5), old: true },
    { id: 'claude-opus-4-5', name: 'Claude Opus 4.5', off: 'none', price: P(5, 25, 6.25, 0.5), old: true, ends: '2027-01-22' },
    { id: 'claude-opus-4-1', name: 'Claude Opus 4.1', off: 'none', price: P(15, 75, 18.75, 1.5), old: true },
    { id: 'claude-opus-4', name: 'Claude Opus 4', off: 'none', price: P(15, 75, 18.75, 1.5), old: true },
    { id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4.6', off: 'none', price: P(3, 15, 3.75, 0.3), old: true },
    { id: 'claude-sonnet-4-5', name: 'Claude Sonnet 4.5', off: 'none', price: P(3, 15, 3.75, 0.3), old: true },
    { id: 'claude-sonnet-4', name: 'Claude Sonnet 4', off: 'none', price: P(3, 15, 3.75, 0.3), old: true },
    { id: 'claude-haiku-4-5', name: 'Claude Haiku 4.5', off: 'none', price: P(1, 5, 1.25, 0.1), old: true },
    // Gemini: 2026-12 Gemini API 표준 요금. 생각 토큰은 출력 단가(사용량에서 output_tokens에 더해 둠), 캐시는 암묵 캐시 읽기만.
    { id: 'gemini-4-neon', name: 'Gemini 4 Neon', note: '유료 전용', price: P(3, 15, 0, 0.15) },
    { id: 'gemini-4-hydrogen', name: 'Gemini 4 Hydrogen', note: '무료 등급 있음, 더 싸지만 덜 정확함', price: P(1.5, 7.5, 0, 0.075) },
    // Gemini 3.8 Flash: 2026-12-31까지 $0.75/$3.75, 2027-01-01부터 $1.5/$7.5. 넘어가는 날을 따로 다루지 않고 2027 값으로 셉니다(많게 셈).
    { id: 'gemini-3.8-flash', name: 'Gemini 3.8 Flash', note: '무료 등급 있음, 가장 쌈', price: P(1.5, 7.5, 0, 0.15) },
    { id: 'gemini-4-carbon', name: 'Gemini 4 Carbon', price: P(4, 20, 0, 0.2), old: true },
    { id: 'gemini-4-argon', name: 'Gemini 4 Argon', price: P(4, 20, 0, 0.2), old: true },
    // OpenAI('oa:' 모델): 2026-12-22 요금표의 표준·짧은 문맥 값(긴 문맥은 입력 27만 2천 토큰부터라 여기서는 닿지 않음). 생각 토큰은 출력에 들어 있음.
    { id: 'oa:gpt-6.2-sol', name: 'GPT-6.2 Sol', price: P(2, 10, 0, 0.1) },
    { id: 'oa:gpt-6.3-astra', name: 'GPT-6.3 Astra', note: '가장 비쌈', price: P(8, 40, 0, 0.4) },
    { id: 'oa:gpt-6.1-terra', name: 'GPT-6.1 Terra', price: P(1, 5, 0, 0.05) },
    { id: 'oa:gpt-6-luna', name: 'GPT-6 Luna', note: '가장 쌈', price: P(0.1, 0.5, 0, 0.01) },
    { id: 'oa:gpt-6.2-astra', name: 'GPT-6.2 Astra', price: P(8, 40, 0, 0.4), old: true },
    { id: 'oa:gpt-6-astra', name: 'GPT-6 Astra', price: P(10, 50, 0, 1), old: true },
    { id: 'oa:gpt-6.1-sol', name: 'GPT-6.1 Sol', price: P(2, 10, 0, 0.1), old: true },
    { id: 'oa:gpt-6-sol', name: 'GPT-6 Sol', price: P(2, 10, 0, 0.2), old: true },
    { id: 'oa:gpt-5.6-sol', name: 'GPT-5.6 Sol', price: P(5, 30, 0, 0.5), old: true },
    { id: 'oa:gpt-5.6-terra', name: 'GPT-5.6 Terra', price: P(2, 12, 0, 0.2), old: true },
    { id: 'oa:gpt-5.6-luna', name: 'GPT-5.6 Luna', price: P(0.2, 1.2, 0, 0.02), old: true },
  ],
  // 역할별 모델: light 가벼운 일(낱말 뜻, 초벌), mid 중간 일(이름 확인), strong 무거운 일(뜻 다시 보기). main은 모델을 '자동'으로 두었을 때의 본 번역 모델. 재서 정한 것만 바꿉니다.
  roles: {
    claude: { light: 'claude-haiku-5-5', mid: 'claude-sonnet-5-5', strong: 'claude-opus-5-5' },
    gemini: { light: 'gemini-3.8-flash', mid: 'gemini-4-hydrogen', strong: 'gemini-4-neon' },
    openai: { light: 'oa:gpt-6-luna', mid: 'oa:gpt-6.2-sol', strong: 'oa:gpt-6.3-astra' },
  },
  main: { claude: 'claude-sonnet-5-6', gemini: 'gemini-4-neon', openai: 'oa:gpt-6.2-sol' },
};

export const COMPANIES = ['claude', 'gemini', 'openai'];
export const companyOf = (m) => (/^gemini-/.test(String(m || '')) ? 'gemini' : /^oa:/.test(String(m || '')) ? 'openai' : /^claude-/.test(String(m || '')) ? 'claude' : '');
const NAME_OK = { claude: /^claude-[a-z0-9.-]{2,60}$/, gemini: /^gemini-[a-z0-9.-]{2,60}$/, openai: /^oa:gpt-[a-z0-9.-]{1,60}$/ };
const OFF = new Set(['between_tools', 'disabled', 'low', 'none']), EFFORT = new Set(['low', 'medium', 'high', 'xhigh', 'max']), ROLES = ['light', 'mid', 'strong'];

let remote = null, live = new Map(), learned = new Set();
/** 확장이 켜질 때와 시험에서: 받은 표, 회사 목록에서 읽은 설정, 거절에서 배운 것을 모두 비웁니다. */
export function resetModels() { remote = null; live = new Map(); learned = new Set(); }
/** checkCatalog가 돌려준 표를 확장에 든 표 위에 얹습니다. null이면 걷어 냅니다. */
export function setCatalog(c) { remote = c || null; }
/** 회사의 모델 목록 API에서 읽은 것: [{ id, off, ends }]. */
export function setLive(list) { live = new Map((Array.isArray(list) ? list : []).filter(x => x?.id).map(x => [String(x.id), x])); }
/** 모델이 '끔'을 거절했을 때: 이 서비스 워커가 사는 동안 처음부터 강도 low로 보냅니다. */
export function learnOff(model) { learned.add(String(model)); }

const same = (id, m) => m === id || m.startsWith(`${id}-`);
// 이름이 가장 길게 맞는 줄(claude-sonnet-5와 claude-sonnet-5-5가 함께 맞을 때 뒤의 것). 받은 표가 먼저입니다.
const rowIn = (c, m) => (c?.models || []).filter(x => same(x.id, m)).sort((a, b) => b.id.length - a.id.length)[0] || null;
const rowOf = (m) => { const a = rowIn(remote, m), b = rowIn(CATALOG, m); return a && (!b || a.id.length >= b.id.length) ? a : b; };
// 'claude-sonnet-5' 다음에 새로 나온 'claude-sonnet-5-7'은 5의 날짜 판이 아니라 다른 모델입니다: 남은 꼬리가 짧은 숫자면 맞지 않은 것으로 봅니다.
const exact = (m) => { const r = rowOf(m); return r && !(/^claude-/.test(m) && /^-\d{1,2}(-|$)/.test(m.slice(r.id.length))) ? r : null; };
/** 표의 한 줄. 표에 없으면 null. */
export function catalogInfo(model) { return exact(String(model || '')); }

// 계열: 버전 숫자를 뺀 이름(claude-sonnet, gemini-neon, gpt-sol). 이름의 꼴이 다르면 ''.
function lineOf(model) {
  const m = String(model || '');
  let x = m.match(/^claude-(haiku|sonnet|opus|fable|mythos)-\d/); if (x) return `claude-${x[1]}`;
  x = m.match(/^gemini-\d+(?:\.\d+)?-([a-z]+(?:-lite)?)(?:-\d{8})?$/); if (x) return `gemini-${x[1]}`;
  x = m.match(/^oa:gpt-\d+(?:\.\d+)?-([a-z]+)(?:-\d{4}-\d{2}-\d{2})?$/); return x ? `gpt-${x[1]}` : '';
}
/** 요금 한 줄 { in, out, cw, cr, long?, guess? }. 표에 없으면 같은 계열의 가장 최근 모델 값(guess: true), 계열도 모르면 null. */
export function priceOf(model) {
  const r = catalogInfo(model); if (r?.price) return { ...r.price, ...(r.long ? { long: r.long } : {}) };
  const line = lineOf(model); if (!line) return null;
  const near = [...(remote?.models || []), ...CATALOG.models].find(x => x.price && lineOf(x.id) === line);
  return near ? { ...near.price, ...(near.long ? { long: near.long } : {}), guess: true } : null;
}

/** 목록 API의 capabilities에서 생각을 끄는 방법. 모르면 ''. */
export function capsOff(caps) {
  const t = caps?.thinking; if (!t) return '';
  if (t.supported === false) return 'none';
  const y = (k) => t.types?.[k]?.supported === true;
  return y('disabled') ? 'disabled' : y('between_tools') ? 'between_tools' : y('adaptive') ? 'low' : '';
}
/** '끔'을 청할 때 보낼 것. 거절에서 배운 것 > 표 > 회사의 목록 > 이름으로 어림(4.x 아래는 원래 꺼져 있고, 그 뒤는 끌 수 없다고 봄). */
export function offKind(model) {
  const m = String(model || '');
  if (learned.has(m)) return 'low';
  const r = catalogInfo(m); if (r?.off) return r.off;
  const l = live.get(m); if (OFF.has(l?.off)) return l.off;
  if (!/^claude-/.test(m)) return 'none';
  const v = m.match(/^claude-[a-z]+-(\d+)/) || m.match(/^claude-(\d+)/);
  return v && Number(v[1]) <= 4 ? 'none' : 'low';
}

/** 역할별 모델. 받은 표에 적힌 역할만 덮습니다. */
export const roleModels = (co) => ({ ...CATALOG.roles[co], ...(remote?.roles?.[co] || {}) });
/** 모델을 '자동'으로 두었을 때의 본 번역 모델. */
export const mainModel = (co) => remote?.main?.[co] || CATALOG.main[co];

const NOT_TEXT = /image|imagen|audio|tts|live|embed|vision|video|veo|music|lyria|realtime|transcri|whisper|speech|robotics|computer|codex|cyber|moderation|search|rosalind|healthcare|law|customtools|guard|omni|chat-latest|instruct/;
/** 번역에 쓸 수 있는 글 모델인가(회사 목록에는 그림·소리·임베딩 모델이 섞여 있음). */
export function pickable(model) {
  const m = String(model || '').toLowerCase(), co = companyOf(m);
  return !!co && NAME_OK[co].test(m) && !NOT_TEXT.test(m) && (co !== 'claude' || !!lineOf(m)) && (co !== 'openai' || !!lineOf(m)) && (co !== 'gemini' || /^gemini-\d/.test(m));
}
const priceNote = (p) => (p ? `$${p.in}/$${p.out}` : '');
/** 고르는 목록의 한 줄 이름: 이름과 덧붙이는 말, 요금(100만 토큰당 입력/출력). */
export function labelOf(id, name = '') {
  const r = catalogInfo(id), p = priceOf(id), n = r?.name || name || String(id).replace(/^oa:/, '');
  const notes = [p && !p.guess ? priceNote(p) : '', p?.guess ? '요금 확인 전' : p ? '' : '요금 모름', r?.note || ''].filter(Boolean);
  return `${n}${notes.length ? ` (${notes.join(', ')})` : ''}`;
}
/** 회사의 고르는 목록: 표의 모델(old 빼고)에 회사 목록 API가 알려 준 모델을 더합니다. seen: [{ id, name }]. */
export function pickList(co, seen = []) {
  const all = [...(remote?.models || []), ...CATALOG.models].filter(x => companyOf(x.id) === co && !x.old), out = new Map();
  const has = (id) => seen.some(s => same(id, s.id));
  for (const x of all) if (!out.has(x.id) && (!seen.length || has(x.id))) out.set(x.id, { id: x.id, name: labelOf(x.id) });
  for (const s of seen) if (pickable(s.id) && ![...out.keys()].some(id => id === s.id || (same(id, s.id) && catalogInfo(s.id)?.id === id))) out.set(s.id, { id: s.id, name: labelOf(s.id, s.name) });
  return [...out.values()];
}

const num = (x, lo = 0, hi = 500) => typeof x === 'number' && Number.isFinite(x) && x >= lo && x <= hi;
const okPrice = (p) => !!p && num(p.in, 0.01) && num(p.out, 0.01) && (p.cw === undefined || num(p.cw)) && (p.cr === undefined || num(p.cr));
const cleanPrice = (p) => ({ in: p.in, out: p.out, cw: p.cw ?? 0, cr: p.cr ?? p.in });
const far = (a, b) => a > b * 3 || a < b / 3;
/**
 * 받은 표를 검사합니다. 돌려줌: { catalog: 쓸 수 있는 줄만 든 표 또는 null, errors: [버린 까닭] }.
 * 요청 주소, 키, 지시문에 닿는 칸은 아예 없습니다. 모르는 칸은 버립니다.
 */
export function checkCatalog(raw) {
  const errors = [], none = (why) => ({ catalog: null, errors: [why] });
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.models)) return none('모델 정보표의 모양이 틀립니다.');
  if (raw.format !== 1) return none('모델 정보표의 형식이 이 판에서 읽을 수 없는 것입니다.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(raw.date)) || String(raw.date) < CATALOG.date) return none('받은 모델 정보표가 확장에 든 표보다 오래됐습니다.');
  const models = [];
  for (const x of raw.models.slice(0, 200)) {
    const id = String(x?.id || ''), co = companyOf(id), drop = (why) => errors.push(`${id.slice(0, 60) || '(이름 없음)'}: ${why}`);
    if (!co || !NAME_OK[co].test(id)) { drop('모델 이름의 꼴이 틀립니다.'); continue; }
    if (!okPrice(x.price) || (x.long && !(num(x.long.over, 1000, 1e8) && okPrice(x.long)))) { drop('요금이 없거나 범위를 벗어났습니다.'); continue; }
    if (x.off !== undefined && !OFF.has(x.off)) { drop('생각 끄는 방법을 알 수 없습니다.'); continue; }
    if (x.effort !== undefined && !EFFORT.has(x.effort)) { drop('생각 강도를 알 수 없습니다.'); continue; }
    const mine = CATALOG.models.find(b => b.id === id);
    if (mine && (far(x.price.in, mine.price.in) || far(x.price.out, mine.price.out))) { drop('요금이 확장에 든 표와 3배 넘게 다릅니다.'); continue; }
    models.push({ id, name: String(x.name || id).slice(0, 60), price: cleanPrice(x.price), ...(x.long ? { long: { over: x.long.over, ...cleanPrice(x.long) } } : {}), ...(x.off ? { off: x.off } : {}), ...(x.effort ? { effort: x.effort } : {}), ...(x.note ? { note: String(x.note).slice(0, 60) } : {}), ...(x.old === true ? { old: true } : {}), ...(/^\d{4}-\d{2}-\d{2}$/.test(String(x.ends || '')) ? { ends: x.ends } : {}) });
  }
  const known = (id) => models.some(m => m.id === id) || CATALOG.models.some(m => m.id === id), roles = {}, main = {};
  const pick = (co, id, what) => { if (companyOf(id) === co && known(id)) return true; errors.push(`${what}: ${String(id).slice(0, 60)} 모델은 표에 없거나 다른 회사의 것입니다.`); return false; };
  for (const co of COMPANIES) {
    if (raw.roles?.[co]) { roles[co] = {}; for (const [k, v] of Object.entries(raw.roles[co])) { if (!ROLES.includes(k)) { errors.push(`모르는 역할: ${String(k).slice(0, 20)}.`); continue; } if (pick(co, v, `역할 ${k}`)) roles[co][k] = v; } }
    if (raw.main?.[co] && pick(co, raw.main[co], '추천 모델')) main[co] = raw.main[co];
  }
  return { catalog: { format: 1, date: raw.date, models, roles, main }, errors };
}
