(function(){ 'use strict'; const r=String.raw;
SZ.derin('doga',{
altin:{ n:[r`$\varphi$ neden kesirlere en çok direnen sayıdır?`,r`$\varphi^2=\varphi+1$ i $\varphi$ ye böl: $\varphi=1+\frac1\varphi$. Sağdaki $\varphi$ nin yerine yine aynı şeyi yaz, hiç durma:

$$\varphi=1+\dfrac1{1+\dfrac1{1+\dfrac1{1+\cdots}}}$$

Bir sayıya kesirle ne kadar hızlı yaklaşılacağını bu merdivendeki sayılar belirler: büyük sayı, hızlı yaklaşma. $\varphi$’de hepsi $1$, yani mümkün olan **en yavaşı**. Ayçiçeğinin tohumları hizaya girmesin diye tam da böyle bir sayı gerekir.`],
 o:[{s:r`$F_{10}=55$ ve $F_9=34$. Oranları $\varphi$ ye ne kadar yakın?`,c:[r`$\frac{55}{34}\approx1,61765$.`,r`$\varphi\approx1,61803$.`,r`Fark $0,0004$ ten küçük. Oranlar sırayla bir altında, bir üstünde kalır.`]},
 {s:r`Kenarı $1$ olan düzgün beşgenin köşegeni $d$ kaçtır?`,c:[r`İki köşegen kesişince küçük bir ikizkenar üçgen ayrılır; büyük üçgene benzer.`,r`Benzerlikten $\frac d1=\frac1{d-1}$, yani $d^2-d-1=0$.`,r`$d=\frac{1+\sqrt5}2=\varphi$. Beş köşeli yıldızda altın oran her yerdedir.`]}]},
fraktal:{ n:[r`$2$ yi geçen neden bir daha dönmez?`,r`$|z|>2$ ve $|c|\le2$ olsun. Üçgen eşitsizliğiyle:

$$|z^2+c|\ge|z|^2-|c|\ge|z|^2-|z|=|z|\,(|z|-1)$$

$|z|>2$ iken $|z|-1>1$. Demek uzaklık her adımda birden büyük bir sayıyla çarpılıyor, üstelik çarpan da büyüyor: sonsuza kaçar.

Programlar bu yüzden yalnızca “$2$ yi geçti mi?” diye bakar. Geçtiği adım sayısı da renge çevrilir. Gördüğün bütün o renkler, **kaçış süreleridir**.`],
 o:[{s:r`$c=1$ Mandelbrot kümesinde midir?`,c:[r`$0\to1\to2\to5\to26\to\cdots$`,r`Üçüncü adımda $2$ yi geçti.`,r`Kümede değil.`]},
 {s:r`$c=i$ kümede midir?`,c:[r`$0\to i\to i^2+i=-1+i$.`,r`$(-1+i)^2+i=-2i+i=-i$. Sonra $(-i)^2+i=-1+i$.`,r`$-1+i$ ile $-i$ arasında sonsuza kadar gidip gelir, kaçmaz.`,r`Kümede.`]}]},
agac:{ n:['Sonlu alan, sonsuz çevre',r`Koch kar tanesinde her adımda her kenar $4$ parçaya çıkar, her parça üçte bir boydadır. Çevre $\frac43$ ile çarpılır ve **sonsuza** gider.

Alan ise: ilk üçgen $1$ olsun. $n$. adımda $3\cdot4^{n-1}$ üçgen eklenir, her birinin alanı $\frac1{9^n}$:

$$1+\sum_{n=1}^\infty\frac{3\cdot4^{n-1}}{9^n}=1+\frac{\frac13}{1-\frac49}=\frac85$$

Tam $\frac85$. Boyayabilirsin ama çevresine ip saramazsın. Akciğerin de aynı numarayı yapar: küçük bir hacme, onlarca metrekare yüzey sığdırır.`],
 o:[{s:r`Kenarı $1$ olan üçgenden başlayan Koch kar tanesinin çevresi $4$ adım sonra?`,c:[r`Başta $3$. Her adım $\times\frac43$.`,r`$3\cdot\left(\frac43\right)^4=\frac{768}{81}$.`,r`Yaklaşık $9,48$.`]},
 {s:r`Bir şekil $4$ kat büyütülünce kendisinin $8$ kopyasından oluşuyor. Boyutu kaçtır?`,c:[r`$4^D=8$.`,r`$2^{2D}=2^3$.`,r`$D=1,5$. Çizgiden fazla, yüzeyden az.`]}]},
kaos:{ n:['Sabit nokta ne zaman kararlıdır?',r`$x\to f(x)$ in sabit noktası $x^*$ olsun. Yanından başla: $x^*+h$. Bir adım sonra uzaklık yaklaşık $f'(x^*)\cdot h$ olur. Yani

$$|f'(x^*)|<1\Rightarrow\text{çeker},\qquad|f'(x^*)|>1\Rightarrow\text{iter}$$

$rx(1-x)$ te sabit nokta $1-\frac1r$ ve oradaki eğim $2-r$. $r=3$ e gelince eğim $-1$ olur, denge kırılır: nüfus iki değer arasında gidip gelmeye başlar. Sonra $4$, $8$, $16$… ve $r\approx3,57$’de **kaos**.`],
 o:[{s:r`Bir tahminde hata her gün iki katına çıkıyor. $0,001$ lik ölçüm hatası kaç günde $1$ e ulaşır?`,c:[r`$0,001\cdot2^n=1$, $2^n=1000$.`,r`$2^{10}=1024$.`,r`Yaklaşık $10$ gün. Ölçümü $1000$ kat iyileştirsen yalnız $10$ gün daha kazanırsın.`]},
 {s:r`$x_{n+1}=2,5\,x_n(1-x_n)$ sonunda hangi değere oturur? Kararlı mıdır?`,c:[r`$x=2,5x(1-x)$: $1=2,5(1-x)$.`,r`$x=1-\frac1{2,5}=0,6$.`,r`Eğim $2-2,5=-0,5$, mutlak değeri $1$ den küçük: kararlı. Sağa sola salınarak $0,6$ ya yaklaşır.`]}]},
muzik:{ n:['Oktavda neden tam 12 ses var?',r`Kulak $2:1$ (oktav) ve $3:2$ (beşli) oranını sever. Beşlileri üst üste koyarak oktavlara denk gelmek istiyoruz: $\left(\frac32\right)^a=2^b$. Bu imkânsız: sol tarafta $3$ var, sağda yok.

Ama yaklaşabiliriz: $\log_2\frac32\approx0,58496$. Bunu en iyi veren küçük kesirler $\frac35$ ve $\frac7{12}$. Yani oktavı $5$ e bölersen (pentatonik) ya da **$12$** ye bölersen beşli neredeyse tam düşer.

Sıradaki iyi kesirler $\frac{24}{41}$ ve $\frac{31}{53}$. Türk müziğinin kuramında oktav gerçekten $53$ eşit parçaya, **komalara** bölünür.`],
 o:[{s:r`La $440$ Hz. Üç yarım ses yukarıdaki do kaç hertzdir?`,c:[r`Her yarım ses $2^{1/12}$ ile çarpar.`,r`$440\cdot2^{3/12}=440\cdot\sqrt[4]2$.`,r`Yaklaşık $523,25$ Hz.`]},
 {s:r`$60$ cm’lik tel la veriyor. Tam bir beşli yukarıyı duymak için telin kaç santimetresi titreşmeli?`,c:[r`Frekans, boyla ters orantılı.`,r`Frekans $\frac32$ katı olsun: boy $\frac23$ üne insin.`,r`$40$ cm. Pisagorcuların tek telli çalgıyla yaptığı deney budur.`]}]},
salgin:{ n:[r`$1-\frac1{R_0}$ nereden çıkar?`,r`Başta herkes yakalanabilir ve bir hasta ortalama $R_0$ kişiye bulaştırır. Nüfusun $p$ kadarı bağışıksa her temasın yalnız $1-p$ si işe yarar:

$$R=R_0(1-p)$$

Salgın $R<1$ iken söner: $1-p<\frac1{R_0}$, yani $p>1-\frac1{R_0}$. Eşik geçilince **bağışık olmayanlar da** korunur, çünkü hastalık onlara ulaşamadan söner. Bu, yeni doğanların ve aşı olamayanların kalkanıdır. Model gerçeği basitleştirir: herkesin eşit karıştığını varsayar.`],
 o:[{s:r`Vaka sayısı $3$ günde bir ikiye katlanıyor. Bugün $100$ vaka var; hiçbir şey değişmezse $30$ gün sonra?`,c:[r`$\frac{30}3=10$ katlanma.`,r`$100\cdot2^{10}$.`,r`$102.400$. İlk haftalarda “az” görünmesi aldatıcıdır.`]},
 {s:r`$R_0=4$ ve aşı $\%90$ koruyor. Salgının sönmesi için nüfusun yüzde kaçı aşılanmalı?`,c:[r`Gereken bağışıklık: $1-\frac14=\%75$.`,r`Aşılananların $\%90$ ı bağışık olur: $0,90\cdot a=0,75$.`,r`$a\approx\%83,3$.`]}]},
faiz:{ n:['72 kuralının sırrı',r`Yüzde $p$ büyüyen bir şey kaç yılda iki katına çıkar? $\left(1+\frac p{100}\right)^t=2$ yi çöz:

$$t=\frac{\ln2}{\ln\left(1+\frac p{100}\right)}\approx\frac{0,693}{p/100}=\frac{69,3}p$$

Çünkü küçük $x$ te $\ln(1+x)\approx x$. Peki neden $72$? Yaklaşım biraz eksik kalır, gerçek pay $\%8$ civarında tam $72$ ye denk gelir. Üstelik $72$; $2,3,4,6,8,9,12$ ye bölünür, zihinden hesap için biçilmiş kaftandır.`],
 o:[{s:r`$1000$ lira yılda $\%5$ bileşik büyürse $3$ yıl sonra?`,c:[r`$1000\cdot1,05^3$.`,r`$1,05^2=1,1025$ ve $1,05^3=1,157625$.`,r`$1157,63$ lira. Basit artış $1150$ olurdu.`]},
 {s:r`Bir yılda paran $\%10$ arttı, fiyatlar $\%8$ arttı. Alım gücün yüzde kaç arttı?`,c:[r`$\%2$ yaklaşık bir cevaptır, tam değil.`,r`Alım gücü bir orandır: $\frac{1,10}{1,08}\approx1,0185$.`,r`Yaklaşık $\%1,85$.`]}]},
gps:{ n:['Kürelerden doğrulara: karelerden kurtulma hilesi',r`Üç çember denklemi elinde: $(x-a_i)^2+(y-b_i)^2=r_i^2$. Her biri ikinci dereceden, birlikte çözmek zor. Ama hepsinde **aynı** $x^2+y^2$ var. İkisini çıkar:

$$2(a_2-a_1)x+2(b_2-b_1)y=r_1^2-r_2^2+a_2^2-a_1^2+b_2^2-b_1^2$$

Kareler gitti, bir doğru kaldı! Üç çemberden iki doğru, iki doğrudan bir nokta. Telefonun aynı numarayı dört uyduyla, saat hatasını da bilinmeyen sayarak yapar. Fazla uydu varsa hataları dağıtmak için en küçük kareler kullanır.`],
 o:[{s:r`Alıcının saati $1$ mikrosaniye yanlışsa uzaklık ne kadar yanlış çıkar?`,c:[r`$1$ mikrosaniye $=10^{-6}$ s.`,r`$3\cdot10^8\cdot10^{-6}$.`,r`$300$ metre. Dördüncü uydu tam da bu hatayı bulmak için gerekir.`]},
 {s:r`$(0;0)$ a $5$ km, $(6;0)$ a $5$ km uzaktasın. Üçüncü verici $(3;10)$’da ve ona uzaklığın $6$ km. Neredesin?`,c:[r`İlk iki çemberi çıkar: $12x=36$, $x=3$.`,r`$9+y^2=25$: $y=4$ ya da $y=-4$. İki aday.`,r`$(3;4)$ ile $(3;10)$ arası $6$, $(3;-4)$ ile $14$.`,r`$(3;4)$.`]}]}
}); })();
