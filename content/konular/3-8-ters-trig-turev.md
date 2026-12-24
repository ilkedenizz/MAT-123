---
id: ters-trigonometrik-turevler
unit: 3
order: 8
title: Ters Trigonometrik Fonksiyonların Türevleri
en: Derivatives of Inverse Trigonometric Functions
sec: 3.9
week: 7
summary: Trigonometrik bir tersin türevinde trigonometri kaybolur, yerine kök ve kesir gelir. Neden?
goals: $\arcsin$, $\arctan$, $\arccos$ türevlerini üretmek; Zincir kuralıyla kullanmak; Bu türevleri integral kalıbı olarak tanımak
hard: $\frac1{\sqrt{1-x^2}}$ ile $\frac1{1+x^2}$’yi karıştırmamak. İntegral ünitesinde tersinden sorulacak.
src: DER s.41-42 | Derivative-4: ters trigonometrik türevler ve limitleri; TRIG s.37-43 | tanım ve grafikler; M24 s.3 | Q4(c)
missing: Önerilen kitap alıştırmaları içinde bu bölüm yok; ders dosyalarındaki kapsamı da kısa (yaklaşık iki sayfa).
---
## Yöntem hep aynı: tersten yaz, kapalı türet

$y=\arcsin x$ demek, $\sin y=x$ ve $-\frac\pi2\le y\le\frac\pi2$ demektir. $x$’e göre türet:
$$\cos y\cdot y'=1\ \Rightarrow\ y'=\frac1{\cos y}$$
Cevap $x$ cinsinden olmalı. Karşı kenarı $x$, hipotenüsü 1 olan dik üçgeni çiz: açı $y$, komşu kenar $\sqrt{1-x^2}$. Yani $\cos y=\sqrt{1-x^2}$ (bu aralıkta kosinüs negatif olmaz, bu yüzden $+$ kök).

:::formul Üç temel türev
$$(\arcsin x)'=\frac1{\sqrt{1-x^2}},\qquad(\arccos x)'=-\frac1{\sqrt{1-x^2}},\qquad(\arctan x)'=\frac1{1+x^2}$$
$u=u(x)$ ise pay $u'$ olur: $(\arctan u)'=\dfrac{u'}{1+u^2}$.
:::

@@ ters-teget

:::neden $\arccos$ neden yalnızca eksilisi?
$\arcsin x+\arccos x=\frac\pi2$ (dik üçgende iki dar açı). Sağ taraf sabit, türevi 0; o halde türevleri birbirinin eksisidir.
:::

:::ornek $\arctan$’ın türevi
$y=\arctan x$
== Tersten
$\tan y=x$
== Türet
$\sec^2y\cdot y'=1$
== $x$’e çevir
$\sec^2y=1+\tan^2y=1+x^2$. O halde $y'=\dfrac1{1+x^2}$. Üçgene bile gerek kalmadı.
:::

:::ornek Zincirle :: M24 s.3, Q4(c)
$y=\arctan(\ln x)$
== Dış, iç
Dış $\arctan u$, iç $u=\ln x$.
== Uygula
$y'=\dfrac1{1+(\ln x)^2}\cdot\dfrac1x$
== Toparla
$y'=\dfrac1{x\big(1+\ln^2x\big)}$, $x>0$.
:::

:::uyari
$\arctan x$’in türevinde kök **yoktur**, $\arcsin$’inkinde **vardır**. Kontrol: $\arctan$ her $x$ için tanımlı, türevi de öyle olmalı ($1+x^2$ hiç sıfır olmaz). $\arcsin$ yalnız $[-1,1]$’de tanımlı; $\sqrt{1-x^2}$ de yalnız orada anlamlı.
:::

:::alternatif
Yerden $x$ metre yükselen balonu 1 metre uzaktan izliyorsun. Bakış açın $\arctan x$. Balon yakınken 1 cm yükselmesi başını epey kaldırtır; 100 metre yukarıdayken neredeyse hiç. Açının değişim hızı $\frac1{1+x^2}$ tam bunu söyler: $x=0$’da 1, $x=100$’de on binde bir.

Bir başka örnek: $y=\arcsin(3x)$. $u=3x$, $y'=\dfrac3{\sqrt{1-9x^2}}$. $u^2=(3x)^2=9x^2$; “$3x^2$” yazmak yaygın hatadır.
:::
%% alistirma
?? expr 1
$y=\arctan(2x)$ türevi?
ans: 2/(1+4x^2)
v: diff(atan(2*x),x)
bad: 1/(1+4x^2) :: İçin türevi 2 eksik.
bad: 2/(1+2x^2) :: $(2x)^2=4x^2$.
hint: $\frac{u'}{1+u^2}$
sol: $u=2x$, $u'=2$ ;; $\frac2{1+4x^2}$
?? expr 2
$y=\arcsin(x^2)$ türevi?
ans: 2x/sqrt(1-x^4)
v: diff(asin(x**2),x)
bad: 1/sqrt(1-x^4) :: Payda $u'=2x$ olmalı.
bad: 2x/sqrt(1-x^2) :: $u^2=x^4$.
hint: $u=x^2$
sol: $\frac{u'}{\sqrt{1-u^2}}$ ;; $=\frac{2x}{\sqrt{1-x^4}}$
?? num 2
$f(x)=x\arctan x$ için $f'(1)$? ($\pi$ kullan.)
ans: pi/4+1/2
v: diff(x*atan(x),x).subs(x,1)
bad: 1/2 :: Çarpım kuralının ilk terimi $\arctan1=\frac\pi4$ eksik.
bad: pi/4 :: İkinci terim $\frac{x}{1+x^2}$ eksik.
hint: $\arctan x+\frac x{1+x^2}$
sol: $\arctan1=\frac\pi4$ ;; $\frac1{1+1}=\frac12$ ;; $\frac\pi4+\frac12$
?? expr 3
$y=\arctan(e^x)$ türevi?
ans: e^x/(1+e^(2x))
v: diff(atan(exp(x)),x)
bad: e^x/(1+e^x) :: $(e^x)^2=e^{2x}$.
hint: $u=e^x$, $u'=e^x$
sol: $\frac{e^x}{1+(e^x)^2}$ ;; $=\frac{e^x}{1+e^{2x}}$
?? mc 2
$\arcsin x+\arccos x$’in türevi nedir ($-1<x<1$)?
+ $0$
- $\frac2{\sqrt{1-x^2}}$ :: $\arccos$ türevi eksilidir.
- $1$ :: Toplam sabittir ($\frac\pi2$).
- $\frac\pi2$ :: Bu toplamın kendisi, türevi değil.
v: simplify(diff(asin(x)+acos(x),x))==0
hint: İki türevi topla.
sol: $\frac1{\sqrt{1-x^2}}-\frac1{\sqrt{1-x^2}}=0$ ;; Fonksiyon sabit: $\frac\pi2$
%% kontrol
?? num 1
$y=\arcsin x$’in $x=0$’daki eğimi?
ans: 1
v: diff(asin(x),x).subs(x,0)
hint: $\frac1{\sqrt{1-0}}$
sol: $\frac1{\sqrt1}=1$; $\sin$’in $0$’daki eğimi de 1’di, tersi de 1.
?? mc 2
Türevi $\dfrac1{1+x^2}$ olan fonksiyon?
- $\ln(1+x^2)$ :: Türevi $\frac{2x}{1+x^2}$.
+ $\arctan x$
- $\arcsin x$ :: Türevinde kök var.
- $\tan x$ :: Türevi $\sec^2x$.
v: diff(atan(x),x)==1/(1+x**2)
hint: Köksüz olanı.
sol: $(\arctan x)'=\frac1{1+x^2}$
?? num 3
$\displaystyle\lim_{x\to0}\frac{\arctan x}{x}$ kaçtır?
ans: 1
v: limit(atan(x)/x,x,0)
bad: 0 :: $\frac00$; bu $\arctan$’ın $x=0$’daki türevidir.
hint: $\arctan0=0$ olduğundan bu bir fark oranı.
sol: $\frac{\arctan x-\arctan0}{x-0}$ ;; $=(\arctan)'(0)=\frac1{1+0}=1$
