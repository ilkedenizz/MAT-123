export type QType = 'mc' | 'num' | 'expr' | 'int';
export type QSet = 'alistirma' | 'kontrol' | 'test' | 'sinav';

export interface Question {
  id: string;
  type: QType;
  /** 1 kolay · 2 orta · 3 zor */
  level: 1 | 2 | 3;
  text: string;
  opts?: { text: string; ok: boolean; why?: string }[];
  ans?: string;
  /** Bağımsız değişken (varsayılan x) */
  v?: string;
  /** Sık yapılan yanlış cevaplar ve nedenleri */
  bad?: { val: string; why: string }[];
  hint: string;
  sol: string[];
  src?: string;
  topic: string;
  unit: number;
  set: QSet;
  /** Yalnızca doğrulama betiği için: SymPy ifadesi. Siteye gönderilmez. */
  verify?: string;
}

export type Block =
  | { kind: 'html'; html: string }
  | { kind: 'box'; box: 'not' | 'uyari' | 'neden' | 'ek' | 'formul' | 'alternatif'; title: string; html: string }
  | { kind: 'ornek'; title: string; src?: string; problem: string; steps: { title: string; html: string }[] }
  | { kind: 'arac'; id: string; props: Record<string, unknown> };

export interface SrcRef { code: string; pages: string; note: string }

export interface Topic {
  id: string; unit: number; order: number; no: string;
  title: string; en: string; sec: string; week: string;
  summary: string; goals: string[]; hard?: string; missing?: string; extra?: string;
  minutes: number;
  src: SrcRef[]; blocks: Block[]; questions: Question[]; headings: { id: string; text: string }[];
}
