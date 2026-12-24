---
id: has-olmayan-integraller
unit: 6
order: 6
title: Has Olmayan İntegraller
en: Improper Integrals
sec: 8.8
week: 15
summary: Sonsuza uzayan bir bölgenin alanı sonlu olabilir mi? Limitle cevapla.
goals: Sonsuz sınırlı ve süreksiz integrandlı integralleri limitle yazmak; Yakınsak/ıraksak ayrımı yapmak; $p$-integralini kullanmak
hard: Aralığın **ortasındaki** süreksizliği fark etmek ($\int_{-1}^1\frac{dx}{x^2}$).
src: INT s.62-72 | Integral-7: has olmayan integraller; F25 s.1-2 | Q1(a), T6
missing: Ders planı ve hocanın açıkladığı final kapsamı bu bölümden karşılaştırma testlerini **çıkarıyor**. 2025-26 finalinde sorulduğu için o test 7. ünitede ek konu olarak duruyor.
---
## İki tür sorun

**Tip I:** aralık sonsuz. **Tip II:** fonksiyon sonsuz. İkisinde de tehlikeli ucu bir harfle durdur, normal integral al, sonra harfi uca yürüt:

$$\int_1^\infty f\,dx=\lim_{b\to\infty}\int_1^bf\,dx,\qquad\int_0^1f\,dx=\lim_{a\to0^+}\int_a^1f\,dx$$

Limit **sonlu** ise **yakınsak (convergent)**, değilse **ıraksak (divergent)**.

@@ has-olmayan

:::ornek Sonsuz uzun, sonlu alan :: F25 s.2, T6
$\displaystyle\int_1^\infty\frac{dx}{x^2}$
== Durdur
$\int_1^bx^{-2}dx=1-\frac1b$
== Yürüt
$b\to\infty$: $1$. Yakınsak.
== Karşılaştır
$\int_1^\infty\frac{dx}x=\lim\ln b=\infty$: ıraksak. İkisi de 0’a iner ama $\frac1x$ **yeterince hızlı** inmez.
:::

:::formul $p$-integrali
$$\int_1^\infty\frac{dx}{x^p}\ \begin{cases}=\frac1{p-1},&p>1\\ \text{ıraksak},&p\le1\end{cases}\qquad\int_0^1\frac{dx}{x^p}\ \begin{cases}=\frac1{1-p},&p<1\\ \text{ıraksak},&p\ge1\end{cases}$$
:::

:::ornek Tip II :: INT s.62
$\displaystyle\int_0^1\frac{dx}{\sqrt x}$
== Sorun nerede?
$x=0$’da $\infty$. $\int_a^1x^{-1/2}dx=2-2\sqrt a$
== Yürüt
$a\to0^+$: $2$. Yakınsak.
:::

:::ornek İki ucu sonsuz
$\displaystyle\int_{-\infty}^\infty\frac{dx}{1+x^2}$
== Böl
$\int_{-\infty}^0+\int_0^\infty$: **her ikisi ayrı ayrı** yakınsamalı.
== Hesap
$\lim_{b\to\infty}\arctan b=\frac\pi2$; öteki de $\frac\pi2$.
== Topla
$\pi$
:::

:::uyari
$\int_{-1}^1\frac{dx}{x^2}$: süreksizlik ortada ve gizli! $\int_{-1}^0+\int_0^1$ diye böl; $\int_0^1\frac{dx}{x^2}=\infty$, o halde ıraksak. $\int_{-\infty}^\infty x\,dx$ de ıraksaktır; “simetrik, 0’dır” diyemezsin, çünkü parçaları tek tek sonlu değil.
:::

:::alternatif
Her gün, bir önceki günün yarısı kadar yol yürürsen sonsuza dek yürüsen de toplam 2 günlük yoldan fazla gidemezsin. Sonsuz terim, sonlu toplam. Ama günlük yolun $1,\frac12,\frac13,\frac14,\dots$ diye azalırsa toplam her sınırı aşar. Mesele küçülmek değil, **ne hızda** küçüldüğündür.

Bir örnek daha: $\int_0^\infty xe^{-x}dx=\lim_{b\to\infty}\left[-(x+1)e^{-x}\right]_0^b=0+1=1$. Limitte $\frac{b+1}{e^b}\to0$ için L’Hôpital.
:::
%% alistirma
?? num 1
$\displaystyle\int_1^\infty\frac{dx}{x^3}$? (Iraksaksa ∞.)
ans: 1/2
v: integrate(1/x**3,(x,1,oo))
bad: inf :: $p=3>1$.
hint: $\frac1{p-1}$
sol: $\lim\left(\frac12-\frac1{2b^2}\right)=\frac12$
?? num 1
$\displaystyle\int_0^\infty e^{-2x}dx$?
ans: 1/2
v: integrate(exp(-2*x),(x,0,oo))
bad: 1 :: $\frac1k$ çarpanı.
hint: $\left[-\frac12e^{-2x}\right]$
sol: $0+\frac12$
?? num 2
$\displaystyle\int_0^1\frac{dx}{x}$? (Iraksaksa ∞.)
ans: inf
v: oo
bad: 0 :: $\ln0$ tanımsız; limit al.
hint: $-\ln a$, $a\to0^+$
sol: $-\ln a\to+\infty$: ıraksak
?? num 2
$\displaystyle\int_0^3\frac{dx}{\sqrt{9-x^2}}$?
ans: pi/2
v: integrate(1/sqrt(9-x**2),(x,0,3))
hint: $x=3$’te sorun var; ilkel $\arcsin\frac x3$.
sol: $\lim_{b\to3^-}\arcsin\frac b3=\frac\pi2$
src: INT s.62
?? num 3
$\displaystyle\int_0^\infty\frac{\arctan x}{1+x^2}dx$?
ans: pi^2/8
v: (pi/2)**2/2
bad: pi/4 :: $\frac{u^2}2$, $u=\frac\pi2$.
hint: $u=\arctan x$
sol: $\int_0^{\pi/2}u\,du=\frac{\pi^2}8$
src: INT s.62
?? num 3
$\displaystyle\int_0^1\ln x\,dx$?
ans: -1
v: integrate(log(x),(x,0,1))
bad: -inf :: $a\ln a\to0$.
hint: $[x\ln x-x]_a^1$
sol: $-1-\lim_{a\to0^+}(a\ln a-a)=-1$
src: INT s.70
?? mc 2
Hangisi yakınsaktır?
- $\int_1^\infty\frac{dx}{\sqrt x}$ :: $p=\frac12\le1$.
+ $\int_0^1\frac{dx}{\sqrt x}$
- $\int_0^1\frac{dx}{x^2}$ :: Sıfırda $p=2\ge1$.
- $\int_1^\infty\frac{dx}x$ :: $p=1$ sınırda, ıraksak.
v: integrate(1/sqrt(x),(x,0,1))==2
hint: $0$’da $p<1$, $\infty$’da $p>1$.
sol: Yalnız ikincisi: değeri 2.
%% kontrol
?? mc 1
$\int_{-1}^1\frac{dx}{x^2}$?
- $-2$ :: Süreksizlik göz ardı edilmiş.
- $0$ :: Fonksiyon pozitif.
+ Iraksak
- $2$ :: $x=0$ yakını sınırsız.
v: integrate(1/x**2,(x,0,1))==oo
hint: $x=0$
sol: $\int_0^1x^{-2}dx=\infty$
?? num 2
$\displaystyle\int_1^\infty\frac{dx}{x^p}$ yakınsaksa ve değeri $\frac14$ ise $p$?
ans: 5
v: 5
bad: 4 :: $\frac1{p-1}=\frac14$.
hint: $\frac1{p-1}$
sol: $p-1=4$
?? num 2
$\displaystyle\int_{-\infty}^0e^x\,dx$?
ans: 1
v: integrate(exp(x),(x,-oo,0))
hint: $e^0-\lim_{a\to-\infty}e^a$
sol: $1-0=1$
src: INT s.71
