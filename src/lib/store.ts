/**
 * İlerleme kaydı: yalnızca bu tarayıcıda (localStorage) tutulur, hiçbir sunucuya gitmez.
 * Aynı bilgisayarı kullananlar için ayrı isimli profiller vardır.
 */
export interface QStat { ok: boolean; tries: number; at: number; firstOk: boolean }
export interface Wrong { n: number; streak: number; at: number; given: string; from: string; /** Öğrencinin kendi seçtiği hata nedeni */ tag?: string }
export interface TestResult { id: string; title: string; at: number; right: number; total: number; secs: number; wrong: string[]; /** 100 üzerinden puan (final denemesi) */ score?: number }
export interface Draft { qids: string[]; answers: Record<string, string>; started: number; /** Başlarken seçilen süre (dakika) */ min?: number }
/** Her soruya verilen ilk cevap, zamanıyla. Öğrenme durumu ve aralıklı tekrar buradan hesaplanır. `h`: cevaptan önce ipucu açıldı, `b`: boş bırakıldı ve yanlış listesine girmedi */
export interface Entry { q: string; ok: boolean; at: number; f: string; h?: boolean; b?: boolean }
export interface FinalState {
  /** Sınav saati "HH:MM"; açıklanana kadar boş */
  time?: string;
  /** Günlük çalışma süresi (dakika) */
  minutes: number;
  /** Seviye testinin bitirildiği an */
  placed?: number;
  /** Öğrencinin kendi tahmini: 1 zorlanıyorum · 2 emin değilim · 3 biliyorum */
  conf: Record<string, { v: number; at: number }>;
  /** Formül hatırlama sonuçları */
  formul: Record<string, { ok: boolean; at: number }>;
  mock: { n: number; min: number };
}
export interface State {
  v: 1;
  learned: Record<string, number>;
  q: Record<string, QStat>;
  wrong: Record<string, Wrong>;
  tests: TestResult[];
  notes: Record<string, string>;
  draft: Record<string, Draft>;
  log: Entry[];
  final: FinalState;
  last?: { topic: string; at: number };
}
export interface Profiles { active: string; list: { id: string; name: string }[] }

const PKEY = 'mat123:profiles';
const skey = (id: string) => `mat123:p:${id}`;
const EVENT = 'mat123:change';
/** Yanlış listesinden çıkmak için tekrar sayfasında art arda gereken doğru sayısı */
export const CLEAR_STREAK = 2;

/** 2025-26 finali 120 dakika ve 16 soruydu; resmî bilgi gelene kadar varsayılan budur, sayfadan değiştirilir. */
export const emptyFinal = (): FinalState => ({ minutes: 90, conf: {}, formul: {}, mock: { n: 16, min: 120 } });
export const empty = (): State => ({ v: 1, learned: {}, q: {}, wrong: {}, tests: [], notes: {}, draft: {}, log: [], final: emptyFinal() });
const LOG_MAX = 3000;

let memory: Record<string, string> | null = null;
function ls(): { get(k: string): string | null; set(k: string, v: string): void; del(k: string): void } {
  try {
    const t = '__mat123';
    localStorage.setItem(t, '1'); localStorage.removeItem(t);
    return { get: (k) => localStorage.getItem(k), set: (k, v) => localStorage.setItem(k, v), del: (k) => localStorage.removeItem(k) };
  } catch {
    memory ??= {};
    const m = memory;
    return { get: (k) => m[k] ?? null, set: (k, v) => { m[k] = v; }, del: (k) => { delete m[k]; } };
  }
}
/** Tarayıcı kaydı kapalıysa (ör. gizli mod kısıtı) sayfa yenilenince ilerleme kaybolur; arayüz bunu söyler. */
export const isPersistent = () => { ls(); return memory === null; };

const rec = (x: unknown): Record<string, unknown> => (x && typeof x === 'object' && !Array.isArray(x) ? (x as Record<string, unknown>) : {});
const int = (x: unknown, d = 0) => (typeof x === 'number' && Number.isFinite(x) ? x : d);
const str = (x: unknown, max = 200) => (typeof x === 'string' ? x.slice(0, max) : '');
const mapRec = <T>(x: unknown, f: (v: unknown) => T | undefined): Record<string, T> => {
  const out: Record<string, T> = {};
  for (const [k, v] of Object.entries(rec(x)).slice(0, 5000)) {
    if (!/^[\w-]{1,80}$/.test(k) || k === '__proto__') continue;
    const r = f(v);
    if (r !== undefined) out[k] = r;
  }
  return out;
};
const strs = (x: unknown) => (Array.isArray(x) ? x.filter((y): y is string => typeof y === 'string' && y.length < 100).slice(0, 500) : []);

const clamp = (x: unknown, a: number, b: number, d: number) => Math.min(b, Math.max(a, Math.round(int(x, d))));
export const isTime = (x: unknown): x is string => typeof x === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(x);
/** Final verisi olmayan eski yedeklerde varsayılanlar gelir. */
function sanitizeFinal(x: unknown): FinalState {
  const o = rec(x), m = rec(o.mock), d = emptyFinal();
  return {
    ...(isTime(o.time) ? { time: o.time } : {}),
    minutes: clamp(o.minutes, 20, 480, d.minutes),
    ...(int(o.placed) > 0 ? { placed: int(o.placed) } : {}),
    conf: mapRec(o.conf, (v) => { const c = rec(v); return { v: clamp(c.v, 1, 3, 2), at: int(c.at) }; }),
    formul: mapRec(o.formul, (v) => { const c = rec(v); return { ok: c.ok === true, at: int(c.at) }; }),
    mock: { n: clamp(m.n, 4, 40, d.mock.n), min: clamp(m.min, 10, 300, d.mock.min) },
  };
}

/** Bozuk veya yabancı veriyi güvenli bir State'e çevirir (yedek yükleme de buradan geçer). */
export function sanitize(input: unknown): State {
  const s = rec(input);
  const last = rec(s.last);
  return {
    v: 1,
    learned: mapRec(s.learned, (v) => (typeof v === 'number' ? v : undefined)),
    q: mapRec(s.q, (v) => { const o = rec(v); return { ok: o.ok === true, tries: int(o.tries, 1), at: int(o.at), firstOk: o.firstOk === true }; }),
    wrong: mapRec(s.wrong, (v) => { const o = rec(v); return { n: int(o.n, 1), streak: int(o.streak), at: int(o.at), given: str(o.given), from: str(o.from), ...(str(o.tag, 20) ? { tag: str(o.tag, 20) } : {}) }; }),
    tests: (Array.isArray(s.tests) ? s.tests : []).slice(-300).map((t) => {
      const o = rec(t);
      return { id: str(o.id, 80), title: str(o.title), at: int(o.at), right: int(o.right), total: int(o.total), secs: int(o.secs), wrong: strs(o.wrong), ...(typeof o.score === 'number' ? { score: clamp(o.score, 0, 100, 0) } : {}) };
    }).filter((t) => t.id && t.total > 0),
    notes: mapRec(s.notes, (v) => (typeof v === 'string' && v.trim() ? v.slice(0, 50000) : undefined)),
    draft: mapRec(s.draft, (v) => {
      const o = rec(v), qids = strs(o.qids);
      return qids.length ? { qids, answers: mapRec(o.answers, (a) => (typeof a === 'string' ? a.slice(0, 200) : undefined)), started: int(o.started), ...(typeof o.min === 'number' ? { min: clamp(o.min, 1, 600, 120) } : {}) } : undefined;
    }),
    log: (Array.isArray(s.log) ? s.log : []).slice(-LOG_MAX).map((e) => {
      const o = rec(e);
      return { q: str(o.q, 80), ok: o.ok === true, at: int(o.at), f: str(o.f), ...(o.h === true ? { h: true } : {}), ...(o.b === true ? { b: true } : {}) };
    }).filter((e) => /^[\w-]+$/.test(e.q) && e.at > 0),
    final: sanitizeFinal(s.final),
    ...(typeof last.topic === 'string' ? { last: { topic: str(last.topic, 80), at: int(last.at) } } : {}),
  };
}

const parse = (s: string | null): unknown => { try { return s ? JSON.parse(s) : null; } catch { return null; } };

export function profiles(): Profiles {
  const o = rec(parse(ls().get(PKEY)));
  const list = (Array.isArray(o.list) ? o.list : []).map((p) => ({ id: str(rec(p).id, 40), name: str(rec(p).name, 40) })).filter((p) => /^[\w-]+$/.test(p.id) && p.name);
  if (!list.length) list.push({ id: 'ben', name: 'Ben' });
  const active = list.some((p) => p.id === o.active) ? String(o.active) : list[0].id;
  return { active, list };
}

const announce = () => { if (typeof window !== 'undefined') window.dispatchEvent(new Event(EVENT)); };
const saveProfiles = (p: Profiles) => { ls().set(PKEY, JSON.stringify(p)); announce(); };

export const load = (): State => sanitize(parse(ls().get(skey(profiles().active))));
/** Kayıttan önce daima en güncel hali okur; iki sekme açıkken veri ezilmez. */
export function update(f: (s: State) => void): State {
  const s = load();
  f(s);
  ls().set(skey(profiles().active), JSON.stringify(s));
  announce();
  return s;
}

export function addProfile(name: string) {
  const n = name.trim().slice(0, 40);
  if (!n) return;
  const p = profiles();
  const id = `p${Date.now().toString(36)}`;
  saveProfiles({ active: id, list: [...p.list, { id, name: n }] });
}
export const switchProfile = (id: string) => { const p = profiles(); if (p.list.some((x) => x.id === id)) saveProfiles({ ...p, active: id }); };
export const renameProfile = (id: string, name: string) => {
  const p = profiles(), n = name.trim().slice(0, 40);
  if (n) saveProfiles({ ...p, list: p.list.map((x) => (x.id === id ? { ...x, name: n } : x)) });
};
export function removeProfile(id: string) {
  const p = profiles();
  if (p.list.length < 2) return;
  const list = p.list.filter((x) => x.id !== id);
  ls().del(skey(id));
  saveProfiles({ active: p.active === id ? list[0].id : p.active, list });
}
export const resetState = () => { ls().set(skey(profiles().active), JSON.stringify(empty())); announce(); };

export interface AnswerOpt { /** cevaptan önce ipucu açıldı */ help?: boolean; /** yanlış listesine ekleme (seviye testinde boş bırakılanlar) */ skipWrong?: boolean }
/** Bir soruya verilen ilk cevabı kaydeder. `from`: nereden çözüldüğü; "tekrar" ise yanlış listesindeki seri ilerler. */
export function recordAnswer(qid: string, ok: boolean, given: string, from: string, now = Date.now(), opt: AnswerOpt = {}) {
  return update((s) => {
    const old = s.q[qid];
    s.q[qid] = { ok, tries: (old?.tries ?? 0) + 1, at: now, firstOk: old ? old.firstOk : ok };
    s.log.push({ q: qid, ok, at: now, f: from, ...(opt.help ? { h: true } : {}), ...(opt.skipWrong && !ok ? { b: true } : {}) });
    if (s.log.length > LOG_MAX) s.log = s.log.slice(-LOG_MAX);
    const w = s.wrong[qid];
    if (!ok) { if (!opt.skipWrong) s.wrong[qid] = { n: (w?.n ?? 0) + 1, streak: 0, at: now, given, from: w?.from || from, ...(w?.tag ? { tag: w.tag } : {}) }; }
    else if (w && from === 'tekrar') {
      if (w.streak + 1 >= CLEAR_STREAK) delete s.wrong[qid];
      else s.wrong[qid] = { ...w, streak: w.streak + 1, at: now };
    }
  });
}

export function exportJson(): string {
  const p = profiles();
  return JSON.stringify({ app: 'mat123', version: 1, exported: new Date().toISOString(), profile: p.list.find((x) => x.id === p.active)!.name, state: load() }, null, 2);
}
/** Yedeği geçerli profilin üzerine yazar. Tanınmayan dosyada hata verir. */
export function importJson(text: string): State {
  const o = rec(parse(text));
  if (o.app !== 'mat123' || !o.state) throw new Error('Bu dosya bir MAT123 yedeği değil.');
  const s = sanitize(o.state);
  ls().set(skey(profiles().active), JSON.stringify(s));
  announce();
  return s;
}

export function subscribe(f: () => void): () => void {
  const onStorage = (e: StorageEvent) => { if (!e.key || e.key.startsWith('mat123:')) f(); };
  window.addEventListener(EVENT, f);
  window.addEventListener('storage', onStorage);
  return () => { window.removeEventListener(EVENT, f); window.removeEventListener('storage', onStorage); };
}
