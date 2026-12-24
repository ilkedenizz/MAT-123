---
id: tek-tarafli-limitler
unit: 2
order: 3
title: Tek Taraflı Limitler ve sin x / x
en: One-Sided Limits
sec: 2.4
week: 3
summary: Soldan ve sağdan yaklaşmak, mutlak değer ve parçalı fonksiyonlar; ayrıca $\lim\frac{\sin\theta}\theta=1$.
goals: Soldan ve sağdan limit hesaplamak; İki taraflı limitin varlığına karar vermek; $\frac{\sin x}x$ kalıbını kullanmak
hard: Mutlak değerli limitler. Her sınavda bir benzeri var; önce işarete göre aç, sonra sadeleştir.
src: L3 s.1-10 | tek taraflı limitler, mutlak değer, tam değer; L2 s.14-24 | trigonometrik limitler; SP2 s.4-7 | önerilen alıştırmalar (2.4); M24 s.2 | Q2(b); M26 s.2 | Q3(a), Q3(c); M25 s.2 | T5
---
## İki yönden aynı eve

$x\to a$ yazınca hem soldan hem sağdan yaklaşıyoruz. Bazen iki yön farklı yerlere çıkar:

- $x\to a^-$ : **soldan** (left-hand), $x<a$
- $x\to a^+$ : **sağdan** (right-hand), $x>a$

Üstteki $+$/$-$ üs değildir, yön okudur.

:::formul Varlık koşulu
$$\lim_{x\to a}f(x)=L\iff\lim_{x\to a^-}f(x)=L\ \text{ ve }\ \lim_{x\to a^+}f(x)=L$$
İki taraf farklıysa iki taraflı limit **yoktur** (does not exist, d.n.e.).
:::

Ne zaman iki tarafa ayrı bakmalıyım? Mutlak değerin içi sıfırlanıyorsa, fonksiyon o noktada parça değiştiriyorsa, payda sıfıra giderken pay gitmiyorsa, ya da fonksiyon bir tarafta tanımsızsa ($\sqrt x$, $x\to0$).

@@ limit-gezgini {"preset":"mutlak"}

:::ornek Mutlak değerli limit :: M24 s.2, Q2(b)
$\displaystyle\lim_{x\to2}\frac{x^2+2x-8}{|x-2|}$ var mıdır?
== Payı çarpanlarına ayır
$x^2+2x-8=(x+4)(x-2)$
== Sağdan
$x>2$ ise $|x-2|=x-2$. Kesir $x+4\to6$.
== Soldan
$x<2$ ise $x-2$ negatif, $|x-2|=-(x-2)$. Kesir $-(x+4)\to-6$.
== Karar
$6\ne-6$: iki taraflı limit yoktur.
:::

:::uyari
$\frac{|x-2|}{x-2}$’yi “sadeleştirip 1” demek en sık hatadır. $|x-2|$ ile $x-2$ yalnızca $x>2$ iken aynıdır. (M26 Q3(c) tam bunu soruyor; cevap: limit yok.)
:::

## Dersin en ünlü limiti

$$\lim_{\theta\to0}\frac{\sin\theta}\theta=1\qquad(\theta\text{ radyan})$$

:::neden Neden 1?
Birim çemberde küçük bir $\theta$ açısı çiz. Yayın uzunluğu tam $\theta$’dır (radyanın tanımı), noktanın yüksekliği $\sin\theta$. Açı küçüldükçe yay düzleşir ve dik yükseklikten ayırt edilemez olur; oran 1’e gider.

Ciddi ispat sıkıştırmayla: iki üçgen ve bir dilimin alanları $\frac12\sin\theta\le\frac12\theta\le\frac12\tan\theta$ sıralanır. $\frac12\sin\theta$’ya bölüp ters çevirince $\cos\theta\le\frac{\sin\theta}\theta\le1$ çıkar; $\cos\theta\to1$ olduğundan ortadaki 1’e sıkışır.
:::

Kural şu: sinüsün **içi ile payda aynı** olmalı ve ikisi de 0’a gitmeli. Aynı değilse aynı yap: $\dfrac{\sin3x}{x}=3\cdot\dfrac{\sin3x}{3x}\to3$.

:::ornek Kalıbı ortaya çıkarmak :: M26 s.2, Q3(a)
$\displaystyle\lim_{x\to-2}\frac{\sin(x+2)}{x^2-x-6}$ limitini bul.
== Yerine koy
$\frac{\sin0}{4+2-6}=\frac00$. Sinüsün içi $x+2$; paydada da onu arayalım.
== Çarpanlara ayır
$x^2-x-6=(x+2)(x-3)$
== Grupla
$$\frac{\sin(x+2)}{x+2}\cdot\frac1{x-3}$$
== Limitleri al
$u=x+2\to0$ olduğundan ilk çarpan 1; ikincisi $\frac1{-5}$. Sonuç $-\frac15$.
:::

:::ornek $1-\cos x$ kalıbı :: M25 s.2, T5
$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$
== Yarım açı
$1-\cos x=2\sin^2\frac x2$.
== Kalıba sok
$\dfrac{2\sin^2(x/2)}{x^2}=\dfrac12\left(\dfrac{\sin(x/2)}{x/2}\right)^2$, çünkü $x^2=4\left(\frac x2\right)^2$.
== Limit
$\frac12\cdot1^2=\frac12$.
:::

:::alternatif
Bir sokağın ortasında buluşma noktası var. Sen batıdan, arkadaşın doğudan yürüyor. İkiniz de aynı kahvecinin önüne varıyorsanız buluştunuz: limit var. Biriniz alt geçide, diğeriniz üst geçide çıkıyorsa aynı koordinatta ama farklı yükseklikteysiniz: limit yok.

$\frac{\sin\theta}\theta$ için hesap makineni **radyana** al ve dene: $\sin(0{,}1)=0{,}0998$, oran $0{,}998$; $\sin(0{,}01)/0{,}01=0{,}99998$. Bir diğer örnek: $\displaystyle\lim_{x\to0}\frac{\tan2x}{x}=\frac{\sin2x}{2x}\cdot\frac2{\cos2x}\to1\cdot2=2$.
:::
%% alistirma
?? num 1
$\displaystyle\lim_{x\to2^-}\frac{|x-2|}{x-2}$ kaçtır?
ans: -1
v: limit(-(x-2)/(x-2),x,2)
bad: 1 :: Bu sağdan limit. Soldan $x-2$ negatiftir.
bad: yok :: İki taraflı limit yok ama soru yalnızca soldan soruyor.
hint: $x<2$ iken $|x-2|=-(x-2)$.
sol: $\frac{-(x-2)}{x-2}$ ;; $=-1$
src: M26 s.2, Q3(c)
?? num 1
$\displaystyle\lim_{x\to0}\frac{\sin5x}{x}$ kaçtır?
ans: 5
v: limit(sin(5*x)/x,x,0)
bad: 1 :: Payda $5x$ olsaydı 1 olurdu; 5 ile çarpıp bölmelisin.
bad: 1/5 :: 5 payda değil çarpan olarak kalır.
hint: $\frac{\sin5x}{5x}\cdot5$
sol: $5\cdot\frac{\sin5x}{5x}$ ;; $\to5\cdot1=5$
?? num 2
$f(x)=\begin{cases}3-4x^2,&x<-1\\1-x,&x\ge-1\end{cases}$ için $\displaystyle\lim_{x\to-1}f(x)$? (Yoksa “yok” yaz.)
ans: yok
v: "dne" if limit(3-4*x**2,x,-1)!=limit(1-x,x,-1) else 0
bad: 2 :: Bu yalnızca sağdan limit (ve $f(-1)$).
bad: -1 :: Bu yalnızca soldan limit.
hint: İki parçanın $x=-1$’deki değerlerini ayrı ayrı hesapla.
sol: Soldan: $3-4=-1$ ;; Sağdan: $1+1=2$ ;; Farklı: limit yok.
src: L3 s.3-4
?? num 2
$\displaystyle\lim_{x\to0^-}\frac{x^2+x}{|x|}$ kaçtır?
ans: -1
v: limit((x**2+x)/(-x),x,0,'-')
bad: 1 :: Bu sağdan limit; $x<0$ iken $|x|=-x$.
hint: $x<0$ iken $|x|$ neye eşit? Sonra payı $x$ parantezine al.
sol: $\frac{x(x+1)}{-x}=-(x+1)$ ;; $\to-1$
src: L3 s.2
?? num 2
$\displaystyle\lim_{x\to1}\frac{\sin(x^2-1)}{x-1}$ kaçtır?
ans: 2
v: limit(sin(x**2-1)/(x-1),x,1)
bad: 1 :: Sinüsün içi $x^2-1$; payda onunla aynı değil.
hint: $x+1$ ile çarp ve böl.
sol: $\frac{\sin(x^2-1)}{x^2-1}\cdot(x+1)$ ;; $\to1\cdot2=2$
src: L3 s.8-9
?? num 3
$\displaystyle\lim_{x\to0}\frac{\sin3x}{\sin4x}$ kaçtır?
ans: 3/4
v: limit(sin(3*x)/sin(4*x),x,0)
bad: 1 :: Sinüsleri “sadeleştiremezsin”; her birini kendi içine böl.
bad: 4/3 :: Pay 3’ü, payda 4’ü üretir.
hint: Payı $3x$, paydayı $4x$ ile bölüp dengele.
sol: $\dfrac{\frac{\sin3x}{3x}\cdot3x}{\frac{\sin4x}{4x}\cdot4x}$ ;; $\to\frac34$
%% kontrol
?? mc 1
$\displaystyle\lim_{x\to2^+}\sqrt{4-x^2}$ için hangisi doğrudur?
- $0$ :: Bu **soldan** limittir. Sağda $4-x^2<0$.
+ Yoktur; fonksiyon 2’nin sağında tanımsızdır
- $4$ :: $4-4=0$.
- $+\infty$ :: Kökün içi negatif oluyor, büyümüyor.
v: 4-Rational(21,10)**2<0
hint: $x=2{,}1$ için kökün içini hesapla.
sol: Tanım kümesi $[-2,2]$ ;; $x>2$ için tanımsız ;; Sağdan limit yoktur.
src: L3 s.1
?? num 2
$\displaystyle\lim_{x\to0^-}\frac{|\sin x|}{x}$ kaçtır?
ans: -1
v: limit(-sin(x)/x,x,0,'-')
bad: 1 :: $x\to0^-$ iken $\sin x<0$, mutlak değer işareti çevirir.
hint: $x$ biraz negatifken $\sin x$’in işareti?
sol: $|\sin x|=-\sin x$ ;; $-\frac{\sin x}x\to-1$
src: L3 s.8-9
?? num 2
$\displaystyle\lim_{x\to0}\frac{\sin^2 3x}{x^2}$ kaçtır?
ans: 9
v: limit(sin(3*x)**2/x**2,x,0)
bad: 3 :: Kareyi unuttun: $3^2$.
hint: $\left(\frac{\sin3x}x\right)^2$
sol: $\frac{\sin3x}x\to3$ ;; karesi $9$
