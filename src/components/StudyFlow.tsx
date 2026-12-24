import { useEffect, useMemo, useState } from 'preact/hooks';
import { newGenerated, topicStat, evidence, LEVEL_NAME } from '../lib/final';
import { load, update } from '../lib/store';
import type { Question } from '../lib/types';
import { url } from '../lib/url';
import QuestionCard from './QuestionCard';

export interface Example { title: string; src?: string; problem: string; steps: { title: string; html: string }[] }
interface Props { topic: string; goals: string[]; facts: { title: string; html: string }[]; examples: Example[]; bank: Question[] }
const H = ({ h }: { h: string }) => <div dangerouslySetInnerHTML={{ __html: h }} />;

function Worked({ x }: { x: Example }) {
  const [n, setN] = useState(0);
  return (
    <section class="ornek uretilen">
      <p class="ornek-baslik"><span>Çözümlü örnek:</span> <span dangerouslySetInnerHTML={{ __html: x.title }} />{x.src && <span class="kaynak-etiketi">{x.src}</span>}</p>
      <div class="problem" dangerouslySetInnerHTML={{ __html: x.problem }} />
      <ol class="adimlar">{x.steps.slice(0, n).map((s, i) => <li key={i}><p class="adim-baslik" dangerouslySetInnerHTML={{ __html: s.title }} /><H h={s.html} /></li>)}</ol>
      {n < x.steps.length ? <div class="adim-dugmeler"><button type="button" class="dugme ana" onClick={() => setN(n + 1)}>{n ? `Sonraki adım (${n + 1} / ${x.steps.length})` : 'İlk adımı göster'}</button><button type="button" class="dugme sade" onClick={() => setN(x.steps.length)}>Hepsini göster</button></div> : <p class="soluk">Kendine açıkla: her adım neden atıldı?</p>}
    </section>
  );
}

/** Bir konu oturumu: hatırla → çözümlü örnek ve benzeri (iki kez) → bağımsız sorular → kendini değerlendir. */
export default function StudyFlow({ topic, goals, facts, examples, bank }: Props) {
  const [step, setStep] = useState(0), [open, setOpen] = useState(false), [res, setRes] = useState<Record<string, boolean>>({}), [conf, setConf] = useState(0);
  const [qs, setQs] = useState<{ pair: Question[]; own: Question[] } | null>(null);
  useEffect(() => {
    const s = load();
    // Önce yanlış yapılanlar, sonra hiç çözülmeyenler, sonra en eski çözülenler; kolaydan zora
    const rank = (q: Question) => (s.wrong[q.id] ? 0 : s.q[q.id] ? 2 + s.q[q.id].at / 1e15 : 1);
    const pair = [newGenerated(topic), newGenerated(topic)];
    while (pair[1].text === pair[0].text) pair[1] = newGenerated(topic);
    setQs({ pair, own: [...bank].sort((a, b) => rank(a) - rank(b) || a.level - b.level).slice(0, 3).sort((a, b) => a.level - b.level) });
  }, [topic]);
  const stat = useMemo(() => (conf ? topicStat(topic, evidence(load(), Object.fromEntries(bank.map((q) => [q.id, topic]))).get(topic)) : null), [conf]);
  if (!qs) return <p class="soluk" role="status">Oturum hazırlanıyor…</p>;
  const answered = (q: Question) => q.id in res;
  const mark = (q: Question) => (ok: boolean) => setRes((r) => (q.id in r ? r : { ...r, [q.id]: ok }));
  const Next = ({ at, label }: { at: number; label: string }) => (step === at ? <button type="button" class="dugme ana" onClick={() => setStep(at + 1)}>{label}</button> : null);
  const total = Object.keys(res).length, right = Object.values(res).filter(Boolean).length;
  return (
    <div class="oturum">
      <section><h2>1. Önce hatırla</h2>
        <p>Anlatımı açmadan, kâğıda yaz. Zorlanman normal; hatırlamaya çalışmak öğrenmenin kendisidir.</p>
        <ul>{goals.map((g, i) => <li key={i} dangerouslySetInnerHTML={{ __html: g }} />)}</ul>
        {!open ? <button type="button" class="dugme ana" onClick={() => setOpen(true)}>Yazdım, karşılaştır</button> : (
          <>
            {facts.map((f, i) => <aside key={i} class="kutu formul"><p class="kutu-baslik" dangerouslySetInnerHTML={{ __html: f.title }} /><H h={f.html} /></aside>)}
            <p>Eksik kaldıysa <a href={url(`/konu/${topic}/`)}>konu anlatımını oku</a>, sonra buraya dön.</p>
            <Next at={0} label="Çözümlü örneğe geç" />
          </>
        )}
      </section>
      {qs.pair.map((q, k) => step > k && (
        <section key={k}><h2>{k + 2}. Örnek ve benzeri</h2>
          {examples[k] && <Worked x={examples[k]} />}
          <h3>Şimdi sıra sende</h3>
          <div class="alistirma"><QuestionCard q={q} from="final-calis" onDone={mark(q)}><Next at={k + 1} label={k ? 'Bağımsız sorulara geç' : 'İkinci örneğe geç'} /></QuestionCard></div>
        </section>
      ))}
      {step > 2 && (
        <section><h2>4. Yardımsız çöz</h2><p>Bu sorularda örnek yok. İpucunu ancak gerçekten takılırsan aç: ipucuyla bulunan cevap yarım sayılır.</p>
          <div class="alistirma">{qs.own.map((q, i) => (i === 0 || answered(qs.own[i - 1])) && <QuestionCard key={q.id} q={q} no={`${i + 1} / ${qs.own.length}`} from="final-calis" onDone={mark(q)} />)}</div>
        </section>
      )}
      {step > 2 && qs.own.every(answered) && (
        <section><h2>5. Kendini değerlendir</h2>
          {!conf ? <><p>Sonucu görmeden söyle: bu konudan yarın sınavda soru gelse?</p><div class="eylemler">{['Zorlanırım', 'Emin değilim', 'Çözerim'].map((t, i) => <button type="button" key={t} class="dugme" onClick={() => { update((s) => { s.final.conf[topic] = { v: i + 1, at: Date.now() }; }); setConf(i + 1); }}>{t}</button>)}</div></> : (
            <div class="karne"><p class="puan"><strong>{right}</strong> / {total} ilk denemede doğru</p>
              <p>Ölçülen seviyen: <strong>{LEVEL_NAME[stat!.level]}</strong>. {conf === 3 && right / total < 0.6 ? 'Tahminin sonucundan iyimser. Tanıdık gelmek bilmek değildir; yarınki tekrarı atlama.' : conf === 1 && right / total >= 0.8 ? 'Sandığından iyisin. Zamanını daha zayıf bir konuya ayırabilirsin.' : 'Tahminin sonucunla uyumlu.'}</p>
              <p>{right / total < 0.6 ? 'Bu konu yarın' : 'Bu konu birkaç gün içinde'} günlük tekrarda yeniden gelecek.</p>
              <a class="dugme ana" href={url('/final/')}>Plana dön</a></div>
          )}
        </section>
      )}
    </div>
  );
}
