import { useState } from 'preact/hooks';
import type { Question } from '../lib/types';
import { grade } from '../lib/check';
import { recordAnswer } from '../lib/store';
import { url } from '../lib/url';
import AnswerInput from './AnswerInput';
import { LEVELS, Rich } from './ui';

export function Solution({ q }: { q: Question }) {
  return (
    <div class="cozum">
      <h4>Adım adım çözüm</h4>
      <ol>{q.sol.map((s, i) => <li key={i}><Rich s={s} /></li>)}</ol>
      {q.ans && q.type !== 'mc' && <p class="sonuc">Cevap: <code>{q.ans === 'inf' ? '∞' : q.ans === '-inf' ? '−∞' : q.ans === 'yok' ? 'limit yoktur' : q.ans}{q.type === 'int' ? ' + C' : ''}</code></p>}
    </div>
  );
}

interface Props { q: Question; no?: string; topicTitle?: string; from: string; onDone?: (ok: boolean) => void; children?: preact.ComponentChildren }

/**
 * Alıştırma akışı: 1. yanlış → hatanın olası nedeni ve ipucu, 2. yanlış → çözüm.
 * İlerlemeye soru başına ilk sonuç işlenir (ipucundan sonra bulunan cevap "doğru" sayılır ama ilk deneme yanlış olarak kalır).
 */
export default function QuestionCard({ q, no, topicTitle, from, onDone, children }: Props) {
  const [val, setVal] = useState('');
  const [tries, setTries] = useState<{ given: string; why?: string }[]>([]);
  const [state, setState] = useState<'acik' | 'dogru' | 'cozum'>('acik');
  const [hint, setHint] = useState(false);
  const [msg, setMsg] = useState('');

  const submit = () => {
    if (state !== 'acik') return;
    const v = grade(q, val);
    if (v.invalid) { setMsg(v.invalid); return; }
    setMsg('');
    if (tries.length && tries[tries.length - 1].given === val && !v.ok) { setMsg('Aynı cevabı gönderdin; ipucuna bakıp değiştir.'); return; }
    if (v.ok) {
      if (!tries.length) recordAnswer(q.id, true, val, from, Date.now(), { help: hint });
      setState('dogru'); onDone?.(!tries.length);
      return;
    }
    if (!tries.length) recordAnswer(q.id, false, val, from);
    const next = [...tries, { given: val, why: v.why }];
    setTries(next);
    if (next.length >= 2) { setState('cozum'); onDone?.(false); } else setHint(true);
  };
  const giveUp = () => {
    if (!tries.length) recordAnswer(q.id, false, '', from);
    setState('cozum'); onDone?.(false);
  };
  const again = () => { setVal(''); setTries([]); setState('acik'); setHint(false); setMsg(''); };
  const lastTry = tries[tries.length - 1];

  return (
    <article class="soru" data-soru={q.id}>
      <header>
        {no && <span class="no">{no}</span>}
        <span class={`seviye s${q.level}`}>{LEVELS[q.level]}</span>
        {topicTitle && <a class="konu-link" href={url(`/konu/${q.topic}/`)}>{topicTitle}</a>}
        {q.src && <span class="kaynak-etiketi">{q.src}</span>}
      </header>
      <div class="soru-metni"><Rich s={q.text} block /></div>
      <AnswerInput q={q} value={val} onChange={(v) => { setVal(v); setMsg(''); }} onSubmit={submit} disabled={state !== 'acik'} reveal={state !== 'acik'} />
      <div aria-live="polite">
        {msg && <p class="geri uyari">{msg}</p>}
        {state === 'acik' && lastTry && <div class="geri yanlis"><strong>Henüz değil.</strong> {lastTry.why ? <Rich s={lastTry.why} /> : 'Bir adımda hata var; ipucuna bakıp bir kez daha dene.'}</div>}
        {hint && state === 'acik' && <div class="geri ipucu"><strong>İpucu:</strong> <Rich s={q.hint} /></div>}
        {state === 'dogru' && <div class="geri dogru"><strong>Doğru{tries.length ? ', ikinci denemede' : ''}.</strong> {tries.length ? 'Yanlışlarım listesinde kalacak; birkaç gün sonra tekrar dene.' : ''}</div>}
        {state === 'cozum' && (
          <div class="geri yanlis">
            <strong>{lastTry ? 'Hatanın olası nedeni: ' : 'Çözüme baktın. '}</strong>
            {lastTry ? (lastTry.why ? <Rich s={lastTry.why} /> : 'Cevabın bilinen tipik hatalardan birine uymuyor. Aşağıdaki adımları kendi çözümünle satır satır karşılaştır; ayrıldığınız ilk satır hatanın yeridir.') : 'Soru, yanlışlarım listesine eklendi.'}
          </div>
        )}
        {state !== 'acik' && <Solution q={q} />}
      </div>
      <div class="eylemler">
        {state === 'acik' ? (
          <>
            <button type="button" class="dugme ana" onClick={submit}>Kontrol et</button>
            {!hint && <button type="button" class="dugme" onClick={() => setHint(true)}>İpucu</button>}
            <button type="button" class="dugme sade" onClick={giveUp}>Çözümü göster</button>
          </>
        ) : (
          <>
            <button type="button" class="dugme sade" onClick={again}>Bu soruyu yeniden çöz</button>
            {children}
          </>
        )}
      </div>
    </article>
  );
}
