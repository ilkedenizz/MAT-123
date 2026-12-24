---
id: kismi-integrasyon
unit: 6
order: 2
title: Kısmi İntegrasyon
en: Integration by Parts
sec: 8.2
week: 13
summary: Çarpım kuralının tersi. Zor çarpımı kolay çarpıma **takas et**.
goals: $u$ ve $dv$’yi seçmek; Yöntemi tekrarlamak; Döngüsel integralleri çözmek
hard: Yanlış $u$ seçimi integrali zorlaştırır. Finalde $\int\frac{\ln x}{x^2}$ olarak soruldu.
src: INT s.38-41, 51-52 | kısmi integrasyon soruları; F25 s.3 | Q3(a); GUIDE s.6 | terimler
---
## Çarpım kuralını integre et

$(uv)'=u'v+uv'$. İki tarafı integre et ve düzenle:

:::formul Kısmi integrasyon
$$\int u\,dv=uv-\int v\,du$$
:::

Bu bir **takastır**: $\int u\,dv$ yerine $\int v\,du$ çözersin. Takas yalnız ikincisi daha kolaysa kârlıdır. O halde

- $u$: türevi **sadeleşen** ($\ln x\to\frac1x$, $\arctan x$, $x^n$),
- $dv$: ilkelini **bildiğin** ($e^x$, $\sin x$, …).

Hatırlatma sırası **LATÜ**: **L**ogaritma, **A**rc (ters trig.), **T**erimli (polinom), **Ü**stel/trigonometrik. Listede önce gelen $u$ olur.

:::ek LATÜ nereden?
Bu kısaltma ders dosyalarında yok; İngilizce kaynaklardaki LIATE kuralının Türkçesi olarak eklendi. Kesin yasa değil, iyi bir ilk tahmindir.
:::

@@ kismi-alan

:::ornek Klasik
$\displaystyle\int xe^x\,dx$
== Seç
$u=x,\ dv=e^xdx\Rightarrow du=dx,\ v=e^x$
== Takas
$xe^x-\int e^x\,dx$
== Bitir
$xe^x-e^x+C$. Ters seçseydin ($u=e^x$, $dv=x\,dx$) $\int\frac{x^2}2e^x$ gelirdi: daha kötü.
:::

:::ornek Final sorusu :: F25 s.3, Q3(a)
$\displaystyle\int_1^2x^{-2}\ln x\,dx$
== Seç
$u=\ln x$, $dv=x^{-2}dx$; $du=\frac{dx}x$, $v=-\frac1x$
== Takas
$\left[-\dfrac{\ln x}x\right]_1^2+\displaystyle\int_1^2\frac{dx}{x^2}$
== Hesapla
$-\dfrac{\ln2}2+\left[-\dfrac1x\right]_1^2=-\dfrac{\ln2}2+\dfrac12$
== Sonuç
$\dfrac{1-\ln2}2$. $uv$ kısmına da sınırları uygula!
:::

:::ornek Döngü
$I=\displaystyle\int e^x\cos x\,dx$
== Bir kez
$u=\cos x$, $dv=e^xdx$: $I=e^x\cos x+\int e^x\sin x\,dx$
== Bir kez daha (aynı türü $u$ seç)
$\int e^x\sin x\,dx=e^x\sin x-\int e^x\cos x\,dx=e^x\sin x-I$
== $I$’yı çöz
$2I=e^x(\cos x+\sin x)$, $\ I=\dfrac{e^x(\sin x+\cos x)}2+C$
:::

:::uyari
$\int\ln x\,dx$’te “çarpım yok” deme: $dv=dx$ al. $u=\ln x$, $v=x$: $x\ln x-\int1\,dx=x\ln x-x+C$. $\arctan x$ ve $\arcsin x$ de böyle.
:::

:::alternatif
Dikdörtgen resmi: köşesi $(v,u)$ olan dikdörtgenin alanı $uv$. Eğri bu dikdörtgeni iki parçaya böler: $\int v\,du$ ve $\int u\,dv$. Birini istiyorsan toplamdan ötekini çıkar. Yukarıdaki araç tam bunu gösteriyor.

Polinom × üstel için **tablo** hızlıdır: $\int x^2e^{2x}dx$. Türevler $x^2,2x,2,0$; ilkeller $\frac{e^{2x}}2,\frac{e^{2x}}4,\frac{e^{2x}}8$; işaretler $+,-,+$:
$$e^{2x}\left(\frac{x^2}2-\frac x2+\frac14\right)+C$$
:::
%% alistirma
?? int 1
$\displaystyle\int x\cos x\,dx$
ans: x sin(x)+cos(x)
v: x*cos(x)
bad: x sin(x)-cos(x) :: $-\int\sin x=+\cos x$.
bad: x^2/2 sin(x) :: Çarpımın integrali, integrallerin çarpımı değildir.
hint: $u=x$, $dv=\cos x\,dx$
sol: $x\sin x-\int\sin x\,dx$ ;; $x\sin x+\cos x+C$
?? int 2
$\displaystyle\int\ln x\,dx$
ans: x ln(x)-x
v: log(x)
bad: 1/x :: Bu türevi.
hint: $u=\ln x$, $dv=dx$
sol: $x\ln x-\int x\cdot\frac1xdx$ ;; $x\ln x-x+C$
?? int 2
$\displaystyle\int x^2\ln x\,dx$
ans: x^3 ln(x)/3-x^3/9
v: x**2*log(x)
bad: x^3 ln(x)/3-x^3/3 :: $\int\frac{x^2}3dx=\frac{x^3}9$.
hint: $u=\ln x$
sol: $\frac{x^3}3\ln x-\int\frac{x^2}3dx$ ;; $\frac{x^3}3\ln x-\frac{x^3}9+C$
?? int 2
$\displaystyle\int x e^{-x}\,dx$
ans: -(x+1)e^(-x)
v: x*exp(-x)
bad: -(x-1)e^(-x) :: İşaret takibi: $-xe^{-x}+\int e^{-x}dx$.
hint: $v=-e^{-x}$
sol: $-xe^{-x}+\int e^{-x}dx$ ;; $-xe^{-x}-e^{-x}+C$
?? num 3
$\displaystyle\int_0^1\arctan x\,dx$? ($\pi$ ve ln ile.)
ans: pi/4-ln(2)/2
v: integrate(atan(x),(x,0,1))
bad: pi/4 :: $\int v\,du$ kısmını unuttun.
hint: $u=\arctan x$, $dv=dx$
sol: $[x\arctan x]_0^1-\int_0^1\frac x{1+x^2}dx$ ;; $\frac\pi4-\frac12\ln2$
?? int 3
$\displaystyle\int e^x\sin x\,dx$
ans: e^x(sin(x)-cos(x))/2
v: exp(x)*sin(x)
bad: e^x(sin(x)-cos(x)) :: $2I$ buldun, 2’ye böl.
hint: İki kez uygula, $I$’yı yalnız bırak.
sol: $I=e^x\sin x-\int e^x\cos x$ ;; $=e^x\sin x-e^x\cos x-I$ ;; $I=\frac{e^x(\sin x-\cos x)}2+C$
%% kontrol
?? mc 1
$\int x\ln x\,dx$ için $u$?
- $x$ :: O zaman $dv=\ln x\,dx$; ilkeli zahmetli.
+ $\ln x$
- $x\ln x$ :: Hiç kolaylaşmaz.
v: True
hint: LATÜ
sol: Logaritma önce: $u=\ln x$.
?? num 2
$\displaystyle\int_0^1xe^x\,dx$?
ans: 1
v: integrate(x*exp(x),(x,0,1))
bad: 0 :: Alt sınır: $(0-1)e^0=-1$, çıkarınca $+1$.
hint: $[(x-1)e^x]_0^1$
sol: $0-(-1)=1$
?? num 2
$\displaystyle\int_1^e\ln x\,dx$?
ans: 1
v: integrate(log(x),(x,1,E))
hint: $[x\ln x-x]_1^e$
sol: $(e-e)-(0-1)=1$
