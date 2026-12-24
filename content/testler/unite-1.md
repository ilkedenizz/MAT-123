?? mc 1 fonksiyon-ve-grafik
$f(x)=\sqrt{\dfrac{x-1}{x+2}}$ fonksiyonunun tanım kümesi?
- $[1,\infty)$ :: $x<-2$’de pay ve payda birlikte negatiftir; oran pozitif.
+ $(-\infty,-2)\cup[1,\infty)$
- $(-2,1]$ :: Burada oran negatif.
- $\mathbb R\setminus\{-2\}$ :: Kökün içi negatif olamaz.
v: solveset((x-1)/(x+2)>=0,x,S.Reals)==Union(Interval.open(-oo,-2),Interval(1,oo))
hint: İşaret tablosu kur: kökler $1$ ve $-2$.
sol: Oran $\ge0$ olmalı ;; $x<-2$: $\frac--=+$; $-2<x<1$: $-$; $x\ge1$: $+$ ;; $x=-2$ paydayı sıfırlar, dahil değil
src: M26 s.1, Q1
?? num 1 birlestirme-ve-oteleme
$f(x)=x^2+1$, $g(x)=2x-3$ ise $(f\circ g)(4)$?
ans: 26
v: (2*4-3)**2+1
bad: 31 :: Sıra ters: önce $g$, sonra $f$.
hint: Önce $g(4)$.
sol: $g(4)=5$ ;; $f(5)=26$
?? mc 2 birlestirme-ve-oteleme
$y=(x+3)^2-5$ grafiği $y=x^2$’den nasıl elde edilir?
- 3 sağa, 5 aşağı :: İçerideki $+3$ ters yöne iter.
+ 3 sola, 5 aşağı
- 3 sola, 5 yukarı :: Dışarıdaki $-5$ aşağı indirir.
- 5 sola, 3 yukarı :: İç yatay, dış düşeydir.
v: True
hint: Tepe noktası nerede?
sol: Tepe $(-3,-5)$
?? num 2 trigonometrik-fonksiyonlar
$\cos\dfrac{5\pi}6$ kaçtır?
ans: -sqrt(3)/2
v: cos(5*pi/6)
bad: sqrt(3)/2 :: 2. bölgede kosinüs negatif.
bad: -1/2 :: Referans açı $\frac\pi6$; $\cos\frac\pi6=\frac{\sqrt3}2$.
hint: Referans açı $\frac\pi6$, 2. bölge.
sol: $-\cos\frac\pi6=-\frac{\sqrt3}2$
?? num 2 trigonometrik-fonksiyonlar
$y=3\sin\left(\frac x2\right)+1$’in periyodu? ($\pi$ kullan.)
ans: 4pi
v: 2*pi/Rational(1,2)
bad: pi :: Periyot $\frac{2\pi}{|B|}$; $B=\frac12$.
hint: $\frac{2\pi}{|B|}$
sol: $\frac{2\pi}{1/2}=4\pi$
?? num 2 ustel-fonksiyonlar
$4^{x}=8^{x-1}$ denkleminin çözümü?
ans: 3
v: 3
bad: 1 :: $8^{x-1}=2^{3x-3}$; 3’ü dağıt.
hint: İki tarafı 2 tabanında yaz.
sol: $2^{2x}=2^{3x-3}$ ;; $x=3$
?? expr 2 ters-fonksiyon-ve-logaritma
$f(x)=2x+3$ ise $f^{-1}(x)$?
ans: (x-3)/2
v: (x-3)/2
bad: 1/(2x+3) :: $f^{-1}$, $\frac1f$ değildir.
bad: x/2-3 :: Önce 3’ü çıkar, sonra **hepsini** 2’ye böl.
hint: $x=2y+3$’ten $y$’yi çek.
sol: $x-3=2y$ ;; $y=\frac{x-3}2$
src: M25 s.2, T3
?? num 3 ters-fonksiyon-ve-logaritma
$\ln x+\ln(x-1)=\ln6$ denkleminin çözümü?
ans: 3
v: 3
bad: -2 :: $\ln(-2)$ tanımsız.
hint: $\ln[x(x-1)]=\ln6$
sol: $x^2-x-6=0$ ;; $x=3$ veya $-2$ ;; tanım gereği $x>1$: $3$
