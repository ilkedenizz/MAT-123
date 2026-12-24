import type { ComponentType } from 'preact';
import { Component } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { WIDGETS } from './list';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = ComponentType<any>;
const LOAD: Record<number, () => Promise<{ default: Record<string, Any> }>> = {
  1: () => import('./u1'), 2: () => import('./u2'), 3: () => import('./u3'), 4: () => import('./u4'), 5: () => import('./u5'), 6: () => import('./u6'), 7: () => import('./u7'),
};
class Guard extends Component<{ children: preact.ComponentChildren }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  render() { return this.state.err ? <p class="geri uyari">Araç bir hata verdi. Sayfayı yenileyip yeniden dene.</p> : this.props.children; }
}

/** Aracı görünür olduğunda yükler; her ünitenin araçları ayrı bir dosyadadır. */
export default function Widget({ id, props = {} }: { id: string; props?: Record<string, unknown> }) {
  const w = WIDGETS.find((x) => x.id === id)!;
  const [C, setC] = useState<{ c: Any } | null>(null);
  const [err, setErr] = useState(false);
  const get = () => { setErr(false); LOAD[w.file]().then((m) => setC({ c: m.default[id] })).catch(() => setErr(true)); };
  useEffect(get, [id]);
  return (
    <figure class="arac" data-arac={id}>
      <figcaption><strong>{w.title}</strong></figcaption>
      {C ? <Guard><C.c {...props} /></Guard> : <p class="arac-bekle">{err ? <>Araç yüklenemedi. <button type="button" class="dugme" onClick={get}>Yeniden dene</button></> : 'Araç yükleniyor…'}</p>}
      <noscript>Bu araç için tarayıcında JavaScript açık olmalı.</noscript>
    </figure>
  );
}
