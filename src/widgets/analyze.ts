import { compile, differentiate, type Node } from '../lib/math';
import { roots } from './kit';

export interface Analysis {
  breaks: number[]; rows: { a: number; b: number; f1: number; f2: number }[];
  ext: { x: number; y: number; kind: 'max' | 'min' }[]; infl: { x: number; y: number }[]; flat: number[]; holes: number[];
  f: (x: number) => number; d1: (x: number) => number; d2: (x: number) => number; n1: Node; n2: Node;
}
/** Grafiği sayısal olarak çözümler: f′ ve f″ köklerini ve tanımsız noktaları bulup işaret tablosu kurar. */
export function analyze(node: Node, R = 8): Analysis {
  const f = compile(node), n1 = differentiate(node).result, n2 = differentiate(n1).result, d1 = compile(n1), d2 = compile(n2);
  const ok = Number.isFinite;
  const round = (v: number) => { const s = Math.round(v * 1e6) / 1e6; return Math.abs(s - v) < 1e-6 ? s : v; };
  const r1 = roots(d1, -R, R).map(round).filter((x) => Math.abs(d1(x)) < 1e-4), r2 = roots(d2, -R, R).map(round).filter((x) => Math.abs(d2(x)) < 1e-4 && ok(f(x)));
  const holes: number[] = [], sharp: number[] = [];
  for (let k = -R * 12; k <= R * 12; k++) { const x = k / 12, e = 1e-5; if (!ok(f(x)) && (ok(f(x - e)) || ok(f(x + e)))) holes.push(x); else if (ok(f(x)) && !ok(d1(x)) && (ok(d1(x - e)) || ok(d1(x + e)))) sharp.push(x); }
  const breaks = [...new Set([...r1, ...r2, ...holes, ...sharp])].sort((a, b) => a - b).filter((x, i, a) => !i || x - a[i - 1] > 1e-5);
  const edges = [-R, ...breaks, R], rows: Analysis['rows'] = [];
  const sgn = (g: (x: number) => number, a: number, b: number) => { const v = [0.31, 0.5, 0.73].map((t) => g(a + (b - a) * t)).filter(ok); return v.length ? (v.every((x) => Math.abs(x) < 1e-9) ? 0 : Math.sign(v[Math.floor(v.length / 2)])) : NaN; };
  for (let i = 0; i + 1 < edges.length; i++) rows.push({ a: edges[i], b: edges[i + 1], f1: sgn(d1, edges[i], edges[i + 1]), f2: sgn(d2, edges[i], edges[i + 1]) });
  const ext: Analysis['ext'] = [], infl: Analysis['infl'] = [], flat: number[] = [];
  breaks.forEach((x, i) => {
    const y = f(x), l = rows[i], r = rows[i + 1];
    if (!ok(y)) return;
    if (l.f1 * r.f1 < 0) ext.push({ x, y, kind: l.f1 > 0 ? 'max' : 'min' });
    else if (r1.includes(x)) flat.push(x);
    if (l.f2 * r.f2 < 0 && ok(d1(x))) infl.push({ x, y });
  });
  return { breaks, rows, ext, infl, flat, holes, f, d1, d2, n1, n2 };
}
