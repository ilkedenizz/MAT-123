---
id: asimptotlar
unit: 4
order: 4
title: Grafiklerin Asimptotları
en: Asymptotes of Graphs
sec: 2.6
week: 9
summary: Düşey, yatay ve eğik asimptot: eğrinin uzaklarda ve yasak noktalarda neye yapıştığı.
goals: Üç asimptot türünü limitle bulmak; Polinom bölmesiyle eğik asimptot elde etmek
hard: Eğik asimptot (oblique). Payın derecesi paydadan **tam 1** fazlaysa vardır.
src: SK s.1, 3-7 | asimptot tanımları, eğik asimptot, örnekler; CS s.1, 5, 7, 17 | asimptot ölçütleri ve örnekler; SP2 s.11-13, 18 | önerilen alıştırmalar; F25 s.2, 4 | T4, Q4(a)
---
## Eğrinin rayları

**Asimptot**, eğrinin sınırsızca yaklaştığı doğrudur. 2.4’teki limitlerin çizim dilindeki adıdır.

| Tür | Denklem | Koşul |
|---|---|---|
| Düşey (vertical) | $x=a$ | $\displaystyle\lim_{x\to a^\pm}f=\pm\infty$ (tek taraf yeter) |
| Yatay (horizontal) | $y=L$ | $\displaystyle\lim_{x\to\pm\infty}f=L$ |
| Eğik (oblique/slant) | $y=mx+b$ | $\displaystyle\lim_{x\to\pm\infty}[f-(mx+b)]=0$ |

Yatay asimptot **uzak davranıştır**; eğri ortada onu kesebilir. $\frac{x}{x^2+1}$ kendi asimptotu $y=0$’ı başlangıç noktasında keser. Düşey asimptotu ise “geçemez”: oraya yaklaşırken sonsuza kaçar (en fazla, $f(a)$ ayrıca tanımlanmışsa üzerinde tek bir noktası olabilir).

## Eğik asimptot: bölmeyi yap

Payın derecesi paydadan 1 fazlaysa **polinom bölmesi** yap:
$$f(x)=\underbrace{mx+b}_{\text{bölüm}}+\frac{\text{kalan}}{\text{payda}}$$
Kesrin payı daha düşük dereceli olduğundan $x\to\pm\infty$’da 0’a gider; geriye doğru kalır.

@@ asimptot

:::ornek Eğik asimptot :: SK s.4
$f(x)=\dfrac{x^2+2x+4}{2x}$
== Böl
$f(x)=\dfrac x2+1+\dfrac2x$
== Uzak davranış
$\frac2x\to0$: eğik asimptot $y=\frac x2+1$. Yatay asimptot yok.
== Düşey
$x\to0^+$: $+\infty$, $x\to0^-$: $-\infty$. $x=0$.
== Hangi taraftan?
$x>0$’da $\frac2x>0$, eğri doğrunun **üstünde**; $x<0$’da altında. Çizimde çok işe yarar.
:::

:::ornek Tek taraflı düşey asimptot :: CS s.17, 9. soru
$f(x)=e^{1/x}$
== $x\to0^+$
$\frac1x\to+\infty$, $f\to+\infty$. $x=0$ düşey asimptot (tek taraf yeter).
== $x\to0^-$
$\frac1x\to-\infty$, $f\to0$. Soldan sessizce sıfıra iner!
== $x\to\pm\infty$
$\frac1x\to0$, $f\to e^0=1$: yatay asimptot $y=1$.
:::

:::uyari
“Payda = 0 ⇒ düşey asimptot” ezberi güvenilir değildir. $\frac{x^2-1}{x-1}$’de $x=1$ yalnız deliktir. Ayrıca hem yatay hem eğik asimptot **aynı yönde** olamaz.
:::

:::alternatif
Uçaktan bakar gibi uzaklaş. $\frac{x^2+1}{x-1}=x+1+\frac2{x-1}$ grafiği yakından karmaşık; 1000 kilometre yukarıdan sadece $y=x+1$ doğrusu görünür. $\frac2{x-1}$ gözle seçilmeyecek kadar küçülmüştür. Yatay asimptot, bu doğrunun eğimi 0 olan özel halidir. (CS s.7, 4. soru)

Yukarıdaki araçta uzaklaşarak bunu kendin gör.
:::
%% alistirma
?? num 1
$f(x)=\dfrac{x^2-1}{x^2-4}$’ün yatay asimptotu $y=?$
ans: 1
v: limit((x**2-1)/(x**2-4),x,oo)
bad: 1/4 :: Bu $f(0)$.
hint: Baş katsayılar.
sol: $\frac11=1$
src: SK s.3
?? expr 2
$f(x)=\dfrac{x^2+1}{x-1}$’in eğik asimptotu $y=\dots$
ans: x+1
v: x+1
bad: x :: Bölmede bir terim daha var: $(x-1)(x+1)=x^2-1$.
bad: x-1 :: $x^2\div(x-1)$: önce $x$, sonra $+1$.
hint: $x^2+1=(x-1)(x+1)+2$
sol: $f=x+1+\frac2{x-1}$ ;; $y=x+1$
src: CS s.7
?? mc 2
$f(x)=\dfrac{3x+1}{x^2-9}$ için hangisi doğrudur?
- Yatay asimptot $y=3$ :: Paydanın derecesi büyük; limit 0.
+ Düşey $x=\pm3$, yatay $y=0$
- Yalnız $x=3$ :: $x=-3$’te pay $-8\ne0$.
- Eğik asimptotu var :: Payın derecesi büyük olmalıydı.
v: limit((3*x+1)/(x**2-9),x,oo)==0
hint: Payda kökleri ve dereceler.
sol: $x=\pm3$’te pay $\ne0$ ;; der pay < der payda: $y=0$
?? num 2
$f(x)=\dfrac{(3x+1)^2}{(x-1)^2}$’nin yatay asimptotu $y=?$
ans: 9
v: limit((3*x+1)**2/(x-1)**2,x,oo)
bad: 3 :: Pay kare: $9x^2$.
hint: $\left(\frac{3x+1}{x-1}\right)^2$
sol: İçerisi 3’e gider ;; karesi 9
src: SK s.6-7
?? num 3
$f(x)=\sqrt{x^2+4x}$’in $x\to+\infty$ yönündeki eğik asimptotu $y=x+b$. $b$?
ans: 2
v: limit(sqrt(x**2+4*x)-x,x,oo)
bad: 0 :: $\sqrt{x^2+4x}-x$ limitini eşlenikle bul.
bad: 4 :: $\frac{4x}{2x}=2$.
hint: $b=\lim(\sqrt{x^2+4x}-x)$
sol: $\frac{4x}{\sqrt{x^2+4x}+x}$ ;; $\to\frac42=2$
%% kontrol
?? mc 1
Eğri yatay asimptotunu kesebilir mi?
+ Evet, asimptot yalnız uzak davranışı anlatır
- Hayır, hiçbir zaman :: $\frac x{x^2+1}$, $y=0$’ı keser.
v: True
hint: $\frac x{x^2+1}$’i düşün.
sol: Örnek: $\frac x{x^2+1}$, $x=0$’da $y=0$’dan geçer.
?? num 2
$f(x)=\dfrac{2x^2+x}{x+1}$’in eğik asimptotu $y=2x+b$. $b$?
ans: -1
v: limit((2*x**2+x)/(x+1)-2*x,x,oo)
bad: 1 :: $2x(x+1)=2x^2+2x$; kalan $-x$.
hint: Bölmeyi yap.
sol: $2x^2+x=(x+1)(2x-1)+1$ ;; $b=-1$
?? mc 2
$f(x)=\dfrac1{1+x^2}$’nin düşey asimptotu?
- $x=\pm1$ :: $1+1=2\neq0$.
- $x=0$ :: $f(0)=1$.
+ Yoktur
- $y=0$ :: Bu yatay asimptot.
v: solveset(1+x**2,x,S.Reals)==S.EmptySet
hint: Payda sıfır olabilir mi?
sol: $1+x^2\ge1$: düşey yok.
src: F25 s.4, Q4(a)
