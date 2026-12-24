import { useMemo, useState } from 'preact/hooks';
import { Rich, Tex } from '../components/ui';
import Plot, { B, G, GRAY, O } from './Plot';
import { Choice, integrate, nf, nice, Play, Read, Slider, tn, Try, useAnim, Val } from './kit';
import { trigPlan } from './trig';

const YON = ['Tablo / kareye tamamla', 'Önce böl', 'u dönüşümü', 'Kısmi integrasyon', 'Trigonometrik özdeşlik', 'Trigonometrik dönüşüm', 'Basit kesirler'];
const TANI: { i: string; a: number; why: string }[] = [
  { i: '\\frac{x}{x^2+9}', a: 2, why: 'Paydanın türevi $2x$, payda $x$ var: $u=x^2+9$. Sonuç $\\frac12\\ln(x^2+9)+C$.' },
  { i: '\\frac{1}{x^2+9}', a: 0, why: 'Doğrudan tablo: $\\frac13\\arctan\\frac x3+C$.' },
  { i: '\\frac{x^2}{x^2+9}', a: 1, why: 'Dereceler eşit: $1-\\frac9{x^2+9}$. Sonuç $x-3\\arctan\\frac x3+C$.' },
  { i: '\\frac{1}{x^2-9}', a: 6, why: 'Payda $(x-3)(x+3)$: $\\frac16\\ln\\left|\\frac{x-3}{x+3}\\right|+C$.' },
  { i: 'x\\,e^{3x}', a: 3, why: 'Polinom × üstel, birbirinin türevi değiller: $u=x$. Sonuç $\\frac{xe^{3x}}3-\\frac{e^{3x}}9+C$.' },
  { i: 'x\\,e^{x^2}', a: 2, why: 'Üssün türevi dışarıda: $u=x^2$. Sonuç $\\frac12e^{x^2}+C$.' },
  { i: '\\sin^2x', a: 4, why: 'Çift kuvvet, yarım açı: $\\frac x2-\\frac{\\sin2x}4+C$.' },
  { i: '\\frac{1}{(x^2+4)^{3/2}}', a: 5, why: '$x=2\\tan\\theta$: $\\frac x{4\\sqrt{x^2+4}}+C$.' },
  { i: 'x\\sqrt{4-x^2}', a: 2, why: 'Kök var ama dışarıda $x$ de var: $u=4-x^2$ yeter. Sonuç $-\\frac13(4-x^2)^{3/2}+C$.' },
  { i: '\\frac{1}{x^2+4x+5}', a: 0, why: '$(x+2)^2+1$: $\\arctan(x+2)+C$.' },
  { i: '\\ln x', a: 3, why: '$u=\\ln x$, $dv=dx$: $x\\ln x-x+C$.' },
  { i: '\\tan^2x', a: 4, why: '$\\sec^2x-1$: $\\tan x-x+C$.' },
];
function Tanima() {
  const [q, setQ] = useState(0), [sel, setSel] = useState<number | null>(null), [sc, setSc] = useState<Record<number, boolean>>({}), it = TANI[q];
  const pick = (k: number) => { if (sc[q] === undefined) setSc({ ...sc, [q]: k === it.a }); setSel(k); };
  const go = (k: number) => { setQ(k); setSel(null); };
  const n = Object.keys(sc).length, r = Object.values(sc).filter(Boolean).length;
  return (
    <>
      <div class="numaralar">{TANI.map((_, k) => <button type="button" key={k} class={`${k === q ? 'simdi ' : ''}${sc[k] === undefined ? '' : sc[k] ? 'dogru' : 'yanlis'}`} aria-current={k === q} aria-label={`İntegral ${k + 1}`} onClick={() => go(k)}>{k + 1}</button>)}</div>
      <Tex s={`\\int ${it.i}\\,dx`} block />
      <p>Çözmeden önce karar ver: hangi yol?</p>
      <div class="secmece">{YON.map((y, k) => <button type="button" key={y} aria-pressed={sel === k} onClick={() => pick(k)}>{y}</button>)}</div>
      {sel !== null && <p role="status" class={`geri ${sel === it.a ? 'dogru' : 'ipucu'}`}>{sel === it.a ? <><strong>Doğru teşhis.</strong> <Rich s={it.why} /></> : <><strong>Daha kısa bir yol var.</strong> Payın, paydanın türevi olup olmadığına ve derecelere bir daha bak.</>}</p>}
      <div class="satir">{sel !== null && sel !== it.a && <button type="button" class="dugme sade" onClick={() => setSel(it.a)}>Cevabı göster</button>}{sel === it.a && q + 1 < TANI.length && <button type="button" class="dugme ana" onClick={() => go(q + 1)}>Sonraki</button>}<span class="soluk">{n > 0 && `İlk seçimde doğru: ${r} / ${n}`}</span></div>
    </>
  );
}

function KismiAlan() {
  const [a, setA] = useState(0.6), [b, setB] = useState(2.2);
  // u = x, v = e^x/2 : v(u) eğrisi u ekseninde
  const v = (u: number) => Math.exp(u) / 2, va = v(a), vb = v(b), I1 = va * 0 + integrate(v, a, b), I2 = b * vb - a * va - I1;
  const left: [number, number][] = [[0, va], ...Array.from({ length: 61 }, (_, i): [number, number] => { const u = a + ((b - a) * i) / 60; return [u, v(u)]; }), [0, vb]];
  return (
    <>
      <Plot x={[-0.35, 3]} y={[-0.7, 8]} label="uv dikdörtgeninin iki alana bölünmesi" areas={[{ f: v, from: a, to: b, color: O, o: 0.4 }]} polys={[{ pts: left, color: G, o: 0.35 }]} curves={[{ f: v, from: 0, to: 2.75, color: '#24332B', label: 'v = eᵘ/2' }]}
        segs={[{ a: [b, 0], b: [b, vb], dash: true }, { a: [0, vb], b: [b, vb], dash: true }, { a: [a, 0], b: [a, va], dash: true }, { a: [0, va], b: [a, va], dash: true }]} pts={[{ x: a, y: va, color: B, onDrag: (x) => setA(Math.max(0.1, Math.min(b - 0.1, x))) }, { x: b, y: vb, color: B, onDrag: (x) => setB(Math.min(2.7, Math.max(a + 0.1, x))) }]} texts={[{ x: (a + b) / 2, y: va / 2.4, t: '∫ v du' }, { x: Math.min(0.5, a * 0.6 + 0.15), y: (va + vb) / 2, t: '∫ u dv' }]} />
      <div class="kaydiricilar"><Slider label="u_1" value={a} min={0.1} max={2.4} step={0.05} on={(x) => setA(Math.min(x, b - 0.1))} /><Slider label="u_2" value={b} min={0.3} max={2.7} step={0.05} on={(x) => setB(Math.max(x, a + 0.1))} /></div>
      <Read><Tex s={`\\int u\\,dv=${tn(I2)}\\ (\\text{yeşil})`} /><Tex s={`\\int v\\,du=${tn(I1)}\\ (\\text{turuncu})`} /><Tex s={`[uv]=${tn(b * vb)}-${tn(a * va)}=${tn(b * vb - a * va)}`} /></Read>
      <Try>Yeşil + turuncu, büyük dikdörtgen eksi küçük dikdörtgene hep eşit. Yeşili istiyorsan turuncuyu çıkar: ∫u dv = uv − ∫v du.</Try>
    </>
  );
}

function TrigGuc() {
  const [m, setM] = useState(3), [n, setN] = useState(2), [k, setK] = useState(1);
  const p = useMemo(() => trigPlan(m, n), [m, n]);
  return (
    <>
      <div class="kaydiricilar"><Slider label="m\ (\sin)" value={m} min={0} max={5} step={1} on={(v) => { setM(v); setK(1); }} /><Slider label="n\ (\cos)" value={n} min={0} max={5} step={1} on={(v) => { setN(v); setK(1); }} /></div>
      <Tex s={`\\int ${p.integrand}\\,dx`} block />
      <p class="geri ipucu"><strong>{p.title}</strong> {p.why}</p>
      <ol class="turev-adimlari">{p.steps.slice(0, k).map((s, i) => <li key={i}><p>{s.t}</p><Tex s={s.tex} block /></li>)}</ol>
      <div class="satir"><button type="button" class="dugme ana" disabled={k >= p.steps.length} onClick={() => setK(k + 1)}>{k >= p.steps.length ? 'Tamamlandı' : `Sonraki adım (${k} / ${p.steps.length})`}</button></div>
      <Try>m = 3, n = 3 seç: iki yol da açık. Sonra ikisini de çift yap ve stratejinin değiştiğini gör.</Try>
    </>
  );
}

function Ucgen() {
  const [k, setK] = useState('sin'), [a, setA] = useState(2), [x, setX] = useState(1.2);
  const lim = k === 'sin' ? a * 0.97 : 6, lo = k === 'sec' ? a * 1.03 : 0.1, X = Math.max(lo, Math.min(k === 'sec' ? 6 + a * 0.2 : lim, x));
  // [yatay, düşey, hipotenüs]
  const T = k === 'sin' ? { h: Math.sqrt(a * a - X * X), v: X, c: a, root: 'h', th: Math.asin(X / a) } : k === 'tan' ? { h: a, v: X, c: Math.hypot(a, X), root: 'c', th: Math.atan(X / a) } : { h: a, v: Math.sqrt(X * X - a * a), c: X, root: 'v', th: Math.acos(a / X) };
  const names = { sin: { h: '√(a²−x²)', v: 'x', c: 'a' }, tan: { h: 'a', v: 'x', c: '√(a²+x²)' }, sec: { h: 'a', v: '√(x²−a²)', c: 'x' } }[k as 'sin'];
  const rt = { sin: '\\sqrt{a^2-x^2}', tan: '\\sqrt{a^2+x^2}', sec: '\\sqrt{x^2-a^2}' }[k as 'sin'], sub = { sin: 'x=a\\sin\\theta', tan: 'x=a\\tan\\theta', sec: 'x=a\\sec\\theta' }[k as 'sin'], res = { sin: 'a\\cos\\theta', tan: 'a\\sec\\theta', sec: 'a\\tan\\theta' }[k as 'sin'];
  const L = { h: k === 'sin' ? `\\sqrt{a^2-x^2}` : 'a', v: k === 'sec' ? `\\sqrt{x^2-a^2}` : 'x', c: k === 'sin' ? 'a' : k === 'tan' ? '\\sqrt{a^2+x^2}' : 'x' };
  const M = Math.max(T.h, T.v) * 1.15 + 0.6;
  return (
    <>
      <Choice label="Kök" value={k} on={setK} opts={[['sin', '$\\sqrt{a^2-x^2}$'], ['tan', '$\\sqrt{a^2+x^2}$'], ['sec', '$\\sqrt{x^2-a^2}$']]} />
      <Plot equal noAxes noHover x={[-M * 0.35, M * 1.3]} y={[-M * 0.18, M]} h={290} label="Dönüşüme karşılık gelen dik üçgen" polys={[{ pts: [[0, 0], [T.h, 0], [T.h, T.v]], color: G, o: 0.12 }]} segs={[{ a: [0, 0], b: [T.h, 0], color: T.root === 'h' ? O : G, w: 3 }, { a: [T.h, 0], b: [T.h, T.v], color: T.root === 'v' ? O : G, w: 3 }, { a: [0, 0], b: [T.h, T.v], color: T.root === 'c' ? O : G, w: 3 }]}
        texts={[{ x: T.h / 2, y: -M * 0.08, t: names.h }, { x: T.h + M * 0.03, y: T.v / 2, t: names.v, anchor: 'start' }, { x: T.h / 2 - M * 0.04, y: T.v / 2 + M * 0.05, t: names.c, anchor: 'end' }, { x: M * 0.12, y: M * 0.03 * Math.min(1, T.th * 2), t: 'θ' }]} />
      <div class="kaydiricilar"><Slider label="a" value={a} min={1} max={4} step={0.5} on={setA} /><Slider label="x" value={X} min={lo} max={k === 'sin' ? lim : 6} step={0.01} on={setX} /></div>
      <Read><Tex s={`${sub}\\ \\Rightarrow\\ ${rt}=${res}`} /><Tex s={`\\sin\\theta=\\frac{${L.v}}{${L.c}}=${tn(T.v / T.c)}`} /><Tex s={`\\cos\\theta=\\frac{${L.h}}{${L.c}}=${tn(T.h / T.c)}`} /><Tex s={`\\tan\\theta=\\frac{${L.v}}{${L.h}}=${tn(T.v / T.h)}`} /><Val k="\theta" v={`${tn(T.th)}\\text{ rad}`} /></Read>
      <Try>Turuncu kenar hep köklü olan. Üç dönüşümde kökün hangi kenara (komşu, karşı, hipotenüs) yerleştiğine bak.</Try>
    </>
  );
}

function BasitKesir() {
  const [p, setP] = useState(3), [q, setQ] = useState(1), [r, setR] = useState(1), [s, setS] = useState(-3), [k, setK] = useState(1);
  const s2 = s === r ? r + 1 : s, A = (p * r + q) / (r - s2), Bc = (p * s2 + q) / (s2 - r);
  const fx = (c: number) => (c === 0 ? 'x' : `(x${c > 0 ? `-${c}` : `+${-c}`})`), N = `${p === 1 ? '' : p === -1 ? '-' : p}x${q ? (q > 0 ? `+${q}` : q) : ''}`;
  const num = p === 0 ? String(q) : N, par = (v: number) => (v < 0 ? `(${v})` : String(v));
  const pl = (c: string) => (c.startsWith('-') ? c : `+${c}`), ln = (c: number) => `\\ln|${c === 0 ? 'x' : `x${c > 0 ? `-${c}` : `+${-c}`}`}|`;
  const co = (v: number) => (Math.abs(v) === 1 ? (v < 0 ? '-' : '') : nice(v));
  const steps = [
    { t: 'Paydaları at', x: `${num}=A${fx(s2)}+B${fx(r)}` },
    { t: `x = ${r} koy: B’li terim susar`, x: `${par(p)}\\cdot${par(r)}${q >= 0 ? '+' : ''}${q}=A\\cdot${par(r - s2)}\\ \\Rightarrow\\ A=${nice(A)}` },
    { t: `x = ${s2} koy: A’lı terim susar`, x: `${par(p)}\\cdot${par(s2)}${q >= 0 ? '+' : ''}${q}=B\\cdot${par(s2 - r)}\\ \\Rightarrow\\ B=${nice(Bc)}` },
    { t: 'İntegre et', x: `\\int=${A ? `${co(A)}${ln(r)}` : ''}${Bc ? (A ? pl(co(Bc) || '+').replace('++', '+') : co(Bc)) + ln(s2) : ''}+C` },
  ];
  const f = (x: number) => (p * x + q) / ((x - r) * (x - s2));
  return (
    <>
      <div class="kaydiricilar"><Slider label="p" value={p} min={-5} max={5} step={1} on={setP} /><Slider label="q" value={q} min={-9} max={9} step={1} on={setQ} /><Slider label="\text{1. kök}" value={r} min={-4} max={4} step={1} on={setR} /><Slider label="\text{2. kök}" value={s2} min={-4} max={5} step={1} on={setS} /></div>
      <Tex block s={`\\frac{${num}}{${fx(r)}${fx(s2)}}=\\frac{A}{${fx(r).replace(/[()]/g, '')}}+\\frac{B}{${fx(s2).replace(/[()]/g, '')}}`} />
      <ol class="turev-adimlari">{steps.slice(0, k).map((z, i) => <li key={i}><p>{z.t}</p><Tex s={z.x} block /></li>)}</ol>
      <div class="satir"><button type="button" class="dugme ana" disabled={k >= 4} onClick={() => setK(k + 1)}>{k >= 4 ? 'Tamamlandı' : `Sonraki adım (${k} / 4)`}</button><button type="button" class="dugme sade" onClick={() => setK(1)}>Baştan</button></div>
      <Plot x={[-6, 6]} y={[-8, 8]} h={250} label="Kesir ve iki parçası" curves={[{ f, color: '#24332B', label: 'kesrin kendisi', w: 2.5 }, { f: (x) => A / (x - r), color: G, dash: true, label: 'A’lı parça' }, { f: (x) => Bc / (x - s2), color: O, dash: true, label: 'B’li parça' }]} />
      <Try>Grafikte her parça, kendi kökünün yakınında kesrin davranışını tek başına üstlenir.</Try>
    </>
  );
}

function HasOlmayan() {
  const [tip, setT] = useState('uzak'), [p, setP] = useState(2), [z, setZ] = useState(0.6), an = useAnim((k) => setZ(0.1 + 2.9 * k), 6000);
  const far = tip === 'uzak', b = 10 ** z, a = 10 ** -z, f = (x: number) => x ** -p;
  const I = far ? (Math.abs(p - 1) < 1e-9 ? Math.log(b) : (b ** (1 - p) - 1) / (1 - p)) : Math.abs(p - 1) < 1e-9 ? -Math.log(a) : (1 - a ** (1 - p)) / (1 - p);
  const conv = far ? p > 1 : p < 1, L = Math.abs(1 / (1 - p));
  const Acc = (t: number) => (far ? (Math.abs(p - 1) < 1e-9 ? t * Math.LN10 : (10 ** (t * (1 - p)) - 1) / (1 - p)) : Math.abs(p - 1) < 1e-9 ? t * Math.LN10 : (1 - 10 ** (-t * (1 - p))) / (1 - p));
  const top = conv ? Math.min(12, L * 1.25) : 8;
  return (
    <>
      <Choice label="Sorunlu uç" value={tip} on={setT} opts={[['uzak', '$\\int_1^\\infty$'], ['yakin', '$\\int_0^1$']]} />
      <Plot x={far ? [0, Math.max(4, Math.min(20, b * 1.15))] : [0, 1.3]} y={far ? [0, 1.6] : [0, 9]} h={210} label="1/x üzeri p altındaki alan" areas={[{ f, from: far ? 1 : a, to: far ? b : 1, color: conv ? G : O, o: 0.35 }]} curves={[{ f, from: 0.001, color: '#24332B', label: `1/x^${nf(p, 2)}` }]} />
      <Plot x={[0, 3.1]} y={[0, top]} h={170} label="Biriken alan" curves={[{ f: Acc, to: z, color: conv ? G : O, label: far ? 'b = 10ᵗ iken alan' : 'a = 10⁻ᵗ iken alan' }, ...(conv && L < 12 ? [{ f: () => L, color: GRAY, dash: true, label: `sınır ${nf(L, 3)}` }] : [])]} pts={[{ x: z, y: Math.min(top, I), color: conv ? G : O }]} />
      <div class="kaydiricilar"><Slider label="p" value={p} min={0.2} max={3} step={0.05} on={setP} /><Slider label={far ? 'b' : 'a'} value={z} min={0.1} max={3} on={setZ} fmt={() => nf(far ? b : a, far ? 1 : 4)} /></div>
      <Play a={an} label={far ? 'b’yi sonsuza götür' : 'a’yı sıfıra götür'} />
      <Read><Tex s={far ? `\\int_1^{${tn(b, 1)}}\\frac{dx}{x^{${tn(p, 2)}}}=${tn(I)}` : `\\int_{${tn(a, 4)}}^1\\frac{dx}{x^{${tn(p, 2)}}}=${tn(I)}`} /><strong>{conv ? `Yakınsak, değeri ${nf(L, 3)}.` : 'Iraksak: alan her sınırı aşar.'}</strong></Read>
      <Try>p = 1 her iki uçta da ıraksaktır. p’yi 1’in biraz üstüne ve altına al; iki uçta durum tam tersine döner.</Try>
    </>
  );
}
export default { 'integral-tanima': Tanima, 'kismi-alan': KismiAlan, 'trig-guc': TrigGuc, ucgen: Ucgen, 'basit-kesir': BasitKesir, 'has-olmayan': HasOlmayan };
