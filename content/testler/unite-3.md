?? num 1 turev-kurallari
$f(x)=x^3-4x+2$ için $f'(2)$?
ans: 8
v: diff(x**3-4*x+2,x).subs(x,2)
bad: 2 :: Bu $f(2)$.
hint: $3x^2-4$
sol: $12-4=8$
?? expr 1 zincir-kurali
$y=\sin(x^2)$ türevi?
ans: 2x cos(x^2)
v: diff(sin(x**2),x)
bad: cos(x^2) :: İçin türevi eksik.
bad: cos(2x) :: İçi türetip yerine koyma; çarp.
hint: Dışı türet, içi olduğu gibi bırak, içle çarp.
sol: $\cos(x^2)\cdot2x$
?? expr 2 trigonometrik-turevler
$y=e^{2x}\sec x$ türevi?
ans: e^(2x)sec(x)(2+tan(x))
v: diff(exp(2*x)*sec(x),x)
bad: 2e^(2x)sec(x)tan(x) :: Çarpım kuralı: iki terim.
hint: Çarpım kuralı.
sol: $2e^{2x}\sec x+e^{2x}\sec x\tan x$
?? num 2 kapali-turev
$x^2+xy+y^2=3$ eğrisinde $(1,1)$ noktasındaki eğim?
ans: -1
v: -Rational(3,3)
bad: 1 :: İşarete dikkat.
hint: $2x+y+xy'+2yy'=0$
sol: $y'=-\frac{2x+y}{x+2y}$ ;; $-\frac33=-1$
?? expr 2 ustel-ve-logaritmik-turev
$y=\ln(\cos x)$ türevi? ($\cos x>0$)
ans: -tan(x)
v: diff(log(cos(x)),x)
bad: 1/cos(x) :: $u'=-\sin x$ ile çarp.
hint: $\frac{u'}u$
sol: $\frac{-\sin x}{\cos x}=-\tan x$
?? expr 3 ustel-ve-logaritmik-turev
$y=x^{2x}$, $x>0$, türevi?
ans: 2x^(2x)(ln(x)+1)
v: diff(x**(2*x),x)
bad: 2x*x^(2x-1) :: Üs değişken; logaritmik türev.
bad: 2ln(x)+2 :: $y$ ile çarp.
hint: $\ln y=2x\ln x$
sol: $\frac{y'}y=2\ln x+2$ ;; $y'=2x^{2x}(\ln x+1)$
src: M26 s.4, Q6(c)
?? expr 2 ters-trigonometrik-turevler
$y=\arctan(3x)$ türevi?
ans: 3/(1+9x^2)
v: diff(atan(3*x),x)
bad: 3/(1+3x^2) :: $(3x)^2=9x^2$.
hint: $\frac{u'}{1+u^2}$
sol: $\frac3{1+9x^2}$
?? expr 2 teget-ve-bir-noktada-turev
$y=\sqrt x$ eğrisinin $x=4$’teki teğeti: $y=\dots$
ans: x/4+1
v: 2+(x-4)/4
bad: x/4+2 :: $2-\frac44=1$.
hint: Eğim $\frac1{2\sqrt4}$, nokta $(4,2)$.
sol: $y-2=\frac14(x-4)$ ;; $y=\frac x4+1$
?? num 2 dogrusal-yaklasim
$\sqrt[3]{8{,}12}$’yi $a=8$ ile doğrusal yaklaşımla bul.
ans: 2.01
v: 2+Rational(12,100)/12
bad: 2.04 :: $f'(8)=\frac1{3\cdot4}=\frac1{12}$.
hint: $f'(x)=\frac1{3x^{2/3}}$
sol: $2+\frac1{12}\cdot0{,}12=2{,}01$
