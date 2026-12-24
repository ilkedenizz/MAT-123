import { useEffect, useMemo, useState } from 'preact/hooks';
import type { Question } from '../lib/types';
import { resolve } from '../lib/final';
import { fetchQuestions } from '../lib/quiz';
import { CLEAR_STREAK, update } from '../lib/store';
import { url } from '../lib/url';
import QuestionCard from './QuestionCard';
import type { TopicLite } from './Dashboard';
import { fmtDate, Rich, useStore } from './ui';

export default function Review({ topics }: { topics: TopicLite[] }) {
  const [all, setAll] = useState<Map<string, Question> | null>(null);
  const [err, setErr] = useState(false);
  const [s, ready] = useStore();
  const [run, setRun] = useState<{ ids: string[]; i: number; ok: number; done: boolean } | null>(null);
  const [topic, setTopic] = useState('');
  const get = () => { setErr(false); fetchQuestions().then((q) => setAll(new Map(q.map((x) => [x.id, x])))).catch(() => setErr(true)); };
  useEffect(get, []);
  const titles = useMemo(() => new Map(topics.map((t) => [t.id, `${t.no} ${t.title}`])), [topics]);
  if (err) return <p class="geri uyari">Sorular yüklenemedi. <button type="button" class="dugme" onClick={get}>Yeniden dene</button></p>;
  if (!all || !ready) return <p class="soluk" role="status">Yükleniyor…</p>;

  // Öncelik: çok yanlış yapılan, sonra en eski
  const items = Object.entries(s.wrong).map(([id, w]) => ({ id, w, q: resolve(id, all) })).filter((x): x is typeof x & { q: Question } => !!x.q).sort((a, b) => b.w.n - a.w.n || a.w.at - b.w.at);
  const byTopic = new Map<string, number>();
  for (const x of items) byTopic.set(x.q.topic, (byTopic.get(x.q.topic) ?? 0) + 1);

  if (run) {
    if (run.i >= run.ids.length) {
      return <div class="karne"><p class="puan"><strong>{run.ok}</strong> / {run.ids.length} ilk denemede doğru</p><p>Bir soru, tekrarlarda art arda {CLEAR_STREAK} kez ilk denemede doğru olunca listeden çıkar. Listende {items.length} soru var.</p><button type="button" class="dugme ana" onClick={() => setRun(null)}>Listeye dön</button></div>;
    }
    const q = resolve(run.ids[run.i], all)!;
    return (
      <>
        <p role="status" class="soluk">Tekrar: {run.i + 1} / {run.ids.length} <button type="button" class="dugme sade" onClick={() => setRun(null)}>Bırak</button></p>
        <QuestionCard key={`${run.i}-${q.id}`} q={q} topicTitle={titles.get(q.topic)} from="tekrar" onDone={(ok) => setRun({ ...run, ok: run.ok + (ok ? 1 : 0), done: true })}>
          <button type="button" class="dugme ana" onClick={() => setRun({ ...run, i: run.i + 1, done: false })}>{run.i + 1 < run.ids.length ? 'Sonraki' : 'Bitir'}</button>
        </QuestionCard>
      </>
    );
  }
  if (!items.length) return <p>Tekrar bekleyen yanlışın yok. Yanlış yaptığın her soru, ister alıştırmada ister testte olsun, otomatik olarak buraya gelir. <a href={url('/alistirmalar/')}>Alıştırmalara git</a></p>;
  const shown = items.filter((x) => !topic || x.q.topic === topic);
  const given = (q: Question, g: string) => (g ? (q.type === 'mc' ? q.opts![+g]?.text ?? '' : `\`${g}\``) : 'boş');
  return (
    <>
      <div class="tekrar-ust">
        <button type="button" class="dugme ana" onClick={() => setRun({ ids: shown.slice(0, 10).map((x) => x.id), i: 0, ok: 0, done: false })}>{Math.min(10, shown.length)} soruyla tekrara başla</button>
        <label>Konu<select value={topic} onChange={(e) => setTopic(e.currentTarget.value)}><option value="">Hepsi ({items.length})</option>{[...byTopic].map(([t, n]) => <option key={t} value={t}>{titles.get(t)} ({n})</option>)}</select></label>
      </div>
      <ul class="yanlislar">
        {shown.map(({ id, q, w }) => (
          <li key={id}>
            <div><Rich s={q.text} /></div>
            <p class="soluk"><a href={url(`/konu/${q.topic}/`)}>{titles.get(q.topic)}</a> · {w.n} kez yanlış · son: {fmtDate(w.at)}{w.streak > 0 && ` · tekrarda ${w.streak} doğru`} · verdiğin cevap: <Rich s={given(q, w.given)} /></p>
            <button type="button" class="dugme sade" onClick={() => update((x) => { delete x.wrong[id]; })}>Listeden çıkar</button>
          </li>
        ))}
      </ul>
    </>
  );
}
