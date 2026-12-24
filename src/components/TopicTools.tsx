import { useEffect, useRef, useState } from 'preact/hooks';
import { load, update } from '../lib/store';
import { useStore } from './ui';

export function LearnedButton({ topic }: { topic: string }) {
  const [s, ready] = useStore();
  useEffect(() => { update((x) => { x.last = { topic, at: Date.now() }; }); }, [topic]);
  const on = !!s.learned[topic];
  return (
    <button type="button" class={`dugme${on ? ' tamam' : ' ana'}`} aria-pressed={on} disabled={!ready}
      onClick={() => update((x) => { if (x.learned[topic]) delete x.learned[topic]; else x.learned[topic] = Date.now(); })}>
      {on ? '✓ Öğrendim (geri al)' : 'Bu konuyu öğrendim'}
    </button>
  );
}

export function NoteBox({ id, label }: { id: string; label: string }) {
  const [text, setText] = useState('');
  const [status, setStatus] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pending = useRef<string | null>(null);
  const flush = () => {
    clearTimeout(timer.current);
    if (pending.current === null) return;
    const v = pending.current; pending.current = null;
    update((s) => { if (v.trim()) s.notes[id] = v; else delete s.notes[id]; });
    setStatus('Kaydedildi');
  };
  useEffect(() => {
    setText(load().notes[id] ?? '');
    window.addEventListener('pagehide', flush);
    return () => { flush(); window.removeEventListener('pagehide', flush); };
  }, [id]);
  return (
    <div class="not-kutusu">
      <label for={`not-${id}`}>{label}</label>
      <textarea id={`not-${id}`} rows={5} value={text} placeholder="Kendi cümlelerinle özetle; takıldığın yeri yaz."
        onInput={(e) => { setText(e.currentTarget.value); pending.current = e.currentTarget.value; setStatus('Kaydediliyor…'); clearTimeout(timer.current); timer.current = setTimeout(flush, 500); }}
        onBlur={flush} />
      <p class="soluk" role="status">{status || 'Yalnız bu tarayıcıda saklanır.'}</p>
    </div>
  );
}
