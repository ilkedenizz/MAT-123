/**
 * "Başka bir örnekle dene": aynı fikri yeni sayılarla, adım adım çözülmüş olarak üretir.
 * `chk`, testlerin sonucu bağımsız olarak doğrulaması içindir (tests/uretici.test.ts).
 */
export interface Sample {
  text: string; steps: { t: string; b: string }[]; ans: string;
  /** Tipik yanlış cevaplar ve nedenleri */
  bad?: [string, string][];
  chk: { k: 'turev' | 'ilkel' | 'deger'; f: string } | { k: 'limit'; f: string; a: number } | { k: 'belirli'; f: string; a: number; b: number };
}
type R = () => number;
const I = (r: R, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
const NZ = (r: R, a: number, b: number) => { let v = 0; while (!v) v = I(r, a, b); return v; };
const pick = <T>(r: R, a: T[]) => a[Math.floor(r() * a.length)];
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
/** Sadeleşmiş kesir (TeX) */
const fr = (a: number, b: number) => { const g = gcd(a, b) || 1, s = b < 0 ? -1 : 1, n = (s * a) / g, d = (s * b) / g; return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`; };
/** Katsayı: 1 ve −1 yazılmaz */
const co = (v: number) => (v === 1 ? '' : v === -1 ? '-' : String(v));
const s = (v: number) => (v < 0 ? String(v) : `+${v}`);
const par = (v: number) => (v < 0 ? `(${v})` : String(v));
/** x − c */
const xm = (c: number) => (c === 0 ? 'x' : `x${s(-c)}`);
/** ax²+bx+c */
const poly = (...c: number[]) => {
  const n = c.length - 1;
  const out = c.map((k, i) => { const e = n - i; if (!k) return ''; const v = e === 0 ? '' : e === 1 ? 'x' : `x^${e}`; return `${k < 0 ? '-' : '+'}${Math.abs(k) === 1 && e ? '' : Math.abs(k)}${v}`; }).join('');
  return out.replace(/^\+/, '') || '0';
};

export const GENERATORS: Record<string, (r: R) => Sample> = {
  'birlestirme-ve-oteleme': (r) => {
    const a = NZ(r, -3, 4), b = NZ(r, -5, 5), c = NZ(r, -4, 6), x = I(r, -3, 4), g = a * x + b;
    return { text: `$f(x)=x^2${s(c)}$ ve $g(x)=${poly(a, b)}$ ise $(f\\circ g)(${x})$?`, steps: [{ t: 'İçten başla', b: `$g(${x})=${a}\\cdot${par(x)}${s(b)}=${g}$` }, { t: 'Çıkanı dıştakine ver', b: `$f(${g})=${par(g)}^2${s(c)}=${g * g + c}$` }], ans: String(g * g + c), chk: { k: 'deger', f: `(${a}*(${x})+(${b}))^2+(${c})` } };
  },
  'limit-ve-limit-kurallari': (r) => {
    const a = NZ(r, -5, 5); let p = I(r, -6, 6), q = I(r, -6, 6); if (p === a) p++; if (q === a || q === p) q = p === a - 1 ? a + 1 : a - 1; if (q === p) q += 3;
    return { text: `$\\displaystyle\\lim_{x\\to${a}}\\frac{${poly(1, -(a + p), a * p)}}{${poly(1, -(a + q), a * q)}}$`, steps: [{ t: 'Yerine koy', b: `Pay ve payda 0 oluyor: $\\frac00$. İkisinde de $(${xm(a)})$ çarpanı saklı.` }, { t: 'Çarpanlara ayır', b: `$\\dfrac{(${xm(a)})(${xm(p)})}{(${xm(a)})(${xm(q)})}$` }, { t: 'Sadeleştir ve yerine koy', b: `$\\dfrac{${xm(p)}}{${xm(q)}}\\to\\dfrac{${a - p}}{${a - q}}=${fr(a - p, a - q)}$` }], ans: `(${a - p})/(${a - q})`, chk: { k: 'limit', f: `(${poly(1, -(a + p), a * p)})/(${poly(1, -(a + q), a * q)})`, a } };
  },
  'tek-tarafli-limitler': (r) => {
    const a = I(r, 2, 9), b = I(r, 2, 9);
    return { text: `$\\displaystyle\\lim_{x\\to0}\\frac{\\sin${a}x}{${b}x}$`, steps: [{ t: 'Kalıba benzet', b: `$\\frac{\\sin u}u\\to1$ için paydada $u=${a}x$ gerekir.` }, { t: 'Dengele', b: `$\\dfrac{\\sin${a}x}{${b}x}=\\dfrac{\\sin${a}x}{${a}x}\\cdot\\dfrac{${a}}{${b}}$` }, { t: 'Limit', b: `$1\\cdot${fr(a, b)}=${fr(a, b)}$` }], ans: `${a}/${b}`, chk: { k: 'limit', f: `sin(${a}x)/(${b}x)`, a: 0 } };
  },
  'sonsuz-iceren-limitler': (r) => {
    const a = I(r, 1, 9), b = I(r, 1, 9), c = NZ(r, -9, 9), d = NZ(r, -9, 9), n = pick(r, [1, 2]), low = n === 1;
    const num = low ? poly(a, c) : poly(a, c, 0), den = poly(b, 0, d);
    return { text: `$\\displaystyle\\lim_{x\\to\\infty}\\frac{${num}}{${den}}$`, steps: [{ t: 'Paydadaki en büyük kuvvete böl', b: `Pay ve paydayı $x^2$’ye böl: $\\dfrac{${low ? `\\frac{${a}}x${c < 0 ? '-' : '+'}\\frac{${Math.abs(c)}}{x^2}` : `${a}${c < 0 ? '-' : '+'}\\frac{${Math.abs(c)}}x`}}{${b}${d < 0 ? '-' : '+'}\\frac{${Math.abs(d)}}{x^2}}$` }, { t: 'Küçülen terimleri at', b: `$\\frac{\\text{sayı}}{x}$ biçimindeki her terim 0’a gider: ${low ? `$\\frac0{${b}}=0$. Payda daha hızlı büyüyor.` : `$${fr(a, b)}$. Dereceler eşit, baş katsayıların oranı kaldı.`}` }], ans: low ? '0' : `${a}/${b}`, chk: { k: 'limit', f: `(${num})/(${den})`, a: Infinity } };
  },
  'teget-ve-bir-noktada-turev': (r) => {
    const a = NZ(r, -3, 3), b = I(r, -5, 5), c = I(r, -6, 6), x = I(r, -3, 3), m = 2 * a * x + b, y = a * x * x + b * x + c, k = y - m * x;
    return { text: `$y=${poly(a, b, c)}$ eğrisinin $x=${x}$’deki teğet doğrusu`, steps: [{ t: 'Nokta', b: `$y(${x})=${y}$, yani $(${x},${y})$` }, { t: 'Eğim', b: `$y'=${poly(2 * a, b)}$, $\\ y'(${x})=${m}$` }, { t: 'Nokta-eğim', b: `$y${s(-y)}=${par(m)}(${xm(x)})\\ \\Rightarrow\\ y=${poly(m, k)}$` }], ans: `${m}*x+(${k})`, chk: { k: 'deger', f: `${y}+(${m})*(x-(${x}))` } };
  },
  'turev-kurallari': (r) => {
    const n = I(r, 2, 5), a = NZ(r, -5, 6), [f, d, fs, ds] = pick(r, [['e^x', 'e^x', 'e^x', 'e^x'], ['\\sin x', '\\cos x', 'sin(x)', 'cos(x)'], ['\\ln x', '\\dfrac1x', 'ln(x)', '1/x']]);
    return { text: `$y=${co(a)}x^${n}\\,${f}$ fonksiyonunun türevi`, steps: [{ t: 'Çarpanları adlandır', b: `$u=${co(a)}x^${n}$, $\\ v=${f}$. İkisi de $x$ içeriyor: çarpım kuralı.` }, { t: 'Türevleri al', b: `$u'=${a * n}x${n - 1 > 1 ? `^${n - 1}` : ''}$, $\\ v'=${d}$` }, { t: "u'v + uv'", b: `$y'=${a * n}x${n - 1 > 1 ? `^${n - 1}` : ''}\\,${f}${a < 0 ? '' : '+'}${co(a)}x^${n}\\cdot ${d}$` }], ans: `${a * n}*x^${n - 1}*${fs}+(${a})*x^${n}*(${ds})`, chk: { k: 'turev', f: `(${a})*x^${n}*${fs}` } };
  },
  'zincir-kurali': (r) => {
    const a = NZ(r, -6, 7), b = NZ(r, -5, 5), n = I(r, 2, 6), t = I(r, 0, 2), u = poly(a, 0, b), du = 2 * a;
    const [F, D, fs, ds] = [[`\\left(${u}\\right)^${n}`, `${n}\\left(${u}\\right)${n > 2 ? `^${n - 1}` : ''}`, `(${u})^${n}`, `${n}*(${u})^${n - 1}`], [`\\sin\\left(${u}\\right)`, `\\cos\\left(${u}\\right)`, `sin(${u})`, `cos(${u})`], [`e^{${u}}`, `e^{${u}}`, `e^(${u})`, `e^(${u})`]][t];
    const D0 = [`${n}u${n > 2 ? `^${n - 1}` : ''}`, '\\cos u', 'e^u'][t], F0 = [`u^${n}`, '\\sin u', 'e^u'][t];
    return { text: `$y=${F}$ fonksiyonunun türevi`, steps: [{ t: 'Dışı ve içi ayır', b: `Dış: $${F0}$. İç: $u=${u}$.` }, { t: 'Dışın türevi, içi aynen', b: `$${D0}\\ \\to\\ ${D}$` }, { t: 'İçin türeviyle çarp', b: `$u'=${du}x$, $\\quad y'=${du}x\\cdot ${D}$` }], ans: `${du}*x*${ds}`, chk: { k: 'turev', f: fs } };
  },
  'ustel-ve-logaritmik-turev': (r) => {
    const a = I(r, 1, 5), b = pick(r, [['x', '1', 'x', '1'], ['\\sin x', '\\cos x', 'sin(x)', 'cos(x)'], ['x^2', '2x', 'x^2', '2x']]);
    const e = `${co(a)}${b[0]}`, de = a === 1 ? b[1] : b[1] === '1' ? String(a) : b[1] === '2x' ? `${2 * a}x` : `${a}${b[1]}`;
    return { text: `$y=x^{${e}}$ ($x>0$) fonksiyonunun türevi`, steps: [{ t: 'Neden logaritma?', b: 'Hem taban hem üs değişken; kuvvet kuralı da üstel kural da tek başına yetmez.' }, { t: 'ln al', b: `$\\ln y=${e}\\cdot\\ln x$` }, { t: 'Türet', b: `$\\dfrac{y'}y=${de === '1' ? '' : `${de}\\,`}\\ln x+\\dfrac{${e}}x$` }, { t: 'y ile çarp', b: `$y'=x^{${e}}\\left(${de === '1' ? '' : `${de}\\,`}\\ln x+\\dfrac{${e}}x\\right)$` }], ans: `x^(${a}*${b[2]})*(${a}*${b[3]}*ln(x)+${a}*${b[2]}/x)`, chk: { k: 'turev', f: `x^(${a}*${b[2]})` } };
  },
  'dogrusal-yaklasim': (r) => {
    const k = I(r, 2, 10), a = k * k, d = pick(r, [-3, -2, -1, 1, 2, 3, 4]) * (k > 4 ? 0.1 : 0.01), x = +(a + d).toFixed(2), L = +(k + d / (2 * k)).toFixed(6), c = (v: number) => String(v).replace('.', '{,}');
    return { text: `$\\sqrt{${c(x)}}$ değerini doğrusal yaklaşımla bul.`, steps: [{ t: 'Kolay ve yakın a seç', b: `$a=${a}$, çünkü $\\sqrt{${a}}=${k}$.` }, { t: 'Eğim', b: `$f'(x)=\\frac1{2\\sqrt x}$, $\\ f'(${a})=\\frac1{${2 * k}}$` }, { t: 'L(x)', b: `$${k}+\\frac1{${2 * k}}\\cdot${d < 0 ? `(${c(+d.toFixed(2))})` : c(+d.toFixed(2))}\\approx${c(L)}$` }, { t: 'Ne kadar iyi?', b: `Gerçek değer $${c(+Math.sqrt(x).toFixed(6))}$. Karekök aşağı konkav olduğundan tahmin biraz büyüktür.` }], ans: `${k}+(${+d.toFixed(2)})/${2 * k}`, chk: { k: 'deger', f: `${k}+(${x}-${a})/(2*sqrt(${a}))` } };
  },
  'ekstremum-degerler': (r) => {
    const c = I(r, 1, 3), k = I(r, -5, 5), a = -I(r, 0, c - 1 || 0), b = c + I(r, 1, 3), f = (x: number) => x ** 3 - 3 * c * c * x + k;
    const cand = [a, c, b], v = cand.map(f), hi = Math.max(...v), lo = Math.min(...v);
    return { text: `$f(x)=${poly(1, 0, -3 * c * c, k)}$’in $[${a},${b}]$ aralığındaki mutlak maksimum değeri`, steps: [{ t: 'Kritik noktalar', b: `$f'=3x^2-${3 * c * c}=0\\Rightarrow x=\\pm${c}$. Aralıkta yalnız $x=${c}$ var.` }, { t: 'Adayları hesapla', b: cand.map((x, i) => `$f(${x})=${v[i]}$`).join(', ') }, { t: 'Karşılaştır', b: `Mutlak maksimum $${hi}$, mutlak minimum $${lo}$.` }], ans: String(hi), bad: [[String(lo), 'Bu, mutlak **minimum**. Adayların en büyüğünü seç.'], [String(c), 'Bu, kritik noktanın yeri ($x$). Soru fonksiyonun oradaki değerini istiyor.']], chk: { k: 'deger', f: `(${cand[v.indexOf(hi)]})^3-${3 * c * c}*(${cand[v.indexOf(hi)]})+(${k})` } };
  },
  'monotonluk-ve-birinci-turev-testi': (r) => {
    const p = I(r, -4, 1), q = p + 2 * I(r, 1, 3), b = (-3 * (p + q)) / 2, c = 3 * p * q, y = p ** 3 + b * p * p + c * p;
    return { text: `$f(x)=${poly(1, b, c, 0)}$ nerede artar, yerel maksimum değeri kaçtır?`, steps: [{ t: 'Türet ve çarpanlara ayır', b: `$f'=${poly(3, 2 * b, c)}=3${p ? `(${xm(p)})` : 'x'}${q ? `(${xm(q)})` : 'x'}$` }, { t: 'İşaret tablosu', b: `$x<${p}$: $+$, $\\ ${p}<x<${q}$: $-$, $\\ x>${q}$: $+$` }, { t: 'Oku', b: `Artan: $(-\\infty,${p})$ ve $(${q},\\infty)$. $x=${p}$’de $+\\to-$: yerel maksimum $f(${p})=${y}$.` }], ans: String(y), bad: [[`(${q})^3+(${b})*(${q})^2+(${c})*(${q})`, 'Bu, yerel **minimum** değeri: orada $f\'$ eksiden artıya geçiyor.'], [String(p), 'Bu, tepenin yeri ($x$). Değeri için $f$’de yerine koy.']], chk: { k: 'deger', f: `(${p})^3+(${b})*(${p})^2+(${c})*(${p})` } };
  },
  lhopital: (r) => {
    const a = I(r, 2, 6), b = I(r, 1, 6);
    return { text: `$\\displaystyle\\lim_{x\\to0}\\frac{e^{${a}x}-1-${a}x}{${co(b)}x^2}$`, steps: [{ t: 'Biçim', b: '$\\frac{1-1-0}0=\\frac00$: kural kullanılabilir.' }, { t: 'Bir kez', b: `$\\dfrac{${a}e^{${a}x}-${a}}{${2 * b}x}$, yine $\\frac00$` }, { t: 'Bir kez daha', b: `$\\dfrac{${a * a}e^{${a}x}}{${2 * b}}\\to${fr(a * a, 2 * b)}$` }], ans: `${a * a}/${2 * b}`, bad: [[`${a * a}/${b}`, 'İkinci türevde paydadaki 2 çarpanı kaybolmuş: $(x^2)\'\'=2$.'], [`${a}/${2 * b}`, 'Üstelin türevi iki kez alınır; $a$ çarpanı iki kez gelir: $a^2$.'], ['0', 'Pay 0’a gidiyor diye limit 0 olmaz; payda da 0’a gidiyor. Belirsizliği çöz.']], chk: { k: 'limit', f: `(e^(${a}x)-1-${a}x)/(${b}x^2)`, a: 0 } };
  },
  'ilkel-fonksiyonlar': (r) => {
    const n = I(r, 2, 5), a = NZ(r, -4, 5) * (n + 1), k = I(r, 2, 6), c = NZ(r, -7, 7);
    return { text: `$\\displaystyle\\int\\left(${co(a)}x^${n}${s(c)}+e^{${k}x}\\right)dx$`, steps: [{ t: 'Terim terim ayır', b: 'Toplamın integrali, integrallerin toplamıdır.' }, { t: 'Kuvvet', b: `$${co(a)}\\dfrac{x^{${n + 1}}}{${n + 1}}=${co(a / (n + 1))}x^{${n + 1}}$` }, { t: 'Sabit ve üstel', b: `$${co(c)}x$ ve $\\frac1{${k}}e^{${k}x}$ (türevini alınca $${k}$ çıkar, o yüzden bölüyoruz)` }, { t: 'Birleştir', b: `$${co(a / (n + 1))}x^{${n + 1}}${c < 0 ? '' : '+'}${co(c)}x+\\frac1{${k}}e^{${k}x}+C$` }], ans: `${a / (n + 1)}*x^${n + 1}+(${c})*x+e^(${k}x)/${k}`, bad: [[`${a}*x^${n + 1}+(${c})*x+e^(${k}x)/${k}`, 'Kuvveti artırdın ama yeni kuvvete bölmedin.'], [`${a / (n + 1)}*x^${n + 1}+(${c})*x+${k}*e^(${k}x)`, 'Üstelde $k$ ile çarpmışsın; bu türevdir. İntegralde $k$’ye bölünür.'], [`${a / (n + 1)}*x^${n + 1}+(${c})*x+e^(${k}x)`, 'Üsteldeki iç türevi dengelemedin: $\\frac1k$ çarpanı eksik.']], chk: { k: 'ilkel', f: `(${a})*x^${n}+(${c})+e^(${k}x)` } };
  },
  'temel-teorem': (r) => {
    const n = I(r, 2, 5), f = pick(r, [['\\cos(t^2)', '\\cos', 'cos'], ['e^{t^2}', 'e', 'e']]), low = r() < 0.4, sg = low ? '-' : '';
    const out = f[1] === 'e' ? `e^{x^{${2 * n}}}` : `\\cos\\left(x^{${2 * n}}\\right)`, os = f[2] === 'e' ? `e^(x^${2 * n})` : `cos(x^${2 * n})`;
    return { text: `$\\displaystyle\\frac d{dx}\\int_{${low ? `x^${n}` : '1'}}^{${low ? '1' : `x^${n}`}}${f[0]}\\,dt$`, steps: [...(low ? [{ t: 'x alt sınırda', b: `Yön çevir: $-\\displaystyle\\int_1^{x^${n}}${f[0]}\\,dt$` }] : []), { t: '1. kısım: t yerine sınırı koy', b: `$${sg}${out}$ (çünkü $(x^${n})^2=x^{${2 * n}}$)` }, { t: 'Sınırın türeviyle çarp', b: `$${sg}${n}x${n > 2 ? `^${n - 1}` : ''}\\,${out}$` }], ans: `${sg}${n}*x^${n - 1}*${os}`, bad: [[`${sg}${os}`, 'Sınırın türeviyle çarpmayı unuttun (zincir kuralı).'], [`${low ? '' : '-'}${n}*x^${n - 1}*${os}`, 'İşaret ters. $x$ üst sınırdaysa artı, alt sınırdaysa eksi.']], chk: { k: 'deger', f: `${sg}${f[2] === 'e' ? `e^((x^${n})^2)` : `cos((x^${n})^2)`}*${n}*x^${n - 1}` } };
  },
  'degisken-degistirme': (r) => {
    const a = I(r, 1, 6), n = I(r, 2, 5), t = I(r, 0, 2), c = I(r, 1, 9), u = poly(1, 0, c), k = 2 * a;
    const it = [[`${k}x(${u})^${n}`, `u^${n}`, `\\frac{u^{${n + 1}}}{${n + 1}}`, `${fr(a, n + 1)}(${u})^{${n + 1}}`, `${k}*x*(${u})^${n}`, `${a}*(${u})^${n + 1}/${n + 1}`], [`\\dfrac{${k}x}{${u}}`, '\\frac1u', '\\ln|u|', `${co(a)}\\ln(${u})`, `${k}*x/(${u})`, `${a}*ln(${u})`], [`${k}x\\,e^{${u}}`, 'e^u', 'e^u', `${co(a)}e^{${u}}`, `${k}*x*e^(${u})`, `${a}*e^(${u})`]][t];
    return { text: `$\\displaystyle\\int ${it[0]}\\,dx$`, steps: [{ t: 'u seç', b: `$u=${u}$; türevi $2x$ dışarıda bekliyor (katsayı farkı sorun değil).` }, { t: 'du', b: `$du=2x\\,dx$, o hâlde $${k}x\\,dx=${co(a)}\\,du$` }, { t: 'Çevir ve al', b: `$${co(a)}\\displaystyle\\int ${it[1]}\\,du=${co(a)}${a === 1 ? '' : '\\cdot '}${it[2]}+C$` }, { t: 'x’e dön', b: `$${it[3]}+C$` }], ans: it[5], bad: [[`2*(${it[5]})`, '$x\\,dx=\\frac12du$ dönüşümündeki $\\frac12$ eksik.'], [`${it[4]}`, 'İntegrandı olduğu gibi yazdın; $u$ cinsinden integrali henüz almadın.']], chk: { k: 'ilkel', f: it[4] } };
  },
  'belirli-degisken-degistirme-ve-alan': (r) => {
    const p = I(r, -3, 0), q = p + I(r, 1, 4), m = p + q, k = -p * q, d = q - p;
    return { text: `$y=x^2$ ile $y=${poly(m, k)}$ arasındaki alan`, steps: [{ t: 'Kesişim', b: `$x^2=${poly(m, k)}\\Rightarrow x=${p},\\ ${q}$` }, { t: 'Kim üstte?', b: 'Kesişimlerin arasında doğru, yukarı açılan parabolün üstündedir.' }, { t: 'Üst − alt', b: `$\\displaystyle\\int_{${p}}^{${q}}\\left(${m || k ? poly(-1, m, k) : '-x^2'}\\right)dx$` }, { t: 'Hesapla', b: `$${fr(d ** 3, 6)}$` }], ans: `${d ** 3}/6`, bad: [[`-${d ** 3}/6`, 'Alttan üsttekini çıkardın. Alan negatif olamaz: üst − alt.'], [`${d ** 3}/3`, 'Parabolün katkısını iki kez saydın; ilkelde $\\frac{x^2}2$’deki $\\frac12$’yi kontrol et.']], chk: { k: 'belirli', f: `(${m})*x+(${k})-x^2`, a: p, b: q } };
  },
  'kismi-integrasyon': (r) => {
    const k = I(r, 2, 6), t = I(r, 0, 2);
    if (t === 2) return { text: `$\\displaystyle\\int x^${k}\\ln x\\,dx$`, steps: [{ t: 'Seç', b: `$u=\\ln x$ (türevi sadeleşir), $dv=x^${k}dx$` }, { t: 'du ve v', b: `$du=\\frac{dx}x$, $\\ v=\\frac{x^{${k + 1}}}{${k + 1}}$` }, { t: 'uv − ∫v du', b: `$\\dfrac{x^{${k + 1}}}{${k + 1}}\\ln x-\\displaystyle\\int\\frac{x^${k}}{${k + 1}}dx$` }, { t: 'Bitir', b: `$\\dfrac{x^{${k + 1}}}{${k + 1}}\\ln x-\\dfrac{x^{${k + 1}}}{${(k + 1) ** 2}}+C$` }], ans: `x^${k + 1}*ln(x)/${k + 1}-x^${k + 1}/${(k + 1) ** 2}`, bad: [[`x^${k + 1}*ln(x)/${k + 1}+x^${k + 1}/${(k + 1) ** 2}`, 'Formül $uv-\\int v\\,du$: ikinci terimin işareti eksi.'], [`x^${k + 1}*ln(x)/${k + 1}`, 'Yalnız $uv$’yi yazdın; $-\\int v\\,du$ kısmı kaldı.']], chk: { k: 'ilkel', f: `x^${k}*ln(x)` } };
    const e = t === 0;
    return { text: `$\\displaystyle\\int x\\,${e ? `e^{${k}x}` : `\\cos${k}x`}\\,dx$`, steps: [{ t: 'Seç', b: `$u=x$ (türevi 1), $dv=${e ? `e^{${k}x}` : `\\cos${k}x`}\\,dx$` }, { t: 'du ve v', b: `$du=dx$, $\\ v=\\frac1{${k}}${e ? `e^{${k}x}` : `\\sin${k}x`}$` }, { t: 'uv − ∫v du', b: `$\\dfrac{x}{${k}}${e ? `e^{${k}x}` : `\\sin${k}x`}-\\dfrac1{${k}}\\displaystyle\\int${e ? ` e^{${k}x}` : `\\sin${k}x`}\\,dx$` }, { t: 'Bitir', b: `$\\dfrac{x}{${k}}${e ? `e^{${k}x}-` : `\\sin${k}x+`}\\dfrac1{${k * k}}${e ? `e^{${k}x}` : `\\cos${k}x`}+C$` }], ans: e ? `x*e^(${k}x)/${k}-e^(${k}x)/${k * k}` : `x*sin(${k}x)/${k}+cos(${k}x)/${k * k}`, bad: [[e ? `x*e^(${k}x)/${k}+e^(${k}x)/${k * k}` : `x*sin(${k}x)/${k}-cos(${k}x)/${k * k}`, 'İkinci terimin işaretini kontrol et: $uv-\\int v\\,du$.'], [e ? `x*e^(${k}x)/${k}` : `x*sin(${k}x)/${k}`, 'Yalnız $uv$’yi yazdın; $-\\int v\\,du$ kısmı kaldı.']], chk: { k: 'ilkel', f: e ? `x*e^(${k}x)` : `x*cos(${k}x)` } };
  },
  'trigonometrik-donusum': (r) => {
    const a = I(r, 1, 6);
    return { text: `$\\displaystyle\\int\\frac{dx}{(x^2+${a * a})^{3/2}}$`, steps: [{ t: 'Dönüşüm', b: `Toplam var: $x=${co(a)}\\tan\\theta$, $dx=${co(a)}\\sec^2\\theta\\,d\\theta$, $(x^2+${a * a})^{3/2}=${co(a ** 3)}\\sec^3\\theta$` }, { t: 'Sadeleştir', b: `$${a === 1 ? '' : `\\dfrac1{${a * a}}`}\\displaystyle\\int\\cos\\theta\\,d\\theta=${a === 1 ? '' : `\\dfrac1{${a * a}}`}\\sin\\theta+C$` }, { t: 'Üçgen', b: `Karşı $x$, komşu $${a}$, hipotenüs $\\sqrt{x^2+${a * a}}$: $\\sin\\theta=\\dfrac x{\\sqrt{x^2+${a * a}}}$` }, { t: 'Cevap', b: `$\\dfrac x{${co(a * a)}\\sqrt{x^2+${a * a}}}+C$` }], ans: `x/(${a * a}*sqrt(x^2+${a * a}))`, bad: [[`arctan(x/${a})/${a}`, 'Bu, $\\int\\frac{dx}{x^2+a^2}$’nin sonucu. Burada kuvvet $\\frac32$.'], [`x/sqrt(x^2+${a * a})`, 'Sadeleştirmede kalan $\\frac1{a^2}$ çarpanı eksik.']], chk: { k: 'ilkel', f: `1/((x^2+${a * a})^(3/2))` } };
  },
  'basit-kesirler': (r) => {
    const p = I(r, -4, 3), q = p + I(r, 1, 4), A = NZ(r, -4, 5), Bv = NZ(r, -4, 5), B = A + Bv === 0 ? Bv + 1 || 2 : Bv, m = A + B, n = -A * q - B * p, L = (c: number) => `\\ln|${xm(c)}|`, P = (c: number) => (c ? `(${xm(c)})` : 'x');
    return { text: `$\\displaystyle\\int\\frac{${poly(m, n)}}{${p === 0 ? `x${P(q)}` : q === 0 ? `x${P(p)}` : P(p) + P(q)}}\\,dx$`, steps: [{ t: 'Yaz', b: `$${poly(m, n)}=A${P(q)}+B${P(p)}$` }, { t: `x = ${p} koy`, b: `$${m * p + n}=A\\cdot${par(p - q)}\\Rightarrow A=${A}$` }, { t: `x = ${q} koy`, b: `$${m * q + n}=B\\cdot${q - p}\\Rightarrow B=${B}$` }, { t: 'İntegre et', b: `$${co(A)}${L(p)}${B < 0 ? '' : '+'}${co(B)}${L(q)}+C$` }], ans: `(${A})*ln(abs(x-(${p})))+(${B})*ln(abs(x-(${q})))`, bad: [[`(${B})*ln(abs(x-(${p})))+(${A})*ln(abs(x-(${q})))`, 'Katsayılar yer değiştirmiş: $A$, ilk çarpanın kökünü koyunca bulunur.']], chk: { k: 'ilkel', f: `(${poly(m, n)})/((x-(${p}))*(x-(${q})))` } };
  },
  'has-olmayan-integraller': (r) => {
    const p = I(r, 2, 6), a = I(r, 1, 4), c = I(r, 1, 9), v = (p - 1) * a ** (p - 1);
    return { text: `$\\displaystyle\\int_{${a}}^\\infty\\frac{${c}}{x^${p}}\\,dx$`, steps: [{ t: 'Sonsuzu durdur', b: `$\\displaystyle\\lim_{b\\to\\infty}\\int_{${a}}^b ${co(c)}${c === 1 ? '' : '\\,'}x^{-${p}}dx$` }, { t: 'İlkel', b: `$\\left[-\\dfrac{${c}}{${co(p - 1)}x${p - 1 > 1 ? `^{${p - 1}}` : ''}}\\right]_{${a}}^b$` }, { t: 'Limit', b: `Üst uç 0’a gider; kalan $${fr(c, v)}$. Sonlu: yakınsak ($p=${p}>1$).` }], ans: `${c}/${v}`, bad: [[`${c}/${a ** (p - 1)}`, 'Kuvvet kuralında $p-1$’e bölmeyi unuttun.'], [`-${c}/${v}`, 'Üst uç 0, alt uç eksi işaretli çıkarılır: sonuç artı.'], ['inf', '$p>1$ olduğu için integral yakınsar; üst uçtaki terim 0’a gider.']], chk: { k: 'belirli', f: `${c}*x^${p - 2}`, a: 0, b: 1 / a } };
  },

  'ortalama-deger-teoremi': (r) => {
    if (r() < 0.5) {
      const a = NZ(r, -3, 4), b = NZ(r, -6, 6), p = I(r, -3, 2), q = p + I(r, 1, 5), m = a * (p + q) + b;
      return { text: `$f(x)=${poly(a, b, 0)}$ için $[${p},${q}]$ aralığında Ortalama Değer Teoreminin verdiği $c$ kaçtır?`, steps: [{ t: 'Şartlar', b: 'Polinom her yerde sürekli ve türevlenebilir; teorem uygulanır.' }, { t: 'Kiriş eğimi', b: `$\\dfrac{f(${q})-f(${p})}{${q}-${par(p)}}=\\dfrac{${(a * q + b) * q}-${par((a * p + b) * p)}}{${q - p}}=${m}$` }, { t: 'Türeve eşitle', b: `$${poly(2 * a, b)}=${m}$` }, { t: 'Çöz', b: `$c=${fr(p + q, 2)}$, aralığın içinde.` }], ans: `${p + q}/2`, bad: [[String(m), 'Bu, kirişin eğimi. Bir adım daha: $f\'(c)$’yi buna eşitle.']], chk: { k: 'deger', f: `(((${a})*(${q})^2+(${b})*(${q})-(${a})*(${p})^2-(${b})*(${p}))/(${q}-(${p}))-(${b}))/(2*(${a}))` } };
    }
    const p = I(r, 0, 3), q = p + I(r, 1, 4);
    return { text: `$f(x)=\\sqrt x$ için $[${p * p},${q * q}]$ aralığında Ortalama Değer Teoreminin verdiği $c$ kaçtır?`, steps: [{ t: 'Şartlar', b: `$\\sqrt x$ kapalı aralıkta sürekli, açık aralıkta türevlenebilir${p ? '' : ' ($x=0$ uç noktasında türev istenmez)'}.` }, { t: 'Kiriş eğimi', b: `$\\dfrac{${q}-${p}}{${q * q}-${p * p}}=${fr(1, p + q)}$` }, { t: 'Türeve eşitle', b: `$\\dfrac1{2\\sqrt c}=${fr(1, p + q)}\\Rightarrow\\sqrt c=${fr(p + q, 2)}$` }, { t: 'Kare al', b: `$c=${fr((p + q) ** 2, 4)}$` }], ans: `${(p + q) ** 2}/4`, bad: [[`${p + q}/2`, 'Bu $\\sqrt c$. Kare almayı unuttun.'], [`1/${p + q}`, 'Bu, kirişin eğimi; $f\'(c)$’yi buna eşitle.']], chk: { k: 'deger', f: `((${q * q}-${p * p})/(2*(${q}-${p})))^2` } };
  },
  asimptotlar: (r) => {
    const a = NZ(r, -3, 4), d = NZ(r, -4, 4), b = I(r, -5, 5), R = NZ(r, -6, 6), m = b + a * d, c = R - a * d * d - b * d;
    return { text: `$f(x)=\\dfrac{${poly(a, b, c)}}{${xm(d)}}$ eğrisinin eğik asimptotu $y=\\,?$`, steps: [{ t: 'Dereceleri karşılaştır', b: 'Pay paydadan tam bir derece büyük: eğik asimptot var, polinom bölmesi yap.' }, { t: 'Böl', b: `$f(x)=${poly(a, m)}${R < 0 ? '-' : '+'}\\dfrac{${Math.abs(R)}}{${xm(d)}}$` }, { t: 'Uzaklaş', b: `$x\\to\\pm\\infty$ iken kesir 0’a gider; eğri $y=${poly(a, m)}$ doğrusuna yapışır.` }], ans: `(${a})*x+(${m})`, bad: [[`(${a})*x`, 'Yalnız baş katsayıları oranladın. Bölmenin sabit terimi de asimptota girer.'], [`(${a})*x+(${b})`, 'Bölmede ikinci adımı atladın: payda sabitinin katkısını ekle.']], chk: { k: 'deger', f: `((${a})*x^2+(${b})*x+(${c})-(${R}))/(x-(${d}))` } };
  },
  'konkavlik-ve-egri-cizimi': (r) => {
    if (r() < 0.6) {
      const x0 = NZ(r, -4, 4), b = -3 * x0, c = I(r, -9, 9);
      return { text: `$f(x)=${poly(1, b, c, 0)}$ eğrisinin büküm noktasının $x$ değeri kaçtır?`, steps: [{ t: 'İki kez türet', b: `$f'=${poly(3, 2 * b, c)}$, $\\ f''=${poly(6, 2 * b)}$` }, { t: 'Aday', b: `$f''=0\\Rightarrow x=${x0}$` }, { t: 'İşaret değişiyor mu?', b: `$x<${x0}$’de $f''<0$ (aşağı konkav), $x>${x0}$’de $f''>0$ (yukarı konkav). Evet, büküm noktası.` }], ans: String(x0), bad: [[String(-x0), 'İşarete dikkat: $f\'\'=0$ denklemini yeniden çöz.']], chk: { k: 'deger', f: `-(2*(${b}))/6` } };
    }
    const k = I(r, 1, 6);
    return { text: `$f(x)=x\\,e^{-${co(k)}x}$ eğrisinin büküm noktasının $x$ değeri kaçtır?`, steps: [{ t: 'Birinci türev', b: `$f'=(1-${co(k)}x)\\,e^{-${co(k)}x}$` }, { t: 'İkinci türev', b: `$f''=${k}(${co(k)}x-2)\\,e^{-${co(k)}x}$` }, { t: 'İşaret', b: `Üstel hep pozitif. $f''$, $x=${fr(2, k)}$’de eksiden artıya geçer: büküm noktası.` }], ans: `2/${k}`, bad: [[`1/${k}`, 'Bu, $f\'=0$ noktası (yerel maksimum). Büküm için $f\'\'$’ye bak.']], chk: { k: 'deger', f: `(${k}+${k})/${k * k}` } };
  },
  'alan-ve-sonlu-toplamlar': (r) => {
    if (r() < 0.5) {
      const n = I(r, 5, 20), a = I(r, 2, 6), b = NZ(r, -5, 5), S = (n * (n + 1)) / 2;
      return { text: `$\\displaystyle\\sum_{k=1}^{${n}}(${a}k${s(b)})$ toplamı kaçtır?`, steps: [{ t: 'Parçala', b: `$${a}\\displaystyle\\sum_{k=1}^{${n}}k${b < 0 ? '-' : '+'}\\sum_{k=1}^{${n}}${Math.abs(b)}$` }, { t: 'Hazır toplam', b: `$\\displaystyle\\sum_{k=1}^{${n}}k=\\frac{${n}\\cdot${n + 1}}2=${S}$` }, { t: 'Sabiti n kez say', b: `$${a}\\cdot${S}${b < 0 ? '-' : '+'}${n}\\cdot${Math.abs(b)}=${a * S + n * b}$` }], ans: String(a * S + n * b), bad: [[String(a * S + b), `Sabit terim tek kez değil, $${n}$ kez toplanır.`]], chk: { k: 'deger', f: Array.from({ length: n }, (_, i) => `(${a * (i + 1)}+(${b}))`).join('+') } };
    }
    const b = pick(r, [2, 4, 8]), c = I(r, 0, 5), right = r() < 0.5, h = b / 4, xs = [0, 1, 2, 3].map((i) => (i + (right ? 1 : 0)) * h), tr = (v: number) => String(v).replace('.', '{,}'), f = (x: number) => x * x + c, sum = xs.reduce((t, x) => t + f(x), 0) * h;
    return { text: `$f(x)=x^2${c ? `+${c}` : ''}$, $[0,${b}]$, $n=4$: **${right ? 'sağ' : 'sol'}** uç toplamı kaçtır?`, steps: [{ t: 'En', b: `$\\Delta x=\\dfrac{${b}}4=${tr(h)}$` }, { t: `${right ? 'Sağ' : 'Sol'} uçlar`, b: xs.map((x) => `$${tr(x)}$`).join('; ') }, { t: 'Boylar', b: xs.map((x) => `$${tr(f(x))}$`).join('; ') }, { t: 'Topla ve enle çarp', b: `$${tr(sum)}$. $f$ arttığı için bu, gerçek alandan ${right ? 'büyüktür' : 'küçüktür'}.` }], ans: String(sum), bad: [[String(sum + (right ? -1 : 1) * h * b * b), `Bu, ${right ? 'sol' : 'sağ'} uç toplamı.`], [String(sum / h), 'Boyları topladın ama en ($\\Delta x$) ile çarpmadın.']], chk: { k: 'deger', f: `${h}*(${xs.map((x) => `(${x}^2+${c})`).join('+')})` } };
  },
  'belirli-integral': (r) => {
    if (r() < 0.5) {
      const c = I(r, 1, 5), b = c + I(r, 1, 5), e = b - c;
      return { text: `$\\displaystyle\\int_0^{${b}}|x-${c}|\\,dx$ kaçtır?`, steps: [{ t: 'İşaret nerede değişir?', b: `$x=${c}$. Solunda $${c}-x$, sağında $x-${c}$.` }, { t: 'İki üçgen', b: `$\\frac12\\cdot${c}\\cdot${c}+\\frac12\\cdot${e}\\cdot${e}$` }, { t: 'Topla', b: `$${fr(c * c + e * e, 2)}$` }], ans: `${c * c + e * e}/2`, bad: [[`${e * e - c * c}/2`, 'Mutlak değeri atlayıp işaretli alanı hesapladın. Aralığı ikiye böl.']], chk: { k: 'belirli', f: `abs(x-${c})`, a: 0, b } };
    }
    const a = I(r, 0, 2), c = a + I(r, 1, 3), b = c + I(r, 1, 4), M = I(r, -5, 9), N = I(r, -5, 9), k = I(r, 2, 4), m = NZ(r, -4, 4), D = M - N, v = k * D + m * (b - c);
    return { text: `$\\displaystyle\\int_{${a}}^{${b}}f=${M}$ ve $\\displaystyle\\int_{${a}}^{${c}}f=${N}$ ise $\\displaystyle\\int_{${c}}^{${b}}\\left(${k}f(x)${s(m)}\\right)dx$ kaçtır?`, steps: [{ t: 'Eksik parça', b: `$\\displaystyle\\int_{${c}}^{${b}}f=${M}-${par(N)}=${D}$` }, { t: 'Sabitin integrali', b: `Yüksekliği $${m}$, eni $${b - c}$ olan dikdörtgen: $${m * (b - c)}$` }, { t: 'Birleştir', b: `$${k}\\cdot${par(D)}${s(m * (b - c))}=${v}$` }], ans: String(v), bad: [[String(k * D + m), 'Sabitin integrali kendisi değildir; aralığın eniyle çarpılır.'], [String(k * (M + N) + m * (b - c)), 'Parçaları topladın; istenen aralık bütünden parçayı **çıkararak** bulunur.']], chk: { k: 'deger', f: `${k}*(${M}-(${N}))+(${m})*(${b}-${c})` } };
  },
  'temel-integral-formulleri': (r) => {
    if (r() < 0.5) {
      const a = I(r, 1, 5), h = NZ(r, -4, 4), q = poly(1, 2 * h, h * h + a * a), sh = `x${s(h)}`;
      return { text: `$\\displaystyle\\int\\frac{dx}{${q}}$`, steps: [{ t: 'Tanı', b: 'Payda çarpanlara ayrılmıyor (diskriminant negatif): kareye tamamla.' }, { t: 'Kareye tamamla', b: `$${q}=(${sh})^2+${a * a}$` }, { t: 'Kalıp', b: `$\\displaystyle\\int\\frac{du}{u^2+a^2}=\\frac1a\\arctan\\frac ua+C$, burada $u=${sh}$, $a=${a}$` }, { t: 'Yaz', b: a === 1 ? `$\\arctan(${sh})+C$` : `$\\dfrac1{${a}}\\arctan\\dfrac{${sh}}{${a}}+C$` }], ans: `arctan((x+(${h}))/${a})/${a}`, bad: [[`arctan((x+(${h}))/${a})`, 'Kalıptaki $\\frac1a$ çarpanı eksik.'], [`ln(x^2+(${2 * h})*x+${h * h + a * a})`, 'Payda paydanın türevi yok; $\\ln$ kalıbı burada çalışmaz.']], chk: { k: 'ilkel', f: `1/(x^2+(${2 * h})*x+${h * h + a * a})` } };
    }
    const a = I(r, 2, 6), d = NZ(r, -5, 5), R = NZ(r, -6, 6), b = R - a * d;
    return { text: `$\\displaystyle\\int\\frac{${poly(a, b)}}{${xm(d)}}\\,dx$`, steps: [{ t: 'Tanı', b: 'Payın derecesi paydadan küçük değil: önce böl.' }, { t: 'Böl', b: `$\\dfrac{${poly(a, b)}}{${xm(d)}}=${a}${R < 0 ? '-' : '+'}\\dfrac{${Math.abs(R)}}{${xm(d)}}$` }, { t: 'İntegre et', b: `$${a}x${R < 0 ? '-' : '+'}${co(Math.abs(R))}\\ln|${xm(d)}|+C$` }], ans: `${a}*x+(${R})*ln(abs(x-(${d})))`, bad: [[`(${a}*x^2/2+(${b})*x)/(x-(${d}))`, 'Payı ve paydayı ayrı ayrı integre edemezsin; önce böl.'], [`${a}*x+(${b})*ln(abs(x-(${d})))`, 'Bölmede kalanı yanlış aldın; kalan, payın kökteki değeridir.']], chk: { k: 'ilkel', f: `(${a}*x+(${b}))/(x-(${d}))` } };
  },
  'trigonometrik-integraller': (r) => {
    if (r() < 0.55) {
      const n = I(r, 2, 6), sin = r() < 0.5, A = sin ? '\\sin' : '\\cos', B = sin ? '\\cos' : '\\sin', bs = sin ? 'cos(x)' : 'sin(x)', g = sin ? -1 : 1;
      const T = (p: number) => `\\dfrac{${B}^{${p}}x}{${p}}`;
      return { text: `$\\displaystyle\\int ${A}^3x\\,${B}^{${n}}x\\,dx$`, steps: [{ t: 'Tek kuvvetten birini ayır', b: `$${A}^3x=(1-${B}^2x)\\,${A} x$` }, { t: 'u seç', b: `$u=${B} x$, $\\ du=${sin ? '-' : ''}${A} x\\,dx$` }, { t: 'Polinom', b: `$${sin ? '-' : ''}\\displaystyle\\int(u^{${n}}-u^{${n + 2}})\\,du$` }, { t: 'Bitir', b: sin ? `$${T(n + 3)}-${T(n + 1)}+C$` : `$${T(n + 1)}-${T(n + 3)}+C$` }], ans: `${g}*((${bs})^${n + 1}/${n + 1}-(${bs})^${n + 3}/${n + 3})`, bad: [[`${-g}*((${bs})^${n + 1}/${n + 1}-(${bs})^${n + 3}/${n + 3})`, 'İşaret ters: $du$’nun işaretini kontrol et ($(\\cos x)\'=-\\sin x$).'], [`${g}*(${bs})^${n + 1}/${n + 1}`, '$1-u^2$ çarpanının ikinci terimini integre etmedin.']], chk: { k: 'ilkel', f: sin ? `sin(x)^3*cos(x)^${n}` : `cos(x)^3*sin(x)^${n}` } };
    }
    const k = I(r, 1, 6), sin = r() < 0.5, A = sin ? '\\sin' : '\\cos', kx = `${co(k)}x`, g = sin ? '-' : '+';
    return { text: `$\\displaystyle\\int ${A}^2${k === 1 ? 'x' : `(${kx})`}\\,dx$`, steps: [{ t: 'Kuvvet çift: yarım açı', b: `$${A}^2${k === 1 ? 'x' : `(${kx})`}=\\dfrac{1${g}\\cos ${2 * k}x}2$` }, { t: 'Terim terim', b: `$\\displaystyle\\int\\cos ${2 * k}x\\,dx=\\frac{\\sin ${2 * k}x}{${2 * k}}$` }, { t: 'Birleştir', b: `$\\dfrac x2${g}\\dfrac{\\sin ${2 * k}x}{${4 * k}}+C$` }], ans: `x/2${g}sin(${2 * k}x)/${4 * k}`, bad: [[`x/2${sin ? '+' : '-'}sin(${2 * k}x)/${4 * k}`, 'Yarım açı formülünün işareti ters: $\\sin^2$’de eksi, $\\cos^2$’de artı.'], [`x/2${g}sin(${2 * k}x)/2`, `$\\cos ${2 * k}x$ integre edilirken $${2 * k}$’ye bölünür.`]], chk: { k: 'ilkel', f: `${sin ? 'sin' : 'cos'}(${k}*x)^2` } };
  },
};
