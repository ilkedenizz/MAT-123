import { useEffect, useState } from 'preact/hooks';
import { EXAM } from '../data/final';
import { countdown, fmtDay } from '../lib/takvim';
import { url } from '../lib/url';
import { useStore } from './ui';

const DATE = fmtDay(EXAM.day, { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' });
const two = (n: number) => String(n).padStart(2, '0');

/** Final geri sayımı. Sunucu çıktısında yalnız tarih vardır; rakamlar tarayıcıda, Türkiye saatine göre dolar. */
export default function Countdown({ link }: { link?: boolean }) {
  const [s] = useStore();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    // Saniye başına hizalanır; sekme arka plandan dönünce de doğru değerden sürer
    const tick = () => { setNow(Date.now()); t = setTimeout(tick, 1000 - (Date.now() % 1000)); };
    tick();
    return () => clearTimeout(t);
  }, []);
  const time = s.final.time, c = now === null ? null : countdown(now, time);
  const cells: [string, string][] = c?.state === 'sayim' ? [[String(c.d), 'gün'], [two(c.h), 'saat'], [two(c.m), 'dakika'], [two(c.s), 'saniye']] : [['–', 'gün'], ['–', 'saat'], ['–', 'dakika'], ['–', 'saniye']];
  return (
    <section class="sayac" aria-label="MAT123 final sınavı geri sayımı">
      <div class="sayac-bilgi">
        <p class="sayac-baslik">MAT123 finali</p>
        <p>{DATE}{time ? `, saat ${time}` : ''}</p>
        {link && <p><a class="dugme" href={url('/final/')}>Final Hazırlık</a></p>}
      </div>
      {!c || c.state === 'sayim' ? (
        <div class="sayac-sag">
          <div class="sayac-rakam" role="timer" aria-live="off">{cells.map(([v, l]) => <div key={l}><strong>{v}</strong><span>{l}</span></div>)}</div>
          <p class="sayac-not">{time ? 'Türkiye saatiyle.' : 'Sınav saati henüz bilinmiyor; sınav gününün başlangıcına (00.00, Türkiye) sayılıyor.'}</p>
        </div>
      ) : <p class="sayac-mesaj" role="status">{c.state === 'bugun' ? 'Sınav bugün. Başarılar!' : c.state === 'basladi' ? 'Sınav saati geldi. Başarılar!' : 'Final sınavı 7 Ocak 2027’de gerçekleşti. Konular ve denemeler çalışmaya açık kalır.'}</p>}
    </section>
  );
}
