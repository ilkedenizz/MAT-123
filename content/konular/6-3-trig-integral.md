---
id: trigonometrik-integraller
unit: 6
order: 3
title: Trigonometrik İntegraller
en: Trigonometric Integrals
sec: 8.3
week: 13
summary: $\sin^mx\cos^nx$: tek kuvvet varsa bir tanesini ayır, ikisi de çiftse yarım açı kullan.
goals: Tek/çift kuvvet stratejisini uygulamak; $\tan$–$\sec$ kuvvetlerini almak; Yarım açı formüllerini kullanmak
src: INT s.42-50 | trigonometrik integraller; TRIG s.9-14 | özdeşlikler; GUIDE s.6 | terimler
---
## Tek kuvvet: bir tanesini feda et

$\int\sin^3x\cos^2x\,dx$’te hedef bir değişken değiştirme. $\sin$ tek kuvvette: bir $\sin x$ ayır (o $du$ olacak), kalan **çift** kuvveti $\sin^2=1-\cos^2$ ile kosinüse çevir.

| Durum | Ayır | $u$ |
|---|---|---|
| $\sin$ kuvveti tek | $\sin x\,dx$ | $\cos x$ |
| $\cos$ kuvveti tek | $\cos x\,dx$ | $\sin x$ |
| ikisi de çift | — | yarım açı |

:::formul Yarım açı
$$\sin^2x=\frac{1-\cos2x}2,\qquad\cos^2x=\frac{1+\cos2x}2$$
:::

:::neden Nereden geliyor?
$\cos2x=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1$. Kareleri yalnız bırak. Kazanç: **kuvvet düşer**, açı iki katına çıkar.
:::

@@ trig-guc

:::ornek Tek kuvvet
$\displaystyle\int\sin^3x\cos^2x\,dx$
== Ayır
$\int(1-\cos^2x)\cos^2x\cdot\sin x\,dx$
== $u=\cos x$, $du=-\sin x\,dx$
$-\int(1-u^2)u^2\,du=\int(u^4-u^2)\,du$
== Dön
$\dfrac{\cos^5x}5-\dfrac{\cos^3x}3+C$
:::

:::ornek Çift kuvvet
$\displaystyle\int_0^{\pi}\sin^2x\,dx$
== Yarım açı
$\int_0^\pi\frac{1-\cos2x}2dx$
== İlkel
$\left[\frac x2-\frac{\sin2x}4\right]_0^\pi$
== Sonuç
$\frac\pi2$. Mantık: $\sin^2+\cos^2=1$; ikisi de aynı alanı paylaşır, ortalama $\frac12$, genişlik $\pi$.
:::

## $\tan$ ve $\sec$

Türevler: $(\tan x)'=\sec^2x$, $(\sec x)'=\sec x\tan x$; özdeşlik $\tan^2x+1=\sec^2x$.
- $\sec$ kuvveti **çift**: $\sec^2x$ ayır, $u=\tan x$.
- $\tan$ kuvveti **tek** (ve $\sec$ var): $\sec x\tan x$ ayır, $u=\sec x$.
- $\displaystyle\int\sec x\,dx=\ln|\sec x+\tan x|+C$.

:::ornek
$\displaystyle\int\tan^2x\sec^4x\,dx$
== $\sec^2x$ ayır
$\int\tan^2x(1+\tan^2x)\sec^2x\,dx$
== $u=\tan x$
$\int(u^2+u^4)du=\dfrac{\tan^3x}3+\dfrac{\tan^5x}5+C$
:::

:::uyari
$\int\sin^2x\,dx\neq\frac{\sin^3x}3$. Dışarıda $\cos x\,dx$ olmadan kuvvet kuralı işlemez.
:::

:::alternatif
Çift sayıda çorabın varsa ikişer ikişer katlayabilirsin ($\sin^2=1-\cos^2$); ama integralin bir **tek** çoraba ihtiyacı var, $du$ olarak giyecek. Kuvvet tekse bir tane artar, onu verirsin. Hepsi çiftse artık çorap yok; yarım açıyla çorapları ikiye bölersin.

Farklı açılar için çarpımı toplama çevir: $\sin3x\cos x=\frac12[\sin4x+\sin2x]$. Sonra terim terim: $-\frac{\cos4x}8-\frac{\cos2x}4+C$.
:::
%% alistirma
?? int 1
$\displaystyle\int\cos^3x\,dx$
ans: sin(x)-sin(x)^3/3
v: cos(x)**3
bad: cos(x)^4/4 :: Dışarıda $-\sin x$ yok.
hint: $(1-\sin^2x)\cos x$
sol: $u=\sin x$: $\int(1-u^2)du$ ;; $\sin x-\frac{\sin^3x}3+C$
?? int 2
$\displaystyle\int\cos^2x\,dx$
ans: x/2+sin(2x)/4
v: cos(x)**2
bad: x/2+sin(2x)/2 :: $\int\frac{\cos2x}2=\frac{\sin2x}4$.
hint: Yarım açı.
sol: $\int\frac{1+\cos2x}2dx$ ;; $\frac x2+\frac{\sin2x}4+C$
?? int 2
$\displaystyle\int\sin^2x\cos^3x\,dx$
ans: sin(x)^3/3-sin(x)^5/5
v: sin(x)**2*cos(x)**3
hint: $\cos x$ ayır.
sol: $\int u^2(1-u^2)du$ ;; $\frac{\sin^3x}3-\frac{\sin^5x}5+C$
?? int 2
$\displaystyle\int\tan^3x\sec^2x\,dx$
ans: tan(x)^4/4
v: tan(x)**3*sec(x)**2
hint: $u=\tan x$
sol: $\int u^3du=\frac{\tan^4x}4+C$
?? num 2
$\displaystyle\int_0^{\pi/2}\sin^3x\,dx$?
ans: 2/3
v: integrate(sin(x)**3,(x,0,pi/2))
bad: 1/4 :: $\frac{\sin^4}{4}$ değil.
hint: $\int_0^1(1-u^2)du$
sol: $u=\cos x$: $\int_0^1(1-u^2)du=\frac23$
?? int 3
$\displaystyle\int\tan^3x\,dx$ ($\cos x>0$)
ans: tan(x)^2/2+ln(cos(x))
v: tan(x)**3
bad: tan(x)^2/2-ln(cos(x)) :: $-\int\tan x=+\ln|\cos x|$.
hint: $\tan x(\sec^2x-1)$
sol: $\int\tan x\sec^2x-\int\tan x$ ;; $\frac{\tan^2x}2+\ln|\cos x|+C$
%% kontrol
?? mc 1
$\int\sin^4x\cos^5x\,dx$ için hangisini ayırırsın?
- $\sin x$ :: $\sin$ çift kuvvette; bir tane ayırınca tek kalır.
+ $\cos x$
- Yarım açı :: Gerek yok, tek kuvvet var.
v: True
hint: Tek kuvvet hangisi?
sol: $\cos^5=\cos^4\cdot\cos$; $u=\sin x$.
?? num 2
$\displaystyle\int_0^{2\pi}\cos^2x\,dx$?
ans: pi
v: integrate(cos(x)**2,(x,0,2*pi))
bad: 0 :: $\cos$ için 0, $\cos^2\ge0$ için değil.
hint: Ortalama $\frac12$.
sol: $\frac12\cdot2\pi=\pi$
?? num 2
$\displaystyle\int_0^{\pi/4}\sec^4x\,dx$?
ans: 4/3
v: integrate(1+x**2,(x,0,1))
hint: $u=\tan x$: $\int_0^1(1+u^2)du$
sol: $1+\frac13=\frac43$
