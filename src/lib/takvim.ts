/** Türkiye saatiyle gün ve sınav anı hesapları. Kullanıcının cihazı hangi saat diliminde olursa olsun sonuç aynıdır. */
import { EXAM } from '../data/final';

const parts = new Intl.DateTimeFormat('en-CA', { timeZone: EXAM.tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
const read = (t: number) => Object.fromEntries(parts.formatToParts(t).map((p) => [p.type, p.value]));
/** Türkiye takvimindeki gün: "2027-01-07" */
export const dayOf = (t: number): string => { const p = read(t); return `${p.year}-${p.month}-${p.day}`; };
const utc = (day: string) => Date.parse(`${day}T00:00:00Z`);
export const addDays = (day: string, n: number) => new Date(utc(day) + n * 864e5).toISOString().slice(0, 10);
/** a gününden b gününe kaç gün var */
export const dayDiff = (a: string, b: string) => Math.round((utc(b) - utc(a)) / 864e5);
/** Türkiye'deki gün ve saatin gerçek anı (ms). Saat farkı tarayıcının saat dilimi verisinden okunur. */
export function instant(day: string, time = '00:00'): number {
  const wall = Date.parse(`${day}T${time}:00Z`), p = read(wall);
  const offset = Date.parse(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}Z`) - wall;
  return wall - offset;
}
export const fmtDay = (day: string, opt: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', weekday: 'long' }) => new Date(utc(day)).toLocaleDateString('tr-TR', { timeZone: 'UTC', ...opt });

export type Countdown = { state: 'sayim'; d: number; h: number; m: number; s: number } | { state: 'bugun' } | { state: 'basladi' } | { state: 'gecti' };
/**
 * Saat bilinmiyorsa sınav gününün başlangıcına (00:00) sayar; o gün boyunca "bugün" der.
 * Saat girilmişse o ana sayar; sonrasında gün bitene kadar "başladı" der. Hiçbir durumda eksiye düşmez.
 */
export function countdown(now: number, time?: string): Countdown {
  const target = instant(EXAM.day, time), left = Math.ceil((target - now) / 1000);
  if (left > 0) return { state: 'sayim', d: Math.floor(left / 86400), h: Math.floor(left / 3600) % 24, m: Math.floor(left / 60) % 60, s: left % 60 };
  if (now >= instant(addDays(EXAM.day, 1))) return { state: 'gecti' };
  return { state: time ? 'basladi' : 'bugun' };
}
