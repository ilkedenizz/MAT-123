import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Question } from '../lib/types';
import { grade } from '../lib/check';
import { load, recordAnswer, update } from '../lib/store';
import { url } from '../lib/url';
import AnswerInput from './AnswerInput';
import { Solution } from './QuestionCard';
import { fmtTime, LEVELS, Rich } from './ui';

interface Props {
  id: string; title: string; qs: Question[]; topicTitles: Record<string, string>;
  minutes?: number; compact?: boolean;
  onRestart?: () => void;
  /** Kayıtta görünecek kaynak; verilmezse testin adı */
  from?: string;
  /** Süre dolunca kendiliğinden biter */
  strict?: boolean;
  /** Soru puanları (toplam 100) */
  points?: Record<string, number>;
  /** Boş bırakılanlar yanlış listesine girmez (seviye testi) */
  skipBlank?: boolean;
  onFinish?: () => void;
  /** Başlangıç kutusundaki açıklama */
  intro?: string;
}
interface Result { score?: number; right: number; secs: number; marks: Record<string, { ok: boolean; why?: string }> }

export default function TestRunner({ id, title, qs, topicTitles, minutes: given, compact, onRestart, from, strict, points, skipBlank, onFinish, intro }: Props) {
  const [started, setStarted] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [res, setRes] = useState<Result | null>(null);
  const [now, setNow] = useState(0);
  const [saved, setSaved] = useState<number | undefined>();
  // Yarım kalan denemede süre, ayar sonradan değişse de başlarken seçilendir
  const minutes = started ? saved ?? given : given;
  const [ask, setAsk] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const key = qs.map((q) => q.id).join();

  useEffect(() => {
    const d = load().draft[id];
    if (d && d.qids.join() === key) { setAnswers(d.answers); setStarted(d.started); setSaved(d.min); }
  }, [id, key]);
  useEffect(() => {
    if (!started || res) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [started, res]);

  const begin = () => { const t = Date.now(); setStarted(t); setNow(t); setSaved(given); update((s) => { s.draft[id] = { qids: qs.map((q) => q.id), answers: {}, started: t, ...(given ? { min: given } : {}) }; }); };
  const set = (qid: string, v: string) => {
    const t = started ?? Date.now();
    if (!started) setStarted(t);
    const a = { ...answers, [qid]: v };
    setAnswers(a); setAsk(false);
    update((s) => { s.draft[id] = { qids: qs.map((q) => q.id), answers: a, started: t, ...(minutes ? { min: minutes } : {}) }; });
  };
  const blank = qs.filter((q) => !answers[q.id]?.trim());
  const invalid = useMemo(() => qs.filter((q) => answers[q.id]?.trim() && grade(q, answers[q.id]).invalid), [answers, key]);

  const finish = (force = false) => {
    if (res) return;
    if (!force && (blank.length || invalid.length) && !ask) { setAsk(true); return; }
    const marks: Result['marks'] = {};
    for (const q of qs) {
      const g = answers[q.id] ?? '';
      const v = grade(q, g);
      marks[q.id] = { ok: v.ok, why: v.why };
      recordAnswer(q.id, v.ok, g, from ?? title, Date.now(), { skipWrong: skipBlank && !g.trim() });
    }
    const right = Object.values(marks).filter((m) => m.ok).length;
    const spent = Math.round((Date.now() - (started ?? Date.now())) / 1000), secs = strict && minutes ? Math.min(spent, minutes * 60) : spent;
    const score = points && qs.reduce((t, q) => t + (marks[q.id].ok ? points[q.id] : 0), 0);
    update((s) => {
      delete s.draft[id];
      s.tests.push({ id, title, at: Date.now(), right, total: qs.length, secs, wrong: qs.filter((q) => !marks[q.id].ok).map((q) => q.id), ...(score === undefined ? {} : { score }) });
    });
    setRes({ right, secs, marks, score }); onFinish?.();
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'start' }));
  };
  const restart = () => { setRes(null); setAnswers({}); setStarted(null); setAsk(false); update((s) => { delete s.draft[id]; }); onRestart?.(); };

  const showQs = compact || started || res;
  const elapsed = started ? Math.max(0, Math.floor((now - started) / 1000)) : 0;
  const remain = strict && minutes ? minutes * 60 - elapsed : null;
  useEffect(() => { if (started && now && remain !== null && remain <= 0 && !res) finish(true); }, [remain, started, now]);
  const weak = res && [...new Set(qs.filter((q) => !res.marks[q.id].ok).map((q) => q.topic))];

  return (
    <div class="sinav" ref={top}>
      {!showQs && (
        <div class="baslangic">
          <p><strong>{qs.length} soru</strong>{intro ? `. ${intro}` : minutes ? `, asıl süre ${minutes} dakika.` : '.'} Test sırasında ipucu gösterilmez; çözümler ve hata nedenleri bitirince açılır. Cevapların kaydedilir, sayfayı yenilersen kaldığın yerden sürersin.</p>
          <button type="button" class="dugme ana" onClick={begin}>Başla</button>
        </div>
      )}
      {res && weak && (
        <section class="karne" aria-live="polite">
          <p class="puan">{res.score !== undefined ? <><strong>{res.score}</strong> / 100 puan · {res.right} / {qs.length} doğru</> : <><strong>{res.right}</strong> / {qs.length} doğru</>}</p>
          <p>{weak.length === 0 ? 'Hepsi doğru.' : skipBlank ? 'Yanlış cevapların yanlış listene eklendi; boş bıraktıkların yalnız seviyeni belirler.' : `${qs.length - res.right} soru yanlışlarına eklendi.`}{!compact && ` Süre: ${fmtTime(res.secs)}.`}</p>
          {weak.length > 0 && !compact && <><p>Tekrar bakman gereken konular:</p><ul>{weak.map((t) => <li key={t}><a href={url(`/konu/${t}/`)}>{topicTitles[t]}</a></li>)}</ul></>}
          {compact && weak.length > 0 && <p>Takıldıysan yukarıdaki “başka bir yoldan” anlatımına dön, sonra <a href={url('/tekrar/')}>yanlışlarını tekrar et</a>.</p>}
          <button type="button" class="dugme" onClick={restart}>{onRestart ? 'Yeni deneme oluştur' : 'Yeniden çöz'}</button>
        </section>
      )}
      {showQs && (
        <>
          {!compact && !res && <p class="sinav-durum" role="status">Cevaplanan: {qs.length - blank.length} / {qs.length} · {remain !== null ? `Kalan süre: ${fmtTime(Math.max(0, remain))}` : `Geçen süre: ${fmtTime(elapsed)}`}{remain === null && minutes && elapsed > minutes * 60 ? ' (asıl süre doldu, devam edebilirsin)' : ''}</p>}
          <ol class="sinav-sorular">
            {qs.map((q, i) => {
              const m = res?.marks[q.id];
              return (
                <li key={q.id} class={`soru${m ? (m.ok ? ' d' : ' y') : ''}`} data-soru={q.id}>
                  <header><span class="no">{i + 1}</span>{!compact && <span class={`seviye s${q.level}`}>{LEVELS[q.level]}</span>}{points && <span class="soluk">{points[q.id]} puan</span>}{m && <span class={`sonuc-etiketi ${m.ok ? 'dogru' : 'yanlis'}`}>{m.ok ? 'Doğru' : answers[q.id]?.trim() ? 'Yanlış' : 'Boş'}</span>}{res && q.src && <span class="kaynak-etiketi">{q.src}</span>}</header>
                  <div class="soru-metni"><Rich s={q.text} block /></div>
                  <AnswerInput q={q} value={answers[q.id] ?? ''} onChange={(v) => set(q.id, v)} disabled={!!res} reveal={!!res} />
                  {m && !m.ok && m.why && <div class="geri yanlis"><strong>Hatanın olası nedeni: </strong><Rich s={m.why} /></div>}
                  {m && <details open={!m.ok}><summary>Çözüm</summary><Solution q={q} /></details>}
                </li>
              );
            })}
          </ol>
          {!res && (
            <div class="bitir">
              {ask && <p class="geri uyari" role="alert">{blank.length > 0 && `${blank.length} soru boş. `}{invalid.length > 0 && `${invalid.length} cevap okunamıyor (soru ${invalid.map((q) => qs.indexOf(q) + 1).join(', ')}). `}Yine de bitirmek için tekrar bas.</p>}
              <button type="button" class="dugme ana" onClick={() => finish()}>{ask ? 'Yine de bitir' : compact ? 'Cevapları kontrol et' : 'Testi bitir'}</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
