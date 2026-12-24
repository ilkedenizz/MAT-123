import { useMemo, useState } from 'preact/hooks';
import { Tex } from '../components/ui';
import { toTex } from '../lib/math';
import { analyze } from './analyze';
import Plot, { B, G, GRAY, O } from './Plot';
import { Choice, deriv, FnInput, fun, nf, nice, Play, Read, roots, Slider, tn, Try, useAnim, useFun, useYRange } from './kit';

function Ekstremum() {
  const [f, setF] = useFun('x^3-3x+1'), [a, setA] = useState(0), [b, setB] = useState(2);
  const an = useMemo(() => { try { return analyze(f.node, 6); } catch { return null; } }, [f.src]);
  const cont = useMemo(() => { for (let i = 0; i <= 600; i++) { const y = f.f(a + ((b - a) * i) / 600); if (!Number.isFinite(y) || Math.abs(y) > 1e5) return false; } return !an?.holes.some((x) => x >= a && x <= b); }, [f.src, a, b, an]);
  const cand = [a, ...(an ? [...an.ext.map((e) => e.x), ...an.flat] : []).filter((x) => x > a && x < b).sort((p, q) => p - q), b];
  const ys = cand.map(f.f), hi = Math.max(...ys), lo = Math.min(...ys);
  const yr = useYRange([f.f], [-3, 4], [f.src]);
  const kind = (x: number) => (x === a || x === b ? 'uç nokta' : Math.abs(an!.d1(x)) < 1e-4 ? "f′ = 0" : "f′ yok");
  return (
    <>
      <FnInput value="x^3-3x+1" on={setF} examples={['x^3-3x+1', 'cbrt(x^2)', 'x^3', '1/x']} />
      <Plot x={[-3, 4]} y={yr} label="Kapalı aralıkta ekstremum adayları" rects={[{ x: a, y: yr[0], w: b - a, h: yr[1] - yr[0], color: GRAY, o: 0.1, stroke: false }]} curves={[{ f: f.f, color: GRAY, w: 1.5, noHover: true }, { f: f.f, from: a, to: b, color: G, w: 2.5, label: `f, [${nf(a)}; ${nf(b)}]` }]}
        pts={cont ? cand.map((x, i) => ({ x, y: ys[i], color: ys[i] === hi ? O : ys[i] === lo ? B : G, label: ys[i] === hi ? 'mutlak maks.' : ys[i] === lo ? 'mutlak min.' : undefined, dy: ys[i] === lo ? 20 : -10 })) : []} />
      <div class="kaydiricilar"><Slider label="a" value={a} min={-3} max={3.5} step={0.25} on={(v) => { setA(v); if (v >= b) setB(v + 0.25); }} /><Slider label="b" value={b} min={-2.75} max={4} step={0.25} on={(v) => { setB(v); if (v <= a) setA(v - 0.25); }} /></div>
      {cont ? <div class="tablo dar"><table><thead><tr><th>Aday x</th><th>Neden aday?</th><th>f(x)</th><th /></tr></thead><tbody>{cand.map((x, i) => <tr key={x}><td>{nf(x)}</td><td>{kind(x)}</td><td>{nf(ys[i])}</td><td>{ys[i] === hi ? 'en büyük' : ys[i] === lo ? 'en küçük' : ''}</td></tr>)}</tbody></table></div>
        : <p class="geri uyari">f bu aralıkta sürekli değil. Ekstremum Değer Teoremi garanti vermez; yöntem uygulanamaz.</p>}
      <Try>b’yi 1’den 3’e doğru oynat: maksimum ne zaman uç noktaya geçiyor? Sonra x³’te kritik noktanın kazanamadığına bak.</Try>
    </>
  );
}

function Ortalama() {
  const [f, setF] = useFun('x^3-x'), [a, setA] = useState(-1), [b, setB] = useState(2);
  const d = useMemo(() => deriv(f.node), [f.src]);
  const fa = f.f(a), fb = f.f(b), m = (fb - fa) / (b - a);
  const cs = useMemo(() => roots((x) => d.f(x) - m, a + 1e-6, b - 1e-6).filter((c) => Math.abs(d.f(c) - m) < 1e-4), [f.src, a, b]);
  const bad = useMemo(() => { try { const n = analyze(f.node, 6); const all = [...n.holes, ...n.breaks.filter((x) => Number.isFinite(f.f(x)) && !Number.isFinite(d.f(x)))]; return all.find((x) => (n.holes.includes(x) ? x >= a && x <= b : x > a && x < b)); } catch { return undefined; } }, [f.src, a, b]);
  const yr = useYRange([f.f], [-3, 4], [f.src]);
  return (
    <>
      <FnInput value="x^3-x" on={setF} examples={['x^3-x', 'x^2', 'sqrt(x+3)', '|x|', '1/x']} />
      <Plot x={[-3, 4]} y={yr} label="Kiriş ve ona paralel teğetler" curves={[{ f: f.f, color: G, label: 'f' }, { f: (x) => fa + m * (x - a), color: B, label: 'kiriş', noHover: true }, ...cs.map((c, i) => ({ f: (x: number) => f.f(c) + m * (x - c), color: O, dash: true, noHover: true, label: i ? undefined : 'paralel teğet' }))]}
        pts={[{ x: a, y: fa, color: B, label: 'a', onDrag: (x) => setA(Math.max(-3, Math.min(b - 0.2, Math.round(x * 20) / 20))) }, { x: b, y: fb, color: B, label: 'b', onDrag: (x) => setB(Math.min(4, Math.max(a + 0.2, Math.round(x * 20) / 20))) }, ...cs.map((c) => ({ x: c, y: f.f(c), color: O, label: 'c' }))]} />
      <div class="kaydiricilar"><Slider label="a" value={a} min={-3} max={3.8} step={0.05} on={(v) => setA(Math.min(v, b - 0.2))} /><Slider label="b" value={b} min={-2.8} max={4} step={0.05} on={(v) => setB(Math.max(v, a + 0.2))} /></div>
      <Read><Tex s={`\\frac{f(b)-f(a)}{b-a}=${tn(m)}`} /><Tex s={cs.length ? `c=${cs.map((c) => tn(c)).join(',\\ ')}` : 'c\\ \\text{bulunamadı}'} /><strong>{bad !== undefined ? `x = ${nf(bad)} şartı bozuyor (f ya sürekli ya türevlenebilir değil). Teorem garanti vermez.` : 'Şartlar sağlanıyor: en az bir c olmak zorunda.'}</strong></Read>
      <Try>x²’yi seç: c hep tam ortada çıkar. |x|’te aralığa 0’ı kat ve c’nin kayboluşunu izle.</Try>
    </>
  );
}

const S = (v: number) => (Number.isNaN(v) ? '–' : v > 0 ? '+' : v < 0 ? '−' : '0');
function EgriAnalizi({ f: init = 'x^3-3x', show = 'all' }: { f?: string; show?: string }) {
  const [f, setF] = useFun(init), [view, setView] = useState(show === 'f1' ? 'f1' : 'f');
  const an = useMemo(() => { try { return analyze(f.node); } catch { return null; } }, [f.src]);
  const span = useMemo(() => { const v = an ? [...an.ext, ...an.infl].map((p) => Math.abs(p.x)).concat(an.holes.map(Math.abs)) : []; return Math.min(8, Math.max(3, ...v.map((t) => t * 1.5 + 0.5))); }, [an]);
  const R: [number, number] = [-span, span], all = show === 'all';
  const yr = useYRange([f.f], R, [f.src, span]);
  const y1 = useYRange([an?.d1 ?? f.f], R, [f.src, span]);
  if (!an) return <><FnInput value={init} on={setF} /><p class="geri uyari">Bu ifade çözümlenemedi.</p></>;
  const rows = an.rows.slice(0, 12), E = (v: number) => (v <= -8 ? '−∞' : v >= 8 ? '∞' : nf(v));
  const pieces = (sg: (r: (typeof rows)[0]) => number) => an.rows.filter((r) => sg(r) > 0).map((r) => ({ f: f.f, from: r.a, to: r.b, color: G }));
  const color = view === 'f2' ? (r: (typeof rows)[0]) => r.f2 : (r: (typeof rows)[0]) => r.f1;
  return (
    <>
      <FnInput value={init} on={setF} examples={all ? ['x^3-3x', '1/(1+x^2)', 'x e^(-x)', '(x^2+4)/(2x)', 'x^4'] : ['x^3/3 - x^2 - 3x + 4', 'x^3', 'cbrt(x^2)', 'x e^(-x)']} />
      <Choice label="Renk" value={view} on={setView} opts={[['f', 'sade'], ['f1', 'artan / azalan'], ...(all ? [['f2', 'konkavlık'] as [string, string]] : [])]} />
      <Plot x={R} y={yr} label="Fonksiyon grafiği, ekstremum ve büküm noktaları"
        curves={view === 'f' ? [{ f: f.f, color: G, label: 'f' }] : [{ f: f.f, color: O, label: view === 'f1' ? 'azalan' : 'aşağı konkav ∩' }, ...pieces(color).map((p, i) => ({ ...p, w: 3, noHover: true, label: i ? undefined : view === 'f1' ? 'artan' : 'yukarı konkav ∪' }))]}
        segs={an.holes.map((x) => ({ a: [x, -1e4] as [number, number], b: [x, 1e4] as [number, number], dash: true }))}
        pts={[...an.ext.map((e) => ({ x: e.x, y: e.y, color: O, label: e.kind === 'max' ? 'yerel maks.' : 'yerel min.', dy: e.kind === 'max' ? -10 : 20 })), ...(all ? an.infl.map((p) => ({ x: p.x, y: p.y, color: B, label: 'büküm' })) : [])]} />
      {view === 'f1' && <Plot x={R} y={y1} h={150} label="f′ grafiği" curves={[{ f: an.d1, color: B, label: 'f′' }]} />}
      {an.rows.length <= 12 ? (
        <div class="tablo isaret"><table><thead><tr><th>Aralık</th>{rows.map((r, i) => <th key={i}>({E(r.a)}; {E(r.b)})</th>)}</tr></thead>
          <tbody><tr><th>f′</th>{rows.map((r, i) => <td key={i}>{S(r.f1)}</td>)}</tr>{all && <tr><th>f″</th>{rows.map((r, i) => <td key={i}>{S(r.f2)}</td>)}</tr>}<tr><th>f</th>{rows.map((r, i) => <td key={i}>{r.f1 > 0 ? '↗' : r.f1 < 0 ? '↘' : '–'}{all && (r.f2 > 0 ? ' ∪' : r.f2 < 0 ? ' ∩' : '')}</td>)}</tr></tbody></table></div>
      ) : <p class="soluk">Bu fonksiyonun çok sayıda dönüm noktası var; tablo yerine grafiği incele.</p>}
      <Read><Tex s={`f'(x)=${toTex(an.n1)}`} />{an.ext.map((e) => <Tex key={e.x} s={`\\text{${e.kind === 'max' ? 'yerel maks.' : 'yerel min.'}: }(${nice(e.x)},\\,${nice(e.y)})`} />)}{all && an.infl.map((p) => <Tex key={`i${p.x}`} s={`\\text{büküm: }(${nice(p.x)},\\,${nice(p.y)})`} />)}{an.flat.map((x) => <span key={`d${x}`}>x = {nf(x)}: f′ = 0 ama ekstremum yok</span>)}</Read>
      <Try>{all ? 'Kendi sorunu yaz, önce kâğıtta çöz, sonra tabloyla karşılaştır. x⁴’te f″(0)=0 olduğu hâlde bükümün çıkmadığına bak.' : 'Tabloyu kâğıtta kur, sonra karşılaştır. x³’te f′=0 olan nokta neden ekstremum değil?'} <span class="soluk">(Kökler −8 ile 8 arasında sayısal olarak bulunur.)</span></Try>
    </>
  );
}

function Asimptot() {
  const M: Record<string, { f: string; m: number; b: number; v: number[]; d: string; ad: string }> = {
    egik: { f: '(x^2+2x+4)/(2x)', m: 0.5, b: 1, v: [0], d: '\\frac x2+1+\\frac2x', ad: 'eğik' },
    egik2: { f: '(x^2+1)/(x-1)', m: 1, b: 1, v: [1], d: 'x+1+\\frac2{x-1}', ad: 'eğik 2' },
    yatay: { f: '(x^2-1)/(x^2-4)', m: 0, b: 1, v: [-2, 2], d: '1+\\frac3{x^2-4}', ad: 'yatay' },
    keser: { f: 'x/(x^2+1)', m: 0, b: 0, v: [], d: '0+\\frac x{x^2+1}', ad: 'kesen' },
  };
  const [k, setK] = useState('egik'), [z, setZ] = useState(0.8), c = M[k], R = 10 ** z;
  const f = useMemo(() => fun(c.f), [k]), an = useAnim((t) => setZ(0.8 + 1.7 * t), 5000);
  const H = c.m ? R * Math.abs(c.m) * 1.3 + 1 : k === 'keser' ? 1 : 6;
  return (
    <>
      <Choice label="Örnek" value={k} on={setK} opts={Object.entries(M).map(([i, v]) => [i, v.ad])} />
      <Plot x={[-R, R]} y={[-H, H]} label="Eğri ve asimptotları" curves={[{ f: f.f, color: G, label: 'f' }, { f: (x) => c.m * x + c.b, color: O, dash: true, label: c.m ? 'eğik asimptot' : 'yatay asimptot' }]} segs={c.v.map((v) => ({ a: [v, -1e4] as [number, number], b: [v, 1e4] as [number, number], dash: true, color: B }))} />
      <Slider label="\text{görüş alanı}" value={z} min={0.5} max={2.6} on={setZ} fmt={() => `±${nf(R, 0)}`} />
      <Play a={an} label="Uzaklaş" />
      <Read><Tex s={`f(x)=${f.tex}=${c.d}`} /><Tex s={`x=${tn(R, 0)}:\\ \\text{asimptota uzaklık }${tn(Math.abs(f.f(R) - c.m * R - c.b), 5)}`} /></Read>
      <Try>Uzaklaştıkça eğri ile kesikli çizgiyi ayırt edemez hâle gelirsin. “Kesen” örnekte eğri asimptotunu ortada kesiyor.</Try>
    </>
  );
}

function LHopital() {
  const M: Record<string, { f: string; g: string; a: number; ad: string }> = { a: { f: 'ln(x)', g: 'x^2-1', a: 1, ad: '$\\frac{\\ln x}{x^2-1},\\ x\\to1$' }, b: { f: 'sin(3x)', g: 'x', a: 0, ad: '$\\frac{\\sin3x}{x},\\ x\\to0$' }, c: { f: 'e^x-1', g: 'sin(2x)', a: 0, ad: '$\\frac{e^x-1}{\\sin2x},\\ x\\to0$' } };
  const [k, setK] = useState('a'), [z, setZ] = useState(0), c = M[k], w = 0.95 * 10 ** -z;
  const f = useMemo(() => fun(c.f), [k]), g = useMemo(() => fun(c.g), [k]), df = useMemo(() => deriv(f.node), [f]), dg = useMemo(() => deriv(g.node), [g]);
  const an = useAnim((t) => setZ(2 * t), 5000), mf = df.f(c.a), mg = dg.f(c.a), H = w * Math.max(Math.abs(mf), Math.abs(mg)) * 1.05, x = c.a + w * 0.7;
  return (
    <>
      <Choice label="Limit" value={k} on={(v) => { setK(v); setZ(0); }} opts={Object.entries(M).map(([i, v]) => [i, v.ad])} />
      <Plot x={[c.a - w, c.a + w]} y={[-H, H]} label="Pay ve payda aynı noktada sıfırlanıyor" curves={[{ f: f.f, color: G, label: 'pay f' }, { f: g.f, color: O, label: 'payda g' }, { f: (t) => mf * (t - c.a), color: GRAY, dash: true, noHover: true }, { f: (t) => mg * (t - c.a), color: GRAY, dash: true, noHover: true }]} segs={[{ a: [x, 0], b: [x, f.f(x)], color: G, w: 3 }, { a: [x + w * 0.03, 0], b: [x + w * 0.03, g.f(x)], color: O, w: 3 }]} pts={[{ x: c.a, y: 0, color: '#24332B' }]} />
      <Slider label="\text{yakınlaştır}" value={z} min={0} max={3} on={setZ} fmt={(v) => `${nf(10 ** v, 0)} kat`} />
      <Play a={an} label="Noktaya yakınlaş" />
      <Read><Tex s={`\\frac{f(x)}{g(x)}=\\frac{${tn(f.f(x), 4)}}{${tn(g.f(x), 4)}}=${tn(f.f(x) / g.f(x), 4)}`} /><Tex s={`\\frac{f'(${c.a})}{g'(${c.a})}=\\frac{${tn(mf)}}{${tn(mg)}}=${tn(mf / mg)}`} /></Read>
      <Try>Yakınlaştıkça iki eğri de doğruya dönüşür. Aynı noktadan çıkan iki doğrunun yüksekliklerinin oranı, eğimlerinin oranıdır.</Try>
    </>
  );
}
export default { ekstremum: Ekstremum, 'ortalama-deger': Ortalama, 'egri-analizi': EgriAnalizi, asimptot: Asimptot, lhopital: LHopital };
