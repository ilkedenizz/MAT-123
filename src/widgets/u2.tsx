import { useMemo, useState } from 'preact/hooks';
import { Tex } from '../components/ui';
import Plot, { B, G, O } from './Plot';
import { Choice, FnInput, fun, nf, Play, Read, roots, Slider, tn, Try, useAnim, useFun, useYRange } from './kit';

const PRESETS: Record<string, { f: string; a: number; ad: string }> = {
  delik: { f: '(x^2-4)/(x-2)', a: 2, ad: 'Delik' }, mutlak: { f: '(x^2+2x-8)/abs(x-2)', a: 2, ad: 'İki taraf farklı' },
  sin: { f: 'sin(x)/x', a: 0, ad: 'sin x / x' }, sonsuz: { f: '1/(x-1)^2', a: 1, ad: 'Sonsuza kaçan' }, salin: { f: 'sin(1/x)', a: 0, ad: 'Salınan' },
};
/** Tek taraflı limiti sayısal olarak tahmin eder; karar veremezse null. */
export function sideLimit(f: (x: number) => number, a: number, s: 1 | -1): number | null {
  const v = [3, 4, 5, 6].map((k) => f(a + s * 10 ** -k));
  if (v.some(Number.isNaN)) return null;
  const d = v.slice(1).map((y, i) => Math.abs(y - v[i]));
  if (Math.abs(v[3]) > 100 && Math.abs(v[3]) > 2.5 * Math.abs(v[1])) return v[3] > 0 ? Infinity : -Infinity;
  if (d[2] < 1e-3 * Math.max(1, Math.abs(v[3])) && d[2] <= d[0] + 1e-9) { const r = Math.round(v[3] * 1e4) / 1e4; return Math.abs(r - v[3]) < 2e-4 ? r : v[3]; }
  return null;
}
function LimitGezgini({ preset = 'delik' }: { preset?: string }) {
  const [p, setP] = useState(preset), [f, setF] = useFun(PRESETS[preset].f), [a, setA] = useState(PRESETS[preset].a), [e, setE] = useState(0);
  const pick = (k: string) => { setP(k); setF(fun(PRESETS[k].f)); setA(PRESETS[k].a); setE(0); };
  const h = 2 * 10 ** (-e), l = a - h, r = a + h, yl = f.f(l), yr_ = f.f(r), fa = f.f(a);
  const L = sideLimit(f.f, a, -1), R = sideLimit(f.f, a, 1);
  const yr = useYRange([f.f], [a - 4, a + 4], [f.src, a]);
  const an = useAnim((k) => setE(4 * k), 5000);
  const same = L !== null && R !== null && (L === R || Math.abs(L - R) < 1e-3);
  const show = (v: number | null) => (v === null ? '\\text{bir sayıya yerleşmiyor}' : tn(v));
  const concl = L === null || R === null ? 'Değerler tek bir sayıya yerleşmiyor ya da fonksiyon o tarafta tanımsız: iki taraflı limit yok.'
    : same ? (Number.isFinite(L) ? 'İki taraf aynı sayıya gidiyor: limit var.' : 'İki taraf da aynı sonsuza kaçıyor; sonlu bir limit yok.') : 'İki taraf farklı yere gidiyor: limit yok.';
  return (
    <>
      <Choice label="Örnek" value={p} on={pick} opts={Object.entries(PRESETS).map(([k, v]) => [k, v.ad])} />
      <FnInput value={f.src} on={(g) => { setF(g); setP(''); }} />
      <Plot x={[a - 4, a + 4]} y={yr} label="x noktaya iki yandan yaklaşırken fonksiyon" curves={[{ f: f.f, color: G, label: 'f' }]} segs={[{ a: [a, -1e4], b: [a, 1e4], dash: true }, { a: [l, 0], b: [l, yl], color: B }, { a: [r, 0], b: [r, yr_], color: O }]}
        pts={[...(same && Number.isFinite(L!) && !Number.isFinite(fa) ? [{ x: a, y: L!, open: true, color: G }] : []), ...(Number.isFinite(fa) ? [{ x: a, y: fa, color: G }] : []), { x: l, y: yl, color: B, name: 'sol' }, { x: r, y: yr_, color: O }]} />
      <div class="kaydiricilar"><Slider label="a" value={a} min={-5} max={5} step={0.5} on={setA} /><Slider label="\text{uzaklık}\ h" value={e} min={0} max={5} step={0.01} on={setE} fmt={() => nf(h, 5)} /></div>
      <Play a={an} label="Yaklaş" />
      <div class="tablo dar"><table><thead><tr><th>Soldan</th><th>f</th><th>Sağdan</th><th>f</th></tr></thead><tbody>{[0.1, 0.01, 0.001].map((d) => <tr key={d}><td>{nf(a - d, 4)}</td><td>{nf(f.f(a - d), 5)}</td><td>{nf(a + d, 4)}</td><td>{nf(f.f(a + d), 5)}</td></tr>)}</tbody></table></div>
      <Read><Tex s={`x\\to ${tn(a)}^-:\\ ${show(L)}`} /><Tex s={`x\\to ${tn(a)}^+:\\ ${show(R)}`} /><Tex s={Number.isFinite(fa) ? `f(${tn(a)})=${tn(fa)}` : `f(${tn(a)})\\ \\text{tanımsız}`} /><strong>{concl}</strong></Read>
      <Try>“Yaklaş”a bas. Noktanın kendisinde fonksiyon tanımsız olsa bile iki yandaki değerler nereye gidiyor? (Sonuç sayısal gözlemdir, ispat değildir.)</Try>
    </>
  );
}

function Sandvic() {
  const [z, setZ] = useState(0);
  const w = 1.2 * 10 ** -z, an = useAnim((k) => setZ(2 * k), 6000);
  return (
    <>
      <Plot x={[-w, w]} y={[-w, w]} label="x·cos(1/x²) iki doğru arasında sıkışıyor" curves={[{ f: (x) => (x ? x * Math.cos(1 / (x * x)) : NaN), color: G, w: 1, label: 'x·cos(1/x²)' }, { f: (x) => Math.abs(x), color: O, label: '|x|' }, { f: (x) => -Math.abs(x), color: B, label: '−|x|' }]} noHover />
      <Slider label="\text{yakınlaştır}" value={z} min={0} max={2} on={setZ} fmt={(v) => `${nf(10 ** v, 0)} kat`} />
      <Play a={an} label="0’a yakınlaş" />
      <Read><Tex s={`-|x|\\le x\\cos\\tfrac1{x^2}\\le|x|`} /><Tex s={`|x|\\le ${tn(w, 4)}\\ \\Rightarrow\\ |f(x)|\\le ${tn(w, 4)}`} /></Read>
      <Try>Yakınlaştıkça salınım bitmiyor, hatta hızlanıyor; ama yüksekliği iki doğrunun arasına hapsolmuş durumda.</Try>
    </>
  );
}

const ED: Record<string, { f: string; a: number; L: number; ad: string }> = { dogru: { f: '2x-1', a: 2, L: 3, ad: '$2x-1,\\ a=2$' }, kare: { f: 'x^2', a: 2, L: 4, ad: '$x^2,\\ a=2$' }, kok: { f: 'sqrt(x)', a: 1, L: 1, ad: '$\\sqrt x,\\ a=1$' }, adim: { f: 'x+(x-1)/abs(x-1)', a: 1, L: 1, ad: 'limiti olmayan' } };
function EpsDelta() {
  const [k, setK] = useState('dogru'), [e, setE] = useState(1), [d, setD] = useState(0.9);
  const { f: src, a, L } = ED[k], f = useMemo(() => fun(src), [src]);
  // Bant dışına taşan ilk noktayı iki yanda ara
  const bad = useMemo(() => { for (let i = 1; i <= 2000; i++) { const t = (d * i) / 2001; for (const x of [a - t, a + t]) { const y = f.f(x); if (Number.isFinite(y) && Math.abs(y - L) >= e) return x; } } return null; }, [d, e, k]);
  const best = useMemo(() => { let i = 1; for (; i <= 4000; i++) { const t = (3 * i) / 4000; if ([a - t, a + t].some((x) => { const y = f.f(x); return Number.isFinite(y) && Math.abs(y - L) >= e; })) break; } return (3 * (i - 1)) / 4000; }, [e, k]);
  return (
    <>
      <Choice label="f" value={k} on={(v) => { setK(v); setD(0.9); setE(1); }} opts={Object.entries(ED).map(([i, v]) => [i, v.ad])} />
      <Plot x={[a - 2, a + 2]} y={[L - 3, L + 3]} label="Epsilon bandı ve delta aralığı" rects={[{ x: a - 5, y: L - e, w: 10, h: 2 * e, color: B, o: 0.12, stroke: false }, { x: a - d, y: L - 9, w: 2 * d, h: 18, color: O, o: 0.14, stroke: false }]} curves={[{ f: f.f, color: G, label: 'f' }]}
        segs={[{ a: [a - 5, L], b: [a + 5, L], dash: true }, { a: [a, L - 9], b: [a, L + 9], dash: true }]} pts={[...(bad !== null ? [{ x: bad, y: f.f(bad), color: O, label: 'bandın dışında' }] : []), { x: a, y: L, color: G, open: k === 'adim' }]} />
      <div class="kaydiricilar"><Slider label="\varepsilon\ (\text{mavi bant})" value={e} min={0.05} max={2} step={0.01} on={setE} /><Slider label="\delta\ (\text{turuncu aralık})" value={d} min={0.01} max={1.8} step={0.01} on={setD} /></div>
      <Read><strong>{bad === null ? 'Bu δ işe yarıyor: aralıktaki her x (a hariç) bandın içinde.' : 'Bu δ büyük: aralıkta banttan taşan bir x var.'}</strong>{best < 0.002 ? <span>Bu ε için hiçbir δ yetmiyor. Limit 1 değil!</span> : <Tex s={`\\text{en büyük } \\delta\\approx ${tn(best, 3)}`} />}</Read>
      <Try>ε’u küçült (rakibin hamlesi), sonra δ’yı küçülterek cevap ver. “Limiti olmayan”da ε=0,5 seç; kurtaran bir δ var mı?</Try>
    </>
  );
}

function Sonsuz() {
  const [n, setN] = useState(2), [m, setM] = useState(2), [a, setA] = useState(3), [b, setB] = useState(2), [z, setZ] = useState(0.7);
  const f = (x: number) => (a * x ** n + 4 * x - 5) / (b * x ** m + 1), X = 10 ** z;
  const lim = n < m ? 0 : n === m ? (n === 1 ? (a + 4) / b : a / b) : Infinity;
  const an = useAnim((k) => setZ(0.7 + 2.3 * k), 6000);
  const lead = n === 1 ? a + 4 : a;
  const top = n > m ? Math.abs(lead / b) * X ** (n - m) * 1.1 : Math.max(3.5, lim * 1.8);
  const t = (c: number, k: number) => `${tn(c)}x${k === 1 ? '' : `^${k}`}`;
  const num = n === 1 ? `${tn(a + 4)}x-5` : `${t(a, n)}+4x-5`;
  return (
    <>
      <div class="satir"><Choice label="pay derecesi" value={n} on={setN} opts={[[1, '1'], [2, '2'], [3, '3']]} /><Choice label="payda derecesi" value={m} on={setM} opts={[[1, '1'], [2, '2'], [3, '3']]} /></div>
      <Plot x={[0, X]} y={[Math.min(-1, -top * 0.15), top]} label="Rasyonel fonksiyonun uzak davranışı" curves={[{ f: (x) => (b * x ** m + 1 ? f(x) : NaN), color: G, label: 'f' }, ...(Number.isFinite(lim) ? [{ f: () => lim, color: O, dash: true, label: `y = ${nf(lim)}` }] : [])]} />
      <div class="kaydiricilar"><Slider label="\text{pay baş katsayısı}" value={a} min={1} max={6} step={1} on={setA} /><Slider label="\text{payda baş katsayısı}" value={b} min={1} max={6} step={1} on={setB} /><Slider label="\text{görünen } x" value={z} min={0.5} max={4} on={setZ} fmt={() => `0 – ${nf(X, 0)}`} /></div>
      <Play a={an} label="Uzaklaş" />
      <Read><Tex s={`f(x)=\\frac{${num}}{${t(b, m)}+1}`} /><Tex s={`f(${tn(X, 0)})\\approx ${tn(f(X))}`} /><Tex s={`\\lim_{x\\to\\infty}f=${n > m ? '+\\infty' : n < m ? '0' : lead % b ? `\\frac{${lead}}{${b}}` : tn(lead / b)}`} /></Read>
      <Try>Dereceleri eşitle: limit yalnız baş katsayılara bakar. Sonra paydayı bir derece artır.</Try>
    </>
  );
}

function Surekli() {
  const [a, setA] = useState(2);
  const l = 8, r = 6 * a, ok = Math.abs(l - r) < 0.06;
  return (
    <>
      <Plot x={[-1, 6]} y={[-3, 20]} label="Parçalı fonksiyonun iki parçası" curves={[{ f: (x) => x * x - 1, to: 3, color: G, label: 'x² − 1  (x < 3)' }, { f: (x) => 2 * a * x, from: 3, color: O, label: '2ax  (x ≥ 3)' }]} segs={[{ a: [3, l], b: [3, r], dash: true }]} pts={[{ x: 3, y: l, color: G, open: true }, { x: 3, y: r, color: O, onDrag: (_, y) => setA(Math.max(0, Math.min(3, Math.round((y / 6) * 100) / 100))) }]} />
      <Slider label="a" value={a} min={0} max={3} step={0.01} on={setA} />
      <Read><Tex s="\lim_{x\to3^-}f=3^2-1=8" /><Tex s={`f(3)=\\lim_{x\\to3^+}f=6a=${tn(r, 2)}`} /><strong>{ok ? 'Birleşti: 6a = 8, yani a = 4/3.' : `Arada ${nf(Math.abs(l - r), 2)} birimlik sıçrama var.`}</strong></Read>
      <Try>Turuncu parçayı sürükleyip boşluğu kapat. Sonra 6a = 8 denklemini çöz ve karşılaştır.</Try>
    </>
  );
}

function AraDeger() {
  const [f, setF] = useFun('x^3+x-6'), [h, setH] = useState<[number, number][]>([[0, 3]]);
  const [a, b] = h[h.length - 1], fa = f.f(a), fb = f.f(b), m = (a + b) / 2, fm = f.f(m);
  const cont = useMemo(() => { for (let i = 0; i <= 400; i++) if (!Number.isFinite(f.f(h[0][0] + ((h[0][1] - h[0][0]) * i) / 400))) return false; const r = roots((x) => 1 / f.f(x), h[0][0], h[0][1]).filter((x) => Math.abs(f.f(x)) > 1e3); return r.length === 0; }, [f.src, h[0][0], h[0][1]]);
  const ok = fa * fb < 0 && cont, w = b - a, view: [number, number] = [a - w * 0.25, b + w * 0.25];
  const yr = useYRange([f.f], view, [f.src, a, b]);
  return (
    <>
      <FnInput value="x^3+x-6" on={(g) => { setF(g); setH([h[0]]); }} examples={['x^3+x-6', 'cos(x)-x', '1/(x-1)']} />
      <Plot x={view} y={yr} label="İşaret değişen aralıkta kök" rects={[{ x: a, y: yr[0], w, h: yr[1] - yr[0], color: B, o: 0.08, stroke: false }]} curves={[{ f: f.f, color: G, label: 'f' }]} pts={[{ x: a, y: fa, color: B, label: fa < 0 ? '−' : '+' }, { x: b, y: fb, color: B, label: fb < 0 ? '−' : '+' }, ...(ok ? [{ x: m, y: fm, color: O, label: 'orta' }] : [])]} />
      {h.length === 1 && <div class="kaydiricilar"><Slider label="a" value={a} min={-4} max={3.5} step={0.25} on={(v) => setH([[v, Math.max(b, v + 0.25)]])} /><Slider label="b" value={b} min={-3.5} max={4} step={0.25} on={(v) => setH([[Math.min(a, v - 0.25), v]])} /></div>}
      <div class="satir"><button type="button" class="dugme ana" disabled={!ok || w < 1e-6} onClick={() => setH([...h, fm === 0 ? [m, m + 1e-9] : fa * fm < 0 ? [a, m] : [m, b]])}>Aralığı ikiye böl</button><button type="button" class="dugme sade" disabled={h.length === 1} onClick={() => setH([h[0]])}>Baştan</button></div>
      <Read><Tex s={`f(${tn(a, 5)})=${tn(fa, 4)}`} /><Tex s={`f(${tn(b, 5)})=${tn(fb, 4)}`} />{ok ? <strong>İşaretler zıt ve f sürekli: kök bu aralıkta. Belirsizlik {nf(w, 6)}.</strong> : <strong>{!cont ? 'f bu aralıkta sürekli değil; teorem kullanılamaz.' : 'İşaretler zıt değil; teorem bir şey söylemez (kök yine de olabilir).'}</strong>}</Read>
      <Try>Aralığı on kez böl: belirsizlik yaklaşık 1000 kat küçülür. Sonra 1/(x−1)’i dene; işaretler zıt ama kök yok.</Try>
    </>
  );
}
export default { 'limit-gezgini': LimitGezgini, sandvic: Sandvic, 'epsilon-delta': EpsDelta, 'sonsuz-limit': Sonsuz, sureklilik: Surekli, 'ara-deger': AraDeger };
