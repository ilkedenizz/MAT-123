import { useEffect, useMemo, useState } from 'preact/hooks';
import { grade } from '../lib/check';
import { finalWrongs, resolve } from '../lib/final';
import { fetchQuestions } from '../lib/quiz';
import { update } from '../lib/store';
import { dayOf, fmtDay } from '../lib/takvim';
import type { Question } from '../lib/types';
import { url } from '../lib/url';
import { Solution } from './QuestionCard';
import { fmtDate, Rich, useStore } from './ui';

const TAGS: Record<string, string> = { yontem: 'Yöntemi seçemedim', formul: 'Formülü hatırlamadım', islem: 'İşlem hatası yaptım', okuma: 'Soruyu yanlış okudum', kavram: 'Konuyu anlamadım' };
const ADVICE: Record<string, string> = {
  yontem: 'En çok yöntem seçiminde takılıyorsun. Karışık sorularda önce biçimi adlandır, sonra çöz.', formul: 'En çok formülde takılıyorsun. Formül sayfasında hatırlama modunu her gün birkaç dakika kullan.',
  islem: 'Yöntemlerin doğru, işlemde kayıp var. Cevabı türev alarak veya sayı koyarak kontrol et.', okuma: 'Soruyu çözmeden önce ne istendiğinin altını çiz.', kavram: 'Bu konularda önce anlatımdaki “başka bir yoldan” bölümünü oku.',
};

export default function FinalWrongs({ extra, topicTitles }: { extra: Record<string, string>; topicTitles: Record<string, string> }) {
  const [s, ready] = useStore();
  const [bank, setBank] = useState<Map<string, Question> | null>(null), [err, setErr] = useState(false), [topic, setTopic] = useState('');
  const get = () => { setErr(false); fetchQuestions().then((a) => setBank(new Map(a.map((q) => [q.id, q])))).catch(() => setErr(true)); };
  useEffect(get, []);
  const items = useMemo(() => (bank ? finalWrongs(s, extra).flatMap((x) => { const q = resolve(x.id, bank); return q ? [{ ...x, q }] : []; }) : []), [s, bank, extra]);
  if (err) return <p class="geri uyari">Sorular yüklenemedi. <button type="button" class="dugme" onClick={get}>Yeniden dene</button></p>;
  if (!bank || !ready) return <p class="soluk" role="status">Yükleniyor…</p>;
  if (!items.length) return <p>Final kapsamında bekleyen yanlışın yok. Yanlış yaptığın her soru buraya kendiliğinden gelir. <a href={url('/final/karisik/')}>Karışık soru çöz</a></p>;
  const today = dayOf(Date.now()), due = items.filter((x) => x.due <= today).length;
  const count = new Map<string, number>(); for (const x of items) if (x.w.tag) count.set(x.w.tag, (count.get(x.w.tag) ?? 0) + 1);
  const top = [...count].sort((a, b) => b[1] - a[1])[0];
  const topics = [...new Set(items.map((x) => x.topic))], shown = items.filter((x) => !topic || x.topic === topic);
  return (
    <>
      <div class="tekrar-ust">
        {due > 0 ? <a class="dugme ana" href={url('/final/tekrar/')}>Günü gelen {due} yanlışı çöz</a> : <p>Bugün sorulacak yanlış yok.</p>}
        <label>Konu<select value={topic} onChange={(e) => setTopic(e.currentTarget.value)}><option value="">Hepsi ({items.length})</option>{topics.map((t) => <option key={t} value={t}>{topicTitles[t]}</option>)}</select></label>
      </div>
      {top && top[1] >= 2 && ADVICE[top[0]] && <p class="kutu neden">{ADVICE[top[0]]}</p>}
      <ul class="yanlislar">
        {shown.map(({ id, q, w, due: d }) => {
          const g = w.given ? grade(q, w.given) : null, given = !w.given ? 'boş' : q.type === 'mc' ? q.opts![+w.given]?.text ?? '' : `\`${w.given}\``;
          return (
            <li key={id} data-yanlis={id}>
              <div class="soru-metni"><Rich s={q.text} block /></div>
              <p>Cevabın: <Rich s={given} />{g?.why && <> · <strong>Olası neden:</strong> <Rich s={g.why} /></>}</p>
              <p class="soluk"><a href={url(`/konu/${q.topic}/`)}>{topicTitles[q.topic]}</a> · {w.n} kez yanlış · son: {fmtDate(w.at)} · yeniden sorulacak: {d <= today ? 'bugün' : fmtDay(d, { day: 'numeric', month: 'long' })}{w.streak > 0 && ' · bir kez doğru yaptın'}</p>
              <label class="neden-sec">Neden yanlış oldu?<select value={w.tag ?? ''} onChange={(e) => { const v = e.currentTarget.value; update((x) => { if (x.wrong[id]) { if (v) x.wrong[id].tag = v; else delete x.wrong[id].tag; } }); }}><option value="">Seç</option>{Object.entries(TAGS).map(([k, t]) => <option key={k} value={k} selected={w.tag === k}>{t}</option>)}</select></label>
              <details><summary>Çözüm</summary><Solution q={q} /></details>
            </li>
          );
        })}
      </ul>
    </>
  );
}
