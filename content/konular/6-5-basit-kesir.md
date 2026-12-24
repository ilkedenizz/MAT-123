---
id: basit-kesirler
unit: 6
order: 5
title: Basit Kesirlere Ayırma
en: Integration of Rational Functions by Partial Fractions
sec: 8.5
week: 14
summary: Payda eşitlemenin tersi: karmaşık kesri, integralini bildiğin basit parçalara böl.
goals: Paydanın çarpanlarına göre açılımı yazmak; Katsayıları bulmak; Bileşik kesirde önce bölmek
hard: Tekrarlı çarpanda ($x^2$) her kuvvet için ayrı kesir gerekir. Finaldeki soru tam buydu.
src: INT s.52-61 | Integral-6: basit kesirler ve rasyonelleştirme; F25 s.3 | Q3(b)
---
## Toplamayı geri almak

$\frac1{x-1}+\frac2{x+3}=\frac{3x+1}{(x-1)(x+3)}$. Soldaki integral kolay ($\ln$), sağdaki değil. Sağdan sola dönmeyi öğreneceğiz.

**Ön şart:** payın derecesi < paydanın derecesi. Değilse önce **böl**.

| Paydadaki çarpan | Yazılacak parça |
|---|---|
| $(x-a)$ | $\dfrac A{x-a}$ |
| $(x-a)^2$ | $\dfrac A{x-a}+\dfrac B{(x-a)^2}$ |
| $x^2+px+q$ (köksüz) | $\dfrac{Ax+B}{x^2+px+q}$ |

:::neden Tekrarlıda neden iki parça?
$\frac{x}{(x-1)^2}$’yi yalnız $\frac B{(x-1)^2}$ ile yazamazsın: pay sabit değil. $x=(x-1)+1$ yazınca $\frac1{x-1}+\frac1{(x-1)^2}$. Her iki kuvvete de ihtiyaç doğdu. Köksüz ikinci derecede de pay en genel, yani $Ax+B$ olmalı.
:::

@@ basit-kesir

## Katsayıları bulmak

**Kök koyma (cover-up):** paydayı at, kökleri yerine yaz. Her kök bir katsayıyı yalnız bırakır.

:::ornek Farklı doğrusal çarpanlar
$\displaystyle\int\frac{3x+1}{(x-1)(x+3)}dx$
== Yaz
$3x+1=A(x+3)+B(x-1)$
== Kökler
$x=1$: $4=4A\Rightarrow A=1$. $x=-3$: $-8=-4B\Rightarrow B=2$.
== İntegre et
$\ln|x-1|+2\ln|x+3|+C$
:::

:::ornek Final sorusu: tekrarlı çarpan :: F25 s.3, Q3(b)
$\displaystyle\int\frac{5x^2+3x-2}{x^2(x+2)}dx$
== Yaz
$\dfrac Ax+\dfrac B{x^2}+\dfrac C{x+2}$, yani $5x^2+3x-2=Ax(x+2)+B(x+2)+Cx^2$
== Kökler
$x=0$: $-2=2B\Rightarrow B=-1$. $x=-2$: $12=4C\Rightarrow C=3$.
== Kalan katsayı
$x^2$ katsayısı: $5=A+C\Rightarrow A=2$
== İntegre et
$2\ln|x|+\dfrac1x+3\ln|x+2|+C$. ($\int-x^{-2}=+\frac1x$; $\ln$ değil!)
:::

:::ornek Köksüz ikinci derece
$\displaystyle\int\frac{x^2+2x+1}{x(x^2+1)}dx$
== Yaz
$x^2+2x+1=A(x^2+1)+(Bx+C)x$
== Bul
$x=0$: $A=1$. $x^2$: $1=A+B\Rightarrow B=0$. $x$: $C=2$.
== İntegre et
$\ln|x|+2\arctan x+C$
:::

:::uyari
$\frac{x^3}{x^2-1}$ gibi **bileşik** kesirde doğrudan ayırırsan yanlış sonuç çıkar. Önce böl: $x+\frac x{x^2-1}$.
:::

:::alternatif
Smoothie’nin tadına bakıp içindeki meyveleri bulmak gibi. Paydanın çarpanları “hangi meyveler olabilir”i söyler, katsayılar “ne kadar”. Kök koymak, tek bir meyveyi tatmanı sağlayan numaradır: $x=1$ yazınca $(x-1)$’li bütün terimler susar.

Kısa bir tanesi: $\frac1{x^2-1}=\frac{1/2}{x-1}-\frac{1/2}{x+1}$, integrali $\frac12\ln\left|\frac{x-1}{x+1}\right|+C$. Kontrol için bir sayı dene: $x=2$: $\frac13$ ve $\frac12-\frac16=\frac13$ ✓
:::
%% alistirma
?? int 1
$\displaystyle\int\frac{dx}{(x-1)(x-2)}$, $x>2$
ans: ln(x-2)-ln(x-1)
v: 1/((x-1)*(x-2))
bad: ln(x-1)-ln(x-2) :: İşaretler: $x=2$: $B=1$.
hint: $1=A(x-2)+B(x-1)$
sol: $A=-1$, $B=1$ ;; $\ln|x-2|-\ln|x-1|+C$
?? num 2
$\dfrac{5x-4}{(x-2)(x+1)}=\dfrac A{x-2}+\dfrac B{x+1}$ ise $A$?
ans: 2
v: Rational(5*2-4,3)
bad: 3 :: Bu $B$.
hint: $x=2$ koy.
sol: $6=3A$ ;; $A=2$
?? mc 2
$\dfrac{x+1}{x(x-1)^2}$’nin doğru açılımı?
- $\frac Ax+\frac B{(x-1)^2}$ :: $\frac{}{x-1}$ terimi eksik.
+ $\frac Ax+\frac B{x-1}+\frac C{(x-1)^2}$
- $\frac Ax+\frac{Bx+C}{x-1}$ :: Doğrusal çarpanın payı sabittir.
- $\frac Ax+\frac B{x-1}$ :: Kare eksik.
v: True
hint: Tekrarlı çarpanda her kuvvet.
sol: $(x-1)$ ve $(x-1)^2$ ikisi de yazılır.
?? int 2
$\displaystyle\int\frac{x+1}{x^2}\,dx$, $x>0$
ans: ln(x)-1/x
v: (x+1)/x**2
bad: ln(x)+1/x :: $\int x^{-2}=-x^{-1}$.
hint: Ayır.
sol: $\int\left(\frac1x+\frac1{x^2}\right)dx$ ;; $\ln x-\frac1x+C$
?? int 3
$\displaystyle\int\frac{x^3}{x^2-1}\,dx$, $x>1$
ans: x^2/2+ln(x^2-1)/2
v: x**3/(x**2-1)
bad: ln(x^2-1)/2 :: Bölümden gelen $x$’i unuttun.
hint: $x^3=x(x^2-1)+x$
sol: $x+\frac x{x^2-1}$ ;; $\frac{x^2}2+\frac12\ln|x^2-1|+C$
?? int 3
$\displaystyle\int\frac{dx}{x(x^2+1)}$, $x>0$
ans: ln(x)-ln(x^2+1)/2
v: 1/(x*(x**2+1))
hint: $1=A(x^2+1)+(Bx+C)x$
sol: $A=1,B=-1,C=0$ ;; $\ln x-\frac12\ln(x^2+1)+C$
%% kontrol
?? mc 1
İlk iş olarak **polinom bölmesi** isteyen?
- $\frac{x}{x^2-4}$ :: Pay derecesi küçük.
+ $\frac{x^2+3}{x^2-4}$
- $\frac{x^2+3}{x^3-x}$ :: Pay derecesi küçük.
v: True
hint: der pay ≥ der payda
sol: 2 ≥ 2
?? num 2
$\displaystyle\int_2^3\frac{2}{x^2-1}dx$? (ln ile)
ans: ln(3/2)
v: log(Rational(3,2))
bad: ln(1/2) :: Alt sınırı çıkar.
hint: $\left[\ln\frac{x-1}{x+1}\right]_2^3$
sol: $\ln\frac12-\ln\frac13=\ln\frac32$
?? num 2
$\dfrac{1}{x^2(x+1)}=\dfrac Ax+\dfrac B{x^2}+\dfrac C{x+1}$ ise $A$?
ans: -1
v: -1
bad: 1 :: $B=1$, $C=1$; $A+C=0$.
hint: $x^2$ katsayısı 0.
sol: $B=1$, $C=1$ ;; $A=-1$
