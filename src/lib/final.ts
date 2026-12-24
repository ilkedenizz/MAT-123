/** Final hazırlığının karar mantığı. Hepsi saf işlevdir: aynı kayıt ve tarih, aynı sonucu verir. */
import { EXAM, FINAL_TOPICS } from '../data/final';
import { grade } from './check';
import { rng, shuffle } from './rastgele';
import { CLEAR_STREAK, type Entry, type State } from './store';
import { addDays, dayDiff, dayOf, instant } from './takvim';
import type { Question } from './types';
import { GENERATORS } from './uretici';

const SCOPE = new Set(FINAL_TOPICS);
const order = new Map(FINAL_TOPICS.map((t, i) => [t, i]));

// ---------- Üretilen sorular ----------
/** Kimlik üretim tohumunu taşır: "g-<konu>-<tohum>". Aynı soru kayıttan yeniden kurulabilir. */
const GEN = /^g-([a-z-]+)-([0-9a-z]{1,7})$/;
const ASK: Record<string, string> = { 'monotonluk-ve-birinci-turev-testi': ' Yerel maksimum **değerini** yaz.' };
export function generated(id: string): Question | undefined {
  const m = GEN.exec(id);
  if (!m || !SCOPE.has(m[1]) || !(m[1] in GENERATORS)) return undefined;
  const topic = m[1], x = GENERATORS[topic](rng(parseInt(m[2], 36)));
  const type = x.chk.k === 'ilkel' ? 'int' : topic === 'asimptotlar' || topic === 'temel-teorem' ? 'expr' : 'num';
  const text = `${x.text.includes('?') ? '' : '**Bul:** '}${x.text}${ASK[topic] ?? ''}`;
  const q: Question = {
    id, type, level: 2, text, ans: x.ans, topic, unit: 0, set: 'alistirma',
    hint: `**${x.steps[0].t}.** ${x.steps[0].b}`, sol: x.steps.map((s) => `**${s.t}.** ${s.b}`),
  };
  // Bazı sayılarda "tipik yanlış" doğru cevapla çakışır; onlar atılır
  q.bad = (x.bad ?? []).filter(([val]) => { const g = grade(q, val); return !g.ok && !g.invalid; }).map(([val, why]) => ({ val, why }));
  return q;
}
export const newGenerated = (topic: string, r: () => number = Math.random) => generated(`g-${topic}-${Math.floor(r() * 2 ** 31).toString(36)}`)!;

export type Bank = Map<string, Question>;
export const resolve = (id: string, bank: Bank) => bank.get(id) ?? generated(id);
/** Yalnız resmî kapsamdaki sorular. Geçmiş sınav soruları denemeye saklanır. */
export const finalPool = (all: Iterable<Question>) => [...all].filter((q) => SCOPE.has(q.topic) && q.set !== 'sinav');
/** Soru havuzunu indirmeden kimlikten konu bulmak için: yalnız kimliğinden anlaşılmayanlar `extra`dadır. */
export function topicOf(id: string, extra: Record<string, string>): string | undefined {
  const t = extra[id] ?? GEN.exec(id)?.[1] ?? /^([a-z-]+)-[ak]\d+$/.exec(id)?.[1];
  return t && SCOPE.has(t) ? t : undefined;
}

// ---------- Öğrenme durumu ----------
export type Level = 0 | 1 | 2 | 3 | 4;
export const LEVEL_NAME = ['Başlanmadı', 'Eksik', 'Gelişiyor', 'İyi', 'Pekişti'];
export interface TopicStat { level: Level; n: number; right: number; score: number; days: number; last?: number; /** sonraki tekrar günü */ due?: string; box: number }
/** Bu kaynaklardaki cevaplar seviyeyi ölçer ama tek başına tekrar takvimini başlatmaz. */
const MEASURE = new Set(['final-seviye', 'final-deneme', 'final-karisik']);
const GAPS = [1, 2, 4, 6, 8];

/** Konu başına kanıtlar. Aynı sorunun aynı günkü ilk cevabı sayılır: çözüme baktıktan sonra doğru yazmak bilgi göstermez. */
export function evidence(s: State, extra: Record<string, string>, before = Infinity): Map<string, Entry[]> {
  const logged = new Set(s.log.map((e) => e.q));
  // Bu özellikten önce çözülen sorular
  const old: Entry[] = Object.entries(s.q).filter(([q]) => !logged.has(q)).map(([q, x]) => ({ q, ok: x.firstOk, at: x.at, f: 'eski' }));
  const out = new Map<string, Entry[]>(), seen = new Set<string>();
  for (const e of [...old, ...s.log].sort((a, b) => a.at - b.at)) {
    const t = topicOf(e.q, extra), k = `${e.q} ${dayOf(e.at)}`;
    if (!t || e.at >= before || seen.has(k)) continue;
    seen.add(k); out.set(t, [...(out.get(t) ?? []), e]);
  }
  return out;
}

export function topicStat(topic: string, es: Entry[] = []): TopicStat {
  if (!es.length) return { level: 0, n: 0, right: 0, score: 0, days: 0, box: 0 };
  // Yakın cevaplar daha ağır; ipucuyla bulunan yarım sayılır; az kanıtta puan ihtiyatlıdır
  let w = 1, sum = 1, got = 0.4;
  for (const e of [...es].reverse().slice(0, 12)) { got += w * (e.ok ? (e.h ? 0.5 : 1) : 0); sum += w; w *= 0.9; }
  const score = got / sum, n = es.length, clean = es.filter((e) => e.ok && !e.h);
  const days = new Set(clean.map((e) => dayOf(e.at))).size;
  const level: Level = score < 0.45 ? 1 : n >= 6 && score >= 0.8 && days >= 2 ? 4 : n >= 4 && score >= 0.7 ? 3 : 2;

  // Aralıklı tekrar: başarılı gün aralığı uzatır, başarısız gün başa döndürür
  let due: string | undefined, box = 0;
  const byDay = new Map<string, Entry[]>();
  for (const e of es) { const d = dayOf(e.at); byDay.set(d, [...(byDay.get(d) ?? []), e]); }
  for (const [d, g] of byDay) {
    if (due === undefined && g.every((e) => MEASURE.has(e.f))) continue;
    if (g.filter((e) => e.ok).length / g.length < 0.6) { box = 0; due = addDays(d, GAPS[0]); }
    else if (due === undefined || d >= due) { box = Math.min(box + 1, 4); due = addDays(d, GAPS[box]); }
  }
  return { level, n, right: es.filter((e) => e.ok).length, score, days, last: es[es.length - 1].at, box, due: due && capDue(due, dayOf(es[es.length - 1].at), topic) };
}
/** Sınavdan önce en az bir tekrar kalsın; hepsi aynı güne yığılmasın diye son üç güne dağıtılır. */
export function capDue(due: string, from: string, topic: string): string {
  const cap = addDays(EXAM.day, -1 - ((order.get(topic) ?? 0) % 3));
  return due > cap && cap > from ? cap : due;
}
export const allStats = (s: State, extra: Record<string, string>, before = Infinity) => {
  const ev = evidence(s, extra, before);
  return new Map(FINAL_TOPICS.map((t) => [t, topicStat(t, ev.get(t))]));
};
/** Tamamlandı: en az dört soru ve ağırlıklı başarı. Sayfayı açmak yetmez. */
export const isDone = (x: TopicStat) => x.level >= 3;

/** Yanlış yapılan soru ertesi gün, bir kez doğru yapılınca üç gün sonra yeniden sorulur. */
export const wrongDue = (w: { at: number; streak: number }) => addDays(dayOf(w.at), w.streak ? 3 : 1);
export const finalWrongs = (s: State, extra: Record<string, string>) => Object.entries(s.wrong).filter(([id]) => topicOf(id, extra))
  .map(([id, w]) => ({ id, w, topic: topicOf(id, extra)!, due: wrongDue(w) })).sort((a, b) => a.due.localeCompare(b.due) || b.w.n - a.w.n);

// ---------- Çalışma planı ----------
export type TaskKind = 'seviye' | 'tekrar' | 'konu' | 'karisik' | 'deneme' | 'formul';
export interface Task { kind: TaskKind; topic?: string; /** dakika */ min: number; /** kaç soru */ target: number; /** konunun ikinci oturumu */ again?: boolean }
export interface PlanDay { day: string; left: number; phase: 'ogren' | 'pekistir' | 'son'; tasks: Task[] }
export interface PlanInput { today: string; stats: Map<string, TopicStat>; wrongDays: string[]; minutes: number; placed: boolean; mock: { n: number; min: number } }
export interface Plan { days: PlanDay[]; /** Süreye sığmayan konular */ unfit: string[] }

const REVIEW_MAX = 10, Q_MIN = 2.5;
/** Tekrar oturumundaki soru sayısı; pickReview aynı sayıyı üretir. Az konu varsa her birinden iki soru. */
export const reviewCount = (wrong: number, topics: number) => Math.min(REVIEW_MAX, Math.max(wrong + topics, Math.min(4, wrong + 2 * topics)));
/** Seviyeye göre konu oturumları (dakika): zayıf konuya daha uzun ilk oturum ve ikinci bir oturum */
const BLOCKS: Record<Level, number[]> = { 0: [40, 15], 1: [45, 25], 2: [25], 3: [], 4: [] };

export function buildPlan({ today, stats, wrongDays, minutes, placed, mock }: PlanInput): Plan {
  const total = dayDiff(today, EXAM.day), days: PlanDay[] = [];
  const lv = (t: string) => stats.get(t)?.level ?? 0;
  // Zayıf → hiç bakılmamış → gelişen; her grup kendi içinde resmî sırada (sonraki konu öncekine dayanır)
  const rank = [1, 0, 2, 3, 3];
  const first = FINAL_TOPICS.filter((t) => BLOCKS[lv(t)].length).sort((a, b) => rank[lv(a)] - rank[lv(b)] || order.get(a)! - order.get(b)!);
  const second: { t: string; from: string; min: number }[] = [];
  const due = new Map<string, { day: string; box: number }>();
  for (const [t, x] of stats) if (x.due) due.set(t, { day: x.due, box: x.box });
  let wrongs = [...wrongDays].sort(), lastMock = Infinity, needPlacement = !placed && [...stats.values()].filter((x) => x.n).length < 14;

  for (let left = total; left >= 1; left--) {
    const day = addDays(today, total - left), tasks: Task[] = [];
    const phase = left === 1 ? 'son' : left <= 4 ? 'pekistir' : 'ogren';
    let rest = phase === 'son' ? Math.min(minutes, 60) : minutes;
    const add = (t: Task) => { tasks.push(t); rest -= t.min; };
    const study = (t: string, min: number, again = false) => {
      add({ kind: 'konu', topic: t, min, target: again ? 3 : 4, ...(again ? { again } : {}) });
      due.set(t, { day: capDue(addDays(day, 2), day, t), box: 1 });
    };

    if (needPlacement) { add({ kind: 'seviye', min: Math.min(40, minutes), target: FINAL_TOPICS.length }); needPlacement = false; }

    // 1. Günü gelen tekrarlar her şeyden önce
    const dueT = [...due].filter(([, d]) => d.day <= day).map(([t]) => t).sort((a, b) => lv(a) - lv(b));
    const dueW = wrongs.filter((d) => d <= day).length;
    // Öğrenme günlerinde tekrar, sürenin üçte birini geçmez; kalanlar ertesi güne sarkar
    const n = Math.min(reviewCount(dueW, dueT.length), Math.max(4, Math.floor((phase === 'ogren' ? minutes * 0.33 : rest) / Q_MIN)), Math.max(0, Math.floor(rest / Q_MIN)));
    if ((dueT.length || dueW) && n > 0) {
      const w = Math.min(dueW, dueT.length ? Math.max(Math.ceil(n / 2), n - dueT.length) : n);
      add({ kind: 'tekrar', min: Math.ceil((n * Q_MIN) / 5) * 5, target: n });
      wrongs = wrongs.slice(w);
      for (const t of dueT.slice(0, Math.max(n - w, 0))) { const box = Math.min(due.get(t)!.box + 1, 4); due.set(t, { box, day: capDue(addDays(day, GAPS[box]), day, t) }); }
    }

    if (phase === 'son') {
      add({ kind: 'formul', min: 15, target: 8 });
      if (rest >= 10) add({ kind: 'karisik', min: 15, target: 5 });
    } else {
      // 2. Deneme: sınavdan 3 gün önce; konular erken bittiyse 5–6 gün önce bir tane daha
      const early = left >= 5 && left <= 6 && !first.length && lastMock - left >= 2;
      if (left === 3 || early) {
        const min = Math.min(mock.min, Math.max(20, rest - 10));
        add({ kind: 'deneme', min, target: Math.max(4, Math.round((mock.n * min) / mock.min)) });
        lastMock = left;
      } else {
        // 3. Konu oturumları. Öğrenme günlerinde, konular yetişsin diye gerekirse günde iki (110+ dakikada üç); son günlerde bir (çok geç başlandıysa iki).
        const k = phase === 'ogren' ? Math.min(minutes >= 110 ? 3 : 2, Math.ceil(first.length / (left - 4))) : Math.min(first.length > 9 ? 2 : 1, first.length);
        const want = first.slice(0, k).map((t) => BLOCKS[lv(t)][0]), sum = want.reduce((x, y) => x + y, 0), avail = rest;
        for (const a of want) {
          // Süre yetmiyorsa oturumlar aynı oranda kısalır; 20 dakikanın altına inmez
          const min = Math.min(a, Math.floor((avail * a) / sum / 5) * 5);
          if (min < 20 || min > rest) break;
          const t = first.shift()!, b = BLOCKS[lv(t)][1];
          study(t, min); if (b) second.push({ t, from: addDays(day, 2), min: b });
        }
        // Zayıf konuların ikinci oturumu
        for (let i = 0, c = 0; i < second.length && rest >= 15 && !(phase === 'pekistir' && c >= 2);) {
          const x = second[i];
          if (x.from > day || x.min > rest) { i++; continue; }
          study(x.t, x.min, true); second.splice(i, 1); c++;
        }
      }
      // 4. Kalan süre: karışık sorular (en az iki konu çalışılmışsa). Deneme gününde kalan süre yanlışları incelemeye kalır
      if (lastMock !== left && rest >= 10 && due.size + [...stats.values()].filter((x) => x.level >= 2).length >= 2) {
        const min = Math.min(35, Math.floor(rest / 5) * 5); add({ kind: 'karisik', min, target: Math.max(3, Math.round(min / 3)) });
      }
    }
    days.push({ day, left, phase, tasks });
  }
  return { days, unfit: first };
}

/** Bugünün planı gün başındaki duruma göre kurulur; gün içinde çözdükçe görevler yer değiştirmez, tamamlanır. */
export function planFor(s: State, extra: Record<string, string>, now: number): Plan & { today: string } {
  const today = dayOf(now), start = instant(today);
  // Seviye testi bugün bittiyse plan onun sonucunu da kullanır
  const cut = s.final.placed && s.final.placed >= start ? s.final.placed + 1 : start;
  // Bugün dokunulan sorular için gün başındaki yanlış durumu kayıttan yeniden kurulur; yoksa çözdükçe hedef değişirdi
  const touched = new Set(s.log.filter((e) => e.at >= cut).map((e) => e.q)), then = new Map<string, { at: number; streak: number }>();
  for (const [id, w] of Object.entries(s.wrong)) if (!touched.has(id)) then.set(id, w);
  for (const e of s.log) {
    if (e.at >= cut || !touched.has(e.q)) continue;
    const w = then.get(e.q);
    if (e.b) continue;
    if (!e.ok) then.set(e.q, { at: e.at, streak: 0 });
    else if (w && e.f === 'tekrar') { if (w.streak + 1 >= CLEAR_STREAK) then.delete(e.q); else then.set(e.q, { at: e.at, streak: w.streak + 1 }); }
  }
  const wrongDays = [...then].filter(([id]) => topicOf(id, extra)).map(([, w]) => wrongDue(w));
  return { today, ...buildPlan({ today, stats: allStats(s, extra, cut), wrongDays, minutes: s.final.minutes, placed: !!s.final.placed, mock: s.final.mock }) };
}

/** Görevin bugünkü ilerlemesi yalnız çözülen sorulardan okunur. */
export function progress(t: Task, s: State, extra: Record<string, string>, now: number): number {
  const start = instant(dayOf(now)), log = s.log.filter((e) => e.at >= start);
  const count = (f: (e: Entry) => boolean) => new Set(log.filter(f).map((e) => e.q)).size;
  switch (t.kind) {
    case 'seviye': return s.final.placed && s.final.placed >= start ? t.target : 0;
    case 'tekrar': {
      // Bekleyen kalmadıysa (ör. konu bugün zaten çalışıldıysa) görev bitmiştir
      const today = dayOf(now), left = finalWrongs(s, extra).some((x) => x.due <= today) || [...allStats(s, extra).values()].some((x) => x.due && x.due <= today);
      return left ? count((e) => e.f === 'tekrar' && !!topicOf(e.q, extra)) : t.target;
    }
    case 'karisik': return count((e) => e.f === 'final-karisik');
    case 'konu': return count((e) => !MEASURE.has(e.f) && e.f !== 'tekrar' && topicOf(e.q, extra) === t.topic);
    case 'deneme': return s.tests.some((x) => x.id === 'final-deneme' && x.at >= start) ? t.target : 0;
    case 'formul': return Object.values(s.final.formul).filter((x) => x.at >= start).length;
  }
}

// ---------- Soru seçimi ----------
type Rand = () => number;
/** Az görülmüş ve uygun zorlukta soru. Aynı düzeyde banka sorusu yoksa yenisi üretilir. */
export function pickFor(topic: string, pool: Question[], s: State, used: Set<string>, r: Rand, level?: number, genShare = 0.35): Question {
  const fresh = shuffle(pool.filter((q) => q.topic === topic && !used.has(q.id) && (!level || q.level === level)), r).sort((a, b) => (s.q[a.id]?.at ?? 0) - (s.q[b.id]?.at ?? 0));
  const canGen = !level || level === 2;
  // Çözülmemiş soru yoksa ezberden cevaplanmasın diye yeni sayılar tercih edilir
  if (fresh.length && !(canGen && (r() < genShare || s.q[fresh[0].id]))) { used.add(fresh[0].id); return fresh[0]; }
  if (canGen || !level) { const g = newGenerated(topic, r); used.add(g.id); return g; }
  const any = pool.filter((q) => q.topic === topic && !used.has(q.id)).sort((a, b) => Math.abs(a.level - level!) - Math.abs(b.level - level!))[0] ?? newGenerated(topic, r);
  used.add(any.id); return any;
}
/** Aynı konu art arda gelmeyecek şekilde sıralar (mümkün olduğu kadar). */
export function interleave(qs: Question[], r: Rand): Question[] {
  const left = shuffle(qs, r), out: Question[] = [];
  while (left.length) {
    const cnt = new Map<string, number>(); for (const q of left) cnt.set(q.topic, (cnt.get(q.topic) ?? 0) + 1);
    const prev = out[out.length - 1]?.topic;
    const cand = left.filter((q) => q.topic !== prev), from = cand.length ? cand : left;
    const max = Math.max(...from.map((q) => cnt.get(q.topic)!)), q = from.find((x) => cnt.get(x.topic) === max)!;
    out.push(q); left.splice(left.indexOf(q), 1);
  }
  return out;
}
/** Karışık sorular: zayıf konuların payı daha büyük, hiçbir konu sıfırlanmaz. */
export function pickMix(pool: Question[], s: State, stats: Map<string, TopicStat>, n: number, r: Rand = Math.random, level?: number, only?: Set<string>): Question[] {
  const topics = FINAL_TOPICS.filter((t) => !only || only.has(t)), used = new Set<string>(), times = new Map<string, number>(), out: Question[] = [];
  const weight = [2, 3, 2, 1, 0.7];
  for (let i = 0; i < n; i++) {
    const w = topics.map((t) => weight[stats.get(t)?.level ?? 0] / (1 + 3 * (times.get(t) ?? 0)));
    let x = r() * w.reduce((a, b) => a + b, 0), k = 0;
    while (k < topics.length - 1 && (x -= w[k]) > 0) k++;
    times.set(topics[k], (times.get(topics[k]) ?? 0) + 1);
    out.push(pickFor(topics[k], pool, s, used, r, level));
  }
  return interleave(out, r);
}
/** Seviye testi: her konudan bir soru, tahminle tutturulması zor olanlar önce. */
export function pickPlacement(pool: Question[], r: Rand = Math.random): Question[] {
  return interleave(FINAL_TOPICS.map((t) => shuffle(pool.filter((q) => q.topic === t && q.type !== 'mc' && q.level <= 2), r).sort((a, b) => b.level - a.level)[0] ?? newGenerated(t, r)), r);
}
/** Deneme: konulara eşit dağılır; yaklaşık 1/4 kolay, 1/2 orta, 1/4 zor. */
export function pickMock(pool: Question[], s: State, n: number, r: Rand = Math.random): Question[] {
  const used = new Set<string>(), ts: string[] = [];
  while (ts.length < n) ts.push(...shuffle(FINAL_TOPICS, r));
  return interleave(ts.slice(0, n).map((t, i) => pickFor(t, pool, s, used, r, [1, 2, 3, 2][i % 4], 0.3)), r);
}
/** Günlük tekrar: günü gelen yanlışlar + günü gelen konulardan sorular, karışık sırada. */
export function pickReview(pool: Question[], bank: Bank, s: State, stats: Map<string, TopicStat>, extra: Record<string, string>, today: string, r: Rand = Math.random): Question[] {
  const dueT = [...stats].filter(([, x]) => x.due && x.due <= today).sort((a, b) => a[1].score - b[1].score).map(([t]) => t);
  const wr = finalWrongs(s, extra).filter((x) => x.due <= today).map((x) => resolve(x.id, bank)).filter((q): q is Question => !!q);
  if (!dueT.length && !wr.length) return [];
  const out = wr.slice(0, dueT.length ? Math.max(5, REVIEW_MAX - dueT.length) : REVIEW_MAX), used = new Set(wr.map((q) => q.id));
  const total = reviewCount(wr.length, dueT.length);
  for (let k = 0; k < 2; k++) for (const t of dueT) {
    if (out.length >= total) break;
    out.push(pickFor(t, pool, s, used, r));
  }
  return interleave(out, r);
}

/** Zorluğa göre puan; toplam her zaman 100. */
export function points(qs: Question[]): Record<string, number> {
  const raw = qs.map((q) => [0, 2, 3, 4][q.level]), sum = raw.reduce((a, b) => a + b, 0), p = raw.map((x) => Math.floor((100 * x) / sum));
  let rest = 100 - p.reduce((a, b) => a + b, 0);
  for (let i = p.length - 1; rest > 0; i = (i - 1 + p.length) % p.length, rest--) p[i]++;
  return Object.fromEntries(qs.map((q, i) => [q.id, p[i]]));
}
