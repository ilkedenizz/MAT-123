/** ∫ sin^m x cos^n x dx için strateji ve gerçekten hesaplanan adımlar. Katsayılar kesir olarak tutulur. */
export type Q = [number, number];
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const q = (a: number, b = 1): Q => { const g = gcd(a, b) || 1, s = b < 0 ? -1 : 1; return [(s * a) / g, (s * b) / g]; };
const add = (a: Q, b: Q) => q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), mul = (a: Q, b: Q) => q(a[0] * b[0], a[1] * b[1]);
const pmul = (a: Q[], b: Q[]) => { const r: Q[] = Array.from({ length: a.length + b.length - 1 }, () => [0, 1]); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] = add(r[i + j], mul(x, y)); })); return r; };
const pow = (a: Q[], n: number) => { let r: Q[] = [[1, 1]]; while (n--) r = pmul(r, a); return r; };
const fr = (c: Q) => (c[1] === 1 ? String(c[0]) : `\\frac{${c[0]}}{${c[1]}}`);
/** Terimleri işaretleriyle birleştirir: [katsayı, "u^2"] */
const join = (ts: [Q, string][]) => ts.filter(([c]) => c[0]).map(([c, s], i) => { const n = c[0] < 0, a: Q = [Math.abs(c[0]), c[1]]; const k = s && a[0] === 1 && a[1] === 1 ? '' : fr(a); return `${n ? '-' : i ? '+' : ''}${k}${s || ''}`; }).join('') || '0';
const poly = (p: Q[], v: string) => join(p.map((c, i): [Q, string] => [c, i === 0 ? '' : i === 1 ? v : `${v}^{${i}}`]).reverse());
const w = (f: string, k: number) => (k === 0 ? '' : k === 1 ? `\\${f} x` : `\\${f}^{${k}}x`);

export interface Plan { integrand: string; title: string; why: string; steps: { t: string; tex: string }[]; F: (x: number) => number }
export function trigPlan(m: number, n: number): Plan {
  const integrand = `${w('sin', m)}${m && n ? '\\,' : ''}${w('cos', n)}` || '1', val = (c: Q) => c[0] / c[1];
  if (m % 2 === 1 || n % 2 === 1) {
    // Tek kuvvetlerden küçüğünü feda et: daha az açılım
    const useSin = m % 2 === 1 && (n % 2 === 0 || m <= n), k = ((useSin ? m : n) - 1) / 2, other = useSin ? n : m;
    const [a, u] = useSin ? ['\\sin', '\\cos'] : ['\\cos', '\\sin'], s = useSin ? -1 : 1;
    let p = pow([[1, 1], [0, 1], [-1, 1]], k); p = [...Array.from({ length: other }, (): Q => [0, 1]), ...p];
    const P = [[0, 1] as Q, ...p.map((c, i) => mul(c, [s, i + 1]))];
    const oth = other ? `${u}${other > 1 ? `^{${other}}` : ''}x` : '';
    return {
      integrand, title: `${useSin ? 'sin' : 'cos'} kuvveti tek.`, why: `Bir ${useSin ? 'sin x' : 'cos x'} ayır (du olacak), kalan çift kuvveti ${useSin ? 'kosinüse' : 'sinüse'} çevir.`,
      steps: [
        { t: 'Bir tane ayır', tex: `\\int ${k ? `(1-${u}^2x)${k > 1 ? `^{${k}}` : ''}` : ''}${oth}\\;${a} x\\,dx` },
        { t: 'u dönüşümü', tex: `u=${u} x,\\ du=${useSin ? '-' : ''}${a} x\\,dx\\ \\Rightarrow\\ ${useSin ? '-' : ''}\\int ${p.filter((c) => c[0]).length > 1 ? `\\left(${poly(p, 'u')}\\right)` : poly(p, 'u') === '1' ? '' : poly(p, 'u')}\\,du` },
        { t: 'Kuvvet kuralı', tex: `${poly(P, 'u')}+C` },
        { t: 'x’e dön', tex: `${join(P.map((c, i): [Q, string] => [c, i === 1 ? `${u} x` : `${u}^{${i}}x`]).reverse())}+C` },
      ],
      F: (x) => { const t = useSin ? Math.cos(x) : Math.sin(x); return P.reduce((z, c, i) => z + val(c) * t ** i, 0); },
    };
  }
  // İkisi de çift: sin²=(1−c)/2, cos²=(1+c)/2 (c = cos2x); sonra katlı açılara indir
  const p = pmul(pow([[1, 2], [-1, 2]], m / 2), pow([[1, 2], [1, 2]], n / 2));
  // c^k → Σ cos(j·2x)
  let base: Q[] = [[1, 1]]; const H: Q[] = Array.from({ length: p.length }, () => [0, 1]);
  p.forEach((c) => {
    base.forEach((b, j) => { H[j] = add(H[j], mul(c, b)); });
    const nx: Q[] = Array.from({ length: base.length + 1 }, () => [0, 1]);
    base.forEach((b, j) => { if (j === 0) nx[1] = add(nx[1], b); else { nx[j + 1] = add(nx[j + 1], mul(b, [1, 2])); nx[j - 1] = add(nx[j - 1], mul(b, [1, 2])); } });
    base = nx;
  });
  const cosT = H.map((c, j): [Q, string] => [c, j ? `\\cos${2 * j}x` : '']), intT = H.map((c, j): [Q, string] => [j ? mul(c, [1, 2 * j]) : c, j ? `\\sin${2 * j}x` : 'x']);
  const trivial = !m && !n;
  return {
    integrand, title: trivial ? 'Kuvvet yok.' : 'İki kuvvet de çift.', why: trivial ? 'Sabitin integrali.' : 'Ayıracak tek çarpan yok; yarım açı formülleriyle kuvveti düşür.',
    steps: trivial ? [{ t: 'Sonuç', tex: 'x+C' }] : [
      { t: 'Yarım açı', tex: `\\int ${m ? `\\left(\\frac{1-\\cos2x}2\\right)${m > 2 ? `^{${m / 2}}` : ''}` : ''}${n ? `\\left(\\frac{1+\\cos2x}2\\right)${n > 2 ? `^{${n / 2}}` : ''}` : ''}dx` },
      { t: 'Aç ve katlı açılara indir', tex: `\\int\\left(${join(cosT)}\\right)dx` },
      { t: 'Terim terim al', tex: `${join(intT)}+C` },
    ],
    F: (x) => H.reduce((z, c, j) => z + val(c) * (j ? Math.sin(2 * j * x) / (2 * j) : x), 0),
  };
}
