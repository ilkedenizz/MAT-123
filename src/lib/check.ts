import { compile, evaluate, hasVar, parse } from './math';
import type { Question } from './types';

const DNE = /^(yok|yoktur|mevcut\s*değil|dne|does not exist|limit yok|tanımsız|ıraksak|iraksak)$/i;
const INF = /^([+-]?)\s*(inf|infty|infinity|sonsuz|∞|oo)$/i;

export type Value = number | 'dne';

export function readValue(raw: string): Value {
  const s = raw.trim().replace(/[−–]/g, '-').replace(/^[a-zA-Z]\s*=\s*/, '');
  if (DNE.test(s)) return 'dne';
  const m = INF.exec(s);
  if (m) return m[1] === '-' ? -Infinity : Infinity;
  const n = parse(s);
  if (hasVar(n)) throw new Error('Bu soruda sayısal bir cevap bekleniyor.');
  const v = evaluate(n, {});
  if (Number.isNaN(v)) throw new Error('Bu ifade tanımlı bir sayı vermiyor.');
  return v;
}

export function sameValue(a: Value, b: Value): boolean {
  if (typeof a === 'string' || typeof b === 'string') return a === b;
  if (!Number.isFinite(a) || !Number.isFinite(b)) return a === b;
  // Ondalık girenler için üç anlamlı basamak civarında tolerans
  return Math.abs(a - b) <= Math.max(1e-9, 6e-4 * Math.max(Math.abs(b), 0.1));
}

const SAMPLES = [-7.3, -4.17, -2.61, -1.83, -1.27, -0.82, -0.43, -0.19, 0.13, 0.37, 0.71, 0.93, 1.19, 1.61, 2.23, 2.87, 3.71, 5.3, 8.9];
const stripC = (s: string) => s.replace(/\s*\+\s*[cC]\s*$/, '');

/** “f'(x) =”, “y =” gibi önekleri ve sondaki + C'yi atar */
export const clean = (s: string) => stripC(s.trim().replace(/^(y'?|f'?\s*\(\s*[a-z]\s*\)|[FLgh]\s*\(\s*[a-z]\s*\)|dy\/dx)\s*=\s*/i, ''));

/** İki ifadeyi çok sayıda noktada karşılaştırır; `upToConst` ise farkın sabit olması yeterlidir (belirsiz integral). */
export function sameExpr(user: string, ans: string, v = 'x', upToConst = false): boolean {
  const f = compile(clean(user), v), g = compile(clean(ans), v);
  const diffs: { d: number; scale: number; x: number }[] = [];
  for (const x of SAMPLES) {
    const a = f(x), b = g(x);
    if (!Number.isFinite(a) || !Number.isFinite(b)) continue;
    diffs.push({ d: a - b, scale: Math.max(1, Math.abs(a), Math.abs(b)), x });
  }
  if (diffs.length < 4) return false;
  if (!upToConst) return diffs.every(({ d, scale }) => Math.abs(d) <= 1e-7 * scale);
  // ln|·| parçalarının ayrı aralıklarda farklı sabitleri olabilir: türevleri de karşılaştır
  const h = 1e-4;
  return diffs.every(({ x }) => {
    const da = (f(x + h) - f(x - h)) / (2 * h), db = (g(x + h) - g(x - h)) / (2 * h);
    if (!Number.isFinite(da) || !Number.isFinite(db)) return true;
    return Math.abs(da - db) <= 1e-4 * Math.max(1, Math.abs(db));
  });
}

export interface Verdict { ok: boolean; why?: string; invalid?: string }

/** Kullanıcının cevabını değerlendirir. `given`: çoktan seçmelide seçenek indeksi (metin olarak). */
export function grade(q: Question, given: string): Verdict {
  if (!given.trim()) return { ok: false, invalid: 'Önce bir cevap gir.' };
  if (q.type === 'mc') {
    const o = q.opts![Number(given)];
    return { ok: !!o?.ok, why: o?.why };
  }
  try {
    const eq = q.type === 'num'
      ? (a: string) => sameValue(readValue(given), readValue(a))
      : (a: string) => sameExpr(given, a, q.v ?? 'x', q.type === 'int');
    if (q.type === 'num') readValue(given); else compile(clean(given), q.v ?? 'x')(0.37);
    if (eq(q.ans!)) return { ok: true };
    return { ok: false, why: q.bad?.find((b) => eq(b.val))?.why };
  } catch (e) {
    return { ok: false, invalid: (e as Error).message };
  }
}
