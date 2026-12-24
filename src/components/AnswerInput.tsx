import { useMemo, useRef } from 'preact/hooks';
import type { Question } from '../lib/types';
import { parse, toTex } from '../lib/math';
import { clean } from '../lib/check';
import { optionOrder } from '../lib/quiz';
import { Rich, Tex } from './ui';

const KEYS: Record<string, [string, string][]> = {
  num: [['√', 'sqrt('], ['π', 'pi'], ['e', 'e'], ['ln', 'ln('], ['a/b', '/'], ['xⁿ', '^']],
  expr: [['√', 'sqrt('], ['xⁿ', '^'], ['eˣ', 'e^('], ['ln', 'ln('], ['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['sec', 'sec('], ['arctan', 'arctan('], ['|x|', 'abs('], ['π', 'pi'], ['( )', '(']],
};

interface Props { q: Question; value: string; onChange: (v: string) => void; onSubmit?: () => void; disabled?: boolean; reveal?: boolean }

export default function AnswerInput({ q, value, onChange, onSubmit, disabled, reveal }: Props) {
  const ref = useRef<HTMLInputElement>(null);
  const order = useMemo(() => optionOrder(q), [q.id]);
  const preview = useMemo(() => {
    if (q.type === 'mc' || !value.trim()) return null;
    try { return toTex(parse(clean(value))); } catch { return null; }
  }, [value, q.type]);

  if (q.type === 'mc') {
    return (
      <div class="secenekler" role="radiogroup" aria-label="Seçenekler">
        {order.map((i, k) => {
          const o = q.opts![i], sel = value === String(i);
          return (
            <label key={i} class={`secenek${sel ? ' secili' : ''}${reveal && o.ok ? ' dogru' : ''}${reveal && sel && !o.ok ? ' yanlis' : ''}`}>
              <input type="radio" name={`s-${q.id}`} value={i} checked={sel} disabled={disabled} onChange={() => onChange(String(i))} />
              <span class="harf" aria-hidden="true">{'ABCDE'[k]}</span>
              <span class="metin"><Rich s={o.text} /></span>
              {reveal && o.ok && <span class="rozet">Doğru cevap</span>}
              {reveal && sel && !o.ok && <span class="rozet">Senin cevabın</span>}
            </label>
          );
        })}
      </div>
    );
  }
  const insert = (t: string) => {
    const el = ref.current!;
    const a = el.selectionStart ?? value.length, b = el.selectionEnd ?? a;
    onChange(value.slice(0, a) + t + value.slice(b));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + t.length, a + t.length); });
  };
  const label = q.type === 'num' ? 'Cevabın (sayı)' : `Cevabın (${q.v ?? 'x'} cinsinden)`;
  return (
    <div class="yazili">
      <label class="yazili-etiket" for={`g-${q.id}`}>{label}</label>
      <input id={`g-${q.id}`} ref={ref} type="text" value={value} disabled={disabled} autocomplete="off" autocapitalize="off" spellcheck={false}
        placeholder={q.type === 'num' ? 'ör. 3/4, sqrt(2), pi/6' : 'ör. 2x*cos(x^2)'}
        onInput={(e) => onChange(e.currentTarget.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onSubmit?.(); } }} />
      {!disabled && (
        <div class="tuslar" role="group" aria-label="Hızlı giriş">
          {KEYS[q.type === 'num' ? 'num' : 'expr'].map(([t, ins]) => <button type="button" key={t} onClick={() => insert(ins)}>{t}</button>)}
          {q.type === 'num' && [['∞', 'inf'], ['−∞', '-inf'], ['Yoktur', 'yok']].map(([t, val]) => <button type="button" key={t} onClick={() => onChange(val)}>{t}</button>)}
        </div>
      )}
      <p class="onizleme" aria-live="polite">{preview ? <>Okunan: <Tex s={preview} />{q.type === 'int' && <> <Tex s="+\,C" /></>}</> : !disabled && <span class="soluk">{q.type === 'int' ? '+C yazman gerekmez.' : 'Yazdığın ifade burada görünür.'}</span>}</p>
    </div>
  );
}
