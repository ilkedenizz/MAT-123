/**
 * Final sınavı ve hocanın açıkladığı resmî kapsam (Hafta 9–15).
 * Kapsam maddeleri mevcut konulara bağlanır; anlatım burada tekrarlanmaz.
 */
export const EXAM = { day: '2027-01-07', tz: 'Europe/Istanbul' } as const;

export interface ScopeItem { en: string; tr: string; topic: string; /** Konu sayfasındaki başlık */ at?: string; /** Maddenin sürdüğü ikinci konu */ also?: string }
export interface ScopeWeek { week: number; title: string; items: ScopeItem[] }

export const SCOPE: ScopeWeek[] = [
  { week: 9, title: 'Türevin Uygulamaları', items: [
    { en: 'Extreme Values', tr: 'Mutlak ve Yerel Ekstremumlar', topic: 'ekstremum-degerler' },
    { en: 'Mean Value Theorem', tr: 'Ortalama Değer Teoremi', topic: 'ortalama-deger-teoremi' },
    { en: 'Monotonicity', tr: 'Artan ve Azalan Fonksiyonlar', topic: 'monotonluk-ve-birinci-turev-testi' },
    { en: 'First Derivative Test', tr: 'Birinci Türev Testi', topic: 'monotonluk-ve-birinci-turev-testi', at: 'birinci-turev-testi-first-derivative-test' },
    { en: 'Asymptotes (2.6)', tr: 'Asimptotlar', topic: 'asimptotlar' },
  ] },
  { week: 10, title: 'Türevin Uygulamaları', items: [
    { en: 'Concavity', tr: 'Konkavlık', topic: 'konkavlik-ve-egri-cizimi' },
    { en: 'Curve Sketching', tr: 'Eğri Çizimi', topic: 'konkavlik-ve-egri-cizimi', at: 'cizim-tarifi' },
    { en: 'L’Hôpital’s Rule', tr: 'L’Hôpital Kuralı', topic: 'lhopital' },
  ] },
  { week: 11, title: 'İntegrale Giriş', items: [
    { en: 'Antiderivatives', tr: 'Ters Türevler', topic: 'ilkel-fonksiyonlar' },
    { en: 'Finite Sums', tr: 'Sonlu Toplamlar', topic: 'alan-ve-sonlu-toplamlar' },
    { en: 'Sigma Notation', tr: 'Sigma Gösterimi', topic: 'alan-ve-sonlu-toplamlar', at: 'sigma-gosterimi' },
    { en: 'Definite Integral', tr: 'Belirli İntegral', topic: 'belirli-integral' },
  ] },
  { week: 12, title: 'İntegral', items: [
    { en: 'Fundamental Theorem of Calculus', tr: 'Kalkülüsün Temel Teoremi', topic: 'temel-teorem' },
    { en: 'Indefinite and Definite Integrals', tr: 'Belirsiz ve Belirli İntegraller', topic: 'belirli-degisken-degistirme-ve-alan', at: 'sinirlari-da-tasi', also: 'degisken-degistirme' },
    { en: 'Substitution', tr: 'Değişken Değiştirme', topic: 'degisken-degistirme' },
    { en: 'Area Between Curves', tr: 'Eğriler Arasındaki Alan', topic: 'belirli-degisken-degistirme-ve-alan', at: 'iki-egri-arasindaki-alan' },
  ] },
  { week: 13, title: 'İntegral Teknikleri', items: [
    { en: 'Basic Integration Formulas', tr: 'Temel İntegral Formülleri', topic: 'temel-integral-formulleri' },
    { en: 'Integration by Parts', tr: 'Parçalı İntegrasyon', topic: 'kismi-integrasyon' },
    { en: 'Trigonometric Integrals', tr: 'Trigonometrik İntegraller', topic: 'trigonometrik-integraller' },
  ] },
  { week: 14, title: 'İntegral Teknikleri', items: [
    { en: 'Trigonometric Substitution', tr: 'Trigonometrik Değişken Değiştirme', topic: 'trigonometrik-donusum' },
    { en: 'Partial Fractions', tr: 'Kısmi Kesirlere Ayırma', topic: 'basit-kesirler' },
  ] },
  { week: 15, title: 'Ek İntegral Konuları', items: [
    { en: 'Improper Integrals', tr: 'Genelleştirilmiş İntegraller', topic: 'has-olmayan-integraller' },
  ] },
];

/** Resmî sıradaki 18 konu, tekrarsız */
export const FINAL_TOPICS: string[] = [...new Set(SCOPE.flatMap((w) => w.items.map((i) => i.topic)))];
export const EXCLUDED = { en: 'Comparison Tests', tr: 'Karşılaştırma Testleri', topic: 'karsilastirma-testi' };

/** "Önce yöntemi seç" adımında görünen adlar; karışabilecekler aynı ailededir. */
export const METHOD: Record<string, { fam: 'turev' | 'temel' | 'teknik'; name: string }> = {
  'ekstremum-degerler': { fam: 'turev', name: 'Kritik noktaları ve uçları karşılaştır' },
  'ortalama-deger-teoremi': { fam: 'turev', name: 'Ortalama Değer Teoremi' },
  'monotonluk-ve-birinci-turev-testi': { fam: 'turev', name: 'f′ işaret tablosu' },
  asimptotlar: { fam: 'turev', name: 'Asimptot için limit veya bölme' },
  'konkavlik-ve-egri-cizimi': { fam: 'turev', name: 'f″ ile konkavlık ve büküm' },
  lhopital: { fam: 'turev', name: 'L’Hôpital Kuralı' },
  'ilkel-fonksiyonlar': { fam: 'temel', name: 'İlkel tablosu (ve başlangıç koşulu)' },
  'alan-ve-sonlu-toplamlar': { fam: 'temel', name: 'Sonlu toplam / Σ formülleri' },
  'belirli-integral': { fam: 'temel', name: 'Belirli integralin özellikleri, alan yorumu' },
  'temel-teorem': { fam: 'temel', name: 'Temel Teorem' },
  'belirli-degisken-degistirme-ve-alan': { fam: 'temel', name: 'Sınırları çevir veya üst − alt' },
  'degisken-degistirme': { fam: 'teknik', name: 'u dönüşümü' },
  'temel-integral-formulleri': { fam: 'teknik', name: 'Hazırlık: kareye tamamla, böl, ayır' },
  'kismi-integrasyon': { fam: 'teknik', name: 'Kısmi (parçalı) integrasyon' },
  'trigonometrik-integraller': { fam: 'teknik', name: 'Trigonometrik özdeşlik, kuvvet ayırma' },
  'trigonometrik-donusum': { fam: 'teknik', name: 'Trigonometrik dönüşüm' },
  'basit-kesirler': { fam: 'teknik', name: 'Kısmi (basit) kesirler' },
  'has-olmayan-integraller': { fam: 'teknik', name: 'Limitle yaz (genelleştirilmiş integral)' },
};

export interface Study { rule: string; study: string; use: string; url: string }
export const RESEARCH: Study[] = [
  { rule: 'Aralıklı tekrar', study: 'Mawson ve Kang (2025), sınıf ortamındaki 22 çalışmanın meta-analizi: çalışmayı günlere yaymak, tek oturuma sıkıştırmaktan orta düzeyde daha etkili (d = 0,54). Çalışmalar arası fark yüksek.', use: 'Çalıştığın konu 2, 4, 6 ve 8 gün aralıklarla geri gelir. Hatada ertesi gün sorulur; sınavdan önce en az bir tekrar kalacak şekilde kısalır.', url: 'https://pubmed.ncbi.nlm.nih.gov/40564553/' },
  { rule: 'Hatırlayarak çalışma', study: 'Karpicke ve Blunt (2011), Science: metni hatırlamaya çalışmak, kavram haritası çizerek çalışmaktan daha çok öğretti.', use: 'Çalışma oturumu notlara bakmadan başlar. Günlük tekrar ve formül sayfası önce sorar, sonra gösterir.', url: 'https://pubmed.ncbi.nlm.nih.gov/21252317/' },
  { rule: 'Karışık sıra', study: 'Rohrer’ın IES destekli lise matematik projesi: farklı derslerin soruları karıştırılınca öğrenci yöntemi de seçmek zorunda kalır.', use: 'Karışık sorularda konu adı gizlidir ve önce yöntemi seçersin. Aynı konu art arda gelmez.', url: 'https://ies.ed.gov/use-work/awards/interleaved-mathematics-practice' },
  { rule: 'Çözümlü örnek, test, öz değerlendirme', study: 'IES uygulama kılavuzu: çözümlü örnekle soru çözmeyi sırayla kullan; kısa testlerle konuyu yeniden hatırlat ve neyin eksik olduğunu bul.', use: 'Her örneğin hemen ardından benzer bir soru gelir. Kendi tahminin, ölçülen seviyenin yanında görünür.', url: 'https://ies.ed.gov/ncee/wwc/PracticeGuide/1' },
];
