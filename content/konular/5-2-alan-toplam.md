---
id: alan-ve-sonlu-toplamlar
unit: 5
order: 2
title: Alan ve Sonlu Toplamlar
en: Area and Estimating with Finite Sums, Sigma Notation
sec: 5.1–5.2
week: 11
summary: Eğri altındaki alanı dikdörtgenlerle yakala; $\Sigma$ dilini öğren; limitle kesinliğe ulaş.
goals: Sol, sağ ve orta nokta toplamlarını hesaplamak; $\Sigma$ gösterimini okumak; Riemann toplamını limite taşımak
src: SYL | hafta 11: 5.1, 5.2; GUIDE s.6 | terimler
missing: Bu iki bölüm ders planında var, fakat eldeki dosyalarda **ne anlatımı ne de çözümlü sorusu** bulunuyor. Aşağıdaki anlatım ve alıştırmalar standart analiz bilgisiyle hazırlandı; hocanın ders notuyla karşılaştır.
extra: Konunun tamamı kaynak dışı ek anlatımdır.
---
## Eğri kenarlı bir tarlanın alanı

Dikdörtgenin alanını biliyoruz. Kenarı eğri ise? Eğriyi ince dikdörtgenlere bölelim: her biri biraz hata yapar ama inceldikçe hata erir.

$[a,b]$’yi $n$ eşit parçaya böl:
$$\Delta x=\frac{b-a}n,\qquad x_k=a+k\,\Delta x$$
Her dikdörtgenin eni $\Delta x$, boyu fonksiyonun o parçadaki bir değeri. Boyu nereden seçtiğine göre **sol uç**, **sağ uç** veya **orta nokta** toplamı olur.

@@ riemann {"mode":"sum"}

Aynı hesap yol için de geçerlidir: hız × küçük süre = küçük yol; hepsini topla. Hız-zaman grafiğinin altındaki **alan, yoldur**.

## Σ (sigma) gösterimi

$$\sum_{k=1}^na_k=a_1+a_2+\dots+a_n$$
“$k$’yi 1’den $n$’ye kadar yürüt, her seferinde $a_k$’yi yaz, topla.” $k$ yalnız sayaçtır.

:::formul Üç kullanışlı toplam
$$\sum_{k=1}^nk=\frac{n(n+1)}2,\quad\sum_{k=1}^nk^2=\frac{n(n+1)(2n+1)}6,\quad\sum_{k=1}^nk^3=\left(\frac{n(n+1)}2\right)^2$$
:::

:::neden İlk toplam
$S=1+2+\dots+n$ ve tersten $S=n+\dots+2+1$. Alt alta topla: her sütun $n+1$, $n$ sütun var: $2S=n(n+1)$.
:::

:::ornek Dört dikdörtgen
$f(x)=x^2$, $[0,2]$, $n=4$: sağ uç toplamı.
== En
$\Delta x=\frac{2}{4}=0{,}5$. Sağ uçlar: $0{,}5;\ 1;\ 1{,}5;\ 2$
== Boylar
$0{,}25;\ 1;\ 2{,}25;\ 4$
== Topla
$0{,}5(0{,}25+1+2{,}25+4)=3{,}75$. $f$ arttığından sağ uç **fazla** sayar. Sol uçlarla $1{,}75$. Gerçek alan $\frac83\approx2{,}67$ arada.
:::

:::ornek Limite götür
$[0,1]$’de $f(x)=x^2$ altındaki kesin alan
== Genel sağ uç toplamı
$\Delta x=\frac1n$, $x_k=\frac kn$: $S_n=\displaystyle\sum_{k=1}^n\left(\frac kn\right)^2\frac1n=\frac1{n^3}\sum_{k=1}^nk^2$
== Formül
$S_n=\dfrac{n(n+1)(2n+1)}{6n^3}$
== $n\to\infty$
Dereceler eşit, baş katsayılar: $\dfrac26=\dfrac13$. Kesin alan $\frac13$.
:::

:::uyari
Sol uç toplamında $k=0$’dan $n-1$’e, sağ uçta $k=1$’den $n$’ye gidilir. İkisinde de $n$ dikdörtgen vardır. “Sol uç hep eksik sayar” yalnız **artan** fonksiyonda doğrudur; azalanda tersi olur.
:::

:::alternatif
Arabanın kilometre sayacı bozuk, hız göstergesi çalışıyor. Her dakika hıza bakıp not alıyorsun. Yol ≈ (hız × 1 dakika)’ların toplamı. Her saniye bakarsan daha doğru; her an bakabilseydin tam doğru. İntegral, “her an bakmak” demektir.

$\Sigma$’yı da kısa bir program gibi düşün: `toplam = 0; k = 1..n için toplam += a(k)`. Örnek: $\sum_{k=1}^4(2k-1)=1+3+5+7=16$.
:::
%% alistirma
?? num 1
$\displaystyle\sum_{k=1}^{5}k^2$?
ans: 55
v: sum([k**2 for k in range(1,6)])
bad: 225 :: Önce kareler, sonra toplam.
hint: $1+4+9+16+25$
sol: $=55$; formülle $\frac{5\cdot6\cdot11}6$
?? num 1
$\displaystyle\sum_{k=1}^{100}k$?
ans: 5050
v: 50*101
bad: 5000 :: $\frac{n(n+1)}2$; $n+1=101$.
hint: $\frac{n(n+1)}2$
sol: $50\cdot101=5050$
?? num 2
$f(x)=x^2$, $[0,2]$, $n=2$: **orta nokta** toplamı?
ans: 2.5
v: Rational(1,4)+Rational(9,4)
bad: 5 :: Bu sağ uç toplamı.
bad: 1 :: Bu sol uç toplamı.
hint: Orta noktalar $0{,}5$ ve $1{,}5$; $\Delta x=1$.
sol: $0{,}25+2{,}25=2{,}5$; gerçek $\frac83$’e çok yakın.
?? num 2
$f(x)=6-x$, $[0,4]$, $n=4$: **sol uç** toplamı?
ans: 18
v: 6+5+4+3
bad: 14 :: Bu sağ uç toplamı.
hint: $x=0,1,2,3$
sol: $6+5+4+3=18$. Azalan $f$: sol uç fazla sayar (gerçek 16).
?? num 3
$\displaystyle\lim_{n\to\infty}\sum_{k=1}^n\left(\frac kn\right)\frac1n$?
ans: 1/2
v: limit(n*(n+1)/(2*n**2),n,oo)
bad: 0 :: Terim küçülür ama terim **sayısı** büyür.
hint: $\frac1{n^2}\cdot\frac{n(n+1)}2$
sol: $\frac{n+1}{2n}\to\frac12$ ;; $y=x$ altındaki üçgenin alanı!
%% kontrol
?? num 1
$[1,4]$ aralığı 6 eşit parçaya bölünürse $\Delta x$?
ans: 0.5
v: Rational(3,6)
bad: 4/6 :: $b-a=3$.
hint: $\frac{b-a}n$
sol: $\frac36=0{,}5$
?? mc 2
$f$ **artan** ise sağ uç toplamı gerçek alana göre?
+ Büyüktür
- Küçüktür :: Sağ uç, parçadaki en büyük değer.
- Eşittir :: Yalnız sabit fonksiyonda.
v: True
hint: Araçta dene.
sol: Artan $f$’de sağ uç her parçanın en yükseğidir.
?? num 2
$\displaystyle\sum_{k=1}^{4}(3k-1)$?
ans: 26
v: 2+5+8+11
bad: 29 :: $-1$ dört kez toplanır: $-4$.
hint: $3\sum k-\sum1$
sol: $3\cdot10-4=26$
