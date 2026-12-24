import { useEffect, useRef, useState } from 'preact/hooks';
import { GENERATORS, type Sample } from '../lib/uretici';
import { Rich } from './ui';

export default function Generator({ topic }: { topic: string }) {
  const [x, setX] = useState<Sample | null>(null), [n, setN] = useState(0), [count, setCount] = useState(0);
  const last = useRef('');
  const make = () => {
    let y = GENERATORS[topic](Math.random);
    for (let i = 0; i < 8 && y.text === last.current; i++) y = GENERATORS[topic](Math.random);
    last.current = y.text; setX(y); setN(0); setCount((c) => c + 1);
  };
  useEffect(make, [topic]);
  // İlk çizimde boş kalırsa client:visible bileşeni hiç göremez ve etkinleştirmez
  if (!x) return <p class="soluk">Örnek hazırlanıyor…</p>;
  return (
    <section class="ornek uretilen" aria-live="polite">
      <p class="ornek-baslik"><span>Yeni örnek {count}</span></p>
      <div class="problem"><Rich s={x.text} block /></div>
      <ol class="adimlar">{x.steps.slice(0, n).map((s, i) => <li key={`${count}-${i}`}><p class="adim-baslik">{s.t}</p><Rich s={s.b} block /></li>)}</ol>
      <div class="adim-dugmeler">
        {n < x.steps.length && <><button type="button" class="dugme ana" onClick={() => setN(n + 1)}>{n ? `Sonraki adım (${n + 1} / ${x.steps.length})` : 'İlk adımı göster'}</button><button type="button" class="dugme sade" onClick={() => setN(x.steps.length)}>Hepsini göster</button></>}
        <button type="button" class={`dugme${n >= x.steps.length ? ' ana' : ''}`} onClick={make}>Yeni sayılarla dene</button>
      </div>
    </section>
  );
}
