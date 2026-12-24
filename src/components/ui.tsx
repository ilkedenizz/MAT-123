import { useEffect, useMemo, useState } from 'preact/hooks';
import { load, subscribe, empty, type State } from '../lib/store';
import { richHtml, texHtml } from '../lib/rich';

export function Rich({ s, block }: { s: string; block?: boolean }) {
  const html = useMemo(() => richHtml(s), [s]);
  return block ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <span dangerouslySetInnerHTML={{ __html: html }} />;
}
export function Tex({ s, block }: { s: string; block?: boolean }) {
  const html = useMemo(() => texHtml(s, block), [s, block]);
  return block ? <div class="formul-satiri" dangerouslySetInnerHTML={{ __html: html }} /> : <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Kayıtlı ilerleme. İlk çizimde boş gelir (sunucu çıktısıyla aynı), ardından tarayıcıdan okunur. */
export function useStore(): [State, boolean] {
  const [s, set] = useState<State>(empty);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const f = () => set(load());
    f(); setReady(true);
    return subscribe(f);
  }, []);
  return [s, ready];
}

export const LEVELS = ['', 'Kolay', 'Orta', 'Zor'];
export const fmtDate = (t: number) => new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
export const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function Bar({ value, total, label }: { value: number; total: number; label: string }) {
  const p = total ? Math.round((100 * value) / total) : 0;
  return <div class="cubuk" role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100} aria-label={label}><span style={{ width: `${p}%` }} /></div>;
}
