---
id: trigonometrik-turevler
unit: 3
order: 4
title: Trigonometrik Fonksiyonların Türevleri
en: Derivatives of Trigonometric Functions
sec: 3.5
week: 5
summary: Sinüsün eğimi neden kosinüstür? Diğer dört türevi buradan üretmek.
goals: Altı trigonometrik türevi bilmek ve üretebilmek; Çarpım ve bölüm kuralıyla birleştirmek; Tekrarlayan yüksek türevleri bulmak
hard: İşaretler. **“co” ile başlayanların** (cos, cot, csc) türevi eksilidir.
src: DER s.33-40 | Derivative-4: trigonometrik türevler; TH s.6-7 | önerilen alıştırmalar (3.5); M24 s.4 | Q6(a), (b); M26 s.4 | Q6(b)
---
## Grafikten tahmin et

$\sin x$’in eğimini izle: $x=0$’da en dik (eğim 1), $\frac\pi2$’de tepe (eğim 0), $\pi$’de aşağı en dik ($-1$), $\frac{3\pi}2$’de çukur (0). Yani $1,0,-1,0,1$: bu $\cos x$’in değerleridir!

@@ turev-izi {"f":"sin(x)","trig":true}

:::neden Kanıt
Toplam formülüyle:
$$\frac{\sin(x+h)-\sin x}h=\sin x\cdot\underbrace{\frac{\cos h-1}h}_{\to0}+\cos x\cdot\underbrace{\frac{\sin h}h}_{\to1}\ \longrightarrow\ \cos x$$
İki parantez de 2.3’teki limitlerdir. $\frac{\sin h}h\to1$ yalnız **radyanda** doğru olduğu için türev formülü de yalnız radyanda böyledir.
:::

## Tablo

| $f$ | $f'$ | | $f$ | $f'$ |
|---|---|---|---|---|
| $\sin x$ | $\cos x$ | | $\cos x$ | $-\sin x$ |
| $\tan x$ | $\sec^2x$ | | $\cot x$ | $-\csc^2x$ |
| $\sec x$ | $\sec x\tan x$ | | $\csc x$ | $-\csc x\cot x$ |

Yalnız ilk satırı ezberle; gerisi bölüm kuralından çıkar.

:::ornek $\tan x$’in türevini üretmek
$\tan x=\dfrac{\sin x}{\cos x}$
== Bölüm kuralı
$\dfrac{\cos x\cdot\cos x-\sin x\cdot(-\sin x)}{\cos^2x}$
== Pisagor
$\dfrac{\cos^2x+\sin^2x}{\cos^2x}=\dfrac1{\cos^2x}=\sec^2x$
:::

:::ornek Sınav tipi bölüm :: M24 s.4, Q6(b)
$f(x)=\dfrac{\cos x}{1+\sin x}$, $f'(0)=?$
== Bölüm kuralı
$f'=\dfrac{-\sin x(1+\sin x)-\cos x\cdot\cos x}{(1+\sin x)^2}$
== Payı topla
$-\sin x-(\sin^2x+\cos^2x)=-\sin x-1=-(1+\sin x)$. Pisagor özdeşliğini aramak bu tip soruların anahtarıdır.
== Sadeleştir
$f'(x)=-\dfrac1{1+\sin x}$, $f'(0)=-1$.
:::

## Dört adımda başa dönmek

$\sin\to\cos\to-\sin\to-\cos\to\sin$. Türevler 4’te bir tekrar eder. $f^{(25)}$ için $25=4\cdot6+1$: birinci türevle aynı, yani $(\sin x)^{(25)}=\cos x$. (DER s.36, 7. soru)

:::alternatif
Birim çemberde sabit hızla (saniyede 1 radyan) dönen bir nokta düşün. Konumu $(\cos t,\sin t)$. Hız vektörü yarıçapa hep **diktir** ve boyu 1’dir: konumu 90° döndür, $(-\sin t,\cos t)$. Yani yatay hız $(\cos t)'=-\sin t$, düşey hız $(\sin t)'=\cos t$. Eksi işareti buradan: en sağdaki nokta yukarı giderken sola dönmeye başlar.

Çarpım kuralıyla dene: $y=x^2\sin x\Rightarrow y'=2x\sin x+x^2\cos x$. (M24 Q6(a))
:::

:::uyari
$\sec^2x$ ile $\sec x^2$ farklıdır. $\sec^2x=(\sec x)^2$. Ayrıca $(\sin x)'=\cos x$ ama $(\sin2x)'=\cos2x$ **değil**; bunun için sonraki konu, zincir kuralı gerekir.
:::
%% alistirma
?? expr 1
$f(x)=3\sin x-2\cos x$ türevi?
ans: 3cos(x)+2sin(x)
v: diff(3*sin(x)-2*cos(x),x)
bad: 3cos(x)-2sin(x) :: $(\cos x)'=-\sin x$; $-2\cdot(-\sin x)=+2\sin x$.
hint: $\cos$’un türevindeki eksi ile öndeki eksi buluşuyor.
sol: $3\cos x-2(-\sin x)$ ;; $=3\cos x+2\sin x$
?? expr 1
$f(x)=x^2\sin x$ türevi?
ans: 2x sin(x)+x^2 cos(x)
v: diff(x**2*sin(x),x)
bad: 2x cos(x) :: Türevlerin çarpımını aldın; çarpım kuralı iki terim verir.
hint: Çarpım kuralı.
sol: $u=x^2$, $v=\sin x$ ;; $2x\sin x+x^2\cos x$
src: M24 s.4, Q6(a)
?? expr 2
$f(x)=\sec x\tan x$ yerine önce daha basitini yap: $g(x)=\sec x+\tan x$ türevi?
ans: sec(x)tan(x)+sec(x)^2
v: diff(sec(x)+tan(x),x)
bad: tan(x)^2+sec(x)^2 :: $(\sec x)'=\sec x\tan x$.
hint: Tablodan oku.
sol: $\sec x\tan x+\sec^2x$
?? num 2
$f(x)=\dfrac{\sin x}{\sin x-\cos x}$ için $f'\!\left(\dfrac\pi2\right)$ kaçtır?
ans: -1
v: diff(sin(x)/(sin(x)-cos(x)),x).subs(x,pi/2)
bad: 1 :: Payda sıra: $u'v-uv'$; işaret eksi çıkar.
hint: Payda sadeleşme bekle: $-(\sin^2x+\cos^2x)$.
sol: $f'=-\dfrac1{(\sin x-\cos x)^2}$ ;; $x=\frac\pi2$: $-\frac1{(1-0)^2}$ ;; $=-1$
src: M26 s.4, Q6(b)
?? mc 2
$\dfrac{d^{999}}{dx^{999}}\cos x$ hangisidir?
- $\cos x$ :: $999$, 4’ün katı değil.
- $-\cos x$ :: Bu 2. türevle aynı kalan içindir.
+ $\sin x$
- $-\sin x$ :: Bu 1. türev; $999=4\cdot249+3$.
v: diff(cos(x),x,3)==sin(x)
hint: $999$’u 4’e böl, kalanı kullan.
sol: $999=4\cdot249+3$ ;; $\cos\to-\sin\to-\cos\to\sin$ ;; $\sin x$
src: TH s.7, 59. soru
?? num 3
$y=\tan x$, $-\frac\pi2<x<\frac\pi2$ eğrisinde teğeti $y=2x$’e paralel olan **pozitif** $x$?
ans: pi/4
v: atan(1)
bad: pi/3 :: $\sec^2\frac\pi3=4$.
hint: $\sec^2x=2$
sol: $\sec^2x=2\Rightarrow\cos x=\frac1{\sqrt2}$ ;; $x=\pm\frac\pi4$
src: TH s.7, 43. soru
%% kontrol
?? mc 1
Hangisinin türevi eksi işaretli **değildir**?
- $\cos x$ :: $-\sin x$
- $\cot x$ :: $-\csc^2x$
- $\csc x$ :: $-\csc x\cot x$
+ $\sec x$
v: diff(sec(x),x)==tan(x)*sec(x)
hint: “co” kuralı.
sol: $(\sec x)'=\sec x\tan x$
?? num 2
$y=x\cos x$ için $y'(\pi)$ kaçtır?
ans: -1
v: diff(x*cos(x),x).subs(x,pi)
bad: 0 :: $\sin\pi=0$ ama ilk terim $\cos\pi=-1$ kalır.
hint: $y'=\cos x-x\sin x$
sol: $\cos\pi-\pi\sin\pi$ ;; $=-1-0$
?? mc 2
$y''+y=0$ denklemini sağlayan hangisidir?
+ $y=2\sin x-\cos x$
- $y=e^x$ :: $y''+y=2e^x\neq0$.
- $y=x^2$ :: $2+x^2\ne0$.
- $y=\tan x$ :: $\tan$’ın ikinci türevi $-\tan$ değildir.
v: simplify(diff(2*sin(x)-cos(x),x,2)+2*sin(x)-cos(x))==0
hint: İkinci türevi kendisinin eksisi olan fonksiyon ara.
sol: $y''=-2\sin x+\cos x=-y$
src: DER s.36, 8. soru
