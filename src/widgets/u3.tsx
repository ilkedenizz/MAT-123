import { useMemo, useState } from 'preact/hooks';
import { Tex } from '../components/ui';
import { differentiate, toTex, type DStep } from '../lib/math';
import Plot, { B, G, GRAY, O } from './Plot';
import { Check, Choice, deriv, FnInput, fun, nf, Play, Read, sg, Slider, tn, Try, useAnim, useFun, useYRange, Val } from './kit';

function KesenTeget({ kisa }: { kisa?: boolean }) {
  const [f, setF] = useFun(kisa ? 'x^2/2' : 'x^2'), [a, setA] = useState(1), [h, setH] = useState(2);
  const d = useMemo(() => deriv(f.node), [f.src]);
  const fa = f.f(a), fb = f.f(a + h), m = (fb - fa) / h, t = d.f(a);
  const an = useAnim((k) => setH(2 * (1 - k) + 0.01 * k), 4500);
  const yr = useYRange([f.f], [-3, 4], [f.src]);
  return (
    <>
      {!kisa && <FnInput value="x^2" on={setF} examples={['x^2', 'sqrt(x+3)', 'sin(2x)', '|x|']} />}
      <Plot x={[-3, 4]} y={yr} label="Kesen doğrusu ve teğet" curves={[{ f: f.f, color: G, label: 'f' }, { f: (x) => fa + m * (x - a), color: O, label: 'kesen', noHover: true }, ...(Number.isFinite(t) ? [{ f: (x: number) => fa + t * (x - a), color: GRAY, dash: true, label: 'teğet', noHover: true }] : [])]}
        segs={[{ a: [a, fa], b: [a + h, fa], color: B }, { a: [a + h, fa], b: [a + h, fb], color: B }]} pts={[{ x: a, y: fa, color: G, onDrag: (x) => setA(Math.max(-2.5, Math.min(2.5, Math.round(x * 20) / 20))) }, { x: a + h, y: fb, color: O, onDrag: (x) => { const v = Math.round((x - a) * 50) / 50; setH(Math.abs(v) < 0.01 ? 0.01 : Math.max(-2.5, Math.min(2.5, v))); } }]} />
      <Slider label="h" value={h} min={-2} max={2} step={0.01} on={(v) => setH(Math.abs(v) < 0.005 ? 0.005 : v)} />
      <Play a={an} label="h’yi sıfıra götür" />
      <Read><Tex s={`\\text{kesen eğimi}=\\frac{f(a+h)-f(a)}h=${tn(m)}`} /><Tex s={`\\text{teğet eğimi } f'(${tn(a, 2)})=${Number.isFinite(t) ? tn(t) : '\\text{yok}'}`} /></Read>
      <Try>{kisa ? 'Turuncu noktayı yeşile doğru sürükle: kesen doğrusu teğete dönüşür. Türev tam olarak budur.' : 'h’yi eksi yapıp öteki yandan yaklaş. Sonra |x| için a=0’da iki yandan gelen eğimleri karşılaştır.'}</Try>
    </>
  );
}

function TurevIzi({ f: init = 'x^3/3 - x', trig }: { f?: string; trig?: boolean }) {
  const [f, setF] = useFun(init), [x, setX] = useState(trig ? 0 : -2.4), [all, setAll] = useState(false);
  const R: [number, number] = trig ? [-Math.PI, 2 * Math.PI] : [-3, 3];
  const d = useMemo(() => deriv(f.node), [f.src]);
  const y = f.f(x), m = d.f(x), an = useAnim((k) => setX(R[0] + (R[1] - R[0]) * k), 7000);
  const y1 = useYRange([f.f], R, [f.src]), y2 = useYRange([d.f], R, [f.src]);
  const w = (R[1] - R[0]) / 9;
  return (
    <>
      <FnInput value={init} on={setF} examples={trig ? ['sin(x)', 'cos(x)', 'sin(2x)'] : ['x^3/3 - x', 'x^2', 'e^x', '|x|']} />
      <Plot x={R} y={y1} h={230} pi={trig} label="f ve teğeti" curves={[{ f: f.f, color: G, label: 'f' }]} segs={[{ a: [x - w, y - m * w], b: [x + w, y + m * w], color: O, w: 2.5 }]} pts={[{ x, y, color: G, onDrag: (v) => setX(v), label: `eğim ${nf(m, 2)}`, dx: 12, dy: 20 }]} />
      <Plot x={R} y={y2} h={200} pi={trig} label="f′ grafiği" curves={[{ f: d.f, color: O, label: 'f′', to: all ? undefined : x }]} segs={[{ a: [x, 0], b: [x, m], color: O }]} pts={[{ x, y: m, color: O }]} />
      <Slider label="x" value={x} min={R[0]} max={R[1]} on={setX} />
      <div class="satir"><Play a={an} label="Soldan sağa izle" /><Check label="f′’nün tamamını göster" on={all} set={setAll} /></div>
      <Read><Tex s={`f(x)=${f.tex}`} /><Tex s={`f'(x)=${d.tex}`} /></Read>
      <Try>{trig ? 'sin’in tepesinde turuncu nokta nerede? En dik yerinde nerede? Sonra cos(x)’i dene.' : 'Yukarıdaki eğrinin tepe ve çukurunda alttaki grafik ne yapıyor?'}</Try>
    </>
  );
}

function Carpim() {
  const [u, setU] = useState(3), [v, setV] = useState(2), [d, setD] = useState(1);
  const du = 0.8 * d, dv = 0.6 * d, an = useAnim((k) => setD(1 - 0.97 * k), 4500);
  const s1 = v * du, s2 = u * dv, c = du * dv;
  return (
    <>
      <Plot equal noAxes noHover x={[-0.4, 5]} y={[-0.4, 4]} label="Kenarları u ve v olan dikdörtgenin büyümesi" rects={[{ x: 0, y: 0, w: u, h: v, color: G, o: 0.18 }, { x: u, y: 0, w: du, h: v, color: O, o: 0.55 }, { x: 0, y: v, w: u, h: dv, color: B, o: 0.45 }, { x: u, y: v, w: du, h: dv, color: '#24332B', o: 0.5 }]}
        texts={[{ x: u / 2, y: v / 2, t: 'uv' }, { x: u / 2, y: -0.28, t: 'u' }, { x: -0.2, y: v / 2, t: 'v' }, { x: u + du / 2, y: -0.28, t: 'Δu' }, { x: u + du + 0.1, y: v + dv + 0.12, t: 'köşe', anchor: 'start' }]} />
      <div class="kaydiricilar"><Slider label="u" value={u} min={1} max={3.6} step={0.1} on={setU} /><Slider label="v" value={v} min={1} max={2.8} step={0.1} on={setV} /><Slider label="\Delta\text{ büyüklüğü}" value={d} min={0.02} max={1} on={setD} /></div>
      <Play a={an} label="Artışı küçült" />
      <Read><Tex s={`\\text{turuncu şerit } v\\,\\Delta u=${tn(s1)}`} /><Tex s={`\\text{mavi şerit } u\\,\\Delta v=${tn(s2)}`} /><Tex s={`\\text{köşe } \\Delta u\\,\\Delta v=${tn(c, 4)}`} /><strong>Köşenin eklenen alandaki payı: %{nf((100 * c) / (s1 + s2 + c), 1)}</strong></Read>
      <Try>Artışı küçült: şeritler küçülür ama köşe çok daha hızlı yok olur. Geriye u′v + uv′ kalır.</Try>
    </>
  );
}

function Adimlayici({ f: init = 'x^2*sin(3x)' }: { f?: string }) {
  const [f, setF] = useFun(init), [n, setN] = useState(1);
  const r = useMemo<{ steps: DStep[]; tex: string } | null>(() => { try { const { result, steps } = differentiate(f.node); return { steps, tex: toTex(result) }; } catch { return null; } }, [f.src]);
  const last = r ? r.steps.length : 0;
  return (
    <>
      <FnInput value={init} on={(g) => { setF(g); setN(1); }} label="y =" examples={['x^2*sin(3x)', 'ln(x^2+1)', 'e^(-x)/x', 'arctan(ln(x))', '(sin(x))^x']} />
      <div class="formul-satiri"><Tex s={`y=${f.tex}`} block /></div>
      {r ? <>
        <ol class="turev-adimlari">{r.steps.slice(0, n).map((s, i) => <li key={`${f.src}${i}`}><p><strong>{s.rule}</strong> <em lang="en">{s.en}</em></p><p>{s.why}</p><Tex s={s.tex} block /></li>)}
          {n > last && <li class="son"><p><strong>Düzenlenmiş sonuç</strong></p><Tex s={`y'=${r.tex}`} block /></li>}</ol>
        <div class="satir"><button type="button" class="dugme ana" disabled={n > last} onClick={() => setN(n + 1)}>{n >= last ? 'Sonucu göster' : `Sonraki adım (${n} / ${last})`}</button><button type="button" class="dugme sade" onClick={() => setN(n > last ? 1 : last + 1)}>{n > last ? 'Baştan' : 'Hepsini göster'}</button></div>
      </> : <p class="geri uyari">Bu ifadenin türevi alınamadı.</p>}
      <Try>Adım açmadan önce “hangi kural?” diye tahmin et. Sonra kendi ödev sorunu yaz.</Try>
    </>
  );
}

function Zincir() {
  const [x, setX] = useState(1), [dx, setDx] = useState(0.3), [k, setK] = useState('a');
  const M: Record<string, { u: string; y: string; ad: string }> = { a: { u: '3x+1', y: 'x^2', ad: '$(3x+1)^2$' }, b: { u: 'x^2', y: 'sin(x)', ad: '$\\sin(x^2)$' }, c: { u: '-x^2/2', y: 'e^x', ad: '$e^{-x^2/2}$' } };
  const g = useMemo(() => fun(M[k].u), [k]), F = useMemo(() => fun(M[k].y), [k]);
  const dg = useMemo(() => deriv(g.node), [g]), dF = useMemo(() => deriv(F.node), [F]);
  const u = g.f(x), u2 = g.f(x + dx), y = F.f(u), y2 = F.f(u2);
  const lane = (label: string, a: number, b: number, R: [number, number], c: string) => <Plot key={label} noHover x={R} y={[-0.55, 0.55]} h={74} label={`${label} ekseni`} noAxes segs={[{ a: [R[0], 0], b: [R[1], 0], w: 1 }, { a: [a, 0], b: [b, 0], color: c, w: 6 }]} pts={[{ x: a, y: 0, color: c, label: `${label} = ${nf(a, 2)}`, dy: -13 }, { x: b, y: 0, color: c, open: true }]} />;
  const R = (v: number, w: number): [number, number] => [v - w, v + w];
  return (
    <>
      <Choice label="y" value={k} on={setK} opts={Object.entries(M).map(([i, v]) => [i, v.ad])} />
      {lane('x', x, x + dx, R(0.5, 2.4), G)}
      <p class="ara-ok"><Tex s={`\\times\\ \\frac{\\Delta u}{\\Delta x}=${tn((u2 - u) / dx)}\\quad(u'=${tn(dg.f(x))})`} /></p>
      {lane('u', u, u2, k === 'a' ? [-6, 11] : k === 'b' ? [-1, 6] : [-3.4, 0.6], B)}
      <p class="ara-ok"><Tex s={`\\times\\ \\frac{\\Delta y}{\\Delta u}=${Math.abs(u2 - u) < 1e-12 ? '\\text{–}' : tn((y2 - y) / (u2 - u))}\\quad(\\tfrac{dy}{du}=${tn(dF.f(u))})`} /></p>
      {lane('y', y, y2, k === 'a' ? [-10, 90] : k === 'b' ? [-1.4, 1.6] : [-0.2, 1.4], O)}
      <div class="kaydiricilar"><Slider label="x" value={x} min={-1.5} max={2} step={0.05} on={setX} /><Slider label="\Delta x" value={dx} min={0.001} max={0.6} step={0.001} on={setDx} /></div>
      <Read><Tex s={`\\frac{\\Delta y}{\\Delta x}=${tn((y2 - y) / dx)}`} /><Tex s={`\\frac{dy}{du}\\cdot\\frac{du}{dx}=${tn(dF.f(u))}\\cdot ${dg.f(x) < 0 ? `(${tn(dg.f(x))})` : tn(dg.f(x))}=${tn(dF.f(u) * dg.f(x))}`} /></Read>
      <Try>Δx’i küçült: oranlar türevlere yerleşir. Toplam büyütme, iki büyütmenin çarpımıdır.</Try>
    </>
  );
}

type C2 = { ad: string; F: (x: number, y: number) => number; Fx: (x: number, y: number) => number; Fy: (x: number, y: number) => number; p: [number, number]; tex: string; r: number };
const EG: Record<string, C2> = {
  cember: { ad: '$x^2+y^2=25$', F: (x, y) => x * x + y * y - 25, Fx: (x) => 2 * x, Fy: (_, y) => 2 * y, p: [3, 4], tex: "2x+2yy'=0\\Rightarrow y'=-\\frac xy", r: 6 },
  elips: { ad: '$x^2+xy+y^2=3$', F: (x, y) => x * x + x * y + y * y - 3, Fx: (x, y) => 2 * x + y, Fy: (x, y) => x + 2 * y, p: [1, 1], tex: "2x+y+xy'+2yy'=0\\Rightarrow y'=-\\frac{2x+y}{x+2y}", r: 2.4 },
  yaprak: { ad: '$x^3+y^3=6xy$', F: (x, y) => x ** 3 + y ** 3 - 6 * x * y, Fx: (x, y) => 3 * x * x - 6 * y, Fy: (x, y) => 3 * y * y - 6 * x, p: [3, 3], tex: "3x^2+3y^2y'=6y+6xy'\\Rightarrow y'=\\frac{2y-x^2}{y^2-2x}", r: 4.2 },
};
/** F(x,y)=0 eğrisini kareler üzerinde yürüyerek parça parça çizer (marching squares). */
function contour(F: C2['F'], R: number): [number, number][][] {
  const n = 110, h = (2.6 * R) / n, o = -1.3 * R, out: [number, number][][] = [];
  const v = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => F(o + i * h, o + j * h + 1e-9)));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const c = [v[i][j], v[i + 1][j], v[i + 1][j + 1], v[i][j + 1]], P = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], e: [number, number][] = [];
    for (let k = 0; k < 4; k++) { const a = c[k], b = c[(k + 1) % 4]; if (a * b < 0) { const t = a / (a - b), p = P[k], q = P[(k + 1) % 4]; e.push([o + h * (p[0] + t * (q[0] - p[0])), o + h * (p[1] + t * (q[1] - p[1]))]); } }
    for (let k = 0; k + 1 < e.length; k += 2) out.push([e[k], e[k + 1]]);
  }
  return out;
}
function Kapali() {
  const [k, setK] = useState('cember'), c = EG[k], [p, setP] = useState<[number, number]>(c.p);
  const segs = useMemo(() => contour(c.F, c.r).map(([a, b]) => ({ a, b, color: G, w: 2 })), [k]);
  const snap = (x: number, y: number) => { for (let i = 0; i < 30; i++) { const f = c.F(x, y), gx = c.Fx(x, y), gy = c.Fy(x, y), g = gx * gx + gy * gy; if (g < 1e-9) break; x -= (f * gx) / g; y -= (f * gy) / g; } if (Math.abs(c.F(x, y)) < 1e-6 && Math.hypot(x, y) < c.r * 1.3) setP([x, y]); };
  const [x, y] = p, fy = c.Fy(x, y), fx = c.Fx(x, y), L = Math.hypot(fx, fy), dx = -fy / L, dy = fx / L, w = c.r * 0.55;
  const step = (s: number) => snap(x + s * dx * c.r * 0.04, y + s * dy * c.r * 0.04);
  const node = L < 1e-6;
  return (
    <>
      <Choice label="Eğri" value={k} on={(v) => { setK(v); setP(EG[v].p); }} opts={Object.entries(EG).map(([i, v]) => [i, v.ad])} />
      <Plot equal noHover x={[-c.r, c.r]} y={[-c.r, c.r]} h={340} label="Kapalı eğri ve teğeti" segs={[...segs, ...(node ? [] : [{ a: [x - dx * w, y - dy * w] as [number, number], b: [x + dx * w, y + dy * w] as [number, number], color: O, w: 2.5 }])]} pts={[{ x, y, color: O, label: `(${nf(x, 2)}; ${nf(y, 2)})`, onDrag: snap }]} />
      <div class="satir"><button type="button" class="dugme" onClick={() => step(-1)}>Eğride geri</button><button type="button" class="dugme" onClick={() => step(1)}>Eğride ileri</button></div>
      <Read><Tex s={c.tex} /><Tex s={`y'(${tn(x, 2)},\\,${tn(y, 2)})=${Math.abs(fy) < 0.02 * L ? '\\text{tanımsız (teğet düşey)}' : tn(-fx / fy)}`} /></Read>
      <Try>Noktayı paydanın sıfır olduğu yere götür. Teğet orada nasıl duruyor?</Try>
    </>
  );
}

function TersTeget() {
  const [k, setK] = useState('sin'), [t, setT] = useState(0.7);
  const M: Record<string, { f: (x: number) => number; d: (x: number) => number; g: (x: number) => number; R: [number, number]; fn: string; gn: string; form: (b: number) => string }> = {
    sin: { f: Math.sin, d: Math.cos, g: Math.asin, R: [-1.45, 1.45], fn: 'sin', gn: 'arcsin', form: (b) => `\\frac1{\\sqrt{1-(${tn(b, 2)})^2}}=${tn(1 / Math.sqrt(1 - b * b))}` },
    tan: { f: Math.tan, d: (x) => 1 / Math.cos(x) ** 2, g: Math.atan, R: [-1.2, 1.2], fn: 'tan', gn: 'arctan', form: (b) => `\\frac1{1+(${tn(b, 2)})^2}=${tn(1 / (1 + b * b))}` },
    exp: { f: Math.exp, d: Math.exp, g: (x) => (x > 0 ? Math.log(x) : NaN), R: [-2, 0.95], fn: 'eˣ', gn: 'ln', form: (b) => `\\frac1{${tn(b, 2)}}=${tn(1 / b)}` },
  };
  const c = M[k], a = Math.max(c.R[0], Math.min(c.R[1], t)), b = c.f(a), m = c.d(a);
  const HP = Math.PI / 2, u = 1 / Math.hypot(1, m);
  return (
    <>
      <Choice label="f" value={k} on={setK} opts={[['sin', '$\\sin x$'], ['tan', '$\\tan x$'], ['exp', '$e^x$']]} />
      <Plot equal x={[-3, 3]} y={[-2.7, 2.7]} h={330} label="f, tersi ve iki teğet" curves={[{ f: c.f, from: k === 'exp' ? undefined : -HP + 1e-6, to: k === 'exp' ? undefined : HP - 1e-6, color: G, label: c.fn }, { f: c.g, color: O, label: c.gn }, { f: (x) => x, color: GRAY, dash: true, noHover: true }]}
        segs={[{ a: [a - u, b - m * u], b: [a + u, b + m * u], color: G, w: 2.5 }, { a: [b - m * u, a - u], b: [b + m * u, a + u], color: O, w: 2.5 }]} pts={[{ x: a, y: b, color: G, onDrag: (x) => setT(x) }, { x: b, y: a, color: O }]} />
      <Slider label="a" value={a} min={c.R[0]} max={c.R[1]} on={setT} />
      <Read><Tex s={`f'(a)=${tn(m)}`} /><Tex s={`(f^{-1})'(b)=\\frac1{f'(a)}=${tn(1 / m)}`} /><Tex s={`b=${tn(b, 2)}\\ \\text{formülle: }${c.form(b)}`} /></Read>
      <Try>sin’i seçip a’yı π/2’ye yaklaştır: yeşil teğet yatıklaşırken turuncu teğet dikleşir. Türevdeki paydanın sıfırlandığı yer orası.</Try>
    </>
  );
}

function Dogrusal() {
  const [f, setF] = useFun('sqrt(x)'), [a, setA] = useState(4), [dx, setDx] = useState(2);
  const d = useMemo(() => deriv(f.node), [f.src]);
  const fa = f.f(a), m = d.f(a), x = a + dx, L = fa + m * dx, y = f.f(x);
  const w = Math.max(Math.abs(dx) * 1.6, 0.05), view: [number, number] = [a - w, a + w];
  const yr = useYRange([f.f, (t) => fa + m * (t - a)], view, [f.src, a, dx]);
  const lo = Math.min(fa, L, y), hi = Math.max(fa, L, y), p = (hi - lo || 1) * 0.6;
  const zoomY: [number, number] = Number.isFinite(lo) && Number.isFinite(hi) ? [lo - p, hi + p] : yr;
  return (
    <>
      <FnInput value="sqrt(x)" on={setF} examples={['sqrt(x)', 'x^3', 'sin(x)', 'ln(x)']} />
      <Plot x={view} y={zoomY} label="Eğri ve teğet doğrusuyla tahmin" curves={[{ f: f.f, color: G, label: 'f' }, { f: (t) => fa + m * (t - a), color: O, label: 'L (teğet)' }]} segs={[{ a: [a, fa], b: [x, fa], color: GRAY }, { a: [x, fa], b: [x, L], color: O, label: 'dy' }, { a: [x, L], b: [x, y], color: B, w: 4 }]} pts={[{ x: a, y: fa, color: G }, { x, y, color: G, label: 'f(x)' }, { x, y: L, color: O }]} />
      <div class="kaydiricilar"><Slider label="a" value={a} min={0.5} max={9} step={0.5} on={setA} /><Slider label="dx" value={dx} min={-3} max={3} step={0.01} on={(v) => setDx(v || 0.01)} /></div>
      <Read><Tex s={`L(x)=${tn(fa)}${sg(m)}(x-${tn(a)})`} /><Tex s={`L(${tn(x, 2)})=${tn(L, 5)}`} /><Tex s={`f(${tn(x, 2)})=${tn(y, 5)}`} /><Val k="\text{hata}" v={tn(Math.abs(L - y), 6)} /></Read>
      <Try>dx’i yarıya indir. Hata yarıya değil, yaklaşık dörtte birine iner. (Grafik, dx küçüldükçe kendiliğinden yakınlaşır.)</Try>
    </>
  );
}
export default { 'kesen-teget': KesenTeget, 'turev-izi': TurevIzi, 'carpim-kurali': Carpim, 'turev-adimlayici': Adimlayici, zincir: Zincir, 'kapali-egri': Kapali, 'ters-teget': TersTeget, 'dogrusal-yaklasim': Dogrusal };
