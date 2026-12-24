---
id: limit-ve-limit-kurallari
unit: 2
order: 1
title: Limit ve Limit Kuralları
en: Limit of a Function and Limit Laws
sec: 2.2
week: 3
summary: Bir noktanın kendisine değil, yakınına bakmak. $\frac00$ belirsizliğini çözmek ve sıkıştırma teoremi.
goals: Limitin fonksiyon değerinden farkını açıklamak; $\frac00$ durumunda çarpanlara ayırma ve eşlenik kullanmak; Sıkıştırma teoremini uygulamak
hard: $\frac00$ gördüğünde “yok” ya da “0” demek. $\frac00$ bir cevap değil, “daha çok iş var” işaretidir.
src: L2 s.1-22 | limit hesapları, eşlenik, sıkıştırma; L1 s.2, 4-5 | limitin değerden bağımsızlığı; SP2 s.1-4 | önerilen alıştırmalar (2.2); M24 s.2 | Q2; M26 s.1-2 | Q2, Q3; M25 s.2 | T4-T6
---
## Varmadan önce nereye gidiyorduk?

$f(x)=\dfrac{x^2-4}{x-2}$ fonksiyonuna $x=2$ koyarsan $\frac00$ çıkar: tanımsız. Ama 2’nin **yakınına** bakabiliriz:

| $x$ | 1,9 | 1,99 | 1,999 | → 2 ← | 2,001 | 2,01 | 2,1 |
|---|---|---|---|---|---|---|---|
| $f(x)$ | 3,9 | 3,99 | 3,999 | ? | 4,001 | 4,01 | 4,1 |

İki yandan da değerler 4’e yaklaşıyor. Bunu şöyle yazarız:
$$\lim_{x\to2}\frac{x^2-4}{x-2}=4$$
Okunuşu: “$x$, 2’ye yaklaşırken (*as x approaches 2*) $f(x)$’in limiti 4’tür.” Limit, noktada **ne olduğunu** değil, noktaya **yaklaşırken nereye gidildiğini** söyler.

Bu yüzden üç şey birbirinden bağımsızdır: $f(2)$ tanımsız olabilir, tanımlı ama limitten farklı olabilir ya da limite eşit olabilir. Limit üçünde de aynıdır.

@@ limit-gezgini {"preset":"delik"}

## Limit kuralları (limit laws)

Limitler varsa toplam, fark, çarpım ve (payda limiti 0 değilse) bölümün limiti, limitlerin toplamı, farkı, çarpımı, bölümüdür. Bunun günlük sonucu **doğrudan yerine koyma (direct substitution)**: polinomlarda, ve paydası sıfırlanmayan kesirlerde $x=a$ koyman yeterlidir.

Yani ilk adım hep aynıdır: **yerine koy ve ne çıktığına bak.**

- Sayı çıktı → bitti.
- $\dfrac{\text{sıfırdan farklı}}0$ → sonsuzluk var, tek taraflı limitlere bak (2.3 ve 2.4).
- $\dfrac00$ → **belirsiz (indeterminate)**. Sadeleştir.

:::neden $\frac00$’da neden sadeleştirebiliyoruz?
$\frac{(x-2)(x+2)}{x-2}=x+2$ eşitliği $x=2$’de yanlıştır; sol taraf tanımsız, sağ taraf 4. Ama limit $x=2$’ye hiç bakmaz! $x\ne2$ olan her yerde iki ifade aynıysa, limitleri de aynıdır. Sadeleştirmenin izni limitin tanımından gelir. (L1 s.2, 3. soru)
:::

## İki temel taktik

**1) Çarpanlara ayırma.** $x=a$ hem payı hem paydayı sıfırlıyorsa ikisinde de gizli bir $(x-a)$ çarpanı vardır. Bul ve sadeleştir.

**2) Eşlenik (conjugate).** Kök farkı varsa $(\sqrt A-\sqrt B)(\sqrt A+\sqrt B)=A-B$ ile kökleri yok et.

:::ornek Eşlenikle limit :: M26 s.2, Q3(b)
$\displaystyle\lim_{x\to0}\frac{\sqrt{2+x^2}-\sqrt{2-x^2}}{x^2}$ limitini L’Hôpital kullanmadan bul.
== Yerine koy
$\frac{\sqrt2-\sqrt2}0=\frac00$. Kök farkı var: eşlenik.
== Pay ve paydayı eşlenikle çarp
$$\frac{(2+x^2)-(2-x^2)}{x^2\left(\sqrt{2+x^2}+\sqrt{2-x^2}\right)}=\frac{2x^2}{x^2\left(\sqrt{2+x^2}+\sqrt{2-x^2}\right)}$$
== Sıkıntıyı sadeleştir
$x^2$’ler gider: $\dfrac2{\sqrt{2+x^2}+\sqrt{2-x^2}}$. Paydayı açmadığımıza dikkat et; açsaydık sadeleşmeyi göremezdik.
== Yeniden yerine koy
$\dfrac{2}{2\sqrt2}=\dfrac1{\sqrt2}$.
:::

## Sıkıştırma teoremi (Squeeze / Sandwich Theorem)

$g(x)\le f(x)\le h(x)$ ve iki dıştaki aynı $L$’ye gidiyorsa ortadakinin kaçacak yeri yoktur: $f(x)\to L$. Özellikle **sınırlı ama salınan** ($\sin,\cos$) bir ifade sıfıra giden bir şeyle çarpıldığında işe yarar.

:::ornek Salınan fonksiyonu sıkıştırmak :: M24 s.2, Q2(c)
$\displaystyle\lim_{x\to0^+}x\cos\frac1{x^2}$ limitini bul.
== Sorun ne?
$\cos\frac1{x^2}$, $x\to0$ iken $-1$ ile $1$ arasında sonsuz kez salınır; tek başına limiti yoktur. “$0\cdot$ yok $=0$” diye yazamayız, çarpım kuralı iki limitin de var olmasını ister.
== Sınırla
$-1\le\cos\frac1{x^2}\le1$. $x>0$ ile çarp (yön değişmez): $-x\le x\cos\frac1{x^2}\le x$.
== Sıkıştır
$-x\to0$ ve $x\to0$, o halde ortadaki de $0$’a gider. Limit $=0$.
:::

@@ sandvic

:::alternatif
Bir **navigasyon** düşün: “200 m sonra hedefinize ulaşacaksınız.” Hedefte köprü yıkılmış olsa bile yolun nereye gittiği bellidir. Limit yolun gittiği yer, $f(a)$ ise orada gerçekten ne olduğu.

Farklı bir örnek: $\displaystyle\lim_{x\to9}\frac{3-\sqrt x}{x-9}$. $\frac00$ çıkar. Eşlenik yerine paydayı kare farkı gibi görebilirsin: $x-9=(\sqrt x-3)(\sqrt x+3)$. Pay ise $-(\sqrt x-3)$. Sadeleşir: $\frac{-1}{\sqrt x+3}\to-\frac16$. Aynı sonuç, farklı yol. (L2 s.4-5)
:::
%% alistirma
?? num 1
$\displaystyle\lim_{x\to1}\frac{x^2+1}{x^2-4}$ kaçtır?
ans: -2/3
v: limit((x**2+1)/(x**2-4),x,1)
bad: 2/3 :: Payda $1-4=-3$; işareti kaçırdın.
hint: Payda sıfır oluyor mu? Olmuyorsa doğrudan yerine koy.
sol: Payda $1-4=-3\neq0$ ;; $\frac{1+1}{-3}=-\frac23$
src: M24 s.2, Q2(a)
?? num 1
$\displaystyle\lim_{x\to2}\frac{x^2+x-6}{x-2}$ kaçtır?
ans: 5
v: limit((x**2+x-6)/(x-2),x,2)
bad: 0 :: $\frac00$ sıfır demek değildir; çarpanlara ayır.
bad: yok :: $\frac00$ limitin olmadığını göstermez, belirsizdir.
hint: Payı çarpanlarına ayır; içinde $(x-2)$ olmalı.
sol: $x^2+x-6=(x-2)(x+3)$ ;; Sadeleşir: $x+3$ ;; $2+3=5$
src: L1 s.2
?? num 2
$\displaystyle\lim_{x\to0}\frac{\sqrt{x+1}-1}{x}$ kaçtır?
ans: 1/2
v: limit((sqrt(x+1)-1)/x,x,0)
bad: 0 :: Pay sıfıra gidiyor ama payda da. $\frac00$ belirsizdir.
bad: 1 :: Eşleniğin limiti $1+1=2$’dir; paydada 2 kalmalı.
hint: $\sqrt{x+1}+1$ ile çarp ve böl.
sol: $\dfrac{(x+1)-1}{x(\sqrt{x+1}+1)}$ ;; $=\dfrac1{\sqrt{x+1}+1}$ ;; $\to\frac12$
src: M25 s.2, T6
?? num 2
$\displaystyle\lim_{x\to-1}\frac{x^3+1}{x+1}$ kaçtır?
ans: 3
v: limit((x**3+1)/(x+1),x,-1)
bad: 1 :: $x^3+1=(x+1)(x^2-x+1)$; $x=-1$’de $1+1+1$.
hint: Küpler toplamı: $a^3+b^3=(a+b)(a^2-ab+b^2)$.
sol: $\frac{(x+1)(x^2-x+1)}{x+1}=x^2-x+1$ ;; $1+1+1=3$
src: L2 s.6
?? num 2
$x$, 2’ye sağdan yeterince yakınken $2x-1\le f(x)\le x^2-1$ ise $\displaystyle\lim_{x\to2^+}f(x)$ kaçtır?
ans: 3
v: limit(2*x-1,x,2)
bad: yok :: $f$’nin formülünü bilmesek de iki sınır onu tek bir değere zorluyor.
hint: İki dış fonksiyonun $x\to2$ limitlerini ayrı ayrı bul.
sol: $2x-1\to3$ ;; $x^2-1\to3$ ;; Sıkıştırma teoremi: $f(x)\to3$
src: M26 s.1, Q2(b)
?? num 3
$\displaystyle\lim_{x\to0}\frac{(2+x)^3-8}{x}$ kaçtır?
ans: 12
v: limit(((2+x)**3-8)/x,x,0)
bad: 0 :: $\frac00$; payı aç.
bad: 6 :: Açılımda orta terim $3\cdot2^2\cdot x=12x$.
hint: $(2+x)^3=8+12x+6x^2+x^3$.
sol: Pay: $12x+6x^2+x^3$ ;; $x$’e böl: $12+6x+x^2$ ;; $\to12$ (bu aslında $x^3$’ün $x=2$’deki türevidir)
%% kontrol
?? mc 1
$\displaystyle\lim_{x\to2}f(x)=4$ biliniyor. Hangisi **kesinlikle** doğrudur?
- $f(2)=4$ :: Limit, noktadaki değer hakkında bir şey söylemez.
- $f$, $x=2$’de tanımlıdır :: Tanımsız olabilir; $\frac{x^2-4}{x-2}$ gibi.
+ $x$, 2’ye yakınken (2 hariç) $f(x)$, 4’e yakındır
- $f$, $x=2$’de süreklidir :: Süreklilik için ayrıca $f(2)=4$ gerekir.
v: True
hint: Limit noktanın kendisine bakar mı?
sol: Limit yalnızca yakındaki davranışı anlatır. ;; $f(2)$ farklı ya da tanımsız olabilir.
src: L1 s.5
?? num 2
$\displaystyle\lim_{x\to9}\frac{x-9}{\sqrt x-3}$ kaçtır?
ans: 6
v: limit((x-9)/(sqrt(x)-3),x,9)
bad: 1/6 :: Kesir ters: pay $x-9$.
hint: $x-9=(\sqrt x-3)(\sqrt x+3)$
sol: Sadeleşir: $\sqrt x+3$ ;; $3+3=6$
?? num 2
$\displaystyle\lim_{x\to0}x^2\sin\frac1x$ kaçtır?
ans: 0
v: limit(x**2*sin(1/x),x,0)
bad: yok :: $\sin\frac1x$’in limiti yok ama sınırlı; $x^2$ onu sıfıra sıkıştırır.
bad: 1 :: $\frac{\sin u}u\to1$ burada geçerli değil: $\frac1x\to\infty$.
hint: $-1\le\sin\frac1x\le1$; $x^2$ ile çarp.
sol: $-x^2\le x^2\sin\frac1x\le x^2$ ;; İki uç $0$’a gider ;; Limit $0$
