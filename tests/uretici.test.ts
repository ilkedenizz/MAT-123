import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { compile } from '../src/lib/math';
import { GENERATORS } from '../src/lib/uretici';
import { hash, pickMixed, rng } from '../src/lib/quiz';
import { allQuestions, topicById } from '../src/lib/content';
import { integrate } from '../src/widgets/kit';

const X = [0.37, 0.83, 1.31, 5.7];
describe.each(Object.keys(GENERATORS))('%s üreteci', (id) => {
  it('konusu var; 300 örneğin cevabı bağımsız hesapla aynı, formülleri geçerli', () => {
    expect(topicById.has(id)).toBe(true);
    const r = rng(hash(id)), seen = new Set<string>();
    for (let i = 0; i < 300; i++) {
      const s = GENERATORS[id](r), A = compile(s.ans), F = compile(s.chk.f), msg = `${s.text} → ${s.ans}`;
      seen.add(s.text);
      const near = (a: number, b: number) => { expect(Number.isFinite(b), msg).toBe(true); expect(Math.abs(a - b) / Math.max(1, Math.abs(b)), msg).toBeLessThan(2e-4); };
      if (s.chk.k === 'deger') for (const x of X.slice(0, 3)) near(A(x), F(x));
      if (s.chk.k === 'turev') for (const x of X.slice(0, 2)) { const h = 1e-5; near(A(x), (F(x + h) - F(x - h)) / (2 * h)); }
      if (s.chk.k === 'ilkel') for (const x of X.map((t) => t + 1e-3)) { const h = 1e-5; near((A(x + h) - A(x - h)) / (2 * h), F(x)); }
      if (s.chk.k === 'limit') { const a = s.chk.a, v = Number.isFinite(a) ? (F(a + 1e-3) + F(a - 1e-3)) / 2 : F(1e8); expect(Math.abs(v - A(0)) / Math.max(1, Math.abs(v)), msg).toBeLessThan(1e-3); }
      if (s.chk.k === 'belirli') near(A(0), integrate(F, s.chk.a, s.chk.b));
      for (const t of [s.text, ...s.steps.map((q) => q.b)]) {
        expect((t.match(/\$/g) ?? []).length % 2, t).toBe(0);
        expect(t, 'çirkin gösterim').not.toMatch(/\+-|--|\bNaN|undefined|(^|[^\d.c])1x|\+0x/);
        for (const m of t.matchAll(/\$([^$]+)\$/g)) katex.renderToString(m[1], { throwOnError: true, strict: 'ignore' });
      }
    }
    expect(seen.size).toBeGreaterThan(5);
  });
});
describe('karışık deneme', () => {
  it.each([['vize', 12, [1, 2, 3]], ['final', 20, [1, 2, 3, 4, 5, 6]], ['hepsi', 8, [1, 2, 3, 4, 5, 6, 7]]] as const)('%s kapsamı', (scope, n, u) => {
    for (let i = 0; i < 40; i++) {
      const qs = pickMixed(allQuestions, scope, n, rng(i));
      expect(qs).toHaveLength(n); expect(new Set(qs.map((q) => q.id)).size).toBe(n);
      expect(qs.every((q) => (u as readonly number[]).includes(q.unit) && q.set !== 'sinav')).toBe(true);
    }
  });
});
