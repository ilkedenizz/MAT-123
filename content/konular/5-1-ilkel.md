---
id: ilkel-fonksiyonlar
unit: 5
order: 1
title: İlkel Fonksiyonlar (Ters Türev)
en: Antiderivatives
sec: 4.8
week: 11
summary: Türevi verilen fonksiyonu geri bulmak. Neden cevap tek değil de bütün bir aile?
goals: Türev tablosunu tersinden okumak; $+C$’nin nedenini açıklamak; Başlangıç koşuluyla $C$’yi bulmak
src: INT s.14 | “antiderivative” tanımıyla başlayan sorular; INT s.24-27 | üstel ve logaritmik ilkeller; F25 s.2 | T3; GUIDE s.6 | terimler
missing: İntegral ünitesi için dosyalarda yalnız **çözümlü sorular** var, konu anlatan ders notu yok. Tanımlar ders planındaki sıraya göre standart bilgiyle yazıldı.
---
## Filmi geri sar

Hızı biliyorsun, konumu istiyorsun. Türevi biliyorsun, fonksiyonu istiyorsun. $F'(x)=f(x)$ ise $F$, $f$’nin bir **ilkelidir (antiderivative)**.

$f(x)=2x$ için $x^2$ olur; $x^2+7$ de, $x^2-100$ de. 4.2’de MVT ile gördük: türevleri aynı olan iki fonksiyon yalnız **sabit** kadar ayrılır. O halde bütün ilkeller $F(x)+C$’dir:
$$\int f(x)\,dx=F(x)+C$$
Buna **belirsiz integral (indefinite integral)** denir.

@@ ilkel-ailesi

Hepsi aynı eğrinin yukarı-aşağı kaymış halidir: aynı $x$’te eğimleri eşittir.

## Tabloyu tersten okumak

| $f(x)$ | $\int f\,dx$ | Kontrol |
|---|---|---|
| $x^n$, $n\ne-1$ | $\dfrac{x^{n+1}}{n+1}+C$ | türet: $x^n$ |
| $\dfrac1x$ | $\ln\lvert x\rvert+C$ | $n=-1$ istisnası |
| $e^{kx}$ | $\dfrac1ke^{kx}+C$ | |
| $\cos kx$ | $\dfrac1k\sin kx+C$ | |
| $\sin kx$ | $-\dfrac1k\cos kx+C$ | |
| $\sec^2x$ | $\tan x+C$ | |
| $\dfrac1{1+x^2}$ | $\arctan x+C$ | |
| $\dfrac1{\sqrt{1-x^2}}$ | $\arcsin x+C$ | |

:::neden $\ln|x|$’teki mutlak değer
$\frac1x$ negatif $x$’lerde de tanımlı. $x<0$ için $(\ln(-x))'=\frac{-1}{-x}=\frac1x$. Mutlak değer iki parçayı birlikte yazar.
:::

:::ornek Önce sadeleştir
$\displaystyle\int\frac{x^3+2\sqrt x-5}x\,dx$
== Kuvvetlere ayır
$x^2+2x^{-1/2}-\dfrac5x$
== Terim terim
$\dfrac{x^3}3+2\cdot\dfrac{x^{1/2}}{1/2}-5\ln|x|+C$
== Toparla
$\dfrac{x^3}3+4\sqrt x-5\ln|x|+C$
== Kontrol
Türev al: $x^2+\frac2{\sqrt x}-\frac5x$ ✓
:::

:::ornek Başlangıç koşulu :: F25 s.2, T3
$F'(x)=2x$, $F(1)=3$
== Genel ilkel
$F(x)=x^2+C$
== Koşul
$1+C=3\Rightarrow C=2$
== Cevap
$F(x)=x^2+2$. Koşul, aileden **tek üyeyi** seçer.
:::

:::uyari
$\int f\cdot g\,dx\ne\int f\,dx\cdot\int g\,dx$ ve $\int\frac fg$ de parçalanmaz. Çarpımı ya aç ya da ileride değişken değiştirme / kısmi integrasyon kullan. Şanslısın: integralde cevabını **her zaman** türev alarak kontrol edebilirsin.
:::

:::alternatif
Sana bir merdivenin her basamağının yüksekliğini söylüyorum. Merdiveni aynen kurabilirsin ama hangi kattan başladığını bilemezsin. $C$, o başlangıç katıdır. “1. adımda 3 metre yükseklikteydim” dersen ($F(1)=3$) merdivenin yeri belli olur.

Bir örnek: ivme $a=-10$, ilk hız 20, başlangıç yüksekliği 0. $v=-10t+20$, $s=-5t^2+20t$. İki kez geri sardık, iki kez koşul kullandık.
:::
%% alistirma
?? int 1
$\displaystyle\int(3x^2-4x+5)\,dx$ (+C yazmasan da olur)
ans: x^3-2x^2+5x
v: 3*x**2-4*x+5
bad: 6x-4 :: Türev aldın; ters yöne git.
hint: Üssü 1 artır, yeni üsse böl.
sol: $x^3-2x^2+5x+C$
?? int 1
$\displaystyle\int e^{3x}\,dx$
ans: e^(3x)/3
v: exp(3*x)
bad: 3e^(3x) :: Bu türev. İlkelde 3’e bölünür.
bad: e^(3x) :: Türevini al: $3e^{3x}$ çıkar.
hint: Türevi $e^{3x}$ olan ne?
sol: $(e^{3x})'=3e^{3x}$ ;; $\frac13e^{3x}+C$
?? int 2
$\displaystyle\int\left(\frac1{x^2}+\sqrt x\right)dx$, $x>0$
ans: -1/x+(2/3)x^(3/2)
v: 1/x**2+sqrt(x)
bad: ln(x^2)+(2/3)x^(3/2) :: $\ln$ yalnız $\frac1x$ içindir; $\frac1{x^2}=x^{-2}$.
hint: $x^{-2}+x^{1/2}$
sol: $\frac{x^{-1}}{-1}+\frac{x^{3/2}}{3/2}$ ;; $-\frac1x+\frac23x^{3/2}+C$
?? int 2
$\displaystyle\int\sin2x\,dx$
ans: -cos(2x)/2
v: sin(2*x)
bad: cos(2x)/2 :: $(\cos2x)'=-2\sin2x$: eksi gerekli.
bad: -2cos(2x) :: 2 ile çarpma, böl.
hint: $(\cos2x)'=-2\sin2x$
sol: $-\frac12\cos2x+C$
?? num 2
$F'(x)=\cos x$, $F(0)=4$ ise $F\!\left(\frac\pi2\right)$?
ans: 5
v: sin(pi/2)+4
bad: 1 :: $C=4$’ü ekle.
hint: $F=\sin x+C$
sol: $C=4$ ;; $1+4=5$
?? mc 2
$\displaystyle\int\frac{1}{x}\,dx$ için hangisi $x<0$’da da geçerlidir?
- $\ln x+C$ :: $x<0$’da tanımsız.
+ $\ln|x|+C$
- $\frac{x^0}0+C$ :: 0’a bölme; kuvvet kuralı $n=-1$’de çalışmaz.
- $-\frac1{x^2}+C$ :: Bu $\frac1x$’in türevi.
v: diff(log(-x),x)==1/x
hint: $\ln$’in tanım kümesi.
sol: $x<0$: $(\ln(-x))'=\frac1x$
%% kontrol
?? mc 1
$x^2$ ve $x^2+9$ hangi fonksiyonun ilkelleridir?
+ $2x$
- $\frac{x^3}3$ :: Bu $x^2$’nin ilkeli.
- $x^2$ :: Türevini al.
- $2x+9$ :: Sabitin türevi 0.
v: True
hint: Türevlerini al.
sol: İkisinin de türevi $2x$.
?? int 2
$\displaystyle\int\frac{x^2+1}{x^2}\,dx$
ans: x-1/x
v: (x**2+1)/x**2
hint: $1+x^{-2}$
sol: $x+\frac{x^{-1}}{-1}+C$ ;; $x-\frac1x+C$
?? num 2
$F'(x)=3x^2$, $F(1)=0$ ise $F(2)$?
ans: 7
v: 8-1
bad: 8 :: $C=-1$.
hint: $x^3+C$
sol: $C=-1$ ;; $8-1=7$
