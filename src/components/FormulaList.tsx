import { useState } from 'preact/hooks';
import { FORMULAS } from '../data/formuller';
import { update } from '../lib/store';
import { url } from '../lib/url';
import { Rich, Tex, useStore } from './ui';

/** Başvuru listesi. Hatırlama modunda formüller kapalıdır: önce aklından söyle, sonra aç ve işaretle. */
export default function FormulaList({ topicTitles }: { topicTitles: Record<string, string> }) {
  const [s] = useStore();
  const [quiz, setQuiz] = useState(false), [open, setOpen] = useState<Record<string, boolean>>({}), [done, setDone] = useState<Record<string, boolean>>({}), [weak, setWeak] = useState<Set<string> | null>(null);
  const known = Object.values(s.final.formul).filter((x) => x.ok).length, all = FORMULAS.reduce((n, g) => n + g.items.length, 0);
  const missed = Object.entries(s.final.formul).filter(([, x]) => !x.ok).map(([k]) => k);
  const start = (only: Set<string> | null) => { setQuiz(true); setOpen({}); setDone({}); setWeak(only); };
  const rate = (id: string, ok: boolean) => { update((x) => { x.final.formul[id] = { ok, at: Date.now() }; }); setDone({ ...done, [id]: ok }); };
  return (
    <>
      <div class="eylemler formul-ust">
        <button type="button" class={`dugme${quiz ? '' : ' ana'}`} onClick={() => (quiz ? setQuiz(false) : start(null))}>{quiz ? 'Hepsini göster' : 'Hatırlama modu'}</button>
        {missed.length > 0 && <button type="button" class="dugme" onClick={() => start(new Set(missed))}>Bilemediğim {missed.length} formül</button>}
        <span class="soluk" role="status">{known} / {all} formülü hatırladın</span>
      </div>
      <nav class="formul-nav" aria-label="Formül grupları">{FORMULAS.map((g) => <a key={g.id} href={`#${g.id}`}>{g.title}</a>)}</nav>
      {FORMULAS.map((g) => {
        const items = g.items.filter((f) => !quiz || !weak || weak.has(f.id));
        return (
          <section key={g.id} hidden={!items.length}><h2 id={g.id}>{g.title}</h2>
            <dl class="formuller">
              {items.map((f) => (
                <div key={f.id} data-formul={f.id}>
                  <dt>{f.ad}</dt>
                  <dd>
                    {quiz && !open[f.id] ? <button type="button" class="dugme" onClick={() => setOpen({ ...open, [f.id]: true })}>Aklımdan söyledim, göster</button> : (
                      <>
                        <Tex s={f.tex} block />
                        {f.not && <p><Rich s={f.not} /></p>}
                        {quiz ? (f.id in done ? <p class="soluk">{done[f.id] ? '✓ Hatırladın' : 'Bir daha bak; sonra yeniden sorulacak.'}</p> : <div class="eylemler"><button type="button" class="dugme" onClick={() => rate(f.id, true)}>Hatırladım</button><button type="button" class="dugme" onClick={() => rate(f.id, false)}>Hatırlamadım</button></div>)
                          : f.topic && <p class="soluk"><a href={url(`/konu/${f.topic}/`)}>{topicTitles[f.topic]}</a></p>}
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        );
      })}
    </>
  );
}
