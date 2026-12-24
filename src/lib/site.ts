import { FINAL_TOPICS } from '../data/final';
import { allQuestions, topics, units } from './content';
import type { Question } from './types';
import { sourceText } from '../data/sources';

export const lite = topics.map(({ id, no, title, unit }) => ({ id, no, title, unit }));
export const topicTitles = Object.fromEntries(topics.map((t) => [t.id, `${t.no} ${t.title}`]));
export const unitLite = units.map(({ no, title }) => ({ no, title }));
export const strip = (html: string) => html.replace(/<span class="katex-mathml">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
/** Tarayıcıya gönderilecek soru: doğrulama ifadesi çıkar, kaynak kodu okunur ada çevrilir. */
export const forClient = (q: Question): Question => {
  const r = { ...q, ...(q.src ? { src: sourceText(q.src) } : {}) };
  delete r.verify;
  return r;
};
/** Final sayfaları: resmî kapsamdaki konular ve kimliğinden konusu okunamayan sorular (testler, sınavlar) */
export const finalLite = FINAL_TOPICS.map((id) => lite.find((t) => t.id === id)!);
export const finalExtra: Record<string, string> = Object.fromEntries(allQuestions.filter((q) => FINAL_TOPICS.includes(q.topic) && (q.set === 'test' || q.set === 'sinav')).map((q) => [q.id, q.topic]));
