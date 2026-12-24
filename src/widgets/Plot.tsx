import { useEffect, useId, useMemo, useRef, useState } from 'preact/hooks';

export const G = '#187A4F', O = '#CF7A3A', B = '#3E63B8', GRAY = '#7B877F';
export type F = (x: number) => number;

export interface Curve { f?: F; pts?: [number, number][]; color: string; label?: string; dash?: boolean; w?: number; from?: number; to?: number; at?: number; noHover?: boolean }
export interface Area { f: F; g?: F; from: number; to: number; color: string; o?: number }
export interface Pt { x: number; y: number; color?: string; open?: boolean; label?: string; dx?: number; dy?: number; onDrag?: (x: number, y: number) => void; name?: string }
export interface Seg { a: [number, number]; b: [number, number]; color?: string; dash?: boolean; w?: number; label?: string }
export interface Rect { x: number; y: number; w: number; h: number; color: string; o?: number; stroke?: boolean }
export interface PlotProps {
  x: [number, number]; y: [number, number]; h?: number; equal?: boolean; pi?: boolean; label: string;
  curves?: Curve[]; areas?: Area[]; pts?: Pt[]; segs?: Seg[]; rects?: Rect[]; polys?: { pts: [number, number][]; color: string; o?: number }[];
  texts?: { x: number; y: number; t: string; anchor?: 'start' | 'middle' | 'end' }[];
  onX?: (x: number) => void; noAxes?: boolean; noHover?: boolean;
}

const step = (r: number, n: number) => { const s = r / n, p = 10 ** Math.floor(Math.log10(s)); const m = s / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
export const nf = (v: number, d = 3) => {
  if (Number.isNaN(v)) return 'tanımsız';
  if (!Number.isFinite(v)) return v > 0 ? '∞' : '−∞';
  const r = Math.abs(v) >= 1e5 || (v !== 0 && Math.abs(v) < 10 ** -(d + 1)) ? v.toExponential(2) : String(+v.toFixed(d) || 0);
  return r.replace('.', ',').replace('-', '−');
};
const piLabel = (k: number) => {
  const n = Math.round(k * 2);
  if (!n) return '0';
  if (n % 2 === 0) { const m = n / 2; return `${m === 1 ? '' : m === -1 ? '−' : String(m).replace('-', '−')}π`; }
  return `${n === 1 ? '' : n === -1 ? '−' : String(n).replace('-', '−')}π/2`;
};

/** Türev/limit araçlarının ortak grafiği. Genişliği kapsayıcısından ölçer, böylece telefonda yazılar küçülmez. */
export default function Plot(p: PlotProps) {
  const id = useId().replace(/[^\w-]/g, '');
  const box = useRef<HTMLDivElement>(null), svg = useRef<SVGSVGElement>(null);
  const [W, setW] = useState(600);
  const [hover, setHover] = useState<number | null>(null);
  const [drag, setDrag] = useState<number | null>(null);
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => { const w = Math.round(el.clientWidth); if (w > 0) setW(w); });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  let [x0, x1] = p.x;
  const [y0, y1] = p.y;
  const H = p.h ?? Math.round(Math.min(380, Math.max(240, W * 0.58)));
  if (p.equal) { const need = ((y1 - y0) * W) / H, mid = (x0 + x1) / 2; if (need > x1 - x0) { x0 = mid - need / 2; x1 = mid + need / 2; } }
  const yS = p.equal && (x1 - x0) / W > (y1 - y0) / H ? ((x1 - x0) / W) * H : y1 - y0;
  const ym = (y0 + y1) / 2, yb = ym - yS / 2;
  const X = (x: number) => ((x - x0) / (x1 - x0)) * W;
  const cl = (v: number) => Math.max(-1e4, Math.min(1e4, v));
  const Y = (y: number) => cl(H - ((y - yb) / yS) * H);

  const path = (c: Curve) => {
    if (c.pts) return c.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`).join('');
    const a = Math.max(x0, c.from ?? x0), b = Math.min(x1, c.to ?? x1);
    if (b <= a) return '';
    const n = Math.max(60, Math.round(((b - a) / (x1 - x0)) * W));
    let s = '', pen = false, py = NaN, px = a;
    const mid = (l: number, r: number) => c.f!((l + r) / 2);
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n, y = c.f!(x);
      if (!Number.isFinite(y)) {
        // Tanım kümesinin kenarına ikiye bölerek yaklaş; eğri havada bitmesin
        if (pen) { let l = px, r = x; for (let k = 0; k < 18; k++) { const m = (l + r) / 2; if (Number.isFinite(c.f!(m))) l = m; else r = m; } s += `L${X(l).toFixed(1)} ${Y(c.f!(l)).toFixed(1)}`; }
        pen = false; py = NaN; px = x; continue;
      }
      if (!pen && i > 0 && !Number.isFinite(c.f!(px))) { let l = px, r = x; for (let k = 0; k < 18; k++) { const m = (l + r) / 2; if (Number.isFinite(c.f!(m))) r = m; else l = m; } s += `M${X(r).toFixed(1)} ${Y(c.f!(r)).toFixed(1)}`; pen = true; }
      // Düşey asimptot: çok büyük sıçrama ve orta nokta iki değerin arasında değil
      if (pen && Math.abs(y - py) > yS * 0.6) { const m = mid(px, x); if (!Number.isFinite(m) || m > Math.max(y, py) + yS * 0.02 || m < Math.min(y, py) - yS * 0.02 || Math.abs(y - py) > yS * 3 || jump(c.f!, px, x, Math.abs(y - py))) pen = false; }
      s += `${pen ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`;
      pen = true; py = y; px = x;
    }
    return s;
  };
  const areaPath = (a: Area) => {
    const l = Math.max(x0, Math.min(a.from, a.to)), r = Math.min(x1, Math.max(a.from, a.to));
    if (r <= l) return '';
    const n = 160, top: string[] = [], bot: string[] = [];
    for (let i = 0; i <= n; i++) {
      const x = l + ((r - l) * i) / n, y = a.f(x), g = a.g ? a.g(x) : 0;
      if (Number.isNaN(y) || Number.isNaN(g)) continue;
      top.push(`${X(x).toFixed(1)} ${Y(y).toFixed(1)}`); bot.push(`${X(x).toFixed(1)} ${Y(g).toFixed(1)}`);
    }
    return top.length ? `M${top.join('L')}L${bot.reverse().join('L')}Z` : '';
  };

  const sx = p.pi ? Math.PI / 2 : step(x1 - x0, W < 420 ? 5 : 8), sy = step(yS, 5);
  const xt: number[] = [], yt: number[] = [];
  for (let k = Math.ceil(x0 / sx); k * sx <= x1; k++) xt.push(k * sx);
  for (let k = Math.ceil(yb / sy); k * sy <= yb + yS; k++) yt.push(k * sy);
  const ax = Math.min(H - 1, Math.max(1, Y(0))), ay = Math.min(W - 1, Math.max(1, X(0)));
  const xLab = ax > H - 20 ? ax - 6 : ax + 15, yRight = ay < 34;

  const world = (e: PointerEvent): [number, number] => {
    const r = svg.current!.getBoundingClientRect();
    return [x0 + ((e.clientX - r.left) / r.width) * (x1 - x0), yb + (1 - (e.clientY - r.top) / r.height) * yS];
  };
  const move = (e: PointerEvent) => {
    const [x, y] = world(e);
    if (drag !== null) { e.preventDefault(); p.pts?.[drag]?.onDrag?.(Math.max(x0, Math.min(x1, x)), y); return; }
    if (e.pointerType === 'mouse') setHover(x);
  };
  const down = (e: PointerEvent) => {
    const [wx, wy] = world(e);
    let best = -1, bd = 28;
    p.pts?.forEach((q, i) => { if (!q.onDrag) return; const d = Math.hypot(X(q.x) - X(wx), Y(q.y) - Y(wy)); if (d < bd) { bd = d; best = i; } });
    if (best >= 0) { setDrag(best); setHover(null); svg.current!.setPointerCapture(e.pointerId); e.preventDefault(); } else if (p.onX && e.pointerType === 'mouse') p.onX(wx);
  };
  // Fonksiyonun tanımsız olduğu yerde uç noktası sonsuz/NaN olan parçalar çizilmez
  const segs = (p.segs ?? []).filter((q) => [...q.a, ...q.b].every(Number.isFinite));
  const hv = useMemo(() => (hover === null || p.noHover || drag !== null ? [] : (p.curves ?? []).filter((c) => c.f && !c.noHover && hover >= (c.from ?? -Infinity) && hover <= (c.to ?? Infinity)).map((c) => ({ c, y: c.f!(hover) }))), [hover, p.curves, drag]);
  const named = (p.curves ?? []).filter((c) => c.label);
  const hasDrag = p.pts?.some((q) => q.onDrag);

  return (
    <div class="cizim" ref={box}>
      <svg ref={svg} width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={p.label} class={hasDrag ? 'suruklenir' : ''}
        onPointerMove={move} onPointerDown={down} onPointerUp={() => setDrag(null)} onPointerCancel={() => setDrag(null)} onPointerLeave={() => setHover(null)}>
        <clipPath id={`k${id}`}><rect width={W} height={H} /></clipPath>
        {!p.noAxes && (
          <g class="izgara">
            {xt.map((v) => <line key={`x${v}`} x1={X(v)} x2={X(v)} y1={0} y2={H} />)}
            {yt.map((v) => <line key={`y${v}`} y1={Y(v)} y2={Y(v)} x1={0} x2={W} />)}
            <line class="eksen" x1={0} x2={W} y1={ax} y2={ax} /><line class="eksen" x1={ay} x2={ay} y1={0} y2={H} />
            {xt.filter((v) => Math.abs(v) > sx / 9 && X(v) > 14 && X(v) < W - 14 && !(p.pi && W < 420 && Math.round(v / sx) % 2)).map((v) => <text key={`xt${v}`} x={X(v)} y={xLab} text-anchor="middle">{p.pi ? piLabel(v / Math.PI) : nf(v)}</text>)}
            {yt.filter((v) => Math.abs(v) > sy / 9 && Y(v) > 9 && Y(v) < H - 9).map((v) => <text key={`yt${v}`} x={yRight ? ay + 6 : ay - 6} y={Y(v) + 4} text-anchor={yRight ? 'start' : 'end'}>{nf(v)}</text>)}
          </g>
        )}
        <g clip-path={`url(#k${id})`}>
          {p.areas?.map((a, i) => <path key={`a${i}`} d={areaPath(a)} fill={a.color} fill-opacity={a.o ?? 0.18} />)}
          {p.rects?.map((r, i) => <rect key={`r${i}`} x={X(Math.min(r.x, r.x + r.w))} width={Math.max(0.5, (Math.abs(r.w) / (x1 - x0)) * W)} y={Math.min(Y(r.y), Y(r.y + r.h))} height={Math.abs(Y(r.y) - Y(r.y + r.h))} fill={r.color} fill-opacity={r.o ?? 0.22} stroke={r.stroke === false ? 'none' : '#FFFDF8'} stroke-width={1} />)}
          {p.polys?.map((q, i) => <path key={`q${i}`} d={`M${q.pts.map(([x, y]) => `${X(x)} ${Y(y)}`).join('L')}Z`} fill={q.color} fill-opacity={q.o ?? 0.18} />)}
          {segs.map((s, i) => <line key={`s${i}`} x1={X(s.a[0])} y1={Y(s.a[1])} x2={X(s.b[0])} y2={Y(s.b[1])} stroke={s.color ?? GRAY} stroke-width={s.w ?? 1.5} stroke-dasharray={s.dash ? '5 4' : undefined} />)}
          {p.curves?.map((c, i) => <path key={`c${i}`} d={path(c)} fill="none" stroke={c.color} stroke-width={c.w ?? 2} stroke-dasharray={c.dash ? '6 5' : undefined} stroke-linejoin="round" stroke-linecap="round" />)}
          {hv.length > 0 && <line x1={X(hover!)} x2={X(hover!)} y1={0} y2={H} stroke={GRAY} stroke-width={1} stroke-dasharray="2 3" />}
          {hv.map(({ c, y }, i) => Number.isFinite(y) && <circle key={i} cx={X(hover!)} cy={Y(y)} r={3.5} fill={c.color} stroke="#FFFDF8" stroke-width={1.5} />)}
        </g>
        {segs.map((s, i) => s.label && <text class="etiket" key={`sl${i}`} x={(X(s.a[0]) + X(s.b[0])) / 2 + 6} y={(Y(s.a[1]) + Y(s.b[1])) / 2 - 6}>{s.label}</text>)}
        {p.pts?.map((q, i) => {
          if (!Number.isFinite(q.y) || !Number.isFinite(q.x)) return null;
          const cx = X(q.x), cy = Y(q.y);
          if (cx < -8 || cx > W + 8 || cy < -8 || cy > H + 8) return null;
          const right = cx < W - 90;
          return (
            <g key={`p${i}`}>
              {q.onDrag && <circle cx={cx} cy={cy} r={13} fill={q.color ?? G} fill-opacity={0.14} />}
              <circle cx={cx} cy={cy} r={q.onDrag ? 6.5 : 5} fill={q.open ? '#FFFDF8' : (q.color ?? G)} stroke={q.open ? (q.color ?? G) : '#FFFDF8'} stroke-width={2} />
              {q.label && <text class="etiket" x={cx + (q.dx ?? (right ? 10 : -10))} y={cy + (q.dy ?? (cy < 24 ? 20 : -10))} text-anchor={right ? 'start' : 'end'}>{q.label}</text>}
            </g>
          );
        })}
        {p.texts?.map((t, i) => <text key={`t${i}`} class="etiket" x={X(t.x)} y={Y(t.y)} text-anchor={t.anchor ?? 'middle'}>{t.t}</text>)}
      </svg>
      {(named.length > 0 || hv.length > 0) && (
        <p class="lejant">
          {named.map((c, i) => <span key={i}><i style={{ borderTop: `3px ${c.dash ? 'dashed' : 'solid'} ${c.color}` }} />{c.label}</span>)}
          {hv.length > 0 && <span class="okuma">x = {nf(hover!, 2)}{hv.map(({ c, y }) => ` · ${c.label ?? 'y'} = ${nf(y, 2)}`).join('')}</span>}
        </p>
      )}
    </div>
  );
}

/** Aralığı daralttıkça fark küçülmüyorsa sıçrama vardır. */
function jump(f: F, a: number, b: number, d: number) {
  let l = a, r = b;
  for (let i = 0; i < 12; i++) {
    const m = (l + r) / 2, fl = f(l), fm = f(m), fr = f(r);
    if (![fl, fm, fr].every(Number.isFinite)) return true;
    if (Math.abs(fm - fl) > Math.abs(fr - fm)) r = m; else l = m;
  }
  return Math.abs(f(r) - f(l)) > d * 0.5;
}
