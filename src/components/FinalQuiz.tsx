import { useEffect, useMemo, useState } from 'preact/hooks';
import { FINAL_TOPICS, METHOD } from '../data/final';
import { allStats, finalPool, pickMix, pickMock, pickPlacement, pickReview, points, resolve } from '../lib/final';
import { fetchQuestions, hash, rng, shuffle } from '../lib/quiz';
import { load, update } from '../lib/store';
import { dayOf } from '../lib/takvim';
import type { Question } from '../lib/types';
import { url } from '../lib/url';
import QuestionCard from './QuestionCard';
import TestRunner from './TestRunner';
import { useStore } from './ui';

type Extra = Record<string, string>;
type Bank = { bank: Map<string, Question>; pool: Question[]; all: Question[] };
function useBank(): [Bank | null, preact.JSX.Element | null] {
  const [b, setB] = useState<Bank | null>(null), [err, setErr] = useState(false);
  const get = () => { setErr(false); fetchQuestions().then((all) => setB({ all, bank: new Map(all.map((q) => [q.id, q])), pool: finalPool(all) })).catch(() => setErr(true)); };
  useEffect(get, []);
  return [b, err ? <p class="geri uyari">Sorular yüklenemedi. <button type="button" class="dugme" onClick={get}>Yeniden dene</button></p> : b ? null : <p class="soluk" role="status">Sorular yükleniyor…</p>];
}
/** Yarım kalan testin sorularını kayıttan kurar */
const draftOf = (id: string, bank: Bank['bank']) => {
  const d = load().draft[id], qs = d?.qids.map((q) => resolve(q, bank)).filter((q): q is Question => !!q);
  return d && qs!.length === d.qids.length ? { qs: qs!, min: d.min } : null;
};
const BackLink = () => <a class="dugme ana" href={url('/final/')}>Plana dön</a>;

export function Placement({ topicTitles }: { topicTitles: Record<string, string> }) {
  const [b, wait] = useBank();
  const [s] = useStore();
  const [qs, setQs] = useState<Question[] | null>(null), [done, setDone] = useState(false);
  useEffect(() => { if (b) setQs(draftOf('final-seviye', b.bank)?.qs ?? pickPlacement(b.pool)); }, [b]);
  if (!b || !qs) return wait ?? <p class="soluk" role="status">Hazırlanıyor…</p>;
  return (
    <>
      {s.final.placed && !done && <p class="soluk">Bu testi daha önce çözdün. Yeniden çözersen seviyen yeni cevaplarla güncellenir.</p>}
      {done && <p class="geri dogru">Seviyen belirlendi ve planın yenilendi. <BackLink /></p>}
      <TestRunner key={qs.map((q) => q.id).join()} id="final-seviye" title="Final seviye testi" from="final-seviye" qs={qs} topicTitles={topicTitles} skipBlank
        intro="Her konudan bir soru, yaklaşık 40 dakika. Bilmediğini tahmin etme, boş bırak: plan böyle daha doğru olur."
        onFinish={() => { update((x) => { x.final.placed = Date.now(); }); setDone(true); }} onRestart={() => { setDone(false); setQs(pickPlacement(b.pool)); }} />
    </>
  );
}

/** Soruları sırayla gösterir; cevaptan sonra konu adı açılır. */
function Session({ qs, from, titles, method, end }: { qs: Question[]; from: string; titles: Record<string, string>; method?: boolean; end: (right: number, hits: number) => preact.ComponentChildren }) {
  const [i, setI] = useState(0), [right, setRight] = useState(0), [hits, setHits] = useState(0), [done, setDone] = useState(false), [pick, setPick] = useState<string | null>(null);
  const q = qs[i];
  const opts = useMemo(() => {
    if (!q || !method) return [];
    const m = METHOD[q.topic], r = rng(hash(q.id));
    const near = shuffle(FINAL_TOPICS.filter((t) => t !== q.topic && METHOD[t].fam === m.fam), r).slice(0, 3);
    return shuffle([q.topic, ...near], r);
  }, [q, method]);
  if (!q) return <div class="karne">{end(right, hits)}</div>;
  return (
    <>
      <p role="status" class="soluk">Soru {i + 1} / {qs.length}</p>
      {method && (
        <fieldset class="yontem-sec"><legend>Önce karar ver: soruyu oku, hangi yolla çözersin?</legend>
          <div>{opts.map((t) => <button type="button" key={t} class={`dugme${pick && t === q.topic ? ' tamam' : ''}`} aria-pressed={pick === t} disabled={!!pick} onClick={() => { setPick(t); if (t === q.topic) setHits(hits + 1); }}>{METHOD[t].name}</button>)}</div>
          {pick && <p class={`geri ${pick === q.topic ? 'dogru' : 'ipucu'}`} role="status">{pick === q.topic ? 'Evet, en kısa yol bu. Şimdi çöz.' : `Bu soru için beklenen yol: ${METHOD[q.topic].name}. Seçtiğin yol da bir yere varabilir; neden ötekinin kısa olduğunu düşün, sonra çöz.`}</p>}
        </fieldset>
      )}
      <QuestionCard key={`${i}-${q.id}`} q={q} from={from} topicTitle={done ? titles[q.topic] : undefined} onDone={(ok) => { if (!done) { setDone(true); if (ok) setRight(right + 1); } }}>
        <button type="button" class="dugme ana" onClick={() => { setI(i + 1); setDone(false); setPick(null); }}>{i + 1 < qs.length ? 'Sonraki soru' : 'Bitir'}</button>
      </QuestionCard>
    </>
  );
}

export function Daily({ extra, topicTitles }: { extra: Extra; topicTitles: Record<string, string> }) {
  const [b, wait] = useBank();
  const [qs, setQs] = useState<Question[] | null>(null), [round, setRound] = useState(0);
  useEffect(() => { if (b) { const s = load(); setQs(pickReview(b.pool, b.bank, s, allStats(s, extra), extra, dayOf(Date.now()))); } }, [b, round]);
  if (!qs) return wait ?? <p class="soluk" role="status">Hazırlanıyor…</p>;
  if (!qs.length) return <div class="karne"><p><strong>Bugün tekrar bekleyen bir şey yok.</strong></p><p>Bir konuyu çalıştıktan iki gün sonra ilk tekrarı burada görünür. Yanlış yaptığın sorular ertesi gün gelir.</p><BackLink /></div>;
  return <Session key={round} qs={qs} from="tekrar" titles={topicTitles} end={(ok) => <><p class="puan"><strong>{ok}</strong> / {qs.length} ilk denemede doğru</p><p>Doğru yaptığın konuların aralığı uzadı; yanlışlar yarın yeniden gelecek.</p><div class="eylemler"><BackLink /><button type="button" class="dugme" onClick={() => setRound(round + 1)}>Kalan tekrarlara bak</button></div></>} />;
}

export function MixedFinal({ extra, topicTitles }: { extra: Extra; topicTitles: Record<string, string> }) {
  const [b, wait] = useBank();
  const [n, setN] = useState(10), [level, setLevel] = useState(0), [qs, setQs] = useState<Question[] | null>(null);
  useEffect(() => { const v = +(new URLSearchParams(location.search).get('n') ?? 0); if (v >= 3 && v <= 30) setN(Math.round(v)); }, []);
  if (!b) return wait;
  if (qs) return <Session qs={qs} from="final-karisik" titles={topicTitles} method end={(ok, hits) => <><p class="puan"><strong>{ok}</strong> / {qs.length} ilk denemede doğru</p><p>Yöntemi {hits} soruda ilk seferde seçtin. {hits < qs.length * 0.7 ? 'Asıl açık burada: soruyu çözmeden önce “hangi biçim bu?” diye sor.' : 'Yöntem seçimin iyi; kalan yanlışlar işlemde.'}</p><div class="eylemler"><BackLink /><button type="button" class="dugme" onClick={() => setQs(null)}>Yeni karışık set</button></div></>} />;
  return (
    <div class="kur">
      <fieldset><legend>Soru sayısı</legend>{[...new Set([5, 10, 15, n])].sort((x, y) => x - y).map((k) => <label key={k} class="secim"><input type="radio" name="sayi" checked={n === k} onChange={() => setN(k)} /><span>{k} soru</span></label>)}</fieldset>
      <fieldset><legend>Zorluk</legend>{['Karışık', 'Kolay', 'Orta', 'Zor'].map((t, k) => <label key={k} class="secim"><input type="radio" name="zorluk" checked={level === k} onChange={() => setLevel(k)} /><span>{t}</span></label>)}</fieldset>
      <button type="button" class="dugme ana" onClick={() => { const s = load(); setQs(pickMix(b.pool, s, allStats(s, extra), n, Math.random, level || undefined)); }}>Başla</button>
    </div>
  );
}

const clamp = (v: number, a: number, z: number) => Math.min(z, Math.max(a, Math.round(v)));
export function Mock({ topicTitles }: { topicTitles: Record<string, string> }) {
  const [b, wait] = useBank();
  const [s, ready] = useStore();
  const [cfg, setCfg] = useState<{ n: number; min: number } | null>(null), [test, setTest] = useState<{ qs: Question[]; min: number } | null>(null);
  useEffect(() => {
    if (!ready || cfg) return;
    const p = new URLSearchParams(location.search), n = +(p.get('n') ?? 0), min = +(p.get('dk') ?? 0);
    setCfg({ n: n >= 4 && n <= 40 ? n : s.final.mock.n, min: min >= 10 && min <= 300 ? min : s.final.mock.min });
  }, [ready]);
  useEffect(() => { const d = b && draftOf('final-deneme', b.bank); if (d) setTest({ qs: d.qs, min: d.min ?? 120 }); }, [b]);
  const pts = useMemo(() => (test ? points(test.qs) : undefined), [test]);
  if (!b || !cfg) return wait ?? <p class="soluk" role="status">Hazırlanıyor…</p>;
  if (test) return <TestRunner key={test.qs.map((q) => q.id).join()} id="final-deneme" title="Final denemesi" from="final-deneme" qs={test.qs} topicTitles={topicTitles} minutes={test.min} strict points={pts} intro={`${test.min} dakika, 100 puan. Süre dolunca sınav kendiliğinden biter. Sayaç sayfayı kapatsan da işler. Kâğıt kalem kullan; gerçek sınavda çözüm adımları da puanlanır.`} onRestart={() => setTest(null)} />;
  const past = b.all.filter((q) => /^final-2025-/.test(q.id) && FINAL_TOPICS.includes(q.topic));
  const Num = ({ k, label, a, z }: { k: 'n' | 'min'; label: string; a: number; z: number }) => <label>{label}<input type="number" inputMode="numeric" min={a} max={z} value={cfg[k]} onChange={(e) => { const v = clamp(+e.currentTarget.value || cfg[k], a, z), c = { ...cfg, [k]: v }; e.currentTarget.value = String(v); setCfg(c); update((x) => { x.final.mock = c; }); }} /></label>;
  const mocks = s.tests.filter((t) => t.id === 'final-deneme');
  return (
    <>
      <p>Bu yılın soru sayısı ve süresi açıklanmadı. Varsayılan, 2025-26 finalindeki gibi 16 soru ve 120 dakika; değiştirebilirsin.</p>
      <div class="deneme-ayar">{Num({ k: 'n', label: 'Soru sayısı', a: 4, z: 40 })}{Num({ k: 'min', label: 'Süre (dakika)', a: 10, z: 300 })}</div>
      <div class="eylemler">
        <button type="button" class="dugme ana" onClick={() => setTest({ qs: pickMock(b.pool, load(), cfg.n), min: cfg.min })}>Denemeyi hazırla</button>
        <button type="button" class="dugme" onClick={() => setTest({ qs: past, min: clamp((past.length * 120) / 16, 10, 300) })}>2025-26 finalinin kapsam içi {past.length} sorusu</button>
      </div>
      {mocks.length > 0 && <><h2>Önceki denemelerin</h2><ul class="deneme-gecmis">{[...mocks].reverse().slice(0, 10).map((t) => <li key={t.at}><strong>{t.score ?? Math.round((100 * t.right) / t.total)} puan</strong> · {t.right} / {t.total} doğru · {new Date(t.at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}</li>)}</ul></>}
    </>
  );
}
