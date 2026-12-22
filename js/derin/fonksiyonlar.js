(function(){ 'use strict'; const r=String.raw;
SZ.derin('fonksiyonlar',{
makine:{ n:['Kaç farklı makine yapılabilir?',r`$A$’da $3$, $B$’de $4$ eleman olsun. Bir fonksiyon kurmak, $A$ nın her elemanı için bir çıkış **seçmektir**. Birinci için $4$, ikinci için $4$, üçüncü için $4$ yol: $4^3=64$ fonksiyon.

Çıkışlar farklı olsun dersen (birebir) seçenekler azalır: $4\cdot3\cdot2=24$. Fonksiyonların kümesine bu yüzden $B^A$ yazılır; gösterim, sayının kendisidir. Düşey doğru testi de aynı tanımdan gelir: bir girdiye iki çıkış düşerse o çizim fonksiyon değildir.`],
 o:[{s:r`$f(2x-1)=4x+3$ ise $f(5)$ kaçtır?`,c:[r`İçerisi $5$ olsun: $2x-1=5$, $x=3$.`,r`$f(5)=4\cdot3+3$.`,r`$15$. ($f(x)=2x+5$ kuralını bulmana gerek kalmadı.)`]},
 {s:r`Her $x\ne0$ için $f(x)+2f\left(\frac1x\right)=3x$ ise $f(2)$ kaçtır?`,c:[r`$x=2$: $f(2)+2f\left(\frac12\right)=6$. $x=\frac12$: $f\left(\frac12\right)+2f(2)=\frac32$.`,r`İki bilinmeyen, iki denklem. İkincinin $2$ katından birinciyi çıkar: $3f(2)=3-6$.`,r`$f(2)=-1$.`]}]},
dogrusal:{ n:['Eğim neden her yerde aynı?',r`Doğrunun üstünde hangi iki noktayı seçersen seç, aralarındaki yatay ve dikey farkla bir dik üçgen çizilir. Bu üçgenlerin hepsinin açıları aynıdır, yani hepsi **benzer**. Benzer üçgenlerde dikey bölü yatay hep aynı sayıdır: $m$.

$$m=\frac{\Delta y}{\Delta x}=\tan\alpha$$

Eğri bir çizgide bu oran noktadan noktaya değişir. Türev, işte o değişen eğimi yakalamak için icat edildi.`],
 o:[{s:r`$F=1,8\,C+32$. Hangi sıcaklıkta iki termometre aynı sayıyı gösterir?`,c:[r`$F=C$ olsun: $C=1,8C+32$.`,r`$-0,8C=32$.`,r`$C=-40$. Eksi kırkta birim sormaya gerek yok.`]},
 {s:r`Birinci tarife $50$ lira sabit ve GB başına $2$ lira, ikinci tarife $110$ lira sabit ve GB başına $0,5$ lira. Hangisi ne zaman ucuz?`,c:[r`$50+2x=110+0,5x$.`,r`$1,5x=60$, $x=40$.`,r`$40$ GB altında birinci, üstünde ikinci. Kesişim noktası karar noktasıdır.`]}]},
parabol:{ n:['Uydu antenleri neden parabol?',r`Parabol, bir noktaya (**odak**) ve bir doğruya (**doğrultman**) eşit uzaklıktaki noktaların kümesidir. $y=\frac{x^2}{4f}$ için odak $(0;f)$ dir.

Bu tanımın hoş bir sonucu var: eksene paralel gelen her ışın, parabolden yansıyınca odaktan geçer. Çünkü teğet, odağa ve doğrultmana giden yolların tam açıortayıdır. Uzaydan gelen paralel dalgalar tek noktada toplanır; el fenerinde de aynı yol tersine yürünür.`],
 o:[{s:r`Tepe noktası $(2;-3)$ olan ve $(0;5)$ ten geçen parabol?`,c:[r`$y=a(x-2)^2-3$.`,r`$(0;5)$ i yaz: $4a-3=5$, $a=2$.`,r`$y=2(x-2)^2-3=2x^2-8x+5$.`]},
 {s:r`Bilet $100$ lirayken $40$ kişi geliyor. Her $5$ liralık indirim $4$ kişi daha getiriyor. En çok gelir hangi fiyatta?`,c:[r`$n$ indirim yap: gelir $(100-5n)(40+4n)$.`,r`$=4000+200n-20n^2$. Tepe: $n=\frac{200}{40}=5$.`,r`Fiyat $75$ lira, gelir $4500$ lira.`]}]},
donusum:{ n:['Sıra önemli mi?',r`Önce $2$ ile çarp sonra $3$ ekle: $2f(x)+3$. Önce $3$ ekle sonra $2$ ile çarp: $2f(x)+6$. Farklı! Dikey işlemler **yazıldığı sırayla** yapılır.

Yatayda ise sıra terse döner. $f(2x-6)$ için önce $6$ birim sağa git, sonra yatayda yarıya sıkıştır. Şaşırırsan parantezi aç: $f\left(2(x-3)\right)$, önce sıkıştır sonra $3$ birim sağa git. İkisi aynı grafiktir. En güvenlisi tek bir noktayı izlemektir.`],
 o:[{s:r`$(4;6)$ noktası $y=f(x)$ üzerinde. $y=2f(x+1)-3$ üzerinde hangi nokta kesin vardır?`,c:[r`İçeride $4$ olsun: $x+1=4$, $x=3$.`,r`$y=2\cdot6-3=9$.`,r`$(3;9)$.`]},
 {s:r`Aynı nokta $y=f(2x-6)$’da nereye gider? Grafik $x$ eksenini $f$’de $1$ ve $7$’de kesiyorsa burada nerede keser?`,c:[r`$2x-6=4$: $x=5$. Nokta $(5;6)$.`,r`Kökler: $2x-6=1$ ve $2x-6=7$.`,r`$x=3,5$ ve $x=6,5$. Aralık $6$ dan $3$ e indi.`]}]},
bileske:{ n:[r`Tersin grafiği neden $y=x$ e göre aynadır?`,r`$f(a)=b$ ise $f^{-1}(b)=a$. Yani $f$ nin grafiğindeki $(a;b)$ noktası, tersin grafiğinde $(b;a)$ olur. İki koordinatı yer değiştirmek, $y=x$ aynasında yansımaktır.

Ters her zaman var mı? Grafiği yansıtınca bir $x$ e iki $y$ düşerse olmaz. $y=x^2$ böyledir: $2$’de $-2$’de $4$ verir. Çare, tanım aralığını daraltmak: $x\ge0$ dersen tersi $\sqrt x$ olur. $\arcsin$ in $-90^\circ$ ile $90^\circ$ arasına hapsedilmesinin sebebi de budur.`],
 o:[{s:r`$f(x)=2x+1$, $g(x)=x^2$. $(f\circ g)(3)$ ve $(g\circ f)(3)$?`,c:[r`$(f\circ g)(3)=f(9)=19$.`,r`$(g\circ f)(3)=g(7)=49$.`,r`Sıra değişince sonuç değişti.`]},
 {s:r`$f(x)=\frac{2x+1}{x-3}$ ün tersini bul.`,c:[r`$y(x-3)=2x+1$ yaz, $x$ leri topla: $xy-2x=3y+1$.`,r`$x(y-2)=3y+1$, $x=\frac{3y+1}{y-2}$.`,r`$f^{-1}(x)=\frac{3x+1}{x-2}$. Kontrol: $f(4)=9$ ve $f^{-1}(9)=\frac{28}7=4$.`]}]},
ustel:{ n:['İki katına çıkma süresi neden sabittir?',r`$N(t)=N_0e^{kt}$ olsun. $T$ kadar sonra iki kat olması için:

$$N_0e^{k(t+T)}=2N_0e^{kt}\;\Rightarrow\;e^{kT}=2\;\Rightarrow\;T=\frac{\ln2}k$$

$t$ denklemden **düştü**. $100$ den $200$ e çıkmak da, bir milyondan iki milyona çıkmak da aynı süreyi alır. Yarı ömür aynı hesabın eksilisidir. Bir atomun yaşlanmaması, tam olarak bu cümledir.`],
 o:[{s:r`$4^x-5\cdot2^x+4=0$ denklemini çöz.`,c:[r`$4^x=(2^x)^2$. $u=2^x$ de: $u^2-5u+4=0$.`,r`$u=1$ ya da $u=4$.`,r`$2^x=1\Rightarrow x=0$, $2^x=4\Rightarrow x=2$.`]},
 {s:r`Karbon-14 ün yarı ömrü $5730$ yıl. İçinde ilk miktarın $\%10$ u kalan bir kemik kaç yaşında?`,c:[r`$\left(\frac12\right)^{t/5730}=0,1$, yani $2^{t/5730}=10$.`,r`$\frac t{5730}=\log_210=\frac{1}{\log_{10}2}\approx3,32$.`,r`$t\approx19.000$ yıl.`]}]},
logaritma:{ n:['Taban değiştirme formülü nereden gelir?',r`$\log_ab=x$ demek $a^x=b$ demektir. İki tarafın istediğin tabanda logaritmasını al:

$$x\log_ca=\log_cb\;\Rightarrow\;\log_ab=\frac{\log_cb}{\log_ca}$$

Demek bütün logaritmalar birbirinin sabit katıdır; taban, yalnızca **birim** seçimidir. Bilgisayarcı $2$, kimyacı $10$, analizci $e$ kullanır. Hesap makinende tek bir logaritma tuşu olsa da hepsini bulursun.`],
 o:[{s:r`$\log_{10}2\approx0,301$. $2^{100}$ kaç basamaklıdır?`,c:[r`$\log_{10}2^{100}=100\cdot0,301=30,1$.`,r`Yani $2^{100}=10^{30,1}$: $10^{30}$ ile $10^{31}$ arasında.`,r`$31$ basamaklı.`]},
 {s:r`$\log_23\cdot\log_34\cdot\log_45\cdots\log_78$ kaçtır?`,c:[r`Hepsini aynı tabanda kesir yaz: $\frac{\ln3}{\ln2}\cdot\frac{\ln4}{\ln3}\cdots\frac{\ln8}{\ln7}$.`,r`Komşular sadeleşir, $\frac{\ln8}{\ln2}$ kalır.`,r`$\log_28=3$.`]}]},
parcali:{ n:[r`Üçgen eşitsizliği: $|a+b|\le|a|+|b|$`,r`Sayı doğrusunda önce $a$ kadar, sonra $b$ kadar yürü. Aynı yöne gidersen uzaklıklar toplanır; ters yöne gidersen yolun bir kısmını geri alırsın. Sıfırdan uzaklığın hiçbir zaman toplam yolu geçemez.

$|x-a|+|x-b|$ de böyle okunur: $x$ in iki noktaya uzaklıkları toplamı. $x$ ikisinin arasındaysa toplam hep $|a-b|$ dir, dışarı çıkınca artar. Bir otobüs durağını iki ev arasında nereye koyarsan koy, toplam yürüme aynıdır.`],
 o:[{s:r`$|x-1|+|x+2|=5$ denklemini çöz.`,c:[r`$1$ ile $-2$ arası $3$ birim. Arada toplam $3$; $5$ için $1$ er birim dışarı taş.`,r`Sağda: $1+1=2$. Solda: $-2-1=-3$.`,r`$x=2$ ya da $x=-3$.`]},
 {s:r`$\lfloor x\rfloor+\lfloor2x\rfloor=7$ eşitliğini sağlayan sayılar?`,c:[r`$x=n+f$ yaz, $0\le f<1$. $\lfloor2x\rfloor$ ya $2n$ dir ($f<\frac12$) ya $2n+1$.`,r`$3n=7$ olmaz. $3n+1=7$: $n=2$ ve $f\ge\frac12$.`,r`$2,5\le x<3$. Çözüm bir nokta değil, bir aralık.`]}]}
}); })();
