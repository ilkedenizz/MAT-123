import { useMemo, useState } from 'preact/hooks';
import { Tex } from '../components/ui';
import Plot, { B, G, GRAY, O } from './Plot';
import { Choice, fun, integrate, nf, nice, Play, Read, Slider, tn, Try, useAnim } from './kit';

function Optim() {
  const [P, setP] = useState(40), [river, setR] = useState('hayir'), [x0, setX] = useState(4);
  const s = river === 'evet', top = s ? P / 2 : P / 2, x = Math.min(x0, top), y = s ? P - 2 * x : P / 2 - x;
  const A = (t: number) => t * (s ? P - 2 * t : P / 2 - t), xs = s ? P / 4 : P / 4, M = A(xs), an = useAnim((t) => setX(top * t), 5000);
  const d = Math.max(P / 2, s ? P * 0.7 : 0);
  return (
    <>
      <Choice label="Durum" value={river} on={setR} opts={[['hayir', 'dört kenar tel'], ['evet', 'bir kenar duvar']]} />
      <div class="ikili">
        <Plot equal noAxes noHover x={[-d * 0.12, d * 1.05]} y={[-d * 0.12, d * 0.62]} h={250} label="Dikdörtgen bahçe" rects={[{ x: 0, y: 0, w: y, h: x, color: G, o: 0.25 }]} segs={[{ a: [0, x], b: [y, x], color: s ? GRAY : G, w: s ? 7 : 3 }, { a: [0, 0], b: [y, 0], color: G, w: 3 }, { a: [0, 0], b: [0, x], color: G, w: 3 }, { a: [y, 0], b: [y, x], color: G, w: 3 }]} texts={[{ x: y / 2, y: x / 2, t: `alan ${nf(x * y, 1)}` }, { x: y / 2, y: -d * 0.07, t: `y = ${nf(y, 1)}` }, { x: -d * 0.05, y: x / 2, t: `x` }]} />
        <Plot x={[0, top]} y={[0, M * 1.2]} h={250} label="Alan fonksiyonu" curves={[{ f: A, color: G, label: 'A(x)' }]} segs={[{ a: [x - top * 0.12, x * y - top * 0.12 * (s ? P - 4 * x : P / 2 - 2 * x)], b: [x + top * 0.12, x * y + top * 0.12 * (s ? P - 4 * x : P / 2 - 2 * x)], color: O, w: 2.5 }]} pts={[{ x, y: x * y, color: G, onDrag: (t) => setX(Math.round(Math.max(0, Math.min(top, t)) * 10) / 10) }]} />
      </div>
      <div class="kaydiricilar"><Slider label="x" value={x} min={0} max={top} step={0.1} on={setX} /><Slider label="\text{tel uzunluğu}" value={P} min={20} max={80} step={4} on={setP} /></div>
      <Play a={an} label="Bütün dikdörtgenleri dolaş" />
      <Read><Tex s={s ? `A(x)=x(${P}-2x)` : `A(x)=x(${P / 2}-x)`} /><Tex s={`A'(x)=${s ? `${P}-4x` : `${P / 2}-2x`}=${tn(s ? P - 4 * x : P / 2 - 2 * x, 1)}`} />{Math.abs(x - xs) < 0.06 && <strong>Tepe: x = {nf(xs)}, y = {nf(s ? P - 2 * xs : P / 2 - xs)}, alan {nf(M)}.</strong>}</Read>
      <Try>Turuncu teğet yatay olana kadar x’i oynat. Duvarlı durumda en iyi şekil artık kare değil; neden?</Try>
    </>
  );
}

const CIS: Record<string, { R: string; r: string; a: number; b: number; ad: string; H: number }> = {
  pul: { R: 'x', r: 'x^2', a: 0, b: 1, ad: '$y=x,\\ y=x^2$', H: 1.25 }, cos: { R: 'cos(x)', r: '0', a: 0, b: Math.PI / 2, ad: '$y=\\cos x$', H: 1.25 }, kok: { R: 'sqrt(x)', r: '0', a: 0, b: 4, ad: '$y=\\sqrt x$', H: 2.5 }, kure: { R: 'sqrt(1-x^2)', r: '0', a: -1, b: 1, ad: '$y=\\sqrt{1-x^2}$', H: 1.25 },
};
function Donel() {
  const [k, setK] = useState('pul'), [t, setT] = useState(0.6), [w, setW] = useState(1), c = CIS[k], an = useAnim((q) => setW(q), 3500);
  const R = useMemo(() => fun(c.R), [k]), r = useMemo(() => fun(c.r), [k]), x = c.a + (c.b - c.a) * t, Ro = R.f(x), ri = r.f(x);
  const pad = (c.b - c.a) * 0.2, sq = 0.22, th = w * 2 * Math.PI;
  const V = integrate((z) => Math.PI * (R.f(z) ** 2 - r.f(z) ** 2), c.a, c.b), part = integrate((z) => Math.PI * (R.f(z) ** 2 - r.f(z) ** 2), c.a, x);
  // Dönme açısı: kesit halkaları elips olarak görünür
  const U = (c.b - c.a) * sq, ring = (z: number, rad: number, to = th) => Array.from({ length: 49 }, (_, i): [number, number] => { const q = (to * i) / 48; return [z + (rad / c.H) * U * Math.sin(q), rad * Math.cos(q)]; });
  const zs = Array.from({ length: 13 }, (_, i) => c.a + ((c.b - c.a) * i) / 12);
  const lines = [1, 2, 3, 4, 5, 6, 7].map((i) => (i / 8) * 2 * Math.PI).filter((q) => q <= th);
  const disk = [...ring(x, Ro, 2 * Math.PI)], hole = ring(x, ri, 2 * Math.PI);
  return (
    <>
      <Choice label="Bölge" value={k} on={setK} opts={Object.entries(CIS).map(([i, v]) => [i, v.ad])} />
      <Plot x={[c.a - pad, c.b + pad]} y={[-c.H, c.H]} h={310} noHover label="Dönel cisim ve bir pul"
        areas={[{ f: R.f, g: r.f, from: c.a, to: c.b, color: G, o: 0.3 }]} curves={[...zs.map((z) => ({ pts: ring(z, R.f(z)), color: '#A9BDAE', w: 1 })), ...lines.map((q) => ({ pts: zs.map((z): [number, number] => [z + (R.f(z) / c.H) * U * Math.sin(q), R.f(z) * Math.cos(q)]), color: '#A9BDAE', w: 1 })), { f: R.f, from: c.a, to: c.b, color: G, label: 'dış yarıçap R' }, ...(c.r === '0' ? [] : [{ f: r.f, from: c.a, to: c.b, color: B, label: 'iç yarıçap r' }]), ...(w > 0.98 ? [{ f: (z: number) => -R.f(z), from: c.a, to: c.b, color: '#A9BDAE', w: 1 }, { pts: hole, color: B, w: ri > 0.01 ? 2 : 0 }, { pts: disk, color: O, w: 2.5 }] : [])]}
        polys={w > 0.98 ? [{ pts: [...disk, ...[...hole].reverse()], color: O, o: 0.35 }] : []} segs={[{ a: [x, ri], b: [x, Ro], color: O, w: 4 }]} />
      <div class="kaydiricilar"><Slider label="x" value={t} min={0} max={1} on={setT} fmt={() => nf(x, 2)} /><Slider label="\text{dönme}" value={w} min={0} max={1} on={setW} fmt={(v) => `${nf(v * 360, 0)}°`} /></div>
      <Play a={an} label="Döndür" />
      <Read><Tex s={`\\text{pulun alanı}=\\pi(R^2-r^2)=\\pi(${tn(Ro)}^2-${tn(ri)}^2)=${tn(Math.PI * (Ro * Ro - ri * ri))}`} /><Tex s={`\\text{buraya kadar hacim}=${tn(part)}`} /><Tex s={`V=${nice(V / Math.PI)}\\pi\\approx ${tn(V)}`} /></Read>
      <Try>İlk örnekte (R−r)² ile R²−r²’yi x = 0,5’te elle hesapla. Hangisi pulun gerçek alanı?</Try>
    </>
  );
}

const KAR: Record<string, { f: string; g: string; ad: string; gn: string; v: 'yak' | 'irak' | 'sessiz' | 'yok'; why: string }> = {
  a: { f: 'x/(2x^3+1)', g: '1/(2x^2)', ad: '$\\frac x{2x^3+1}$', gn: '1/(2x²)', v: 'yak', why: 'f, yakınsak bir fonksiyonun altında: f de yakınsak.' },
  b: { f: '(2+sin(x))/x', g: '1/x', ad: '$\\frac{2+\\sin x}x$', gn: '1/x', v: 'irak', why: 'f, ıraksak bir fonksiyonun üstünde: f de ıraksak.' },
  c: { f: 'e^(-x^2)', g: 'e^(-x)', ad: '$e^{-x^2}$', gn: 'e⁻ˣ', v: 'yak', why: 'x ≥ 1’de e^(−x²) ≤ e^(−x): yakınsak.' },
  d: { f: '1/sqrt(x^2+x)', g: '1/x', ad: '$\\frac1{\\sqrt{x^2+x}}$', gn: '1/x', v: 'sessiz', why: 'f, ıraksak olanın altında: doğrudan test sessiz. Ama f/g → 1, limit karşılaştırmaya göre ıraksak.' },
};
function Karsilastirma() {
  const [k, setK] = useState('a'), [z, setZ] = useState(0.8), c = KAR[k], b = 10 ** z, an = useAnim((q) => setZ(0.1 + 2.4 * q), 5000);
  const f = useMemo(() => fun(c.f), [k]), g = useMemo(() => fun(c.g), [k]);
  const acc = (h: (x: number) => number) => (t: number) => integrate((s) => h(Math.exp(s)) * Math.exp(s), 0, t * Math.LN10, 160);
  const Af = useMemo(() => acc(f.f), [f]), Ag = useMemo(() => acc(g.f), [g]), top = Math.max(Af(2.5), Ag(2.5)) * 1.15, H = Math.max(f.f(1), g.f(1)) * 1.15;
  return (
    <>
      <Choice label="f" value={k} on={setK} opts={Object.entries(KAR).map(([i, v]) => [i, v.ad])} />
      <Plot x={[0.6, Math.max(5, Math.min(14, b * 1.1))]} y={[0, H]} h={220} label="f ve karşılaştırma fonksiyonu" areas={[{ f: f.f, from: 1, to: b, color: G, o: 0.3 }]} curves={[{ f: f.f, from: 0.6, color: G, label: 'f' }, { f: g.f, from: 0.6, color: O, label: `g = ${c.gn}` }]} segs={[{ a: [1, 0], b: [1, H], dash: true }]} />
      <Plot x={[0, 2.6]} y={[0, top]} h={180} label="1’den b’ye kadar biriken alanlar" curves={[{ f: Af, to: z, color: G, label: '∫f (b = 10ᵗ)' }, { f: Ag, to: z, color: O, label: '∫g' }]} />
      <Slider label="b" value={z} min={0.1} max={2.5} on={setZ} fmt={() => nf(b, 1)} />
      <Play a={an} label="b’yi büyüt" />
      <Read><Tex s={`\\int_1^b f=${tn(Af(z))}`} /><Tex s={`\\int_1^b g=${tn(Ag(z))}`} /><Tex s={`\\frac{f(b)}{g(b)}=${tn(f.f(b) / g.f(b))}`} /><strong>{c.why}</strong></Read>
      <Try>Son örneğe geç: yeşil hep turuncunun altında ama bu hiçbir şey kanıtlamıyor. f/g oranına bak.</Try>
    </>
  );
}
export default { optimizasyon: Optim, 'donel-cisim': Donel, karsilastirma: Karsilastirma };
