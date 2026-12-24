---
id: dogrusal-yaklasim
unit: 3
order: 9
title: Doğrusal Yaklaşım ve Diferansiyel
en: Linearization and Differentials
sec: 3.11
week: 7
summary: Teğet doğrusu, yakınlarda eğrinin yerine geçer. $\sqrt{3{,}97}$’yi kafadan hesapla.
goals: $L(x)=f(a)+f'(a)(x-a)$ yazmak; Uygun $a$ seçerek yaklaşık değer bulmak; $dy$ ile $\Delta y$ farkını açıklamak
src: DER s.56-59 | Derivative-7: doğrusal yaklaşım ve diferansiyeller; TH s.11 | önerilen alıştırmalar (kitapta 3.9 numaralı); GUIDE s.4 | terimler
missing: Ders planında bölüm numarası **3.11**, taranan 12. baskı sayfasında **3.9**. İçerik aynı, baskı farklı.
---
## Yakından bakınca her eğri doğrudur

Dünya yuvarlaktır ama bahçen düzdür. Türevlenebilir bir eğri de değme noktasının yakınında teğetinden ayırt edilemez. O halde zor $f(x)$ yerine kolay doğruyu kullanalım:

:::formul Doğrusallaştırma (linearization)
$$L(x)=f(a)+f'(a)(x-a)\approx f(x)\qquad(x\text{, }a\text{’ya yakınken})$$
:::

Bu yeni bir formül değil; teğet denklemi $y-f(a)=f'(a)(x-a)$’nın ta kendisi. Okunuşu: “bildiğim değer + eğim × ne kadar uzaklaştım”.

@@ dogrusal-yaklasim

:::ornek $\sqrt{3{,}97}$ :: DER s.57, 2(b)
== $a$ seç
$3{,}97$’ye yakın ve karekökü kolay: $a=4$.
== Parçalar
$f(4)=2$, $f'(x)=\frac1{2\sqrt x}$, $f'(4)=\frac14$.
== Yaklaş
$L(3{,}97)=2+\frac14(-0{,}03)=1{,}9925$
== Ne kadar iyi?
Gerçek değer $1{,}99249\ldots$; hata yüz binde bir düzeyinde. Karekök yukarıdan bükük (konkav) olduğu için teğet **üstte** kalır, yaklaşım biraz büyüktür.
:::

:::ornek Derece tuzağı :: DER s.58, 5. soru
$\sin32^\circ$’yi yaklaşık bul.
== Radyana çevir
$a=30^\circ=\frac\pi6$, fark $2^\circ=\frac\pi{90}\approx0{,}0349$. Türev formülleri radyanla çalışır!
== $L$
$\sin\frac\pi6+\cos\frac\pi6\cdot\frac\pi{90}=0{,}5+0{,}8660\cdot0{,}0349\approx0{,}5302$
== Karşılaştır
Gerçek $0{,}5299$. Farkı 2 (derece) alsaydın $2{,}23$ bulurdun; sinüs için imkânsız.
:::

## Diferansiyel

$dx$ girdideki küçük değişim olsun. **Diferansiyel (differential)**
$$dy=f'(x)\,dx$$
teğet boyunca yükselmedir. Gerçek değişim ise $\Delta y=f(x+dx)-f(x)$. $dx$ küçükken $dy\approx\Delta y$. Bu gösterim integralde ($u=g(x)$, $du=g'(x)dx$) sürekli karşına çıkacak.

:::uyari
$a$’yı hem **yakın** hem **kolay** seç. $\sqrt{50}$ için $a=49$ harika, $a=1$ felakettir. $L$ yalnız yakında güvenilirdir.
:::

:::alternatif
Şu an 90 km/s ile gidiyorsun ve 200. kilometredesin. 2 dakika ($\frac1{30}$ saat) sonra nerede olursun? “$200+90\cdot\frac1{30}=203$.” Hızının biraz değişebileceğini bilirsin ama kısa sürede fark etmez. Aynen $L(x)=f(a)+f'(a)(x-a)$ hesabını yaptın.

Bir örnek daha: $f(x)=3x^3+6x^2+7x$, $x=1{,}01$. $f(1)=16$, $f'(1)=9+12+7=28$, $L=16+28\cdot0{,}01=16{,}28$. (DER s.57)
:::
%% alistirma
?? expr 1
$f(x)=x^2+1$’in $a=2$’deki doğrusallaştırması $L(x)$?
ans: 4x-3
v: 5+4*(x-2)
bad: 4x+5 :: $4(x-2)$’yi dağıtırken $-8$ kayboldu.
hint: $f(2)=5$, $f'(2)=4$
sol: $5+4(x-2)$ ;; $=4x-3$
src: DER s.56
?? num 2
$\sqrt{9{,}06}$’yı $a=9$ ile doğrusal yaklaşımla hesapla. (3 ondalık)
ans: 3.01
v: 3+Rational(6,100)/6
bad: 3.02 :: $f'(9)=\frac1{2\cdot3}=\frac16$.
bad: 3.06 :: Farkı eğimle çarpmadın.
hint: $3+\frac16\cdot0{,}06$
sol: $f(9)=3$, $f'(9)=\frac16$ ;; $3+0{,}01=3{,}01$
?? num 2
$y=x^3$, $x=2$, $dx=0{,}01$ için $dy$?
ans: 0.12
v: 3*4*Rational(1,100)
bad: 0.0601 :: $3x^2=12$.
bad: 0.120601 :: Bu $\Delta y$; $dy=f'(x)dx$.
hint: $dy=3x^2\,dx$
sol: $3\cdot4\cdot0{,}01=0{,}12$
?? num 2
$e^{0{,}05}$’i $a=0$ ile doğrusal yaklaşımla bul.
ans: 1.05
v: 1+Rational(5,100)
hint: $e^x\approx1+x$
sol: $f(0)=1$, $f'(0)=1$ ;; $1+0{,}05$
?? mc 3
$f(x)=\ln x$ için $a=1$’deki doğrusal yaklaşım gerçek değere göre nasıldır?
- Hep küçüktür :: $\ln$ teğetinin altında kalır.
+ Hep büyük veya eşittir
- $x>1$ için büyük, $x<1$ için küçük :: Eğri teğetin iki yanında da altta.
- Hep eşittir :: Yalnız $x=1$’de.
v: all(float(log(k))<=k-1 for k in (Rational(1,2),1,2,3))
hint: $\ln x$ aşağı konkav; teğeti nerede kalır?
sol: $L(x)=x-1$ ;; $\ln x$ aşağı bükülür, teğet üstte ;; $\ln x\le x-1$
%% kontrol
?? num 2
$\dfrac1{1{,}02}$’yi $a=1$ ile doğrusal yaklaşımla bul.
ans: 0.98
v: 1-Rational(2,100)
bad: 1.02 :: $\left(\frac1x\right)'=-\frac1{x^2}$: eğim eksi.
hint: $f(x)=\frac1x$, $f'(1)=-1$
sol: $1+(-1)(0{,}02)=0{,}98$
?? mc 1
$dy$ neyi ölçer?
- Eğri boyunca gerçek yükselmeyi :: Bu $\Delta y$.
+ Teğet doğrusu boyunca yükselmeyi
- Teğetin eğimini :: Bu $\frac{dy}{dx}$.
- $x$’teki değişimi :: Bu $dx$.
v: True
hint: $dy=f'(x)dx$: eğim × yatay yol.
sol: Eğim × yatay yol = teğet üzerindeki yükselme.
?? expr 2
$f(x)=\sin x$’in $a=0$’daki doğrusallaştırması?
ans: x
v: diff(sin(x),x).subs(x,0)*x
bad: 1+x :: $f(0)=0$.
hint: $f(0)=0$, $f'(0)=1$
sol: $0+1\cdot x=x$; $\frac{\sin x}x\to1$’in başka söylenişi.
