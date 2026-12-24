---
id: trigonometrik-donusum
unit: 6
order: 4
title: Trigonometrik Dönüşüm
en: Trigonometric Substitutions
sec: 8.4
week: 14
summary: $\sqrt{a^2-x^2}$, $\sqrt{a^2+x^2}$, $\sqrt{x^2-a^2}$: Pisagor kökü yok eder.
goals: Kalıba göre dönüşümü seçmek; Dik üçgenle $x$’e geri dönmek
hard: Son adım: $\theta$’lı cevabı üçgen çizerek $x$’e çevirmek.
src: INT s.37-39, 44-50 | trigonometrik dönüşüm soruları; F25 s.2-3 | T7, Q3(c)
---
## Kökten kurtulmanın yolu: Pisagor

$\sqrt{a^2-x^2}$, hipotenüsü $a$, bir kenarı $x$ olan dik üçgenin öteki kenarıdır. O halde $x$’i bir **açı** cinsinden yaz:

| Kök | Dönüşüm | Kök neye döner? |
|---|---|---|
| $\sqrt{a^2-x^2}$ | $x=a\sin\theta$ | $a\cos\theta$ |
| $\sqrt{a^2+x^2}$ | $x=a\tan\theta$ | $a\sec\theta$ |
| $\sqrt{x^2-a^2}$ | $x=a\sec\theta$ | $a\tan\theta$ |

Hepsi $1-\sin^2=\cos^2$ ve $1+\tan^2=\sec^2$ sayesinde. $dx$’i çevirmeyi unutma: $x=a\sin\theta\Rightarrow dx=a\cos\theta\,d\theta$.

@@ ucgen

:::ornek Final sorusu :: F25 s.3, Q3(c)
$\displaystyle\int\frac{dx}{(x^2+4)^{3/2}}$
== Dönüşüm
$x=2\tan\theta$, $dx=2\sec^2\theta\,d\theta$, $\ (x^2+4)^{3/2}=(2\sec\theta)^3=8\sec^3\theta$
== Sadeleştir
$\int\dfrac{2\sec^2\theta}{8\sec^3\theta}d\theta=\dfrac14\int\cos\theta\,d\theta=\dfrac14\sin\theta+C$
== Üçgen
$\tan\theta=\frac x2$: karşı $x$, komşu 2, hipotenüs $\sqrt{x^2+4}$. $\sin\theta=\dfrac x{\sqrt{x^2+4}}$
== Cevap
$\dfrac x{4\sqrt{x^2+4}}+C$
:::

:::ornek Dairenin alanı
$\displaystyle\int\sqrt{1-x^2}\,dx$
== $x=\sin\theta$
$\int\cos\theta\cdot\cos\theta\,d\theta=\int\cos^2\theta\,d\theta$
== Yarım açı
$\frac\theta2+\frac{\sin2\theta}4=\frac\theta2+\frac{\sin\theta\cos\theta}2$
== Dön
$\dfrac{\arcsin x}2+\dfrac{x\sqrt{1-x^2}}2+C$. $\sin2\theta$’yı önce açtık ki üçgenden okuyabilelim.
:::

:::uyari
Kök gördün diye hemen dönüşüm yapma. $\int x\sqrt{4-x^2}\,dx$’te $x$ dışarıda: $u=4-x^2$ iki satırda bitirir. Dönüşüm, basit yollar tıkanınca kullanılır.
:::

:::alternatif
Duvara dayalı $a$ metrelik merdiven: ayağının duvara uzaklığı $x$, tepesinin yüksekliği $\sqrt{a^2-x^2}$. Merdivenin açısını $\theta$ ile anlatırsan yükseklik kısaca $a\cos\theta$ olur; kök ortadan kalkar. Çünkü artık iki uzunluk yerine tek açı konuşuyorsun.

Örnek: $\int\frac{dx}{x^2\sqrt{9-x^2}}$, $x=3\sin\theta$: $\int\frac{3\cos\theta\,d\theta}{9\sin^2\theta\cdot3\cos\theta}=\frac19\int\csc^2\theta\,d\theta=-\frac19\cot\theta=-\frac{\sqrt{9-x^2}}{9x}+C$.
:::
%% alistirma
?? mc 1
$\displaystyle\int\frac{dx}{\sqrt{4-x^2}}$ için uygun dönüşüm?
+ $x=2\sin u$
- $x=2\tan u$ :: Bu $4+x^2$ içindir.
- $x=2\sec u$ :: Bu $x^2-4$ içindir.
- $x=4\sin u$ :: $a^2=4$, $a=2$.
v: True
hint: Sabit − kare: hangi özdeşlik?
sol: $4-4\sin^2u=4\cos^2u$
src: F25 s.2, T7
?? mc 1
$\sqrt{x^2+25}$ için uygun dönüşüm ve sonucu?
- $x=5\sin\theta$, $5\cos\theta$ :: $25+25\sin^2\theta$ sadeleşmez.
+ $x=5\tan\theta$, $5\sec\theta$
- $x=5\sec\theta$, $5\tan\theta$ :: $x^2-25$ içindir.
- $x=25\tan\theta$, $25\sec\theta$ :: $a=5$.
v: True
hint: $1+\tan^2=\sec^2$
sol: $\sqrt{25(1+\tan^2\theta)}=5\sec\theta$
?? num 2
$x=3\tan\theta$ ve $x=4$ ise $\sin\theta$? ($0<\theta<\frac\pi2$)
ans: 4/5
v: sin(atan(Rational(4,3)))
bad: 3/5 :: Bu $\cos\theta$.
hint: Üçgen: karşı 4, komşu 3.
sol: Hipotenüs 5 ;; $\frac45$
?? int 2
$\displaystyle\int\frac{dx}{(1+x^2)^{3/2}}$
ans: x/sqrt(1+x^2)
v: 1/(1+x**2)**Rational(3,2)
bad: 1/sqrt(1+x^2) :: Bu $\cos\theta$; ilkel $\sin\theta$.
hint: $x=\tan\theta$
sol: $\int\cos\theta\,d\theta=\sin\theta$ ;; $\frac x{\sqrt{1+x^2}}+C$
?? int 3
$\displaystyle\int\frac{x^2}{\sqrt{1-x^2}}\,dx$
ans: arcsin(x)/2-x sqrt(1-x^2)/2
v: x**2/sqrt(1-x**2)
bad: arcsin(x)/2+x sqrt(1-x^2)/2 :: $\sin^2$ yarım açısında eksi vardır.
hint: $x=\sin\theta$: $\int\sin^2\theta\,d\theta$
sol: $\frac\theta2-\frac{\sin\theta\cos\theta}2$ ;; $\frac{\arcsin x}2-\frac{x\sqrt{1-x^2}}2+C$
?? num 3
$\displaystyle\int_0^2\frac{dx}{(x^2+4)^{3/2}}$?
ans: 1/(4sqrt(2))
v: integrate(cos(x)/4,(x,0,pi/4))
bad: 1/4 :: $\theta$ sınırı $\frac\pi4$: $\sin\frac\pi4=\frac1{\sqrt2}$.
hint: $\left[\frac x{4\sqrt{x^2+4}}\right]_0^2$
sol: $\frac2{4\sqrt8}=\frac1{4\sqrt2}$
src: F25 s.3, Q3(c)
%% kontrol
?? mc 2
$\int x\sqrt{9-x^2}\,dx$ için **en kolay** yol?
- $x=3\sin\theta$ :: Çalışır ama uzun.
+ $u=9-x^2$
- Kısmi integrasyon :: Gereksiz.
v: True
hint: Dışarıda $x$ var.
sol: $du=-2x\,dx$; $-\frac13(9-x^2)^{3/2}+C$
?? mc 2
$x=2\sin\theta$ ise $\cos\theta$?
+ $\dfrac{\sqrt{4-x^2}}2$
- $\sqrt{4-x^2}$ :: Hipotenüs 2’ye böl.
- $\frac x2$ :: Bu $\sin\theta$.
- $\dfrac2{\sqrt{4-x^2}}$ :: Bu $\sec\theta$.
v: True
hint: Üçgen çiz: karşı $x$, hipotenüs 2.
sol: Komşu $\sqrt{4-x^2}$.
?? num 2
$x=2\sin\theta$ ile $\int_0^1$ sınırları $\theta$’da $0$’dan nereye? ($\pi$ kullan.)
ans: pi/6
v: asin(Rational(1,2))
bad: pi/2 :: $1=2\sin\theta$.
hint: $\sin\theta=\frac12$
sol: $\theta=\frac\pi6$
