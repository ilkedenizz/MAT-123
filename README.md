# MAT123 – Mühendislik Matematiği I

Limitten integrale MAT123 konularını sıfırdan anlatan, interaktif, Türkçe bir ders sitesi. Normal bir statik websitesidir; sunucu, hesap veya kurulum gerektirmez. İlerleme her ziyaretçinin kendi tarayıcısında saklanır.

## Bilgisayarda çalıştırma

[Node.js](https://nodejs.org) 22.24 veya üstü (LTS) gerekir. Bu klasörde:

```
npm install
npm run dev
```

Terminalde yazan adresi (`http://localhost:4321`) aç. Yayındaki hâlini görmek için `npm run build`, ardından `npm run preview`.

## GitHub Pages'te yayınlama

1. GitHub'da bir repo oluştur ve bu klasörün içeriğini `main` dalına gönder (`node_modules` ve `dist` gönderilmez).
2. Repoda **Settings → Pages → Source** ayarını **GitHub Actions** yap.
3. **Actions** sekmesindeki iş bitince site `https://KULLANICI.github.io/REPO/` adresinde açılır. İlk iş Pages ayarından önce çalışıp hata verdiyse oradan yeniden çalıştır.

Alt klasör adresi otomatik ayarlanır; elle değiştirilecek bir yol yoktur. İş; lint, tip denetimi, testler veya bağlantı denetimi geçmezse yayınlamaz.

## Klasörler

| Yer | İçerik |
| --- | --- |
| `content/konular` | Konu anlatımları, örnekler, alıştırmalar |
| `content/testler`, `content/sinavlar` | Ünite testleri, geçmiş sınavlardan denemeler |
| `src/data` | Üniteler, kaynak dosya listesi, sözlük |
| `src/widgets` | İnteraktif araçlar |
| `src/components`, `src/pages`, `src/lib` | Soru akışı, sayfalar, cevap denetimi, ilerleme kaydı |

## Final Hazırlık

`/final/` sayfaları. Sınav tarihi ve resmî kapsam `src/data/final.ts`, formüller `src/data/formuller.ts` dosyasındadır. Sınav saati sitede, Final Hazırlık sayfasından girilir ve yalnız o tarayıcıda saklanır; herkes için sabitlemek istersen `src/lib/store.ts` içindeki `emptyFinal` işlevine `time: '10:00'` ekle. Öğrenme seviyesi, tekrar aralıkları ve günlük plan `src/lib/final.ts` içinde hesaplanır; kuralların her biri `tests/final.test.ts` ile denetlenir.

## İçerik düzenleme

Konu dosyaları Markdown'dır; formüller `$...$` içinde yazılır. Özel bloklar: `:::ornek`, `:::neden`, `:::uyari`, `:::not`, `:::ek` (ders dosyalarında olmayan bilgi), `:::alternatif`, `@@ arac-adi`. Soru biçimi:

```
?? num 2
Soru metni
ans: 3/4
v: SymPy ile doğrulama ifadesi (isteğe bağlı)
bad: 4/3 :: Bu cevaba götüren hata
hint: İpucu
sol: Birinci adım ;; İkinci adım
src: KOD s.4, soru 2
```

`mc` sorularında `ans` yerine şıklar yazılır: doğru şık `+ metin`, yanlışlar `- metin :: neden yanlış`. Türler: `mc` (çoktan seçmeli), `num` (sayı), `expr` (ifade), `int` (belirsiz integral). Eksik veya hatalı bir blok testlerde görünür.

## Denetimler

```
npm run lint
npm run check
npm test
npx astro build --base /mat123/ && npm run links -- /mat123/
npm run test:e2e
python3 scripts/verify_math.py
```

`test:e2e`, bir önceki satırdaki build üzerinde çalışır ve Chromium ister (`npx playwright install chromium`, ya da `CHROME_PATH` ile kurulu Chrome). Son satır soru cevaplarını SymPy ile yeniden hesaplar (`pip install sympy`).
