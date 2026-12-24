---
id: optimizasyon
unit: 7
order: 1
title: Optimizasyon
en: Applied Optimization
sec: 4.6
week: 0
summary: “En büyük alan”, “en az malzeme”: cümleyi fonksiyona çevir, sonra 4. üniteyi uygula.
goals: Büyüklüğü tek değişkenli fonksiyon olarak yazmak; Tanım aralığını belirlemek; Mutlak ekstremumu gerekçelendirmek
src: F25 s.2 | T8 (tek kaynak)
missing: Haftalık ders planında **yok**. Yalnız 2025-26 finalindeki T8 sorusunda geçiyor; ders notu veya soru dosyası bulunmuyor.
extra: Anlatım ve alıştırmaların tamamı kaynak dışı ektir.
---
## Zor kısım matematik değil, çeviri

1. **Çiz ve harfle.**
2. **Neyi** en büyük/küçük yapıyoruz? Formülünü yaz.
3. **Kısıt** ile değişken sayısını bire indir.
4. Tanım aralığını yaz (uzunluk negatif olamaz).
5. $f'=0$, uçlar, karşılaştır.

@@ optimizasyon

:::ornek Final sorusu :: F25 s.2, T8 benzeri
Çevresi 40 m olan dikdörtgenlerden alanı en büyük olan kaç m²’dir?
== Harfle
Kenarlar $x$, $y$. $2x+2y=40$.
== Tek değişken
$y=20-x$, $A(x)=x(20-x)=20x-x^2$, $0\le x\le20$
== Türev
$A'=20-2x=0\Rightarrow x=10$
== Karşılaştır
$A(0)=A(20)=0$, $A(10)=100$. En büyük alan **100 m²**, şekil kare.
:::

:::ornek Kutu
Kenarı 12 cm kare kartonun köşelerinden $x$ kenarlı kareler kesilip katlanıyor. En büyük hacim?
== Hacim
$V=x(12-2x)^2$, $0\le x\le6$
== Türev
$V'=(12-2x)^2-4x(12-2x)=(12-2x)(12-6x)$
== Adaylar
$x=6$ ($V=0$), $x=2$ ($V=2\cdot64=128$)
== Sonuç
$x=2$ cm, $V=128$ cm³.
:::

:::uyari
$f'=0$ bulup durma. O noktanın gerçekten **istenen** ekstremum olduğunu uçlarla veya $f''$ ile göster. Ayrıca soru ne istiyor: kenarı mı, alanı mı?
:::

:::alternatif
Uçlara bak, sezgi kazan: 40 metre iple çok ince uzun dikdörtgen yaparsan alan neredeyse 0. Çok kısa genişte de 0. İki uçta 0 olan sürekli bir şeyin arada bir **tepesi** vardır. Türev yalnız o tepenin adresini bulur.

Nehir kenarı örneği: 40 m tel, bir kenar nehir (tel gerekmez): $y=40-2x$, $A=x(40-2x)$, $A'=40-4x=0$, $x=10$, $y=20$, $A=200$. Cevap artık kare değil; kısıt değişince şekil değişir.
:::
%% alistirma
?? num 1
Toplamı 16 olan iki pozitif sayının çarpımı en çok kaçtır?
ans: 64
v: 64
bad: 8 :: Bu sayıların her biri; çarpım soruluyor.
hint: $x(16-x)$
sol: $16-2x=0$, $x=8$ ;; $64$
?? num 2
$x>0$ için $x+\dfrac9x$’in en küçük değeri?
ans: 6
v: 6
bad: 3 :: Bu $x$; değeri hesapla.
hint: $1-\frac9{x^2}=0$
sol: $x=3$ ;; $3+3=6$; $f''>0$
?? num 2
Bir kenarı duvar olan dikdörtgen bahçe için 60 m tel var. En büyük alan?
ans: 450
v: 15*30
bad: 225 :: Duvar kenarına tel gerekmez.
hint: $A=x(60-2x)$
sol: $60-4x=0$, $x=15$ ;; $15\cdot30=450$
?? num 3
$y=\sqrt x$ eğrisinin $(2,0)$’a en yakın noktasının $x$ değeri?
ans: 3/2
v: Rational(3,2)
bad: 2 :: Dikey uzaklık en kısa değildir.
hint: $D^2=(x-2)^2+x$’i küçült.
sol: $2(x-2)+1=0$ ;; $x=\frac32$
%% kontrol
?? num 2
Çevresi 24 olan dikdörtgenin en büyük alanı?
ans: 36
v: 36
bad: 144 :: $x+y=12$.
hint: Kare.
sol: $6\cdot6=36$
?? mc 1
$A(x)=20x-x^2$ probleminde uygun aralık?
- $\mathbb R$ :: Uzunluk negatif olamaz.
+ $[0,20]$
- $[0,40]$ :: $x>20$’de $y<0$.
v: True
hint: $x\ge0$ ve $y=20-x\ge0$
sol: $0\le x\le20$
?? num 2
Alanı 49 olan dikdörtgenlerin en küçük çevresi?
ans: 28
v: 28
hint: $2x+\frac{98}x$
sol: $x=7$ ;; $28$
