import type { Question } from './types';
import { hash, rng, shuffle } from './rastgele';
import { url } from './url';

export { hash, rng, shuffle };
/** Seçenek sırası soruya göre karışık ama hep aynıdır. */
export const optionOrder = (q: Question) => shuffle((q.opts ?? []).map((_, i) => i), rng(hash(q.id)));

let cache: Promise<Question[]> | null = null;
/** Bütün soru havuzu; yalnız gerektiren sayfalarda indirilir. */
export const fetchQuestions = () => (cache ??= fetch(url('/data/questions.json')).then((r) => {
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json() as Promise<Question[]>;
}).catch((e) => { cache = null; throw e; }));

export type Scope = 'vize' | 'final' | 'hepsi';
const UNITS: Record<Scope, number[]> = { vize: [1, 2, 3], final: [1, 2, 3, 4, 5, 6], hepsi: [1, 2, 3, 4, 5, 6, 7] };
/** Üniteleri ve zorlukları dengeli dağıtarak karışık deneme seçer; aynı konudan üst üste soru azdır. */
export function pickMixed(pool: Question[], scope: Scope, n: number, r = Math.random): Question[] {
  const units = UNITS[scope];
  const used = new Set<string>(), topics: Record<string, number> = {};
  const by = new Map(units.map((u) => [u, shuffle(pool.filter((q) => q.unit === u && q.set !== 'sinav'), r)]));
  // Finalde ağırlık vizeden sonraki ünitelerde
  const turns = scope === 'final' ? [4, 5, 6, 5, 6, 3, 4, 5, 6, 2, 4, 5, 6, 1] : units;
  const out: Question[] = [];
  for (let i = 0; out.length < n && i < n * 20; i++) {
    const list = by.get(turns[i % turns.length])!;
    const want = [1, 2, 2, 3][out.length % 4];
    const free = list.filter((q) => !used.has(q.id));
    if (!free.length) continue;
    const min = Math.min(...free.map((q) => topics[q.topic] ?? 0));
    const c = free.filter((q) => (topics[q.topic] ?? 0) === min);
    const q = c.find((x) => x.level === want) ?? c[0];
    used.add(q.id); topics[q.topic] = min + 1; out.push(q);
  }
  return out.sort((a, b) => a.level - b.level);
}
