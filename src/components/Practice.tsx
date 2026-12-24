import { useRef, useState } from 'preact/hooks';
import type { Question } from '../lib/types';
import QuestionCard from './QuestionCard';
import { useStore } from './ui';

/** Konu sayfasındaki kolaydan zora alıştırmalar: tek tek gösterilir, durumlar numaralardan izlenir. */
export default function Practice({ qs, from }: { qs: Question[]; from: string }) {
  const [i, setI] = useState(0);
  const [s] = useStore();
  const top = useRef<HTMLDivElement>(null);
  const go = (k: number) => { setI(k); top.current?.scrollIntoView({ block: 'nearest' }); };
  const st = (q: Question) => (s.q[q.id] ? (s.q[q.id].ok ? 'dogru' : 'yanlis') : '');
  return (
    <div ref={top} class="alistirma">
      <div class="numaralar" role="group" aria-label="Sorular">
        {qs.map((q, k) => <button type="button" key={q.id} class={`${st(q)}${k === i ? ' simdi' : ''}`} aria-current={k === i} aria-label={`Soru ${k + 1}${st(q) === 'dogru' ? ', doğru' : st(q) === 'yanlis' ? ', yanlış' : ''}`} onClick={() => go(k)}>{k + 1}</button>)}
      </div>
      <QuestionCard key={qs[i].id} q={qs[i]} no={`${i + 1} / ${qs.length}`} from={from}>
        {i + 1 < qs.length && <button type="button" class="dugme ana" onClick={() => go(i + 1)}>Sonraki soru</button>}
      </QuestionCard>
    </div>
  );
}
