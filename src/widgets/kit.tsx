import type { ComponentChildren } from 'preact';
import { useEffect, useId, useMemo, useRef, useState } from 'preact/hooks';
import { compile, differentiate, parse, toTex, type Node } from '../lib/math';
import { Tex } from '../components/ui';
import { nf, type F } from './Plot';

export { nf };
/** Türkçe ondalık virgülü KaTeX'te boşluksuz */
export const tn = (v: number, d = 3) => {
  if (!Number.isFinite(v)) return Number.isNaN(v) ? '\\text{tanımsız}' : v > 0 ? '\\infty' : '-\\infty';
  const s = nf(v, d).replace('−', '-');
  const m = /^(-?[\d,]+)e\+?(-?\d+)$/.exec(s);
  return (m ? `${m[1]}\\cdot10^{${m[2]}}` : s).replace(',', '{,}');
};
/** "+ 3" / "- 3" */
export const sg = (v: number, d = 3) => (v < 0 ? `-${tn(-v, d)}` : `+${tn(v, d)}`);

export function Slider({ label, value, min, max, step = 0.01, on, fmt }: { label: string; value: number; min: number; max: number; step?: number; on: (v: number) => void; fmt?: (v: number) => string }) {
  const id = useId();
  const t = fmt ? fmt(value) : nf(value, 3);
  return (
    <div class="kaydirici">
      <label for={id}><Tex s={label} /> <output>{t}</output></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={t} onInput={(e) => on(+e.currentTarget.value)} />
    </div>
  );
}
export function Choice<T extends string | number>({ label, value, opts, on }: { label: string; value: T; opts: [T, string][]; on: (v: T) => void }) {
  return <div class="secmece" role="group" aria-label={label}><span>{label}</span>{opts.map(([v, t]) => <button type="button" key={v} aria-pressed={v === value} onClick={() => on(v)}>{/\$/.test(t) ? <Tex s={t.replace(/\$/g, '')} /> : t}</button>)}</div>;
}
export const Check = ({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void }) => <label class="onay"><input type="checkbox" checked={on} onChange={(e) => set(e.currentTarget.checked)} /> {label}</label>;

/** 0→1 ilerleyen canlandırma; azaltılmış hareket tercihinde doğrudan sona atlar. */
export function useAnim(on: (t: number) => void, ms = 3500) {
  const raf = useRef(0);
  const [play, setPlay] = useState(false);
  const cb = useRef(on); cb.current = on;
  const stop = () => { cancelAnimationFrame(raf.current); setPlay(false); };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const start = () => {
    cancelAnimationFrame(raf.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cb.current(1); return; }
    setPlay(true);
    let t0 = 0;
    const f = (t: number) => { t0 ||= t; const k = Math.min(1, (t - t0) / ms); cb.current(k); if (k < 1) raf.current = requestAnimationFrame(f); else setPlay(false); };
    raf.current = requestAnimationFrame(f);
  };
  return { play, toggle: () => (play ? stop() : start()) };
}
export const Play = ({ a, label }: { a: { play: boolean; toggle: () => void }; label: string }) => <button type="button" class="dugme" onClick={a.toggle}>{a.play ? 'Durdur' : `▶ ${label}`}</button>;

export interface Fun { src: string; node: Node; f: F; tex: string }
export const fun = (src: string): Fun => { const node = parse(src); const f = compile(node); f(0.5); return { src, node, f, tex: toTex(node) }; };
export const deriv = (n: Node) => { const { result } = differentiate(n); return { node: result, f: compile(result), tex: toTex(result) }; };

/** Kullanıcının kendi fonksiyonunu yazabildiği alan. Yalnız geçerli ifadeler `on`a gider. */
export function FnInput({ value, on, label = 'f(x) =', examples }: { value: string; on: (f: Fun) => void; label?: string; examples?: string[] }) {
  const id = useId();
  const [t, setT] = useState(value), [err, setErr] = useState('');
  useEffect(() => { setT(value); setErr(''); }, [value]);
  const go = (s: string) => {
    setT(s);
    try { const g = fun(s); setErr(''); on(g); } catch (e) { setErr((e as Error).message || 'İfade anlaşılamadı.'); }
  };
  return (
    <div class="fn-girdi">
      <label for={id}>{label}</label>
      <input id={id} type="text" value={t} spellcheck={false} autocomplete="off" autocapitalize="off" aria-invalid={!!err} aria-describedby={`${id}-h`} onInput={(e) => go(e.currentTarget.value)} />
      {examples && <span class="ornekler">{examples.map((x) => <button type="button" key={x} onClick={() => go(x)}>{x}</button>)}</span>}
      <span id={`${id}-h`} class="hata" role="status">{err}</span>
    </div>
  );
}
export function useFun(init: string): [Fun, (f: Fun) => void] { const [f, set] = useState<Fun>(() => fun(init)); return [f, set]; }
/** Görünür aralıkta makul bir y penceresi seçer (aykırı uçları kırpar). */
export function useYRange(fs: F[], x: [number, number], deps: unknown[], pad = 0.12): [number, number] {
  return useMemo(() => {
    const v: number[] = [];
    for (const f of fs) for (let i = 0; i <= 200; i++) { const y = f(x[0] + ((x[1] - x[0]) * i) / 200); if (Number.isFinite(y)) v.push(y); }
    if (!v.length) return [-3, 3];
    v.sort((a, b) => a - b);
    const q = (p: number) => v[Math.min(v.length - 1, Math.floor(p * v.length))];
    let lo = Math.min(0, q(0.04)), hi = Math.max(0, q(0.96));
    const mid = q(0.75) - q(0.25) || 1;
    if (v[0] > lo - 2 * mid) lo = Math.min(lo, v[0]);
    if (v[v.length - 1] < hi + 2 * mid) hi = Math.max(hi, v[v.length - 1]);
    if (hi - lo < 1e-6) { lo -= 1; hi += 1; }
    const d = (hi - lo) * pad;
    return [lo - d, hi + d];
  }, deps);
}

export const Read = ({ children }: { children: ComponentChildren }) => <div class="okumalar" aria-live="polite">{children}</div>;
export const Val = ({ k, v }: { k: string; v: string }) => <span class="deger"><Tex s={`${k}=${v}`} /></span>;
export const Try = ({ children }: { children: ComponentChildren }) => <p class="dene"><strong>Dene:</strong> {children}</p>;

/** Simpson kuralıyla sayısal integral */
export function integrate(f: F, a: number, b: number, n = 400): number {
  if (a === b) return 0;
  const h = (b - a) / n;
  let s = 0;
  for (let i = 0; i <= n; i++) { const y = f(a + i * h); s += (Number.isFinite(y) ? y : 0) * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2); }
  return (s * h) / 3;
}
/** [a,b] içindeki işaret değişimlerini ikiye bölerek bulur; tan benzeri sıçramaları eler. */
export function roots(f: F, a: number, b: number, n = 800): number[] {
  const out: number[] = [];
  const add = (r: number) => { if (!out.some((x) => Math.abs(x - r) < (b - a) / n)) out.push(r); };
  let px = a, py = f(a);
  if (py === 0) add(a);
  for (let i = 1; i <= n; i++) {
    const x = a + ((b - a) * i) / n, y = f(x);
    if (y === 0) add(x);
    else if (Number.isFinite(y) && Number.isFinite(py) && py * y < 0) {
      let l = px, r = x, fl = py;
      for (let k = 0; k < 60; k++) { const m = (l + r) / 2, fm = f(m); if (fm === 0) { l = r = m; break; } if (fl * fm < 0) r = m; else { l = m; fl = fm; } }
      const m = (l + r) / 2, fm = Math.abs(f(m));
      if (fm < Math.max(Math.abs(py), Math.abs(y)) + 1e-9) add(m);
    }
    px = x; py = y;
  }
  return out;
}
/** Özel sayıları tanır: 1/√3, 2, π/6 … (yalnız gösterim için) */
export function nice(v: number): string {
  if (!Number.isFinite(v)) return tn(v);
  for (const d of [1, 2, 3, 4, 5, 6, 8]) { const n = v * d; if (Math.abs(n - Math.round(n)) < 1e-6) { const k = Math.round(n); return d === 1 ? String(k) : `${k < 0 ? '-' : ''}\\frac{${Math.abs(k)}}{${d}}`; } }
  const s = v < 0 ? '-' : '';
  for (const r of [2, 3, 5, 6]) for (const d of [1, 2, 3, 4]) { const n = (Math.abs(v) * d) / Math.sqrt(r); if (Math.abs(n - Math.round(n)) < 1e-6 && Math.round(n)) { const k = Math.round(n), t = `${k === 1 ? '' : k}\\sqrt{${r}}`; return s + (d === 1 ? t : `\\frac{${t}}{${d}}`); } }
  return tn(v);
}
