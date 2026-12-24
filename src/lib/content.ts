import { frontmatter, md, parseBlocks, parseQuestions, parseSrc } from './format';
import { UNITS } from '../data/units';
import type { Question, Topic } from './types';

const raw = import.meta.glob<string>('../../content/konular/*.md', { query: '?raw', import: 'default', eager: true });
const rawTests = import.meta.glob<string>('../../content/testler/*.md', { query: '?raw', import: 'default', eager: true });
const rawExams = import.meta.glob<string>('../../content/sinavlar/*.md', { query: '?raw', import: 'default', eager: true });

export const topics: Topic[] = Object.entries(raw).map(([path, text]) => {
  try {
    const { meta, body } = frontmatter(text);
    const [lesson, ex = '', quiz = ''] = body.split(/^%% (?:alistirma|kontrol)$/m);
    const { blocks, headings } = parseBlocks(lesson);
    const unit = Number(meta.unit), order = Number(meta.order);
    const base = { topic: meta.id, unit };
    const words = lesson.split(/\s+/).length;
    return {
      id: meta.id, unit, order, no: `${unit}.${order}`, title: meta.title, en: meta.en, sec: meta.sec, week: meta.week,
      summary: md(meta.summary, true), goals: meta.goals.split(';').map((g) => md(g.trim(), true)),
      hard: meta.hard && md(meta.hard, true), missing: meta.missing && md(meta.missing, true), extra: meta.extra && md(meta.extra, true),
      minutes: Math.round((words / 110 + 12) / 5) * 5,
      src: parseSrc(meta.src), blocks, headings,
      questions: [
        ...parseQuestions(ex, { ...base, idPrefix: `${meta.id}-a`, set: 'alistirma' }),
        ...parseQuestions(quiz, { ...base, idPrefix: `${meta.id}-k`, set: 'kontrol' }),
      ],
    };
  } catch (e) { throw new Error(`${path}: ${(e as Error).message}`, { cause: e }); }
}).sort((a, b) => a.unit - b.unit || a.order - b.order);

export const topicById = new Map(topics.map((t) => [t.id, t]));
const unitOf = (q: Question): Question => ({ ...q, unit: topicById.get(q.topic)?.unit ?? q.unit });

export const unitQuestions: Question[] = Object.entries(rawTests).flatMap(([path, text]) => {
  const u = Number(/unite-(\d+)/.exec(path)![1]);
  return parseQuestions(text, { idPrefix: `u${u}-t`, topic: '', unit: u, set: 'test' });
});

export interface Exam { id: string; title: string; scope: string; date: string; minutes: number; note: string; src: string; order: number; questions: Question[] }
export const exams: Exam[] = Object.values(rawExams).map((text) => {
  const { meta, body } = frontmatter(text);
  return {
    id: meta.id, title: meta.title, scope: meta.scope, date: meta.date, minutes: Number(meta.minutes), note: md(meta.note, true), src: meta.src, order: Number(meta.order),
    questions: parseQuestions(body, { idPrefix: `${meta.id}-`, topic: '', unit: 0, set: 'sinav' }).map(unitOf),
  };
}).sort((a, b) => a.order - b.order);

export const allQuestions: Question[] = [...topics.flatMap((t) => t.questions), ...unitQuestions, ...exams.flatMap((e) => e.questions)];
export const units = UNITS.map((u) => ({ ...u, topics: topics.filter((t) => t.unit === u.no) }));
