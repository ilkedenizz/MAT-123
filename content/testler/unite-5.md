?? int 1 ilkel-fonksiyonlar
$\displaystyle\int(4x^3-6x+1)\,dx$
ans: x^4-3x^2+x
v: 4*x**3-6*x+1
bad: 12x^2-6 :: Türev aldın.
hint: Terim terim.
sol: $x^4-3x^2+x+C$
?? num 1 alan-ve-sonlu-toplamlar
$f(x)=x^2$, $[0,3]$, $n=3$: sağ uç toplamı?
ans: 14
v: 1+4+9
bad: 5 :: Bu sol uç.
bad: 9 :: Bu gerçek alan.
hint: $x=1,2,3$
sol: $1+4+9=14$
?? num 2 belirli-integral
$\int_0^2f=3$, $\int_0^5f=10$ ise $\int_2^5\big(f(x)+1\big)dx$?
ans: 10
v: 7+3
bad: 7 :: $\int_2^51\,dx=3$’ü ekle.
bad: 8 :: $\int_2^51\,dx=3$, $1$ değil.
hint: Parçala.
sol: $7+3=10$
?? num 2 temel-teorem
$\displaystyle\int_0^{\pi/2}(\sin x+\cos x)\,dx$?
ans: 2
v: integrate(sin(x)+cos(x),(x,0,pi/2))
bad: 0 :: $-\cos0=-1$’i çıkarınca $+1$.
hint: $[-\cos x+\sin x]$
sol: $(0+1)-(-1+0)=2$
?? expr 2 temel-teorem
$\displaystyle\frac d{dx}\int_0^{x^2}e^{t^2}dt$
ans: 2x e^(x^4)
v: 2*x*exp(x**4)
bad: e^(x^4) :: Zincir: $2x$.
bad: 2x e^(x^2) :: $(x^2)^2=x^4$.
hint: $f(x^2)\cdot2x$
sol: $e^{(x^2)^2}\cdot2x$
?? int 2 degisken-degistirme
$\displaystyle\int\frac{3x^2}{x^3+5}\,dx$, $x>0$
ans: ln(x^3+5)
v: 3*x**2/(x**3+5)
hint: Payda türevi payda.
sol: $\ln|x^3+5|+C$
?? num 2 belirli-degisken-degistirme-ve-alan
$y=x^2$ ile $y=4$ arasındaki alan?
ans: 32/3
v: integrate(4-x**2,(x,-2,2))
bad: 16/3 :: Yalnız yarısı.
hint: $\int_{-2}^2(4-x^2)dx$
sol: $16-\frac{16}3=\frac{32}3$
?? num 3 belirli-degisken-degistirme-ve-alan
$\displaystyle\int_0^{\ln2}\frac{e^x}{1+e^x}dx$? (ln ile)
ans: ln(3/2)
v: log(Rational(3,2))
bad: ln(3) :: Alt sınır $\ln2$’yi çıkar.
hint: $u=1+e^x$: $2\to3$
sol: $\ln3-\ln2$
