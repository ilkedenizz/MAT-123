import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { allQuestions, exams, topics, unitQuestions, units } from '../src/lib/content';
import { forClient } from '../src/lib/site';
import { sourceByCode } from '../src/data/sources';
import { WIDGETS } from '../src/widgets/list';

const texts = (s: string) => [...s.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g)].map((m) => m[1] ?? m[2]);
describe('müfredat', () => {
  it('7 ünite, 40 konu, benzersiz kimlikler', () => {
    expect(units).toHaveLength(7); expect(topics).toHaveLength(40);
    expect(new Set(topics.map((t) => t.id)).size).toBe(40);
    for (const u of units) expect(u.topics.map((t) => t.order)).toEqual(u.topics.map((_, i) => i + 1));
  });
  it.each(topics.map((t) => [t.id, t] as const))('%s: bütün bölümleri var', (_, t) => {
    const k = (f: (b: (typeof t.blocks)[0]) => boolean) => t.blocks.filter(f).length;
    expect(k((b) => b.kind === 'ornek')).toBeGreaterThanOrEqual(2);
    expect(k((b) => b.kind === 'arac')).toBeGreaterThanOrEqual(1);
    expect(k((b) => b.kind === 'box' && b.box === 'alternatif')).toBe(1);
    for (const b of t.blocks) if (b.kind === 'ornek') { expect(b.steps.length, b.title).toBeGreaterThanOrEqual(2); if (b.src) expect(sourceByCode.has(b.src.split(' ')[0]), b.src).toBe(true); } else if (b.kind === 'arac') expect(WIDGETS.some((w) => w.id === b.id), b.id).toBe(true);
    expect(t.questions.filter((q) => q.set === 'alistirma').length).toBeGreaterThanOrEqual(4);
    expect(t.questions.filter((q) => q.set === 'kontrol')).toHaveLength(3);
    expect(t.src.length).toBeGreaterThan(0);
    for (const s of t.src) expect(sourceByCode.has(s.code), s.code).toBe(true);
    // Sayfa numaraları dosyada gerçekten var olmalı
    for (const s of t.src) { const max = sourceByCode.get(s.code)!.pages; if (max) for (const n of s.pages.replace(/^s\./, '').match(/\d+/g) ?? []) expect(+n, `${s.code} ${s.pages}`).toBeLessThanOrEqual(max); }
    expect(t.goals.length).toBeGreaterThanOrEqual(2);
  });
  it('her aracın konusu var ve bir konuda kullanılıyor', () => {
    const used = new Set(topics.flatMap((t) => t.blocks.flatMap((b) => (b.kind === 'arac' ? [b.id] : []))));
    for (const w of WIDGETS) { expect(topics.some((t) => t.id === w.topic), w.id).toBe(true); expect(used.has(w.id), w.id).toBe(true); }
  });
});
describe('sorular', () => {
  it('kimlikler benzersiz', () => expect(new Set(allQuestions.map((q) => q.id)).size).toBe(allQuestions.length));
  it('testler ve denemeler', () => { for (const u of units) expect(unitQuestions.filter((q) => q.unit === u.no).length).toBeGreaterThanOrEqual(6); expect(exams).toHaveLength(4); });
  it.each(allQuestions.map((q) => [q.id, q] as const))('%s: ipucu, çözüm, konu ve formüller', (_, q) => {
    expect(['mc', 'num', 'expr', 'int']).toContain(q.type); expect([1, 2, 3]).toContain(q.level);
    expect(q.text).toBeTruthy(); expect(q.hint).toBeTruthy(); expect(q.sol.length).toBeGreaterThan(0); expect(q.sol.every(Boolean)).toBe(true);
    expect(topics.some((t) => t.id === q.topic), q.topic).toBe(true);
    if (q.type === 'mc') { expect(q.opts!.length).toBeGreaterThanOrEqual(2); expect(q.opts!.filter((o) => o.ok)).toHaveLength(1); } else expect(q.ans).toBeTruthy();
    if (q.src && !/^[A-Z]+\d* /.test(q.src)) throw new Error(`Kaynak biçimi: ${q.src}`);
    if (q.src) expect(sourceByCode.has(q.src.split(' ')[0]), q.src).toBe(true);
    const all = [q.text, q.hint, ...q.sol, ...(q.opts ?? []).flatMap((o) => [o.text, o.why ?? '']), ...(q.bad ?? []).map((b) => b.why)];
    for (const s of all) { expect((s.match(/\$/g) ?? []).length % 2, s).toBe(0); for (const t of texts(s)) katex.renderToString(t, { throwOnError: true, strict: 'ignore' }); }
    expect(forClient(q)).not.toHaveProperty('verify');
  });
});
