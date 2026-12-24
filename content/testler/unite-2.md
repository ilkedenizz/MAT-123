?? num 1 limit-ve-limit-kurallari
$\displaystyle\lim_{x\to3}\frac{x^2-9}{x-3}$?
ans: 6
v: limit((x**2-9)/(x-3),x,3)
bad: 0 :: $\frac00$; sadeleştir.
bad: yok :: Limit, fonksiyonun $x=3$’te tanımlı olmasını istemez.
hint: Çarpanlara ayır.
sol: $\frac{(x-3)(x+3)}{x-3}$ ;; $\to6$
?? num 2 limit-ve-limit-kurallari
$\displaystyle\lim_{x\to0}\frac{\sqrt{x+4}-2}{x}$?
ans: 1/4
v: limit((sqrt(x+4)-2)/x,x,0)
bad: 0 :: $\frac00$ belirsiz; eşlenik kullan.
hint: Eşlenikle çarp.
sol: $\frac x{x(\sqrt{x+4}+2)}$ ;; $\to\frac14$
?? num 2 tek-tarafli-limitler
$\displaystyle\lim_{x\to2^-}\frac{|x-2|}{x-2}$?
ans: -1
v: limit(-(x-2)/(x-2),x,2)
bad: 1 :: Soldan $x-2<0$, $|x-2|=-(x-2)$.
bad: yok :: İki taraflısı yok; soru yalnız soldan.
hint: $x<2$ iken $|x-2|=?$
sol: $\frac{-(x-2)}{x-2}=-1$
src: M26 s.2, Q3(c)
?? num 2 tek-tarafli-limitler
$\displaystyle\lim_{x\to0}\frac{\sin5x}{2x}$?
ans: 5/2
v: limit(sin(5*x)/(2*x),x,0)
bad: 1/2 :: İçerideki 5 ile dengele.
hint: $\frac{\sin5x}{5x}\cdot\frac52$
sol: $1\cdot\frac52$
?? num 2 sonsuz-iceren-limitler
$\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+6x}-x\right)$?
ans: 3
v: limit(sqrt(x**2+6*x)-x,x,oo)
bad: 0 :: $\infty-\infty$ belirsiz.
bad: 6 :: Payda $2x$’e benzer.
hint: Eşlenik.
sol: $\frac{6x}{\sqrt{x^2+6x}+x}$ ;; $\to\frac62$
?? num 3 sureklilik
$f(x)=\begin{cases}x^2-1,&x<3\\2ax,&x\ge3\end{cases}$ sürekli ise $a$?
ans: 4/3
v: Rational(8,6)
bad: 8 :: $2a\cdot3=8$.
hint: Soldan ve sağdan limit eşit.
sol: $9-1=6a$ ;; $a=\frac43$
src: M24 s.4, Q5
?? mc 2 epsilon-delta
$\lim_{x\to2}(3x-1)=5$ ispatında verilen $\varepsilon$ için uygun $\delta$?
- $\delta=3\varepsilon$ :: $|3x-6|=3|x-2|<9\varepsilon$ olurdu.
+ $\delta=\frac\varepsilon3$
- $\delta=\varepsilon$ :: $3\varepsilon$ kalır.
- $\delta=\varepsilon-3$ :: Negatif olabilir.
v: True
hint: $|(3x-1)-5|=3|x-2|$
sol: $3|x-2|<\varepsilon\iff|x-2|<\frac\varepsilon3$
?? num 3 sonsuz-iceren-limitler
$\displaystyle\lim_{x\to-\infty}\frac{\sin x}{x}$?
ans: 0
v: limit(sin(x)/x,x,-oo)
bad: 1 :: O, $x\to0$ içindir.
bad: yok :: $\sin x$ sınırlı, payda büyüyor: sıkıştırma.
hint: $-1\le\sin x\le1$
sol: $\left|\frac{\sin x}x\right|\le\frac1{|x|}\to0$
src: M25 s.2, T4
