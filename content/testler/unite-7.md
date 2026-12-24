?? num 1 optimizasyon
Çevresi 40 m olan dikdörtgenin en büyük alanı kaç m²?
ans: 100
v: 100
bad: 400 :: $x+y=20$.
hint: $x(20-x)$
sol: $x=10$ ;; $100$
src: F25 s.2, T8
?? num 3 optimizasyon
Hacmi 32 olan, tabanı kare, **üstü açık** kutunun en küçük yüzey alanı?
ans: 48
v: 48
bad: 96/2+16 :: Üstü açık: taban bir kez sayılır.
hint: $S=x^2+4x\cdot\frac{32}{x^2}$
sol: $S'=2x-\frac{128}{x^2}=0$, $x=4$ ;; $16+32=48$
?? mc 2 donel-cisim-hacmi
$y=\cos x$, $[0,\frac\pi2]$, $x$-ekseni etrafında dönüyor. Hacim?
- $\pi\int_0^{\pi/2}\cos x\,dx$ :: Yarıçapın karesi.
+ $\pi\int_0^{\pi/2}\cos^2x\,dx$
- $2\pi\int_0^{\pi/2}\cos^2x\,dx$ :: Disk alanı $\pi r^2$.
- $\int_0^{\pi/2}\cos^2x\,dx$ :: $\pi$ eksik.
v: True
hint: $\pi r^2$
sol: $r=\cos x$
src: F25 s.2, T9
?? num 2 donel-cisim-hacmi
$y=x$ ile $y=x^2$ arasındaki bölge $x$-ekseni etrafında dönüyor. Hacim?
ans: 2pi/15
v: pi*integrate(x**2-x**4,(x,0,1))
bad: pi/30 :: $(x-x^2)^2$ değil, $x^2-x^4$.
hint: Pul.
sol: $\pi\left(\frac13-\frac15\right)$
src: F25 s.2, T10
?? mc 2 karsilastirma-testi
$\displaystyle\int_1^\infty\frac{x}{2x^3+1}dx$?
+ $\frac1{2x^2}$ ile karşılaştırınca yakınsak
- $\frac1x$ ile karşılaştırınca ıraksak :: $\frac1x$’ten küçük; bilgi vermez.
- Terim 0’a gittiği için yakınsak :: $\frac1x$ de 0’a gider ama ıraksaktır.
v: limit(x/(2*x**3+1)*2*x**2,x,oo)==1
hint: Baş terimler.
sol: $\frac x{2x^3+1}<\frac1{2x^2}$, $p=2$
src: F25 s.1, Q1(a)
?? mc 3 karsilastirma-testi
Hangisi ıraksaktır?
- $\int_1^\infty\frac{dx}{x^2+x}$ :: $\frac1{x^2}$ gibi.
- $\int_1^\infty\frac{\cos^2x}{x^2}dx$ :: $\le\frac1{x^2}$.
+ $\int_1^\infty\frac{x}{x^2+1}dx$
- $\int_1^\infty e^{-3x}dx$ :: $=\frac{e^{-3}}3$.
v: integrate(x/(x**2+1),(x,1,oo))==oo
hint: Baş terimlerin oranını yaz.
sol: $\frac x{x^2+1}\approx\frac1x$ ;; $\frac12\ln(x^2+1)\to\infty$
