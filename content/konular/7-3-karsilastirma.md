---
id: karsilastirma-testi
unit: 7
order: 3
title: Has Olmayan İntegrallerde Karşılaştırma Testi
en: Comparison Tests for Improper Integrals
sec: 8.8
week: 0
summary: İntegrali hesaplayamıyorsan, hesaplayabildiğin bir komşusuyla kıyasla.
goals: Uygun karşılaştırma fonksiyonunu seçmek; Eşitsizliğin yönünü doğru kullanmak
hard: Eşitsizliğin yönü. “Iraksak bir şeyden küçük” olmak hiçbir şey söylemez.
src: F25 s.1 | Q1(a) (tek kaynak)
missing: Ders planı bu testleri 8.8’den açıkça **çıkarmış** (“except the subsection Tests for Convergence and Divergence”), ama 2025-26 finalinde Q1(a) bu testle çözülüyor. Hocanın açıkladığı 2026-27 final kapsamında yok.
extra: Anlatım ve alıştırmalar kaynak dışı ektir.
---
## Fikir

Bir bölge, alanı sonlu bir bölgenin **içindeyse** onun da alanı sonludur. Alanı sonsuz bir bölgeyi **içeriyorsa** sonsuzdur.

:::formul Doğrudan karşılaştırma (Direct Comparison Test)
$[a,\infty)$’da $0\le f(x)\le g(x)$ olsun.
- $\int_a^\infty g$ yakınsak ⇒ $\int_a^\infty f$ yakınsak.
- $\int_a^\infty f$ ıraksak ⇒ $\int_a^\infty g$ ıraksak.
:::

:::formul Limit karşılaştırma (Limit Comparison Test)
$f,g>0$ ve $\displaystyle\lim_{x\to\infty}\frac{f}{g}=L$, $0<L<\infty$ ise ikisi birlikte yakınsar veya birlikte ıraksar.
:::

@@ karsilastirma

:::ornek Final sorusu :: F25 s.1, Q1(a)
$\displaystyle\int_0^\infty\frac x{2x^3+1}\,dx$ yakınsak mı?
== Uzak davranış
Büyük $x$’te $\frac x{2x^3}=\frac1{2x^2}$: $p=2$, yakınsak beklenir.
== Böl
$\frac1{x^2}$ sıfırda patlar, o yüzden $\int_0^1+\int_1^\infty$. İlk parça sürekli fonksiyon: sonlu.
== Karşılaştır
$x\ge1$: $2x^3+1>2x^3\Rightarrow0\le\dfrac x{2x^3+1}<\dfrac1{2x^2}$
== Sonuç
$\int_1^\infty\frac{dx}{2x^2}=\frac12$ yakınsak ⇒ integral **yakınsak**. (Değerini bulmadık; soru da istemiyor.)
:::

:::ornek Limit karşılaştırma
$\displaystyle\int_1^\infty\frac{dx}{\sqrt{x^2+x}}$
== Tahmin
$\approx\frac1x$: ıraksak. Ama $\frac1{\sqrt{x^2+x}}<\frac1x$: doğrudan test sessiz.
== Limit
$\dfrac{1/\sqrt{x^2+x}}{1/x}=\dfrac x{\sqrt{x^2+x}}\to1$
== Sonuç
$\int_1^\infty\frac{dx}x$ ıraksak ⇒ bu da **ıraksak**.
:::

:::uyari
Yakınsaktan **büyük** ya da ıraksaktan **küçük** çıkmak bilgi vermez. Böyle olursa limit karşılaştırmaya geç.
:::

:::alternatif
Kardeşin senden kısa. Sen kapıdan geçebiliyorsan o da geçer. O geçemiyorsa sen hiç geçemezsin. Ama sen geçemiyorsan kardeşin hakkında **hiçbir şey** bilmiyoruz. Testin bütün mantığı bu.

Meşhur örnek: $\int_1^\infty e^{-x^2}dx$. İlkeli yok! Ama $x\ge1$’de $x^2\ge x$, yani $e^{-x^2}\le e^{-x}$ ve $\int_1^\infty e^{-x}dx=\frac1e$. Hesaplayamadığımız integralin yakınsadığını, üstelik $\frac1e$’yi aşmadığını biliyoruz.
:::
%% alistirma
?? mc 1
$\displaystyle\int_1^\infty\frac{dx}{x^2+5}$?
+ Yakınsak, $\frac1{x^2}$’den küçük
- Iraksak, $\frac1x$’ten küçük :: Iraksaktan küçük olmak bilgi vermez.
- Iraksak :: $p=2$ gibi davranır.
v: integrate(1/(x**2+5),(x,1,oo)).is_finite is not False
hint: $x^2+5>x^2$
sol: $\frac1{x^2+5}<\frac1{x^2}$ ve $p=2>1$
?? mc 2
$\displaystyle\int_1^\infty\frac{2+\sin x}{x}\,dx$?
- Yakınsak :: Pay en az 1.
+ Iraksak, $\ge\frac1x$
- Karar verilemez :: $2+\sin x\ge1$ yeter.
v: True
hint: $2+\sin x\ge1$
sol: $\frac{2+\sin x}x\ge\frac1x$, ıraksak
?? mc 2
$\displaystyle\int_1^\infty\frac{x+1}{x^3+x}\,dx$ hangisiyle kıyaslanmalı?
- $\frac1x$ :: Baş terimler $\frac x{x^3}$.
+ $\frac1{x^2}$
- $\frac1{x^3}$ :: Limit $\infty$ çıkar.
- $x$ :: Integrand 0’a gider.
v: limit((x+1)/(x**3+x)*x**2,x,oo)==1
hint: Baş terimlerin oranı.
sol: $\frac{x}{x^3}=\frac1{x^2}$; limit 1; yakınsak
?? mc 3
$\displaystyle\int_1^\infty\frac{dx}{x+\sqrt x}$?
- Yakınsak, çünkü $<\frac1x$ :: Iraksaktan küçük olmak bilgi vermez.
+ Iraksak
- Değeri 1 :: Limit testini uygula.
v: limit(x/(x+sqrt(x)),x,oo)==1
hint: Limit karşılaştırma: $\frac1x$
sol: Oran $\to1$, $\int\frac{dx}x$ ıraksak
%% kontrol
?? mc 1
$0\le f\le g$ ve $\int g$ **ıraksak** ise $\int f$?
- Iraksak :: Küçük olan yakınsak olabilir.
- Yakınsak :: Kesin değil.
+ Bu bilgiyle karar verilemez
v: True
hint: Kapı ve kardeş.
sol: $\frac1{x^2}\le\frac1x$ ve $\frac1{2x}\le\frac1x$: iki sonuç da mümkün.
?? mc 2
$\displaystyle\int_1^\infty e^{-x^2}dx$ için iyi üst sınır?
+ $e^{-x}$
- $e^{x}$ :: Iraksak.
- $\frac1x$ :: Üstte ama ıraksak.
v: integrate(exp(-x),(x,1,oo))==exp(-1)
hint: $x\ge1$’de $x^2\ge x$
sol: $\int_1^\infty e^{-x}dx=\frac1e$
?? mc 1
Limit karşılaştırmada $L=3$ ise?
- İki integralin değeri aynıdır :: Yalnız davranışları aynı.
+ İkisi birlikte yakınsar ya da ıraksar
- Test sonuçsuzdur :: $0<L<\infty$ yeterli.
v: True
hint: $0<L<\infty$
sol: Aynı kaderi paylaşırlar.
