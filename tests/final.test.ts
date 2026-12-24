import { beforeEach, describe, expect, it } from 'vitest';
import katex from 'katex';
import { ALL_FORMULAS } from '../src/data/formuller';
import { EXAM, FINAL_TOPICS, METHOD, SCOPE } from '../src/data/final';
import { grade } from '../src/lib/check';
import { allQuestions, topicById } from '../src/lib/content';
import * as f from '../src/lib/final';
import { compile } from '../src/lib/math';
import { rng } from '../src/lib/quiz';
import { finalExtra as extra } from '../src/lib/site';
import * as st from '../src/lib/store';
import { addDays, countdown, dayDiff, dayOf, instant } from '../src/lib/takvim';

class LS { m = new Map<string, string>(); getItem(k: string) { return this.m.get(k) ?? null; } setItem(k: string, v: string) { this.m.set(k, v); } removeItem(k: string) { this.m.delete(k); } }
beforeEach(() => { Object.assign(globalThis, { localStorage: new LS(), window: new EventTarget() }); });
const at = (day: string, h = 12) => instant(day) + h * 36e5;
const pool = f.finalPool(allQuestions), bank = new Map(allQuestions.map((q) => [q.id, q]));
const entry = (q: string, ok: boolean, day: string, from = 'final-calis', h?: boolean, hour = 12): st.Entry => ({ q, ok, at: at(day, hour), f: from, ...(h ? { h } : {}) });
const state = (log: st.Entry[] = []): st.State => ({ ...st.empty(), log });

describe('geri sayım', () => {
  it('7 Ocak 2027, Türkiye saati (UTC+3)', () => {
    expect(EXAM).toEqual({ day: '2027-01-07', tz: 'Europe/Istanbul' });
    expect(new Date(instant(EXAM.day)).toISOString()).toBe('2027-01-06T21:00:00.000Z');
    expect(new Date(instant(EXAM.day, '13:30')).toISOString()).toBe('2027-01-07T10:30:00.000Z');
  });
  it('gün, saat, dakika, saniye', () => {
    const now = Date.parse('2026-12-24T18:25:30+03:00');
    expect(countdown(now)).toEqual({ state: 'sayim', d: 13, h: 5, m: 34, s: 30 });
    expect(countdown(now, '10:00')).toEqual({ state: 'sayim', d: 13, h: 15, m: 34, s: 30 });
    expect(countdown(Date.parse('2027-01-06T23:59:59+03:00'))).toEqual({ state: 'sayim', d: 0, h: 0, m: 0, s: 1 });
  });
  it('eksiye düşmez, doğru mesaja geçer', () => {
    const t = (x: string) => Date.parse(`${x}+03:00`);
    expect(countdown(t('2027-01-07T00:00:00')).state).toBe('bugun');
    expect(countdown(t('2027-01-07T09:59:59'), '10:00').state).toBe('sayim');
    expect(countdown(t('2027-01-07T10:00:00'), '10:00').state).toBe('basladi');
    for (const time of [undefined, '10:00']) for (const d of ['2027-01-08T00:00:00', '2027-06-01T12:00:00']) expect(countdown(t(d), time)).toEqual({ state: 'gecti' });
  });
  it('gün hesabı Türkiye gece yarısına göre', () => {
    expect(dayOf(Date.parse('2026-12-24T20:59:59Z'))).toBe('2026-12-24'); expect(dayOf(Date.parse('2026-12-24T21:00:00Z'))).toBe('2026-12-25');
    expect(dayDiff('2026-12-24', EXAM.day)).toBe(14); expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  });
});

describe('resmî kapsam', () => {
  // Hocanın listesi, elle yazılmış bağımsız kopya
  const OFFICIAL: Record<number, string[]> = {
    9: ['Extreme Values', 'Mean Value Theorem', 'Monotonicity', 'First Derivative Test', 'Asymptotes (2.6)'], 10: ['Concavity', 'Curve Sketching', 'L’Hôpital’s Rule'],
    11: ['Antiderivatives', 'Finite Sums', 'Sigma Notation', 'Definite Integral'], 12: ['Fundamental Theorem of Calculus', 'Indefinite and Definite Integrals', 'Substitution', 'Area Between Curves'],
    13: ['Basic Integration Formulas', 'Integration by Parts', 'Trigonometric Integrals'], 14: ['Trigonometric Substitution', 'Partial Fractions'], 15: ['Improper Integrals'],
  };
  it('liste birebir aynı, sırası aynı', () => expect(Object.fromEntries(SCOPE.map((w) => [w.week, w.items.map((i) => i.en)]))).toEqual(OFFICIAL));
  it('her madde aynı haftanın mevcut konusuna ve var olan başlığa gider', () => {
    for (const w of SCOPE) for (const i of w.items) {
      const t = topicById.get(i.topic)!; expect(t, i.en).toBeTruthy(); expect(t.week, i.en).toBe(String(w.week));
      if (i.at) expect(t.headings.map((h) => h.id), i.en).toContain(i.at);
      if (i.also) expect(FINAL_TOPICS).toContain(i.also);
    }
    expect(FINAL_TOPICS).toHaveLength(18); expect(Object.keys(METHOD).sort()).toEqual([...FINAL_TOPICS].sort());
  });
  it('4–6. ünitelerin tamamı kapsamda, 7. ünite ve karşılaştırma testi dışarıda', () => {
    expect([...topicById.values()].filter((t) => t.unit >= 4 && t.unit <= 6).map((t) => t.id).sort()).toEqual([...FINAL_TOPICS].sort());
    expect(pool.some((q) => q.unit === 7 || q.topic === 'karsilastirma-testi')).toBe(false);
    for (const q of pool) expect([q.text, ...q.sol].join(' '), q.id).not.toMatch(/karşılaştırma test|comparison test/i);
  });
  it('soru kimliğinden konu doğru bulunur', () => { for (const q of allQuestions) expect(f.topicOf(q.id, extra), q.id).toBe(FINAL_TOPICS.includes(q.topic) ? q.topic : undefined); });
});

describe('üretilen sorular', () => {
  it.each(FINAL_TOPICS)('%s: kimlikten aynısı kurulur, cevap ve tipik yanlışlar denetleyiciden geçer', (t) => {
    const r = rng(7); let bad = 0;
    for (let i = 0; i < 150; i++) {
      const q = f.newGenerated(t, r); expect(f.generated(q.id)).toEqual(q); expect(f.topicOf(q.id, {})).toBe(t); expect(q.id).toMatch(/^[\w-]{1,80}$/);
      expect(grade(q, q.ans!).ok, `${q.text} → ${q.ans}`).toBe(true); expect(q.hint && q.sol.length).toBeTruthy();
      for (const b of q.bad!) { const g = grade(q, b.val); expect(g.ok, `${q.text} ${b.val}`).toBe(false); expect(g.why).toBeTruthy(); bad++; for (const m of b.why.matchAll(/\$([^$]+)\$/g)) katex.renderToString(m[1], { throwOnError: true }); }
    }
    expect(bad).toBeGreaterThan(100);
  });
  it('geçersiz kimlik soru üretmez', () => { for (const id of ['g-yok-1', 'g-lhopital-', 'g-turev-kurallari-1', 'lhopital-a1']) expect(f.generated(id)).toBeUndefined(); });
});

describe('formül sayfası', () => {
  it.each(ALL_FORMULAS.map((x) => [x.id, x] as const))('%s', (_, x) => {
    katex.renderToString(x.tex, { throwOnError: true, strict: 'ignore' });
    for (const m of (x.not ?? '').matchAll(/\$([^$]+)\$/g)) katex.renderToString(m[1], { throwOnError: true });
    if (x.topic) expect(topicById.has(x.topic), x.topic).toBe(true);
    if (x.d) { const F = compile(x.d[0]), g = compile(x.d[1]), h = 1e-5; for (const v of [0.3, 0.6, 0.9]) expect((F(v + h) - F(v - h)) / (2 * h)).toBeCloseTo(g(v), 5); }
  });
  it('kimlikler benzersiz, her final konusunun formülü var', () => { expect(new Set(ALL_FORMULAS.map((x) => x.id)).size).toBe(ALL_FORMULAS.length); for (const t of FINAL_TOPICS) expect(ALL_FORMULAS.some((x) => x.topic === t), t).toBe(true); });
});

describe('öğrenme durumu', () => {
  const L = 'lhopital', q = (i: number) => `${L}-a${i}`, stat = (log: st.Entry[]) => f.allStats(state(log), extra).get(L)!;
  it('sayfa açmak veya “öğrendim” demek seviye kazandırmaz', () => { const s = state(); s.learned[L] = 1; s.last = { topic: L, at: 1 }; expect(f.allStats(s, extra).get(L)!.level).toBe(0); });
  it('kanıt arttıkça yükselir; “Pekişti” farklı gün ister', () => {
    expect(stat([entry(q(1), false, '2026-12-25')]).level).toBe(1); expect(stat([entry(q(1), true, '2026-12-25')]).level).toBe(2);
    const day1 = [1, 2, 3, 4, 5, 6].map((i) => entry(q(i), true, '2026-12-25'));
    expect(stat(day1.slice(0, 4)).level).toBe(3); expect(stat(day1).level).toBe(3);
    expect(stat([...day1.slice(0, 5), entry(q(6), true, '2026-12-27')]).level).toBe(4);
  });
  it('yakın yanlışlar düşürür, ipucu yarım sayılır', () => {
    expect(stat([1, 2, 3, 4, 5, 6].map((i) => entry(q(i), i < 4, '2026-12-25', 'x', false, i))).level).toBeLessThan(3);
    expect(stat([1, 2, 3, 4].map((i) => entry(q(i), true, '2026-12-25', 'x', true))).level).toBe(2);
  });
  it('aynı sorunun aynı günkü ikinci cevabı sayılmaz', () => { const s = stat([entry(q(1), false, '2026-12-25', 'x', false, 9), entry(q(1), true, '2026-12-25', 'x', false, 10)]); expect(s).toMatchObject({ n: 1, right: 0, level: 1 }); });
  it('bu sürümden önceki cevaplar da kullanılır', () => { const s = st.empty(); s.q[q(1)] = { ok: true, firstOk: false, tries: 2, at: at('2026-12-20') }; expect(f.allStats(s, extra).get(L)).toMatchObject({ n: 1, right: 0, level: 1 }); });
});

describe('aralıklı tekrar', () => {
  const T = FINAL_TOPICS[0], q = (i: number) => `${T}-a${i}`, due = (log: st.Entry[]) => f.allStats(state(log), extra).get(T)!.due;
  it('başarıda 2, 4, 6 gün; başarısızlıkta ertesi gün', () => {
    const log = [entry(q(1), true, '2026-12-20')]; expect(due(log)).toBe('2026-12-22');
    log.push(entry(q(2), true, '2026-12-22', 'tekrar')); expect(due(log)).toBe('2026-12-26');
    log.push(entry(q(3), true, '2026-12-26', 'tekrar')); expect(due(log)).toBe('2027-01-01');
    log.push(entry(q(4), false, '2027-01-01', 'tekrar')); expect(due(log)).toBe('2027-01-02');
  });
  it('erken çözmek aralığı uzatmaz', () => expect(due([entry(q(1), true, '2026-12-20'), entry(q(2), true, '2026-12-21')])).toBe('2026-12-22'));
  it('yalnız ölçüm (seviye, deneme) tekrar takvimini başlatmaz', () => expect(due([entry(q(1), true, '2026-12-20', 'final-seviye'), entry(q(2), true, '2026-12-21', 'final-deneme')])).toBeUndefined());
  it('sınavdan önce mutlaka bir tekrar kalır', () => { for (const t of FINAL_TOPICS) for (let i = 1; i <= 12; i++) { const from = addDays(EXAM.day, -i - 1), d = f.capDue(addDays(from, 8), from, t); expect(d > from).toBe(true); if (i >= 3) expect(d < EXAM.day).toBe(true); } });
  it('yanlış soru 1, sonra 3 gün sonra gelir', () => { expect(f.wrongDue({ at: at('2026-12-25'), streak: 0 })).toBe('2026-12-26'); expect(f.wrongDue({ at: at('2026-12-26'), streak: 1 })).toBe('2026-12-29'); });
  it('günlük oturum günü gelenleri getirir; sayı plandakiyle aynıdır', () => {
    for (let k = 1; k <= 12; k++) {
      const s = state(FINAL_TOPICS.slice(0, k).map((t) => entry(`${t}-a1`, true, '2026-12-22')));
      s.wrong['kismi-integrasyon-a2'] = { n: 1, streak: 0, at: at('2026-12-23'), given: 'x', from: 'x' };
      const qs = f.pickReview(pool, bank, s, f.allStats(s, extra), extra, '2026-12-24', rng(k));
      expect(qs).toHaveLength(f.reviewCount(1, k)); expect(qs.some((x) => x.id === 'kismi-integrasyon-a2')).toBe(true); expect(new Set(qs.map((x) => x.id)).size).toBe(qs.length);
    }
    expect(f.pickReview(pool, bank, state(), f.allStats(state(), extra), extra, '2026-12-24')).toEqual([]);
  });
});

describe('çalışma planı', () => {
  const stats = (lv: (t: string, i: number) => f.Level) => new Map(FINAL_TOPICS.map((t, i) => [t, { ...f.topicStat(t), level: lv(t, i), n: 1 }]));
  const plan = (today: string, minutes: number, lv: (t: string, i: number) => f.Level, placed = true) => f.buildPlan({ today, stats: stats(lv), wrongDays: [], minutes, placed, mock: { n: 16, min: 120 } });
  const mins = (p: f.Plan, t: string) => p.days.flatMap((d) => d.tasks).filter((x) => x.topic === t).reduce((a, x) => a + x.min, 0);
  it('hiçbir gün süreyi aşmaz, görevler anlamlı, son gün sınavdan önceki gündür', () => {
    for (const today of ['2026-12-24', '2026-12-29', '2027-01-03', '2027-01-06']) for (const m of [20, 30, 45, 60, 90, 120, 240]) for (const lv of [0, 1, 2, 3, 4] as f.Level[]) for (const placed of [true, false]) {
      const p = plan(today, m, () => lv, placed); expect(p.days).toHaveLength(dayDiff(today, EXAM.day)); expect(p.days[p.days.length - 1].day).toBe('2027-01-06');
      for (const d of p.days) { expect(d.tasks.reduce((a, t) => a + t.min, 0), `${d.day} ${m}`).toBeLessThanOrEqual(m); for (const t of d.tasks) { expect(t.min).toBeGreaterThan(0); expect(t.target).toBeGreaterThan(0); } expect(new Set(d.tasks.map((t) => t.kind + t.topic)).size).toBe(d.tasks.length); }
    }
  });
  it('14 günde 60+ dakikayla bütün konular sığar; sığmayan açıkça listelenir', () => {
    for (const m of [60, 90, 120]) expect(plan('2026-12-24', m, () => 0, false).unfit).toEqual([]);
    expect(plan('2027-01-04', 60, () => 0).unfit.length).toBeGreaterThan(5);
  });
  it('seviye testi yapılmadıysa ilk görev odur', () => { expect(f.planFor(state(), extra, at('2026-12-24')).days[0].tasks[0].kind).toBe('seviye'); });
  it('zayıf konu önce gelir ve daha çok süre alır; bilinen konu yeniden anlatılmaz', () => {
    const p = plan('2026-12-24', 90, (_, i) => (i === 17 ? 1 : i === 0 ? 3 : 2)), weak = FINAL_TOPICS[17];
    expect(p.days[0].tasks.find((t) => t.kind === 'konu')!.topic).toBe(weak); expect(mins(p, weak)).toBeGreaterThan(mins(p, FINAL_TOPICS[5]) * 1.5); expect(mins(p, FINAL_TOPICS[0])).toBe(0);
  });
  it('son günlerde yeni konu azalır, deneme ve karışık tekrar gelir', () => {
    const p = plan('2026-12-24', 90, () => 1), end = p.days.filter((d) => d.left <= 4);
    for (const d of end) expect(d.tasks.filter((t) => t.kind === 'konu' && !t.again).length).toBeLessThanOrEqual(1);
    expect(end.some((d) => d.tasks.some((t) => t.kind === 'deneme'))).toBe(true); expect(p.days[p.days.length - 1].tasks.map((t) => t.kind)).toEqual(['tekrar', 'formul', 'karisik']);
    expect(end[end.length - 1].tasks.some((t) => t.kind === 'deneme')).toBe(false);
  });
  it('sınav günü ve sonrasında plan boştur', () => { for (const d of [EXAM.day, '2027-02-01']) expect(plan(d, 90, () => 0).days).toEqual([]); });
  it('gün içinde sabit kalır, görev çözülen soruyla tamamlanır, ertesi gün güncellenir', () => {
    const s = state(); s.final.placed = at('2026-12-23'); FINAL_TOPICS.forEach((t, i) => s.log.push({ ...entry(`${t}-a1`, i > 2, '2026-12-23', 'final-seviye'), ...(i > 2 ? {} : { b: true }) }));
    const now = at('2026-12-24', 20), p0 = f.planFor(s, extra, now), task = p0.days[0].tasks.find((t) => t.kind === 'konu')!;
    expect(FINAL_TOPICS.indexOf(task.topic!)).toBeLessThan(3); expect(f.progress(task, s, extra, now)).toBe(0);
    for (let i = 1; i <= 4; i++) s.log.push(entry(`${task.topic}-a${i}`, true, '2026-12-24'));
    expect(f.planFor(s, extra, now).days[0]).toEqual(p0.days[0]); expect(f.progress(task, s, extra, now)).toBe(4);
    expect(f.planFor(s, extra, at('2026-12-25')).days[0].tasks.some((t) => t.topic === task.topic)).toBe(false);
  });
  it('bugün biten seviye testi planı hemen değiştirir', () => {
    const s = state(); FINAL_TOPICS.forEach((t) => s.log.push(entry(`${t}-a1`, t !== 'basit-kesirler', '2026-12-24', 'final-seviye', false, 10))); s.final.placed = at('2026-12-24', 10) + 1;
    expect(f.planFor(s, extra, at('2026-12-24', 11)).days[0].tasks[0]).toMatchObject({ kind: 'konu', topic: 'basit-kesirler' });
  });
  it('tekrar görevi çözdükçe hedefi değiştirmez ve tamamlanabilir', () => {
    const now = at('2026-12-26', 18), s = state([entry('lhopital-a1', false, '2026-12-25'), entry('basit-kesirler-a1', false, '2026-12-25')]);
    for (const id of ['lhopital-a1', 'basit-kesirler-a1']) s.wrong[id] = { n: 1, streak: 0, at: at('2026-12-25'), given: 'x', from: 'x' };
    const t0 = f.planFor(s, extra, now).days[0].tasks.find((t) => t.kind === 'tekrar')!;
    const qs = f.pickReview(pool, bank, s, f.allStats(s, extra), extra, '2026-12-26', rng(1)); expect(qs).toHaveLength(t0.target);
    for (const q of qs) { s.log.push(entry(q.id, true, '2026-12-26', 'tekrar')); if (s.wrong[q.id]) s.wrong[q.id] = { ...s.wrong[q.id], streak: 1, at: at('2026-12-26') }; expect(f.planFor(s, extra, now).days[0].tasks.find((t) => t.kind === 'tekrar')).toEqual(t0); }
    expect(f.progress(t0, s, extra, now)).toBe(t0.target);
  });
});

describe('soru seçimi', () => {
  const s = state(), stats = f.allStats(s, extra);
  it('karışık: istenen sayı, tekrarsız, kapsam içi, aynı konu art arda gelmez', () => {
    for (let i = 0; i < 60; i++) for (const level of [undefined, 1, 2, 3]) { const qs = f.pickMix(pool, s, stats, 10, rng(i), level); expect(new Set(qs.map((q) => q.id)).size).toBe(10); for (let k = 0; k < 10; k++) { expect(FINAL_TOPICS).toContain(qs[k].topic); if (k) expect(qs[k].topic).not.toBe(qs[k - 1].topic); } if (level === 2) expect(qs.every((q) => q.level === 2)).toBe(true); }
  });
  it('zayıf konu daha sık çıkar', () => {
    const st2 = new Map(FINAL_TOPICS.map((t, i) => [t, { ...f.topicStat(t), level: (i === 4 ? 1 : 4) as f.Level }])), c: Record<string, number> = {};
    for (let i = 0; i < 300; i++) for (const q of f.pickMix(pool, s, st2, 5, rng(i))) c[q.topic] = (c[q.topic] ?? 0) + 1;
    expect(c[FINAL_TOPICS[4]]).toBeGreaterThan(2 * c[FINAL_TOPICS[5]]);
  });
  it('seviye testi her konudan bir soru, çoktan seçmeli değil', () => { for (let i = 0; i < 30; i++) { const qs = f.pickPlacement(pool, rng(i)); expect(qs.map((q) => q.topic).sort()).toEqual([...FINAL_TOPICS].sort()); expect(qs.every((q) => q.type !== 'mc' && q.level <= 2)).toBe(true); } });
  it('deneme: istenen sayı, dengeli konu ve zorluk, toplam 100 puan', () => {
    for (const n of [4, 16, 25, 40]) for (let i = 0; i < 20; i++) {
      const qs = f.pickMock(pool, s, n, rng(i)), p = f.points(qs); expect(new Set(qs.map((q) => q.id)).size).toBe(n); expect(Object.values(p).reduce((a, b) => a + b, 0)).toBe(100); expect(Object.values(p).every((x) => x > 0)).toBe(true);
      if (n === 16) { expect(new Set(qs.map((q) => q.topic)).size).toBe(16); expect(new Set(qs.map((q) => q.level)).size).toBe(3); }
    }
  });
});

describe('kayıt ve yedek', () => {
  it('final verisi yedekle gidip gelir', () => {
    st.recordAnswer('lhopital-a1', false, '3', 'final-calis'); const g = f.newGenerated('lhopital', rng(1)).id; st.recordAnswer(g, true, '1', 'final-karisik', Date.now(), { help: true });
    st.update((s) => { s.final = { time: '10:30', minutes: 60, placed: 5, conf: { lhopital: { v: 2, at: 1 } }, formul: { mvt: { ok: true, at: 2 } }, mock: { n: 10, min: 60 } }; s.wrong['lhopital-a1'].tag = 'islem'; s.tests.push({ id: 'final-deneme', title: 'D', at: 1, right: 1, total: 2, secs: 9, wrong: [], score: 45 }); s.draft['final-deneme'] = { qids: [g], answers: {}, started: 1, min: 60 }; });
    const before = st.load(), j = st.exportJson(); expect(before.log).toHaveLength(2); expect(before.log[1]).toMatchObject({ q: g, h: true });
    st.resetState(); expect(st.load()).toEqual(st.empty()); st.importJson(j); expect(st.load()).toEqual(before);
  });
  it('final verisi olmayan eski yedek yüklenir, ilerleme korunur', () => {
    const s = st.importJson('{"app":"mat123","version":1,"state":{"v":1,"learned":{"lhopital":5},"q":{"lhopital-a1":{"ok":true,"tries":1,"at":9,"firstOk":true}},"notes":{"genel":"n"}}}');
    expect(s.learned.lhopital).toBe(5); expect(s.notes.genel).toBe('n'); expect(s.final).toEqual(st.emptyFinal()); expect(f.allStats(s, extra).get('lhopital')!.n).toBe(1);
  });
  it('bozuk final verisi temizlenir', () => {
    const s = st.sanitize({ log: [null, { q: '<b>', at: 1 }, { q: 'a', at: 'x' }, { q: 'a-1', ok: 1, at: 3, f: 4 }], final: { time: '25:99', minutes: -4, placed: 'x', conf: { a: 5 }, formul: [], mock: { n: 9999, min: 0 } } });
    expect(s.log).toEqual([{ q: 'a-1', ok: false, at: 3, f: '' }]); expect(s.final).toEqual({ minutes: 20, conf: { a: { v: 2, at: 0 } }, formul: {}, mock: { n: 40, min: 10 } });
  });
  it('seviye testinde boş soru yanlış listesine girmez; hata nedeni yeni yanlışta korunur', () => {
    st.recordAnswer('a-a1', false, '', 'final-seviye', 1, { skipWrong: true }); expect(st.load().wrong['a-a1']).toBeUndefined(); expect(st.load().log).toHaveLength(1);
    st.recordAnswer('b-a1', false, '1', 'x', 1); st.update((s) => { s.wrong['b-a1'].tag = 'islem'; }); st.recordAnswer('b-a1', false, '2', 'x', 2); expect(st.load().wrong['b-a1']).toMatchObject({ n: 2, tag: 'islem' });
  });
});
