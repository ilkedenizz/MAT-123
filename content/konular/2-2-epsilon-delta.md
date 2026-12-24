---
id: epsilon-delta
unit: 2
order: 2
title: Limitin Kesin Tanımı (ε–δ)
en: The Precise Definition of a Limit
sec: 2.3
week: 3
summary: “Yaklaşmak” kelimesini ölçülebilir hale getirmek. Bir ε tahammülü verildiğinde uygun δ’yı bulmak.
goals: Tanımı kendi cümlenle söylemek; Doğrusal fonksiyonlarda δ’yı ε cinsinden bulmak; Kısa bir ε–δ ispatı yazmak
hard: ε verilir, δ **aranır**. Sırayı ters çevirmek en yaygın kavram hatasıdır.
src: L1 s.1-5 | tanımla ispatlar ve δ bulma; L4 s.8-9 | ε, δ ile süreklilik; GUIDE s.3 | terimler
---
## “Yakın” ne kadar yakın?

$\lim_{x\to2}2x=4$ derken “$x$ 2’ye yaklaşınca $2x$ 4’e yaklaşır” dedik. Peki *yaklaşmak* 0,1 yakınlık mı, 0,0001 mi? Tanım bunu bir **meydan okuma oyununa** çevirir:

1. Rakibin çıktıda bir hata payı seçer: $\varepsilon>0$ (**epsilon**). “Sonucun 4’ten en çok $\varepsilon$ uzakta olsun.”
2. Sen girdide bir mesafe söylersin: $\delta>0$ (**delta**). “$x$, 2’ye $\delta$’dan yakın olduğu sürece söz veriyorum.”

Rakip **ne kadar küçük** $\varepsilon$ seçerse seçsin cevap verebiliyorsan limit doğrudur.

:::formul Tanım
Her $\varepsilon>0$ için öyle bir $\delta>0$ vardır ki
$$0<|x-a|<\delta\ \Rightarrow\ |f(x)-L|<\varepsilon$$
ise $\displaystyle\lim_{x\to a}f(x)=L$ deriz.
:::

Parçaları okuyalım: $|f(x)-L|$ çıktının hedefe uzaklığı, $|x-a|$ girdinin noktaya uzaklığıdır. $0<|x-a|$ ise “$x=a$’ya bakma” demektir; limitin noktadaki değerden bağımsız olması bu küçük parçada saklıdır.

@@ epsilon-delta

## δ’yı nasıl buluruz?

Sonuçtan geriye çalış: $|f(x)-L|<\varepsilon$’u, içinde $|x-a|$ görünecek hale getir.

:::ornek Doğrusal fonksiyon :: L1 s.1, 1. soru
$\lim_{x\to2}2x=4$ olduğunu tanımla göster ve $\varepsilon=0{,}1$ için $\delta$ bul.
== Çıktı mesafesini yaz
$|f(x)-L|=|2x-4|=2|x-2|$. İçinde $|x-2|$ belirdi, hedefimiz buydu.
== $\delta$’yı oku
$2|x-2|<\varepsilon$ olması için $|x-2|<\frac\varepsilon2$ yeterli. Seçim: $\delta=\frac\varepsilon2$.
== İspatı düzgün yönde yaz
$\varepsilon>0$ verilsin, $\delta=\frac\varepsilon2$ alalım. $0<|x-2|<\delta$ ise $|2x-4|=2|x-2|<2\cdot\frac\varepsilon2=\varepsilon$. $\blacksquare$
== Sayıyla
$\varepsilon=0{,}1\Rightarrow\delta=0{,}05$. $\varepsilon=0{,}01\Rightarrow\delta=0{,}005$.
:::

:::neden Neden 2’ye böldük?
$2x$ girdideki sapmayı **iki kat büyütür**. Çıktıda en çok $\varepsilon$ sapma istiyorsan girdide yarısına izin verebilirsin. Genelde $f(x)=mx+n$ için $\delta=\frac\varepsilon{|m|}$: eğim ne kadar dikse o kadar dikkatli olman gerekir.
:::

:::ornek Eğimi negatif doğru :: L1 s.1, 2(b)
$f(x)=10-9x$, $x_0=-6$. Limiti ve en büyük $\delta$’yı bul.
== Limit
$10-9(-6)=64$.
== Mesafe
$|10-9x-64|=|-9x-54|=9|x+6|$. Mutlak değer eksiyi yuttu; $x+6=x-(-6)$ tam istediğimiz biçim.
== $\delta$
$9|x+6|<\varepsilon\Rightarrow\delta=\frac\varepsilon9$.
:::

:::uyari
$\delta$ bir **sayı** veya $\varepsilon$’a bağlı bir ifade olmalı; içinde $x$ olamaz. Ayrıca bulduğun $\delta$ çalışıyorsa ondan küçük her pozitif sayı da çalışır; “en büyük $\delta$” ancak soru isterse önemlidir.
:::

:::alternatif
**Musluk ayarı** gibi düşün. Suyun 38°C olmasını istiyorsun, en çok $\varepsilon=1$°C sapmaya razısın. Kolu ideal konumdan ne kadar oynatabilirsin? Kol çok hassassa (eğim büyük) sadece milimetre; hassas değilse birkaç santim. İzin verilen kol oynaması $\delta$’dır. Misafirin “hayır, en çok 0,1°C!” derse $\delta$’yı küçültürsün. Limitin var olması, misafir ne derse desin bir kol payı bulabilmen demektir.

Sayısal dene: $f(x)=5x-3$, $a=5$, $L=22$, $\varepsilon=0{,}3$. Sapma 5 kat büyüyor, öyleyse $\delta=0{,}3/5=0{,}06$. Kontrol: $x=5{,}05$ için $f=22{,}25$; 22’ye uzaklık $0{,}25<0{,}3$. (L1 s.2)
:::
%% alistirma
?? num 1
$f(x)=2x+3$, $a=1$, $\varepsilon=0{,}4$ için **en büyük** $\delta$ kaçtır?
ans: 0.2
v: Rational(4,10)/2
bad: 0.4 :: $f$ sapmayı 2 kat büyütür; $\varepsilon$’u 2’ye bölmelisin.
bad: 0.8 :: Çarpmak yerine böl: dik fonksiyonda daha dikkatli olunur.
hint: $|2x+3-5|=2|x-1|$
sol: $L=5$, $|f(x)-5|=2|x-1|$ ;; $2|x-1|<0{,}4$ ;; $\delta=0{,}2$
src: L4 s.8
?? mc 1
Tanımda önce hangisi seçilir?
+ $\varepsilon$ (çıktıdaki hata payı), sonra ona uygun $\delta$
- $\delta$ (girdideki pay), sonra ona uygun $\varepsilon$ :: Böyle olsaydı büyük bir $\varepsilon$ seçip her limiti “ispatlayabilirdik”.
- İkisi aynı anda, birbirinden bağımsız :: $\delta$, $\varepsilon$’a bağlıdır.
- Fark etmez :: Sıra tanımın kendisidir: her $\varepsilon$ için bir $\delta$ vardır.
v: True
hint: “Her … için öyle bir … vardır ki” cümlesini hatırla.
sol: Rakip $\varepsilon$’u verir. ;; Sen $\delta$ ile cevap verirsin.
?? expr 2
$\lim_{x\to5}\left(\frac x2-3\right)=-\frac12$ ispatında en büyük $\delta$’yı $\varepsilon$ cinsinden yaz. ($\varepsilon$ için **t** harfini kullan.)
var: t
ans: 2t
v: 2*t
bad: t/2 :: Eğim $\frac12$: $\frac12|x-5|<\varepsilon$ ise iki tarafı 2 ile **çarp**.
hint: $\left|\frac x2-\frac52\right|=\frac12|x-5|$
sol: $\frac12|x-5|<\varepsilon$ ;; $|x-5|<2\varepsilon$ ;; $\delta=2\varepsilon$: yatık fonksiyonda pay geniştir.
src: L1 s.3, 4(d)
?? num 2
$f(x)=9x-5$ için $|x-1|<\delta$ iken $|f(x)-4|<\frac1{10}$ olmasını sağlayan en büyük $\delta$ kaçtır?
ans: 1/90
v: Rational(1,10)/9
bad: 9/10 :: $\varepsilon$’u eğime bölmelisin.
hint: $|9x-9|=9|x-1|$
sol: $9|x-1|<\frac1{10}$ ;; $|x-1|<\frac1{90}$
src: L4 s.9
?? num 3
$f(x)=2x^2+3$ için $|x|<\delta$ iken $|f(x)-f(0)|<\frac12$ olmasını sağlayan en büyük $\delta$ kaçtır?
ans: 1/2
v: sqrt(Rational(1,4))
bad: 1/4 :: $x^2<\frac14$ buldun; karekökünü almayı unuttun.
hint: $|2x^2|<\frac12$ eşitsizliğini $|x|$ için çöz.
sol: $f(0)=3$, $|2x^2|<\frac12$ ;; $x^2<\frac14$ ;; $|x|<\frac12$
src: L4 s.9
%% kontrol
?? mc 2
Tanımdaki $0<|x-a|$ koşulu ne işe yarar?
- $\delta$’nın pozitif olmasını sağlar :: Bunu ayrıca $\delta>0$ söyler.
+ $x=a$ noktasını dışarıda bırakır
- $x>a$ olmasını sağlar :: Mutlak değer iki tarafı da kapsar.
- $f(a)=L$ olmasını sağlar :: Tersine, $f(a)$’yı önemsiz kılar.
v: True
hint: $|x-a|=0$ ne zaman olur?
sol: $|x-a|=0\iff x=a$ ;; Koşul bu noktayı eler; limit $f(a)$’ya bakmaz.
?? num 2
$f(x)=5$ sabit fonksiyonu için $\lim_{x\to2}5=5$ ispatında $\delta=100$ seçilse ispat geçerli olur mu? Geçerliyse 1, değilse 0 yaz.
ans: 1
v: 1
bad: 0 :: $|5-5|=0<\varepsilon$ her $x$ için doğru; her $\delta$ çalışır.
hint: $|f(x)-L|$ kaçtır?
sol: $|5-5|=0<\varepsilon$ her zaman doğru ;; Her $\delta>0$ çalışır.
src: L1 s.2
?? num 2
$f(x)=1-4x$, $a=0$, $\varepsilon=0{,}02$ için en büyük $\delta$ kaçtır?
ans: 0.005
v: Rational(2,100)/4
bad: -0.005 :: $\delta$ bir uzaklıktır, negatif olamaz; $|-4x|=4|x|$.
hint: $|1-4x-1|=4|x|$
sol: $4|x|<0{,}02$ ;; $\delta=0{,}005$
