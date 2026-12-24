---
id: trigonometrik-fonksiyonlar
unit: 1
order: 3
title: Trigonometrik Fonksiyonlar
en: Trigonometric Functions
sec: 1.3
week: 2
summary: Radyan, birim çember, altı trigonometrik fonksiyon, periyot ve sık kullanılan özdeşlikler.
goals: Derece–radyan dönüşümü yapmak; Birim çemberden sinüs ve kosinüs okumak; Periyot ve genlik bulmak; Temel özdeşliklerle değer hesaplamak
hard: Özdeşlikler. $\sin^2x=\frac{1-\cos2x}{2}$ gibi yarım açı formülleri 6. ünitede integral alırken tekrar gelecek.
src: TRIG s.1-36 | açı, radyan, üçgen ve birim çember tanımları, işaretler, periyot, grafikler, özdeşlikler; F3 s.1-7 | çözümlü sorular; SP1 s.6-8 | önerilen alıştırmalar (1.3); GUIDE s.2 | terimler
---
## Neden radyan?

Derece keyfî bir seçimdir: bir turu 360’a bölmüşüz. **Radyan (radian)** ise çemberin kendisinden gelir. Yarıçapı kadar uzunlukta bir yayı gören merkez açı **1 radyandır**. Yani radyan “kaç yarıçap boyu yürüdüm?” demektir.

Çemberin çevresi $2\pi r$ olduğundan tam tur $2\pi$ yarıçap eder:
$$360^\circ=2\pi\ \text{rad},\qquad 180^\circ=\pi\ \text{rad}$$
Dereceyi radyana çevirmek için $\frac{\pi}{180}$ ile, tersine $\frac{180}{\pi}$ ile çarp. Bu tanımdan yay uzunluğu da bedavaya gelir: $s=r\theta$ ($\theta$ radyan). Dilim alanı da $A=\frac12r^2\theta$ olur.

:::not
Bu derste $\sin x$ yazıldığında $x$ **her zaman radyandır**. Türevdeki temiz $(\sin x)'=\cos x$ sonucu yalnızca radyanda doğrudur.
:::

## Üçgenden çembere

Dik üçgende $\sin\theta=\dfrac{\text{karşı}}{\text{hipotenüs}}$, $\cos\theta=\dfrac{\text{komşu}}{\text{hipotenüs}}$. Ama üçgende $\theta$ yalnızca dar açı olabilir. Hipotenüsü 1 yapıp üçgeni yarıçapı 1 olan çembere yerleştirirsek kısıt kalkar:

> $(1,0)$’dan başlayıp çember üzerinde $\theta$ kadar yürü. Bulunduğun nokta $P=(\cos\theta,\ \sin\theta)$ olur.

Kosinüs **yatay**, sinüs **düşey** koordinattır. İşaretler de buradan okunur: II. bölgede $x<0$ olduğundan $\cos$ negatiftir.

@@ birim-cember

Diğer dört fonksiyon bu ikisinden türer:
$$\tan=\frac{\sin}{\cos},\quad \cot=\frac{\cos}{\sin},\quad \sec=\frac1{\cos},\quad \csc=\frac1{\sin}$$

| $\theta$ | $0$ | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ |
|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\frac12$ | $\frac{\sqrt2}2$ | $\frac{\sqrt3}2$ | $1$ |
| $\cos\theta$ | $1$ | $\frac{\sqrt3}2$ | $\frac{\sqrt2}2$ | $\frac12$ | $0$ |

Ezber kolaylığı: sinüs satırı $\frac{\sqrt0}2,\frac{\sqrt1}2,\frac{\sqrt2}2,\frac{\sqrt3}2,\frac{\sqrt4}2$; kosinüs aynısının tersi.

## Periyot ve genlik

Bir tur sonra aynı noktaya döndüğün için $\sin$ ve $\cos$ kendini $2\pi$’de bir tekrarlar (**period**). $\tan$ ve $\cot$ ise $\pi$’de bir. $y=A\sin(\omega x)$ için
$$\text{genlik}=|A|,\qquad T=\frac{2\pi}{|\omega|}$$
$\omega=2$ iki kat hızlı dönmektir, tur yarı sürede biter: $T=\pi$.

## Özdeşlikler nereden geliyor?

$P=(\cos\theta,\sin\theta)$ birim çember üzerinde olduğundan $x^2+y^2=1$ sağlar:
$$\cos^2\theta+\sin^2\theta=1$$
İki tarafı $\cos^2\theta$’ya bölersen $1+\tan^2\theta=\sec^2\theta$; $\sin^2\theta$’ya bölersen $1+\cot^2\theta=\csc^2\theta$. Üç formül değil, tek formül.

Toplam formülleri: $\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta$, $\ \cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta$.

$\beta=\alpha$ koyunca **iki kat açı** formülleri çıkar: $\sin2\theta=2\sin\theta\cos\theta$, $\cos2\theta=\cos^2\theta-\sin^2\theta$. İkincisinde $\cos^2=1-\sin^2$ yazınca $\cos2\theta=1-2\sin^2\theta$; buradan $\sin^2$’yi çekince **yarım açı** formülü:
$$\sin^2\theta=\frac{1-\cos2\theta}2,\qquad \cos^2\theta=\frac{1+\cos2\theta}2$$

:::ornek Referans açıyla değer bulmak :: F3 s.2, 6. soru
$\sin\frac{4\pi}3$, $\cos\frac{4\pi}3$ ve $\tan\frac{4\pi}3$ değerlerini bul.
== Hangi bölge?
$\pi<\frac{4\pi}3<\frac{3\pi}2$ olduğundan III. bölge: $x$ ve $y$ ikisi de negatif.
== Referans açı (reference angle)
Bitim kenarının $x$ ekseniyle yaptığı dar açı: $\frac{4\pi}3-\pi=\frac\pi3$.
== İşaret + tablo
$\sin\frac{4\pi}3=-\frac{\sqrt3}2$, $\ \cos\frac{4\pi}3=-\frac12$, $\ \tan\frac{4\pi}3=\frac{-\sqrt3/2}{-1/2}=\sqrt3$.
:::

:::ornek Trigonometrik denklem :: F3 s.3, 8(c)
$[0,2\pi]$ aralığında $\sin2x=\cos x$ denklemini çöz.
== Aynı açıya getir
$\sin2x=2\sin x\cos x$ yazıp her şeyi bir tarafa topla: $2\sin x\cos x-\cos x=0$.
== $\cos x$’e bölme!
Bölersen $\cos x=0$ çözümlerini kaybedersin. Parantez al: $\cos x\,(2\sin x-1)=0$.
== Çarpanları sıfırla
$\cos x=0\Rightarrow x=\frac\pi2,\frac{3\pi}2$. $\ \sin x=\frac12\Rightarrow x=\frac\pi6,\frac{5\pi}6$.
Çözüm kümesi: $\left\{\frac\pi6,\frac\pi2,\frac{5\pi}6,\frac{3\pi}2\right\}$.
:::

:::uyari
$\sin(\alpha+\beta)\ne\sin\alpha+\sin\beta$. Kontrol: $\sin\frac\pi2=1$, ama $\sin\frac\pi4+\sin\frac\pi4=\sqrt2$. Ayrıca $\sin^{-1}x$ ters fonksiyondur, $\frac1{\sin x}$ değildir.
:::

:::alternatif
**Dönme dolap** düşün. Yarıçapı 1, merkezi yerin 0 seviyesinde. Dolap dönerken senin **yüksekliğin** $\sin\theta$, merkeze göre **yatay konumun** $\cos\theta$. En tepede ($\frac\pi2$) yükseklik 1, yatay konum 0. Bir tur sonra aynı yerdesin: periyot $2\pi$. Dolap iki kat hızlı dönerse ($\sin2x$) tur yarı sürede biter; dolabın yarıçapı 3 olursa ($3\sin x$) yükseklik $-3$ ile $3$ arasında gezer.

$\cos^2+\sin^2=1$ ise yalnızca “kabinden merkeze uzaklık hep 1” demektir.
:::
%% alistirma
?? num 1
$225^\circ$ kaç radyandır? (Örn. `5pi/6` biçiminde yazabilirsin.)
ans: 5pi/4
v: 225*pi/180
bad: 225 :: Bu hâlâ derece; $\frac{\pi}{180}$ ile çarp.
hint: $225\cdot\frac{\pi}{180}$ kesrini sadeleştir; ikisi de 45’e bölünür.
sol: $225\cdot\frac{\pi}{180}=\frac{225\pi}{180}$ ;; 45’e böl: $\frac{5\pi}4$
src: F3 s.1
?? num 1
$\cos\dfrac{2\pi}3$ kaçtır?
ans: -1/2
v: cos(2*pi/3)
bad: 1/2 :: Referans açı doğru, işaret yanlış: II. bölgede kosinüs negatiftir.
bad: sqrt(3)/2 :: Bu $\sin\frac{2\pi}3$ değeri.
hint: Referans açı $\frac\pi3$; II. bölgede yatay koordinatın işareti ne?
sol: II. bölge, referans açı $\pi-\frac{2\pi}3=\frac\pi3$ ;; $\cos\frac\pi3=\frac12$ ;; İşaret negatif: $-\frac12$
src: F3 s.2
?? num 2
$f(x)=\sin(3x-1)$ fonksiyonunun periyodu kaçtır?
ans: 2pi/3
v: 2*pi/3
bad: 6pi :: Çarpmak yerine bölmelisin; 3 kat hız, periyodu kısaltır.
bad: 3 :: Periyot $\frac{2\pi}{3}$; katsayının kendisi değildir.
hint: $-1$ yalnızca kaydırır. $T=\frac{2\pi}{|\omega|}$.
sol: $\omega=3$ ;; $T=\frac{2\pi}3$ ;; Kaydırma periyodu değiştirmez.
src: F3 s.4
?? num 2
$\sin x=\dfrac35$ ve $x\in\left[\dfrac\pi2,\pi\right]$ ise $\cos x$ kaçtır?
ans: -4/5
v: -sqrt(1-Rational(9,25))
bad: 4/5 :: II. bölgede kosinüs negatiftir; karekökün işaretini bölge belirler.
bad: 2/5 :: $\cos x=1-\sin x$ değildir; kareleri toplamı 1’dir.
hint: $\cos^2x=1-\sin^2x$. Sonra işareti bölgeden seç.
sol: $\cos^2x=1-\frac9{25}=\frac{16}{25}$ ;; $\cos x=\pm\frac45$ ;; II. bölge: $-\frac45$
src: F3 s.5
?? mc 2
$\cos75^\circ$ hangisine eşittir?
- $\frac14(\sqrt6+\sqrt2)$ :: Bu $\cos15^\circ$; toplam formülünde ortadaki işaret eksi olmalı.
+ $\frac14(\sqrt6-\sqrt2)$
- $\frac12(\sqrt2+\sqrt3)$ :: Kosinüs toplama üzerine dağılmaz.
- $\frac14(\sqrt2-\sqrt6)$ :: Bu negatif bir sayı; oysa $75^\circ$ I. bölgede.
v: simplify(cos(5*pi/12)-(sqrt(6)-sqrt(2))/4)==0
hint: $75^\circ=45^\circ+30^\circ$.
sol: $\cos(45+30)=\cos45\cos30-\sin45\sin30$ ;; $=\frac{\sqrt2}2\cdot\frac{\sqrt3}2-\frac{\sqrt2}2\cdot\frac12$ ;; $=\frac{\sqrt6-\sqrt2}4$
src: TRIG s.30
?? mc 3
$[0,2\pi]$ aralığında $2\sin^2x=1$ denkleminin kaç çözümü vardır?
- 1 :: $\sin x$ hem pozitif hem negatif olabilir.
- 2 :: $\sin x=-\frac{\sqrt2}2$ çözümlerini de say.
+ 4
- 8 :: $x$’in kendisi soruluyor; bir turda dört nokta var.
v: len([k for k in range(1,16) if simplify(2*sin(k*pi/8)**2-1)==0])==4
hint: Karekök alırken $\pm$ unutma.
sol: $\sin x=\pm\frac{\sqrt2}2$ ;; $\frac\pi4,\frac{3\pi}4$ (artı), $\frac{5\pi}4,\frac{7\pi}4$ (eksi) ;; Dört çözüm
src: F3 s.3
%% kontrol
?? mc 1
$\sec\theta<0$ ve $\sin\theta>0$ ise $\theta$ hangi bölgededir?
- I :: I. bölgede bütün trigonometrik değerler pozitiftir.
+ II
- III :: III. bölgede sinüs negatiftir.
- IV :: IV. bölgede sinüs negatif, sekant pozitiftir.
v: True
hint: $\sec$ ile $\cos$’un işareti aynıdır.
sol: $\sec\theta<0\Rightarrow\cos\theta<0$: II veya III ;; $\sin\theta>0$: I veya II ;; Ortak: II
src: F3 s.4-5
?? num 2
$\sin80^\circ\cos20^\circ-\cos80^\circ\sin20^\circ$ kaçtır?
ans: sqrt(3)/2
v: sin(pi/3)
bad: 1/2 :: $\sin60^\circ=\frac{\sqrt3}2$; $\frac12$ ise $\sin30^\circ$.
hint: Bu bir fark formülünün açılmış halidir.
sol: $\sin(\alpha-\beta)$ kalıbı ;; $\sin(80^\circ-20^\circ)=\sin60^\circ$ ;; $=\frac{\sqrt3}2$
src: TRIG s.31
?? mc 2
$\cos^2x$ aşağıdakilerden hangisine eşittir?
+ $\dfrac{1+\cos2x}2$
- $\dfrac{1-\cos2x}2$ :: Bu $\sin^2x$. $x=0$ dene: sol taraf 1, bu 0.
- $\cos x^2$ :: Kare, kosinüsün sonucuna uygulanır; açıya değil.
- $1+\sin^2x$ :: $\cos^2x=1-\sin^2x$.
v: simplify(cos(x)**2-(1+cos(2*x))/2)==0
hint: $x=0$ koyup hangisinin 1 verdiğine bak.
sol: $\cos2x=2\cos^2x-1$ ;; $\cos^2x=\frac{1+\cos2x}2$
src: TRIG s.32
