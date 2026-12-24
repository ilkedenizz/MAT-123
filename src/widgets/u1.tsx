import { useMemo, useState } from 'preact/hooks';
import { Tex } from '../components/ui';
import Plot, { B, G, GRAY, O } from './Plot';
import { Check, Choice, FnInput, fun, nf, Play, Read, sg, Slider, tn, Try, useAnim, useFun, useYRange, Val } from './kit';

/** Görünen aralıkta tanım kümesini tarar; uçları ikiye bölerek inceltir. */
function domainParts(f: (x: number) => number, a: number, b: number) {
  const ok = (x: number) => Number.isFinite(f(x)), n = 1200, parts: { a: number; b: number; ca: boolean; cb: boolean }[] = [];
  const edge = (l: number, r: number, lo: boolean) => { for (let k = 0; k < 50; k++) { const m = (l + r) / 2; if (ok(m) === lo) l = m; else r = m; } const m = (l + r) / 2, s = Math.round(m * 1e4) / 1e4; return Math.abs(m - s) < 1e-7 ? s : m; };
  let start: number | null = ok(a) ? -Infinity : null, px = a;
  for (let i = 1; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    if (ok(x) && !ok(px)) start = edge(px, x, false);
    if (!ok(x) && ok(px)) { const e = edge(px, x, true); parts.push({ a: start!, b: e, ca: ok(start!), cb: ok(e) }); start = null; }
    // Izgara noktasına denk gelmeyen tekil noktalar: değer sınırsız büyüyorsa böl
    if (ok(x) && ok(px) && Math.abs(f(x)) + Math.abs(f(px)) > 1) {
      const s = Math.round(((x + px) / 2) * 24) / 24;
      if (s > px && s < x && !ok(s)) { parts.push({ a: start!, b: s, ca: ok(start!), cb: false }); start = s; }
    }
    px = x;
  }
  if (start !== null) parts.push({ a: start, b: Infinity, ca: ok(start), cb: false });
  return parts.filter((p) => p.b > p.a || (p.ca && p.a === p.b));
}
const setTex = (ps: ReturnType<typeof domainParts>) => (ps.length ? ps.map((p) => `${p.ca ? '[' : '('}${tn(p.a)},\\,${tn(p.b)}${p.cb ? ']' : ')'}`).join('\\cup') : '\\varnothing');

function Gezgin({ f: init = 'sqrt(4-x^2)' }: { f?: string }) {
  const [f, setF] = useFun(init);
  const [x, setX] = useState(3);
  const y = f.f(x);
  const dom = useMemo(() => domainParts(f.f, -60, 60), [f.src]);
  const yr = useYRange([f.f], [-6, 6], [f.src]);
  return (
    <>
      <FnInput value={init} on={setF} examples={['sqrt(4-x^2)', '1/(x^2-1)', 'ln(x+2)', '|x|/x']} />
      <Plot x={[-6, 6]} y={yr} label={`y = ${f.src} grafiği`} curves={[{ f: f.f, color: G, label: 'f' }]} segs={[{ a: [x, -1e3], b: [x, 1e3], dash: true, color: O }]} pts={[{ x, y, color: O, label: Number.isFinite(y) ? `(${nf(x, 2)}; ${nf(y, 2)})` : '' }]} onX={setX} />
      <Slider label="x" value={x} min={-6} max={6} step={0.05} on={setX} />
      <Read>
        <Tex s={Number.isFinite(y) ? `f(${tn(x, 2)})=${tn(y)}` : `f(${tn(x, 2)})\\ \\text{tanımsız: } x\\notin D_f`} />
        <Tex s={`D_f=${setTex(dom)}`} />
      </Read>
      <Try>Düşey doğruyu gezdir. Eğriyi hiç iki kez kesiyor mu? Tanım kümesinin dışında ne oluyor?</Try>
    </>
  );
}

const BASES: Record<string, string> = { kare: 'x^2', kok: 'sqrt(x)', mutlak: 'abs(x)', kup: 'x^3', sin: 'sin(x)' };
function Donusum() {
  const [b0, setB0] = useState('kare');
  const [a, setA] = useState(1), [b, setB] = useState(1), [h, setH] = useState(2), [k, setK] = useState(0);
  const f = useMemo(() => fun(BASES[b0]), [b0]);
  const g = (x: number) => a * f.f(b * (x - h)) + k;
  const inner = `${b === 1 ? '' : b === -1 ? '-' : tn(b, 2)}${h === 0 ? 'x' : b === 1 ? `x${sg(-h, 1)}` : `(x${sg(-h, 1)})`}`;
  const words = [
    h ? `${nf(Math.abs(h), 1)} birim ${h > 0 ? 'sağa' : 'sola'}` : '', k ? `${nf(Math.abs(k), 1)} birim ${k > 0 ? 'yukarı' : 'aşağı'}` : '',
    Math.abs(a) !== 1 && a ? `düşeyde ${nf(Math.abs(a), 2)} kat` : '', a < 0 ? 'x eksenine göre yansıma' : '', Math.abs(b) !== 1 && b ? `yatayda ${nf(1 / Math.abs(b), 2)} kat` : '', b < 0 ? 'y eksenine göre yansıma' : '',
  ].filter(Boolean);
  const reset = () => { setA(1); setB(1); setH(0); setK(0); };
  return (
    <>
      <Choice label="f(x)" value={b0} on={setB0} opts={[['kare', '$x^2$'], ['kok', '$\\sqrt x$'], ['mutlak', '$|x|$'], ['kup', '$x^3$'], ['sin', '$\\sin x$']]} />
      <Plot x={[-7, 7]} y={[-5, 6]} label="Asıl ve dönüştürülmüş grafik" curves={[{ f: f.f, color: GRAY, dash: true, label: 'y = f(x)' }, { f: g, color: G, label: 'yeni grafik' }]}
        pts={[{ x: 0, y: f.f(0), color: GRAY }, { x: h, y: k + a * f.f(0), color: O, label: `(${nf(h, 1)}; ${nf(k + a * f.f(0), 1)})`, onDrag: (x, y) => { setH(Math.round(Math.max(-5, Math.min(5, x)) * 2) / 2); setK(Math.round(Math.max(-4, Math.min(4, y - a * f.f(0))) * 2) / 2); } }]} />
      <div class="kaydiricilar">
        <Slider label="h\ (\text{yatay})" value={h} min={-5} max={5} step={0.5} on={setH} /><Slider label="k\ (\text{düşey})" value={k} min={-4} max={4} step={0.5} on={setK} />
        <Slider label="a\ (\text{dış çarpan})" value={a} min={-3} max={3} step={0.25} on={setA} /><Slider label="b\ (\text{iç çarpan})" value={b} min={-3} max={3} step={0.25} on={setB} />
      </div>
      <Read><Tex s={`y=${a === 1 ? '' : a === -1 ? '-' : tn(a, 2)}f\\left(${inner}\\right)${k ? sg(k, 1) : ''}`} /><span>{words.length ? words.join(', ') : 'değişiklik yok'}</span><button type="button" class="dugme sade" onClick={reset}>Sıfırla</button></Read>
      <Try>Turuncu noktayı sürükle. h=2 yapınca formülde x−2 yazdığına ama grafiğin sağa gittiğine dikkat et.</Try>
    </>
  );
}

const PI = Math.PI;
function Cember() {
  const [deg, setDeg] = useState(150);
  const t = (deg * PI) / 180, c = Math.cos(t), s = Math.sin(t);
  const an = useAnim((k) => setDeg(Math.round(360 * k)), 7000);
  const special: Record<number, string> = { 0: '0', 30: '\\frac12', 45: '\\frac{\\sqrt2}2', 60: '\\frac{\\sqrt3}2', 90: '1' };
  const ref = deg % 180 <= 90 ? deg % 180 : 180 - (deg % 180);
  const ex = (v: number, key: number) => (special[key] !== undefined ? `${v < -1e-9 ? '-' : ''}${special[key]}` : tn(v));
  const g = ((n: number, d: number): number => (d ? ((x: number, y: number) => { while (y) [x, y] = [y, x % y]; return x; })(n, d) : 1))(deg, 180);
  const rad = deg === 0 ? '0' : `${deg / g === 1 ? '' : deg / g}\\pi${180 / g === 1 ? '' : `/${180 / g}`}`;
  const arc = Array.from({ length: 61 }, (_, i): [number, number] => [0.28 * Math.cos((t * i) / 60), 0.28 * Math.sin((t * i) / 60)]);
  const ratio = (n: number, d: number) => (Math.abs(d) < 1e-9 ? '\\text{tanımsız}' : tn(n / d));
  return (
    <>
      <div class="ikili">
        <Plot equal x={[-1.45, 1.45]} y={[-1.35, 1.35]} h={300} noHover label="Birim çember üzerinde açı" curves={[{ pts: Array.from({ length: 121 }, (_, i) => [Math.cos((i * PI) / 60), Math.sin((i * PI) / 60)] as [number, number]), color: GRAY }, { pts: arc, color: GRAY }]}
          segs={[{ a: [0, 0], b: [c, s], color: '#24332B' }, { a: [0, 0], b: [c, 0], color: B, w: 4 }, { a: [c, 0], b: [c, s], color: O, w: 4 }]}
          pts={[{ x: c, y: s, color: G, onDrag: (x, y) => { let d = (Math.atan2(y, x) * 180) / PI; if (d < 0) d += 360; const sn = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360].find((q) => Math.abs(q - d) < 3); setDeg((sn ?? Math.round(d)) % 360); } }]} />
        <Plot x={[0, 2 * PI]} y={[-1.35, 1.35]} h={300} pi label="Sinüs ve kosinüs dalgası" curves={[{ f: Math.sin, color: O, label: 'sin θ' }, { f: Math.cos, color: B, label: 'cos θ' }]} segs={[{ a: [t, 0], b: [t, s], color: O, w: 3 }]} pts={[{ x: t, y: s, color: O }, { x: t, y: c, color: B }]} />
      </div>
      <Slider label="\theta" value={deg} min={0} max={360} step={1} on={setDeg} fmt={(v) => `${v}°`} />
      <Read><Val k="\theta" v={`${deg}^\\circ=${rad}`} /><Val k="\cos\theta" v={ex(c, 90 - ref)} /><Val k="\sin\theta" v={ex(s, ref)} /><Val k="\tan\theta" v={ratio(s, c)} /><Val k="\cot\theta" v={ratio(c, s)} /><Val k="\sec\theta" v={ratio(1, c)} /><Val k="\csc\theta" v={ratio(1, s)} /></Read>
      <Play a={an} label="Bir tur döndür" />
      <Try>II. bölgeye geç. Yatay (mavi) kenar sola dönünce cos negatif olur, turuncu kenar hâlâ yukarıdadır.</Try>
    </>
  );
}

function UsLog({ mode = 'exp' }: { mode?: string }) {
  const [a, setA] = useState(2), [x, setX] = useState(0), [showD, setD] = useState(mode === 'slope');
  const f = (t: number) => a ** t, k = Math.log(a), m = f(x) * k;
  const near = Math.abs(a - Math.E) < 0.03;
  return (
    <>
      <Plot x={[-3.5, 3.5]} y={[-1, 7]} label="Üstel fonksiyon ve teğeti" curves={[{ f, color: G, label: `${nf(a, 2)}ˣ` }, ...(showD ? [{ f: (t: number) => f(t) * k, color: O, label: 'türevi' }] : []), { f: (t) => f(x) + m * (t - x), color: GRAY, dash: true, noHover: true }]} pts={[{ x, y: f(x), color: G, label: `eğim ${nf(m, 2)}`, dx: 12, dy: 20, onDrag: (t) => setX(Math.max(-3, Math.min(2.5, t))) }]} />
      <div class="kaydiricilar"><Slider label="a" value={a} min={0.3} max={4} step={0.01} on={(v) => setA(v === 1 ? 1.01 : v)} /><Slider label="x" value={x} min={-3} max={2.5} step={0.05} on={setX} /></div>
      <div class="satir"><button type="button" class="dugme" onClick={() => setA(Math.E)}>a = e yap</button><Check label="Türev grafiğini göster" on={showD} set={setD} /></div>
      <Read><Val k="f(x)" v={tn(f(x))} /><Val k="f'(x)" v={tn(m)} /><Val k="\dfrac{f'(x)}{f(x)}" v={`${tn(k)}=\\ln a`} /></Read>
      <Try>{mode === 'slope' ? 'x’i gezdir: eğimin değere oranı hiç değişmiyor. Bu oranı 1 yapan a’yı bul.' : 'a’yı 1’in altına indir: artış azalışa döner. Sonra x=0’da eğimi tam 1 yapan a’yı ara.'}{near && ' Buldun: a ≈ e. İki eğri üst üste geldi.'}</Try>
    </>
  );
}

function Ters() {
  const [k, setK] = useState('ustel'), [a, setA] = useState(1);
  const M: Record<string, [string, string, number, number]> = { ustel: ['e^x', 'ln(x)', -2.5, 1.8], kare: ['x^2', 'sqrt(x)', 0, 2.2], dogru: ['2x+3', '(x-3)/2', -4, 1] };
  const [fs, gs, lo, hi] = M[k];
  const f = useMemo(() => fun(fs), [fs]), g = useMemo(() => fun(gs), [gs]);
  const x = Math.max(lo, Math.min(hi, a)), y = f.f(x);
  return (
    <>
      <Choice label="f(x)" value={k} on={setK} opts={[['ustel', '$e^x$'], ['kare', '$x^2,\\ x\\ge0$'], ['dogru', '$2x+3$']]} />
      <Plot equal x={[-6, 6]} y={[-4, 6]} label="Fonksiyon ve tersi" curves={[{ f: f.f, from: k === 'kare' ? 0 : undefined, color: G, label: 'f' }, { f: g.f, color: O, label: 'f⁻¹' }, { f: (t) => t, color: GRAY, dash: true, label: 'y = x' }]} segs={[{ a: [x, y], b: [y, x], dash: true }]}
        pts={[{ x, y, color: G, label: `(${nf(x, 2)}; ${nf(y, 2)})`, onDrag: (t) => setA(Math.max(lo, Math.min(hi, t))) }, { x: y, y: x, color: O, label: `(${nf(y, 2)}; ${nf(x, 2)})` }]} />
      <Slider label="a" value={x} min={lo} max={hi} step={0.05} on={setA} />
      <Read><Tex s={`f(${tn(x, 2)})=${tn(y, 2)}`} /><Tex s={`f^{-1}(${tn(y, 2)})=${tn(x, 2)}`} /><Tex s={`f^{-1}(x)=${g.tex}`} /></Read>
      <Try>Yeşil noktayı sürükle. İki noktayı birleştiren kesikli çizgi y=x doğrusunu hep dik ve ortadan keser.</Try>
    </>
  );
}
export default { 'fonksiyon-gezgini': Gezgin, donusum: Donusum, 'birim-cember': Cember, 'us-log': UsLog, 'ters-fonksiyon': Ters };
