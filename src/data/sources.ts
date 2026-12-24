/** Kaynak kodları → yüklenen dosya. `pages`: dosyadaki sayfa sayısı. */
export interface Source { code: string; file: string; label: string; pages: number; about: string; group: 'Ders planı ve terimler' | 'Ders notları' | 'Çözümlü sorular' | 'Önerilen alıştırmalar' | 'Geçmiş sınavlar' }
export const SOURCES: Source[] = [
  { code: 'SYL', file: 'MAT123_ENG (1).docx', label: 'Ders planı (syllabus)', pages: 0, about: 'Haftalık konu sırası, bölüm numaraları, değerlendirme (vize %40, final %60).', group: 'Ders planı ve terimler' },
  { code: 'GUIDE', file: 'English Mathematics Guide-2.pdf', label: 'İngilizce–Türkçe matematik kılavuzu', pages: 14, about: 'İngilizce terimlerin Türkçe karşılıkları.', group: 'Ders planı ve terimler' },
  { code: 'TRIG', file: 'Trigonometric Functions Notes .pdf', label: 'Trigonometrik fonksiyonlar notu', pages: 44, about: 'Açılar, özdeşlikler, grafikler, ters trigonometrik fonksiyonlar.', group: 'Ders notları' },
  { code: 'EV', file: '1 Extreme Values.pdf', label: 'Extreme Values', pages: 7, about: 'Artan-azalan, ekstremum, birinci türev testi (el yazısı/tarama).', group: 'Ders notları' },
  { code: 'CI', file: '2 Concavity and Inflections.pdf', label: 'Concavity and Inflections', pages: 3, about: 'Konkavlık, büküm, ikinci türev testi.', group: 'Ders notları' },
  { code: 'SK', file: '3 Sketching the Graph of a Function.pdf', label: 'Sketching the Graph of a Function', pages: 8, about: 'Asimptotlar ve grafik çizimi.', group: 'Ders notları' },
  { code: 'IND', file: '4 Indeterminate Forms.pdf', label: 'Indeterminate Forms', pages: 6, about: 'Belirsiz biçimler ve L’Hôpital.', group: 'Ders notları' },
  ...[13, 7, 7, 7, 10].map((pages, i) => ({ code: `F${i + 1}`, file: `MAT_123_Problems_Functions (${i + 1}).pdf`, label: `Problems – Functions ${i + 1}`, pages, about: 'Fonksiyonlar üzerine çözümlü sorular.', group: 'Çözümlü sorular' as const })),
  ...[5, 27, 22, 9, 12].map((pages, i) => ({ code: `L${i + 1}`, file: `MAT_123_Problems_Limit-${i + 1}.pdf`, label: `Problems – Limit ${i + 1}`, pages, about: 'Limit ve süreklilik üzerine çözümlü sorular.', group: 'Çözümlü sorular' as const })),
  { code: 'DER', file: 'Derivative Problems.pdf', label: 'Derivative Problems', pages: 59, about: 'Türev 1–7: tanım, kurallar, zincir, kapalı, trigonometrik, üstel, logaritmik, doğrusal yaklaşım.', group: 'Çözümlü sorular' },
  { code: 'CS', file: 'MAT_123_Problems_Curve Sketching.pdf', label: 'Problems – Curve Sketching', pages: 26, about: '13 çözümlü grafik çizimi.', group: 'Çözümlü sorular' },
  { code: 'INT', file: 'MAT_123_Problems_Integral.pdf', label: 'Problems – Integral', pages: 80, about: 'Belirli/belirsiz integral, teknikler, has olmayan integraller, alan.', group: 'Çözümlü sorular' },
  { code: 'SP1', file: 'suggested problems1.pdf', label: 'Suggested problems 1', pages: 11, about: 'Kitaptan 1.1–1.6 bölümleri.', group: 'Önerilen alıştırmalar' },
  { code: 'SP2', file: 'suggestedproblems2.pdf', label: 'Suggested problems 2', pages: 18, about: 'Kitaptan 2. bölüm (limit ve süreklilik).', group: 'Önerilen alıştırmalar' },
  { code: 'TH', file: 'Thomas Calculus 12th Edition Textbook.pdf', label: 'Thomas Calculus (seçili sayfalar)', pages: 15, about: 'Yalnız 3.1–3.3, 3.5–3.7, 3.9, 4.1, 4.2 alıştırma sayfaları.', group: 'Önerilen alıştırmalar' },
  { code: 'M24', file: 'MAT 123 Fall 2024 Midterm_solutions.pdf', label: '2024-25 Güz vizesi (çözümlü)', pages: 4, about: '12 Kasım 2024', group: 'Geçmiş sınavlar' },
  { code: 'M25', file: 'MAT 123_Fall_25_26_Midterm_Solutions.pdf', label: '2025-26 Güz vizesi (çözümlü)', pages: 4, about: '9 Kasım 2025', group: 'Geçmiş sınavlar' },
  { code: 'M26', file: 'MAT_123_26_27_Fall_Midterm___KEY.pdf', label: '2026-27 Güz vizesi (anahtar)', pages: 4, about: '8 Kasım 2026', group: 'Geçmiş sınavlar' },
  { code: 'F25', file: 'MAT 123_Fall_25_26_Final Exam_Solutions (1).pdf', label: '2025-26 Güz finali (çözümlü)', pages: 4, about: '11 Ocak 2026', group: 'Geçmiş sınavlar' },
];
export const sourceByCode = new Map(SOURCES.map((s) => [s.code, s]));

/** "M24 s.2, Q2(b)" → "2024-25 Güz vizesi (çözümlü), s.2, Q2(b)" */
export const sourceText = (ref: string) => {
  const [code, ...rest] = ref.trim().split(/\s+/);
  const s = sourceByCode.get(code);
  return s ? `${s.label}${rest.length ? ', ' + rest.join(' ') : ''}` : ref;
};

export const MISSING = [
  'Haftalık ders slaytları veya hocanın düzenli ders notları yok. Anlatımlar, eldeki notlar ve çözümlü sorulardan kuruldu.',
  '“Thomas Calculus” dosyası kitabın tamamı değil; yalnız 15 taranmış alıştırma sayfası.',
  'Kitaptan 3.8 (ters, üstel, logaritmik türev) ve 4.3 sonrasındaki bölümlerin alıştırma sayfaları yok.',
  'Ortalama Değer Teoremi için anlatım yok; yalnız kitap alıştırmaları ve bir final sorusu var.',
  'Sonlu toplamlar, Σ gösterimi ve Riemann toplamları (5.1–5.2) ders planında var, ama hiçbir dosyada anlatımı veya sorusu yok.',
  'İntegral ünitelerinin teori notu yok; yalnız çözümlü sorular var.',
  'Optimizasyon, dönel cisim hacmi ve karşılaştırma testi yalnız 2025-26 finalinde geçiyor; ders notu yok.',
  'Tek bir final örneği var; vizeler için üç örnek bulunuyor.',
];

export const ERRATA = [
  { where: 'Extreme Values, s.2', text: '$x^3-12x+1$ için türev işaretleri ters yazılmış. Doğrusu: $(-\\infty,-2)$ ve $(2,\\infty)$’da artan, $(-2,2)$’de azalan.' },
  { where: 'Extreme Values, s.7', text: '$x^4-2x^2-3$ için $(0,3)$ yazılmış; doğrusu $(0,-3)$.' },
  { where: 'Sketching the Graph, s.5', text: '$\\frac{x^2+2x+4}{2x}$ için etiketler yer değiştirmiş: $(-2,-1)$ yerel maksimum, $(2,3)$ yerel minimum olmalı.' },
  { where: 'Trigonometric Functions Notes, s.24', text: '$\\cot$ ve $\\csc$’nin tanım kümesi $\\mathbb R\\setminus\\{k\\pi\\}$ olmalı.' },
  { where: 'Trigonometric Functions Notes, s.36', text: 'Birim çember üzerindeki nokta $P(\\cos\\theta,\\sin\\theta)$ olmalı.' },
  { where: 'Trigonometric Functions Notes, s.38', text: '$\\arccos$ tanımında $\\sin y=x$ yerine $\\cos y=x$ olmalı.' },
  { where: 'Trigonometric Functions Notes, s.41', text: '$\\cot^{-1}$’in değer kümesi $(0,\\pi)$ olmalı.' },
  { where: 'Ders planı', text: 'Üstel fonksiyonlar “1.3” olarak geçiyor; kitaptaki bölüm numarası 1.5.' },
];
