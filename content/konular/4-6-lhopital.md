---
id: lhopital
unit: 4
order: 6
title: Belirsiz Biçimler ve L’Hôpital Kuralı
en: Indeterminate Forms and L’Hôpital’s Rule
sec: 4.5
week: 10
summary: $\frac00$ ve $\frac\infty\infty$’da pay ve paydanın **hızlarını** karşılaştır. Diğer beş biçimi de bunlara dönüştür.
goals: L’Hôpital’in şartını kontrol etmek; $0\cdot\infty$ ve $\infty-\infty$’u kesre çevirmek; $1^\infty$, $0^0$, $\infty^0$ için logaritma almak
hard: $1^\infty$ biçimi. “1’in her kuvveti 1’dir” burada geçmez; $\left(1+\frac1x\right)^x\to e$.
src: IND s.1-6 | Indeterminate Forms: bütün biçimler ve örnekler; F25 s.2 | T2; GUIDE s.5 | terimler; DER s.41-42 | 21. soru
---
## Yarış: hangisi daha hızlı sıfırlanıyor?

$\frac{f(x)}{g(x)}$’te ikisi de 0’a gidiyorsa sonuç, kimin daha **hızlı** gittiğine bağlıdır. Hız mı dedik? Türev.

:::formul L’Hôpital kuralı
$\displaystyle\lim\frac fg$ biçimi $\frac00$ veya $\frac{\pm\infty}{\pm\infty}$ ise ve sağdaki limit varsa (ya da $\pm\infty$ ise)
$$\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}$$
:::

:::neden Neden çalışıyor?
$f(a)=g(a)=0$ olsun. $a$ yakınında doğrusal yaklaşım: $f(x)\approx f'(a)(x-a)$, $g(x)\approx g'(a)(x-a)$. Bölünce $(x-a)$’lar sadeleşir, geriye $\frac{f'(a)}{g'(a)}$ kalır.
:::

@@ lhopital

:::uyari İki yaygın hata
1. Bu **bölüm kuralı değildir**: payı ve paydayı **ayrı ayrı** türet.
2. Belirsizlik yoksa kullanma. $\lim_{x\to1^+}\frac x{\ln x}$: pay 1, payda $0^+$, sonuç $+\infty$. L’Hôpital uygularsan $\frac1{1/x}\to1$ bulursun, yanlış! (IND s.2)
:::

:::ornek İki kez uygulamak :: IND s.1
$\displaystyle\lim_{x\to0}\frac{1-e^{3x^2}}{x\sin2x}$
== Biçim
$\frac{1-1}0=\frac00$ ✓
== Birinci
$\dfrac{-6xe^{3x^2}}{\sin2x+2x\cos2x}$: yine $\frac00$ ✓
== İkinci
$\dfrac{-6e^{3x^2}-36x^2e^{3x^2}}{4\cos2x-4x\sin2x}\to\dfrac{-6}4=-\dfrac32$
:::

## Diğer biçimleri dönüştür

| Biçim | Ne yap? |
|---|---|
| $0\cdot\infty$ | birini paydaya indir: $fg=\dfrac f{1/g}$ |
| $\infty-\infty$ | payda eşitle veya eşlenik |
| $1^\infty,\ 0^0,\ \infty^0$ | $\ln$ al, limiti bul, sonra $e$ üzeri yap |

:::ornek $0\cdot\infty$ :: IND s.3
$\displaystyle\lim_{x\to0^+}x^2\ln x$
== Kesre çevir
$\dfrac{\ln x}{x^{-2}}$: $\frac{-\infty}{\infty}$. ($\ln$’i payda bırakmak türevi kolaylaştırır.)
== Uygula
$\dfrac{1/x}{-2x^{-3}}=-\dfrac{x^2}2\to0$
:::

:::ornek $1^\infty$ :: IND s.5-6
$\displaystyle\lim_{x\to\infty}\left(1+\sin\frac3x\right)^x$
== $\ln$ al
$\ln y=x\ln\left(1+\sin\frac3x\right)$: $\infty\cdot0$
== Kesre çevir
$\dfrac{\ln(1+\sin\frac3x)}{1/x}$: $\frac00$. Türevler: $\dfrac{\frac{\cos(3/x)\cdot(-3/x^2)}{1+\sin(3/x)}}{-1/x^2}=\dfrac{3\cos\frac3x}{1+\sin\frac3x}\to3$
== $e$’ye dön
$\ln y\to3$, o halde $y\to e^3$. Son adımı unutup “3” yazmak çok yaygındır.
:::

:::alternatif
İki koşucu aynı anda bitişe varıyor ($0$’a). Son metrelerdeki mesafelerinin **oranını** soruyoruz. Biri diğerinden iki kat hızlıysa bitişe kalan mesafesi de hep iki kattır. Mesafeler oranı = hızlar oranı.

$\infty^0$ örneği: $\displaystyle\lim_{x\to\infty}x^{1/x}$. $\ln y=\frac{\ln x}x\to\frac{1/x}1=0$, yani $y\to e^0=1$. (F25 T2) $\ln x$, $x$’e göre kaplumbağadır; genel sıralama: $\ln x\ll x^p\ll e^x$. Bu sıralamayı bilirsen $\lim\frac{x^2}{e^x}=0$ hesap istemez.
:::
%% alistirma
?? num 1
$\displaystyle\lim_{x\to1}\frac{\ln x}{x^2-1}$?
ans: 1/2
v: limit(log(x)/(x**2-1),x,1)
bad: 0 :: $\frac00$ belirsiz.
hint: Türevler: $\frac1x$ ve $2x$.
sol: $\frac{1/x}{2x}$ ;; $\to\frac12$
src: IND s.1
?? num 1
$\displaystyle\lim_{x\to\infty}\frac{x^2}{e^x}$?
ans: 0
v: limit(x**2/exp(x),x,oo)
bad: inf :: Üstel her kuvveti yener.
hint: İki kez uygula.
sol: $\frac{2x}{e^x}\to\frac2{e^x}\to0$
src: IND s.3
?? num 2
$\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$?
ans: 1/2
v: limit((exp(x)-1-x)/x**2,x,0)
bad: 0 :: İlk uygulamadan sonra hâlâ $\frac00$.
bad: 1 :: Paydanın ikinci türevi 2.
hint: İki kez.
sol: $\frac{e^x-1}{2x}$ ($\frac00$) ;; $\frac{e^x}2\to\frac12$
?? num 2
$\displaystyle\lim_{x\to0^+}x\ln x$?
ans: 0
v: limit(x*log(x),x,0,'+')
bad: -inf :: $0\cdot(-\infty)$ belirsizdir; kesre çevir.
hint: $\frac{\ln x}{1/x}$
sol: $\frac{1/x}{-1/x^2}=-x$ ;; $\to0$
src: IND s.4
?? num 3
$\displaystyle\lim_{x\to\infty}\left(1+\frac2x\right)^{x}$?
ans: e^2
v: limit((1+2/x)**x,x,oo)
bad: 1 :: $1^\infty$ belirsizdir.
bad: 2 :: Bu $\ln y$’nin limiti; $e$ üzeri al.
hint: $\ln y=\frac{\ln(1+2/x)}{1/x}$
sol: $\ln y\to2$ ;; $y\to e^2$
?? num 3
$\displaystyle\lim_{x\to0^+}\left(\frac1x-\frac1{\sin x}\right)$?
ans: 0
v: limit(1/x-1/sin(x),x,0,'+')
bad: yok :: $\infty-\infty$ belirsiz; payda eşitle.
hint: $\frac{\sin x-x}{x\sin x}$
sol: $\frac{\cos x-1}{\sin x+x\cos x}$ ($\frac00$) ;; $\frac{-\sin x}{2\cos x-x\sin x}\to0$
src: IND s.2
%% kontrol
?? mc 1
L’Hôpital hangisine **doğrudan** uygulanabilir?
- $\displaystyle\lim_{x\to0}\frac{\cos x}{x}$ :: Pay 1’e gider, belirsiz değil.
+ $\displaystyle\lim_{x\to0}\frac{\sin x-x}{x^3}$
- $\displaystyle\lim_{x\to0}x\ln x$ :: Önce kesre çevirmelisin.
- $\displaystyle\lim_{x\to2}\frac{x+1}{x}$ :: Yerine koyunca $\frac32$.
v: limit((sin(x)-x)/x**3,x,0)==-Rational(1,6)
hint: $\frac00$ olan hangisi?
sol: Yalnız ikincisi $\frac00$.
?? num 2
$\displaystyle\lim_{x\to\infty}x^{1/x}$?
ans: 1
v: limit(x**(1/x),x,oo)
bad: 0 :: Bu $\ln y$’nin limiti.
bad: inf :: Üs 0’a gidiyor; $\infty^0$ belirsiz.
hint: $\ln y=\frac{\ln x}x$
sol: $\ln y\to0$ ;; $y\to1$
src: F25 s.2, T2
?? num 2
$\displaystyle\lim_{x\to0^+}x^x$?
ans: 1
v: limit(x**x,x,0,'+')
bad: 0 :: $0^0$ belirsiz.
hint: $\ln y=x\ln x$
sol: $x\ln x\to0$ ;; $e^0=1$
src: IND s.4
