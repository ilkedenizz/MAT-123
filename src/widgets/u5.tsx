import { useMemo, useState } from 'preact/hooks';
import { Rich, Tex } from '../components/ui';
import Plot, { B, G, GRAY, O } from './Plot';
import { Choice, FnInput, integrate, nf, nice, Play, Read, roots, sg, Slider, tn, Try, useAnim, useFun, useYRange, Val } from './kit';

function Ilkel() {
  const [c, setC] = useState(0), [x, setX] = useState(1);
  const F = (t: number) => t ** 3 / 3 - t, m = x * x - 1, fam = [-3, -2, -1, 0, 1, 2, 3];
  return (
    <>
      <Plot x={[-3, 3]} y={[-4.5, 4.5]} label="Aynı türevli eğriler ailesi" curves={[...fam.map((k) => ({ f: (t: number) => F(t) + k, color: '#B9C4BB', w: 1.2, noHover: true })), { f: (t) => F(t) + c, color: G, label: 'F(x) + C', w: 2.5 }]}
        segs={[...fam, c].map((k) => ({ a: [x - 0.45, F(x) + k - 0.45 * m] as [number, number], b: [x + 0.45, F(x) + k + 0.45 * m] as [number, number], color: O, w: k === c ? 3 : 1.5 }))} pts={[{ x, y: F(x) + c, color: G, label: `(${nf(x, 1)}; ${nf(F(x) + c, 2)})`, onDrag: (t, y) => { const q = Math.max(-2.8, Math.min(2.8, Math.round(t * 10) / 10)); setX(q); setC(Math.max(-3.5, Math.min(3.5, Math.round((y - F(q)) * 20) / 20))); } }]} />
      <div class="kaydiricilar"><Slider label="C" value={c} min={-3.5} max={3.5} step={0.05} on={setC} /><Slider label="x" value={x} min={-2.8} max={2.8} step={0.1} on={setX} /></div>
      <Read><Tex s={`F(x)=\\frac{x^3}3-x${c ? sg(c, 2) : ''}`} /><Tex s={`F'(${tn(x, 1)})=x^2-1=${tn(m, 2)}\\ \\text{(C’den bağımsız)}`} /></Read>
      <Try>Yeşil noktayı (1; 2)’ye sürükle. “F(1)=2” koşulu, ailenin içinden tek bir C seçer. Hangisi?</Try>
    </>
  );
}

const KINDS: [string, string][] = [['sol', 'sol uç'], ['orta', 'orta nokta'], ['sag', 'sağ uç']];
function Riemann({ mode = 'sum' }: { mode?: string }) {
  const sgn = mode === 'signed';
  const [f, setF] = useFun(sgn ? 'x^2-2x' : 'x^2'), [a, setA] = useState(sgn ? -1 : 0), [b, setB] = useState(sgn ? 3 : 2), [n, setN] = useState(sgn ? 12 : 4), [k, setK] = useState(sgn ? 'orta' : 'sag');
  const dx = (b - a) / n, off = k === 'sol' ? 0 : k === 'sag' ? 1 : 0.5;
  const rects = Array.from({ length: n }, (_, i) => { const y = f.f(a + (i + off) * dx); return { x: a + i * dx, y: 0, w: dx, h: Number.isFinite(y) ? y : 0, color: y >= 0 ? G : O, o: 0.3, stroke: n < 80 }; });
  const s = rects.reduce((t, r) => t + r.h * dx, 0), I = integrate(f.f, a, b, 2000);
  const pos = integrate((x) => Math.max(0, f.f(x)), a, b, 2000), bad = rects.some((_, i) => !Number.isFinite(f.f(a + (i + off) * dx))) || !Number.isFinite(f.f(a)) || !Number.isFinite(f.f(b));
  const pad = (b - a) * 0.15 + 0.2, yr = useYRange([f.f], [a - pad, b + pad], [f.src, a, b]);
  const an = useAnim((t) => setN(Math.max(1, Math.round(4 * 40 ** t))), 5000);
  return (
    <>
      <FnInput value={sgn ? 'x^2-2x' : 'x^2'} on={setF} examples={sgn ? ['x^2-2x', 'sin(x)', 'x^3'] : ['x^2', '6-x', 'sqrt(x+1)', 'sin(x)']} />
      <Choice label="Yükseklik" value={k} on={setK} opts={KINDS} />
      <Plot x={[a - pad, b + pad]} y={yr} label="Riemann toplamı dikdörtgenleri" rects={rects} curves={[{ f: f.f, color: '#24332B', label: 'f' }]} />
      <div class="kaydiricilar"><Slider label="n" value={n} min={1} max={160} step={1} on={setN} /><Slider label="a" value={a} min={-3} max={3} step={0.25} on={(v) => { setA(v); if (v >= b) setB(v + 0.25); }} /><Slider label="b" value={b} min={-2.75} max={5} step={0.25} on={(v) => { setB(v); if (v <= a) setA(v - 0.25); }} /></div>
      <Play a={an} label="Dikdörtgenleri incelt" />
      {bad ? <p class="geri uyari">f bu aralıkta her yerde tanımlı değil; toplam anlamlı değil.</p> : <Read><Val k="\Delta x" v={tn(dx, 4)} /><Tex s={`\\sum f(x_k)\\Delta x=${tn(s, 4)}`} /><Tex s={`\\int_{${tn(a)}}^{${tn(b)}}f\\,dx\\approx ${tn(I, 4)}`} /><Val k="\text{fark}" v={tn(s - I, 4)} />{sgn && <Tex s={`${tn(pos, 3)}-${tn(pos - I, 3)}=${tn(I, 3)}\\ \\text{(üst − alt)}`} />}</Read>}
      <Try>{sgn ? 'Turuncu dikdörtgenler eksi sayılır. a’yı ve b’yi oynatıp integrali 0 yapmayı dene; alan 0 olmadığı hâlde.' : 'Aynı n için sol, sağ ve orta noktayı karşılaştır. Hangisi gerçeğe en yakın? 6−x’te sol uç neden fazla sayıyor?'}</Try>
    </>
  );
}

function Birikim() {
  const [f, setF] = useFun('2-x'), [x, setX] = useState(1.5), [h, setH] = useState(0.5);
  const A = (t: number) => integrate(f.f, 0, t, 120), an = useAnim((t) => setX(4 * t), 7000);
  const y1 = useYRange([f.f], [-0.3, 5], [f.src]), y2 = useYRange([A], [0, 4.5], [f.src]);
  const strip = (integrate(f.f, x, x + h, 60)) / h;
  return (
    <>
      <FnInput value="2-x" on={setF} label="f(t) =" examples={['2-x', 'sin(2x)', 'x^2/4', 'e^(-x)']} />
      <Plot x={[-0.3, 5]} y={y1} h={220} label="f ve biriken alan" areas={[{ f: (t) => Math.max(0, f.f(t)), from: 0, to: x, color: G, o: 0.3 }, { f: (t) => Math.min(0, f.f(t)), from: 0, to: x, color: O, o: 0.35 }, { f: f.f, from: x, to: x + h, color: B, o: 0.4 }]} curves={[{ f: f.f, color: '#24332B', label: 'f' }]} pts={[{ x, y: 0, color: G, onDrag: (t) => setX(Math.max(0, Math.min(4, t))) }]} />
      <Plot x={[-0.3, 5]} y={y2} h={200} label="Birikim fonksiyonu A" curves={[{ f: A, from: 0, to: x, color: G, label: 'A(x) = biriken alan' }]} segs={[{ a: [x - 0.5, A(x) - 0.5 * f.f(x)], b: [x + 0.5, A(x) + 0.5 * f.f(x)], color: O, w: 2.5 }]} pts={[{ x, y: A(x), color: G, label: `eğim ${nf(f.f(x), 2)}`, dx: 12, dy: 20 }]} />
      <div class="kaydiricilar"><Slider label="x" value={x} min={0} max={4} on={setX} /><Slider label="h\ (\text{mavi şerit})" value={h} min={0.01} max={1} on={setH} /></div>
      <Play a={an} label="Alanı biriktir" />
      <Read><Val k="A(x)" v={tn(A(x))} /><Tex s={`\\frac{A(x+h)-A(x)}h=${tn(strip)}`} /><Val k="f(x)" v={tn(f.f(x))} /></Read>
      <Try>h’yi küçült: şeridin ortalama yüksekliği f(x)’e yerleşir, yani A′(x)=f(x). f sıfırı kestiğinde A ne yapıyor?</Try>
    </>
  );
}

interface UOpt { u: string; ok: boolean; why: string }
const US: { i: string; opts: UOpt[]; steps: string[] }[] = [
  { i: 'x\\,e^{x^2}', opts: [{ u: 'x^2', ok: true, why: 'Türevi $2x$; dışarıda $x$ var, yalnız sabit 2 eksik.' }, { u: 'x', ok: false, why: 'Hiçbir şey değişmez; yalnız harf değişir.' }, { u: 'e^{x^2}', ok: false, why: '$du=2xe^{x^2}dx$. Şans eseri bu da yürür ($\\int\\frac12du$), ama önce üssü görmek daha geneldir.' }], steps: ['$u=x^2,\\quad du=2x\\,dx,\\quad x\\,dx=\\frac12du$', '$\\int e^{x^2}\\cdot x\\,dx=\\frac12\\int e^u\\,du$', '$=\\frac12e^u+C$', '$=\\frac12e^{x^2}+C$'] },
  { i: '\\dfrac{\\ln x}{x}', opts: [{ u: '\\ln x', ok: true, why: 'Türevi $\\frac1x$ ve tam olarak dışarıda duruyor.' }, { u: '\\frac1x', ok: false, why: '$du=-\\frac1{x^2}dx$; integralde $\\frac1{x^2}$ yok.' }, { u: 'x', ok: false, why: 'Hiçbir şey değişmez.' }], steps: ['$u=\\ln x,\\quad du=\\frac{dx}x$', '$\\int u\\,du$', '$=\\frac{u^2}2+C$', '$=\\frac{(\\ln x)^2}2+C$'] },
  { i: '\\cos^3x\\,\\sin x', opts: [{ u: '\\cos x', ok: true, why: 'Türevi $-\\sin x$; dışarıda $\\sin x$ var.' }, { u: '\\sin x', ok: false, why: '$du=\\cos x\\,dx$ olur; geriye $\\cos^2x=1-u^2$ kalır. Çözülür ama uzar.' }, { u: '\\cos^3x', ok: false, why: '$du=-3\\cos^2x\\sin x\\,dx$; $\\cos^2x$ integralde fazladan yok.' }], steps: ['$u=\\cos x,\\quad du=-\\sin x\\,dx$', '$-\\int u^3\\,du$', '$=-\\frac{u^4}4+C$', '$=-\\frac{\\cos^4x}4+C$'] },
  { i: 'x\\sqrt{x+1}', opts: [{ u: 'x+1', ok: true, why: '$du=dx$; dışarıdaki $x$ de $u-1$ olarak yazılır.' }, { u: '\\sqrt{x+1}', ok: true, why: 'Bu da olur: $u^2=x+1$, $2u\\,du=dx$. Aşağıda $u=x+1$ yolu var.' }, { u: 'x^2', ok: false, why: '$x+1$’i $u$ cinsinden yazmak kök üstüne kök getirir.' }], steps: ['$u=x+1,\\quad du=dx,\\quad x=u-1$', '$\\int(u-1)u^{1/2}du=\\int(u^{3/2}-u^{1/2})du$', '$=\\frac25u^{5/2}-\\frac23u^{3/2}+C$', '$=\\frac25(x+1)^{5/2}-\\frac23(x+1)^{3/2}+C$'] },
  { i: '\\dfrac{x}{x^2+4}', opts: [{ u: 'x^2+4', ok: true, why: 'Paydanın türevi $2x$, payda $x$ var.' }, { u: 'x', ok: false, why: 'Hiçbir şey değişmez.' }, { u: '\\frac x2', ok: false, why: 'Bu, payda $x$ yokken ($\\arctan$ kalıbı) işe yarardı.' }], steps: ['$u=x^2+4,\\quad du=2x\\,dx$', '$\\frac12\\int\\frac{du}u$', '$=\\frac12\\ln|u|+C$', '$=\\frac12\\ln(x^2+4)+C$'] },
];
function Degisken() {
  const [q, setQ] = useState(0), [sel, setSel] = useState<number | null>(null), [n, setN] = useState(0), it = US[q];
  const go = (k: number) => { setQ(k); setSel(null); setN(0); };
  return (
    <>
      <div class="numaralar">{US.map((_, k) => <button type="button" key={k} class={k === q ? 'simdi' : ''} aria-current={k === q} onClick={() => go(k)} aria-label={`İntegral ${k + 1}`}>{k + 1}</button>)}</div>
      <Tex s={`\\int ${it.i}\\,dx`} block />
      <p>u olarak neyi seçersin?</p>
      <div class="secmece">{it.opts.map((o, k) => <button type="button" key={k} aria-pressed={sel === k} onClick={() => { setSel(k); setN(o.ok ? 1 : 0); }}><Tex s={`u=${o.u}`} /></button>)}</div>
      {sel !== null && <p class={`geri ${it.opts[sel].ok ? 'dogru' : 'ipucu'}`} role="status"><strong>{it.opts[sel].ok ? 'İşe yarar.' : 'En iyi seçim değil.'}</strong> <Rich s={it.opts[sel].why} /></p>}
      {n > 0 && <ol class="turev-adimlari">{it.steps.slice(0, n).map((s, k) => <li key={k}><p>{['u ve du', 'Çevir', 'İntegralini al', 'x’e dön'][k]}</p><Rich s={s} block /></li>)}</ol>}
      {n > 0 && <div class="satir"><button type="button" class="dugme ana" disabled={n >= it.steps.length} onClick={() => setN(n + 1)}>{n >= it.steps.length ? 'Tamamlandı' : 'Sonraki adım'}</button>{n >= it.steps.length && q + 1 < US.length && <button type="button" class="dugme" onClick={() => go(q + 1)}>Sonraki integral</button>}</div>}
    </>
  );
}

function EgrilerArasi() {
  const [f, setF] = useFun('2x-x^2'), [g, setG] = useFun('2x-1'), [x, setX] = useState(0);
  const cr = useMemo(() => roots((t) => f.f(t) - g.f(t), -8, 8), [f.src, g.src]);
  const [a, b] = cr.length > 1 ? [cr[0], cr[cr.length - 1]] : [0, 1], w = (b - a) * 0.4 + 0.3;
  const p = Math.max(a, Math.min(b, x)), an = useAnim((t) => setX(a + (b - a) * t), 5000);
  const yr = useYRange([f.f, g.f], [a - w, b + w], [f.src, g.src, a, b]), many = cr.length > 1;
  const parts = many ? cr.slice(1).map((r, i) => ({ a: cr[i], b: r, v: integrate((t) => f.f(t) - g.f(t), cr[i], r) })) : [];
  const tot = parts.reduce((s, q) => s + Math.abs(q.v), 0), part = integrate((t) => Math.abs(f.f(t) - g.f(t)), a, p, 600), top = f.f(p) >= g.f(p);
  return (
    <>
      <FnInput value="2x-x^2" on={setF} label="f(x) =" examples={['2x-x^2', 'x', 'x^3']} /><FnInput value="2x-1" on={setG} label="g(x) =" examples={['2x-1', 'x^2', 'x']} />
      <Plot x={[a - w, b + w]} y={yr} label="İki eğri arasındaki bölge" areas={many ? [{ f: f.f, g: g.f, from: a, to: p, color: G, o: 0.35 }, { f: f.f, g: g.f, from: p, to: b, color: GRAY, o: 0.15 }] : []} curves={[{ f: f.f, color: G, label: 'f' }, { f: g.f, color: O, label: 'g' }]} segs={many ? [{ a: [p, f.f(p)], b: [p, g.f(p)], color: '#24332B', w: 4 }] : []} pts={cr.slice(0, 8).map((c) => ({ x: c, y: f.f(c), color: B }))} />
      {many ? <><Slider label="x" value={p} min={a} max={b} step={(b - a) / 200} on={setX} /><Play a={an} label="Şeritleri topla" />
        <Read><Tex s={`x=${cr.map(nice).join(',\\ ')}`} /><Tex s={`\\text{şerit}=${top ? 'f-g' : 'g-f'}=${tn(Math.abs(f.f(p) - g.f(p)))}`} /><Tex s={`\\text{biriken}=${tn(part)}`} /><Tex s={`\\text{toplam alan}=${nice(tot)}\\approx ${tn(tot, 4)}`} />{parts.length > 1 && <strong>Eğriler ortada yer değiştiriyor: {parts.length} parça ayrı hesaplanmalı. Tek integral {nf(parts.reduce((s, q) => s + q.v, 0))} verirdi.</strong>}</Read></>
        : <p class="geri uyari">Bu iki eğri −8 ile 8 arasında en az iki noktada kesişmiyor; aralarında kapalı bir bölge yok.</p>}
      <Try>f = x³, g = x yaz: şeridi ortadan geçirince üstteki eğri değişir.</Try>
    </>
  );
}
export default { 'ilkel-ailesi': Ilkel, riemann: Riemann, birikim: Birikim, 'degisken-degistirme': Degisken, 'egriler-arasi': EgrilerArasi };
