import { useEffect, useState } from 'preact/hooks';
import type { Question } from '../lib/types';
import { fetchQuestions, pickMixed, type Scope } from '../lib/quiz';
import { load, update } from '../lib/store';
import TestRunner from './TestRunner';

const SCOPES: Record<Scope, [string, string]> = {
  vize: ['Vize kapsamı', '1–3. üniteler'], final: ['Dönem geneli', '1–6. üniteler, ağırlık 4–6’da'], hepsi: ['Hepsi', 'Ek konular dahil 7 ünite'],
};

export default function Mixed({ topicTitles }: { topicTitles: Record<string, string> }) {
  const [pool, setPool] = useState<Question[] | null>(null);
  const [err, setErr] = useState(false);
  const [scope, setScope] = useState<Scope>('vize');
  const [n, setN] = useState(12);
  const [test, setTest] = useState<{ id: string; title: string; qs: Question[] } | null>(null);
  const get = () => {
    setErr(false);
    fetchQuestions().then((all) => {
      setPool(all);
      const by = new Map(all.map((q) => [q.id, q]));
      for (const s of Object.keys(SCOPES) as Scope[]) {
        const d = load().draft[`karisik-${s}`];
        const qs = d?.qids.map((i) => by.get(i)).filter((q): q is Question => !!q);
        if (d && qs!.length === d.qids.length) { setScope(s); setTest({ id: `karisik-${s}`, title: `Karışık deneme: ${SCOPES[s][0]}`, qs: qs! }); return; }
      }
    }).catch(() => setErr(true));
  };
  useEffect(get, []);
  const make = () => {
    const qs = pickMixed(pool!, scope, n), id = `karisik-${scope}`;
    update((s) => { s.draft[id] = { qids: qs.map((q) => q.id), answers: {}, started: Date.now() }; });
    setTest({ id, title: `Karışık deneme: ${SCOPES[scope][0]}`, qs });
  };
  if (err) return <p class="geri uyari">Sorular yüklenemedi. <button type="button" class="dugme" onClick={get}>Yeniden dene</button></p>;
  if (!pool) return <p class="soluk" role="status">Sorular yükleniyor…</p>;
  if (test) return <><h2>{test.title}</h2><TestRunner key={test.qs.map((q) => q.id).join()} id={test.id} title={test.title} qs={test.qs} topicTitles={topicTitles} onRestart={() => setTest(null)} /></>;
  return (
    <div class="kur">
      <fieldset><legend>Kapsam</legend>
        {(Object.keys(SCOPES) as Scope[]).map((s) => <label key={s} class="secim"><input type="radio" name="kapsam" checked={scope === s} onChange={() => setScope(s)} /><span><strong>{SCOPES[s][0]}</strong><br /><span class="soluk">{SCOPES[s][1]}</span></span></label>)}
      </fieldset>
      <fieldset><legend>Soru sayısı</legend>
        {[8, 12, 20].map((k) => <label key={k} class="secim"><input type="radio" name="sayi" checked={n === k} onChange={() => setN(k)} /><span>{k} soru</span></label>)}
      </fieldset>
      <button type="button" class="dugme ana" onClick={make}>Denemeyi oluştur</button>
    </div>
  );
}
