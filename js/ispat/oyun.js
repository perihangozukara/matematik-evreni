/* İspat oyunu verisi: adımların bağlılığı, gizlenmiş hatalar, sahte ispatlar */
(function(){ 'use strict'; const r=String.raw;

/* ---------- hangi adım hangisine dayanır? ----------
   Yazılmayan adım bir öncekine dayanır. "4:23": 4. adım, 2. ve 3. adıma dayanır. "2:0": hiçbirine dayanmaz. */
SZ.ispatSira={
'sayilar/basamak':'4:0','sayilar/toplama':'2:0 3:1 4:2 5:34','sayilar/carpma':'2:0 5:14','sayilar/bolme':'3:0 5:4','sayilar/negatif':'4:0 6:15','sayilar/kesir':'4:1','sayilar/asal2':'2:0','sayilar/ebob':'3:1 5:24 6:2','sayilar/us':'2:0 3:12','sayilar/kok':'2:0 3:12 4:1',
'cebir/degisken':'2:0 3:12','cebir/denklem':'3:0 4:23','cebir/ozdeslik':'5:0','cebir/carpan':'3:0','cebir/ikinci':'4:2 6:4','cebir/esitsizlik':'3:1 4:23','cebir/sistem':'4:0 5:34','cebir/polinom':'2:0 3:12',
'geometri/aci':'2:0 3:12','geometri/ucgen':'3:1 4:23','geometri/benzerlik':'3:0 4:23','geometri/alan':'3:1 4:23','geometri/alan2':'4:0 5:0 6:345','geometri/analitik':'5:3','geometri/donusum':'4:0 5:0',
'fonksiyonlar/makine':'3:0','fonksiyonlar/parabol':'4:2','fonksiyonlar/bileske':'3:1 4:0','fonksiyonlar/ustel':'3:1 5:24','fonksiyonlar/logaritma':'4:1 5:3','fonksiyonlar/parcali':'3:1 4:23',
'trigonometri/oran':'3:0','trigonometri/cember':'5:1','trigonometri/radyan':'3:1','trigonometri/dalga':'2:0 4:13','trigonometri/ozdeslik':'2:0 3:12','trigonometri/toplam':'2:0 3:12 4:0 5:34','trigonometri/teorem':'3:1 4:23','trigonometri/fourier':'3:0 4:2',
'olasilik/permutasyon':'3:0','olasilik/kombinasyon':'4:0','olasilik/olasilik':'2:0 3:0 4:123 5:0','olasilik/kosullu':'5:0','olasilik/monty':'2:0 3:0 4:123','olasilik/istatistik':'2:0 3:1 4:1 5:234','olasilik/montecarlo':'2:0 3:0 4:123',
'dusunme/onerme':'3:1 4:23','dusunme/kume':'3:1 4:1 5:234','dusunme/tumevarim':'2:0 4:0 5:134','dusunme/guvercin':'2:0 3:12','dusunme/sonsuz':'3:1 4:23','dusunme/cantor':'4:2 5:34','dusunme/polya':'3:1 5:24',
'analiz/kurallar':'3:1 5:24','analiz/teknik':'4:1','analiz/donel':'3:0','analiz/taylor':'2:0 3:12 4:12 5:34','analiz/seri2':'2:0 5:14','analiz/diferansiyel':'2:0','analiz/coklu':'3:1 4:0 5:234',
'lineer/matris':'4:1 5:0','lineer/ozdeger':'3:1 4:0','lineer/karmasik':'2:0 4:13','lineer/uzay':'3:0',
'bilgisayar/kapi':'4:0 5:34','bilgisayar/graf':'2:0 4:13','bilgisayar/rsa':'3:0 4:23','bilgisayar/goruntu':'4:0','bilgisayar/yasam':'2:0 4:13',
'doga/fraktal':'4:2 5:34','doga/agac':'4:2 5:1','doga/kaos':'2:0 3:12','doga/salgin':'3:0','doga/faiz':'3:0 4:23',
'burclar/cember':'2:0 4:2 5:2 6:1345','burclar/dizilim':'4:0 5:34','burclar/acilar':'3:0 4:23','burclar/acilar2':'2:0 3:12','burclar/hayvan':'4:3 5:0 6:45','burclar/gunes':'3:0 4:23','burclar/geri':'2:0 4:13','burclar/kavusum':'5:0 6:45','burclar/yukselen':'2:0 3:12','burclar/devinim':'2:0 3:12','burclar/sinama':'4:0',
'tarih/ishango':'2:0 3:12','tarih/sumer':'4:0','tarih/ahmes':'4:2','tarih/thales':'3:1 4:23','tarih/elemanlar':'2:0 3:12','tarih/arsimet':'2:0 3:1 4:1 5:234','tarih/dokuzbolum':'2:0 3:12','tarih/brahmagupta':'4:2','tarih/kindi':'2:0 3:12','tarih/biruni':'3:1 4:23','tarih/fibonacci':'3:1 4:23','tarih/kasi':'3:0 4:23','tarih/pascal':'3:1 4:23','tarih/ada':'2:0 3:12','tarih/cantor':'4:2 5:34','tarih/noether':'2:0 3:12','tarih/turing':'4:2 5:34','tarih/shannon':'2:0 3:12','tarih/mirzakhani':'4:2','tarih/makineler':'2:0 3:0 4:123',
'hipotez/riemann':'4:0','hipotez/ikiz':'3:0','hipotez/collatz':'3:1 4:23','hipotez/pnp':'2:0','hipotez/navier':'3:1 4:23','hipotez/kare':'3:1 4:23','hipotez/mukemmel':'2:0','hipotez/pi':'4:1 5:34','hipotez/gama':'3:0 4:23','hipotez/epi':'2:0 3:12','hipotez/mutluson':'3:1','hipotez/ramsey':'4:0','hipotez/kutu':'3:0','hipotez/straus':'3:0 4:13','hipotez/abc':'2:0 3:12','hipotez/fermatsayi':'3:0 4:23','hipotez/kuvvet':'2:0 3:12','hipotez/uretec':'2:0','hipotez/cember':'4:0 5:34','hipotez/kepler':'2:0 3:12','hipotez/catalan':'3:0','hipotez/sureklilik':'3:0 4:23','hipotez/paralel':'2:0 4:0 5:134'
};
/* her adımın doğrudan dayandığı adımlar (0'dan başlayan sıra) */
SZ.siraOn=p=>{ const o={}; (SZ.ispatSira[p.yol]||'').split(' ').filter(Boolean).forEach(x=>{ const [k,l]=x.split(':'); o[k]=l==='0'?[]:[...l].map(d=>+d-1); }); return p.a.map((_,i)=>o[i+1]||(i?[i-1]:[])); };

/* ---------- hata türleri: ad ve korunma yolu ---------- */
SZ.hataTur={
sifir:['Sıfıra bölme','Bir şeye bölmeden önce sor: sıfır olabilir mi?'],
kok:['Karekökte işaret kaybı',r`$\sqrt{x^2}=|x|$. Karekök alırken iki işareti de düşün.`],
isaret:['İşaret hatası','Eksi, parantezin içindeki her şeyi etkiler. Küçük bir sayıyla dene.'],
yon:['Eşitsizlik hatası',r`Eksiyle çarpınca yön döner; atılan parça sınırı kaydırır; $<$ ile $\le$ aynı şey değildir.`],
ters:['Cümleyi tersinden okuma','“A ise B” doğruyken “B ise A” yanlış olabilir.'],
degil:['Yanlış değilleme','“Hepsi”nin değili “en az biri değil”dir; “hiçbiri” değil.'],
ornek:['Örnekten genelleme','Bin örnek bir kuralı kanıtlamaz; tek bir karşı örnek onu yıkar.'],
hal:['Unutulan hâl','Bütün olasılıkları yazdın mı? İlk domino, uç durumlar, kalan seçenekler…'],
kosul:['Kuralı sınırının dışında kullanma','Her kuralın bir “eğer”i vardır. Kullanmadan önce onu denetle.'],
limit:['Limite yanlış geçiş','Her adımda doğru olan, sonsuzda doğru kalmayabilir.'],
varlik:['Var olduğunu varsayma','“En küçüğü”, “toplamı” demeden önce: gerçekten var mı?'],
resim:['Şekle kanma','Şekil yol gösterir ama kanıt değildir. “Görünüyor” yetmez.'],
sayma:['İki kez sayma','Her şey tam bir kez mi sayıldı? Küçük bir örnekte say.'],
butun:['Yanlış bütün','Yüzde neyin yüzdesi, ortalama neyin ortalaması?'],
oran:['Her şeyi doğru orantılı sanma','Kenar iki katına çıkınca alan dört katına çıkar. Katlanan şey düz gitmez.'],
sans:['Olasılık yanılgısı','İki sonuç olması, ikisinin eşit olası olduğu anlamına gelmez. Paranın belleği yoktur.'],
tanim:['Tanımı karıştırma','Sözcüğün matematikteki anlamına dön: “asal” mı, “aralarında asal” mı?'],
iddia:['Gerekçesiz iddia','Her cümlenin yanına “neden?” yaz. Yanıt yoksa ispat da yoktur.'],
hesap:['Hesap hatası','Küçük sayılar koy, iki yanı karşılaştır.']};

/* ---------- gerçek ispatların içine gizlenen hatalar ----------
   p: ispat, k: bozuk adım, y: yanlış metin, n: yanlış neden, d: açıklama, z: 1 kolay, 2 orta, 3 zor
   a: adımlar değişiyorsa tam liste (sayı = özgün adım), c: doğrusu özgün k. adım değilse */
const B=[
{id:'zam',p:'sayilar/yuzde',k:2,z:1,t:'butun',y:r`%$x$ indirimle başa dönülsün:

$$A\left(1+\frac p{100}\right)-A\cdot\frac x{100}=A$$`,n:r`İndirim, fiyatın %$x$ kadarını geri almaktır.`,d:r`İndirim **zamlı** fiyata uygulanır, eskisine değil. Buradaki denklem $x=p$ verirdi: %$50$ zammı %$50$ indirim geri alır gibi. Oysa $100$ lira önce $150$, sonra $75$ lira olur.`},
{id:'enkucuk',p:'sayilar/bolme',k:1,z:2,t:'varlik',y:r`$a,\;a-b,\;a-2b,\;\ldots$ dizisinin en küçük terimine $r$ de: $r=a-bq$.`,n:'Her sayı topluluğunun en küçük bir elemanı vardır.',d:r`Dizi sıfırın altına iner ve sonsuza kadar küçülür; en küçük terimi **yoktur**. Yalnız $0$’dan küçük olmayan terimlere bakmak gerekir. “En küçüğü vardır” ancak o zaman doğru olur.`},
{id:'aralarinda',p:'sayilar/ebob',k:1,z:2,t:'tanim',y:r`$a=dm$, $b=dn$ yaz. $m$ ile $n$ asaldır.`,n:r`Ortak bir $k>1$ kalsaydı $dk$ daha büyük bir ortak bölen olurdu.`,d:r`“Asal” ile “aralarında asal” aynı şey değildir. $a=8$, $b=18$ için $d=2$, $m=4$, $n=9$: ikisi de asal değil, ama ortak çarpanları yok. İspat yalnız bunu kullanır.`},
{id:'sifirus',p:'sayilar/us',k:4,z:1,t:'tanim',y:r`$a^0$, $a$ yı hiç kullanmamak demektir. Demek $a^0=0$.`,n:'Ortada çarpılacak bir şey yok.',d:r`Kural bozulurdu: $a^m\cdot a^0=a^m\cdot0=0$ çıkardı, oysa $a^{m+0}=a^m$ olmalı. Hiç çarpmamak $0$ değil, çarpmayı değiştirmeyen sayıyı verir: $1$.`},
{id:'kokkare',p:'sayilar/kok',k:4,z:1,t:'kok',y:r`$x^2$ nin karekökü $x$’tir. Demek her $x$ için $\sqrt{x^2}=x$.`,n:'Karekök, kare almayı geri alır.',d:r`$x=-3$ koy: $\sqrt9=3$ çıkar, $-3$ değil. Karekök hiçbir zaman eksi olmaz; doğrusu $|x|$’tir.`},
{id:'tekkok',p:'cebir/ikinci',k:4,z:1,t:'kok',y:r`$\Delta\ge0$ ise karekök al: $x+\frac b{2a}=\frac{\sqrt\Delta}{2a}$, yani $x=\frac{-b+\sqrt\Delta}{2a}$.`,n:'Eşitliğin iki yanının karekökü.',d:r`Karesi verilen **iki** sayı vardır: biri artı, biri eksi. $x^2-5x+6=0$ için bu satır yalnız $3$ ü bulur, $2$ yi kaybeder.`},
{id:'yon',p:'cebir/esitsizlik',k:3,z:1,t:'yon',y:r`$t<0$ ise $|t|=-t$. Sol taraf $-t<b$, yani $t<-b$ der.`,n:r`İki yanı $-1$ ile çarp.`,d:r`Eksi bir sayıyla çarpınca eşitsizlik **yön değiştirir**: $t>-b$. $b=3$ ve $t=-2$ ile dene: $2<3$ doğru, ama $-2<-3$ yanlış.`},
{id:'cifttek',p:'cebir/carpan',k:3,z:2,t:'hal',y:r`**Sağdan sola.** $S^2-4P=k^2$ olsun. $4P$ çift olduğu için $S$ ile $k$ ikisi de çifttir.`,n:'Çift bir sayıdan çift çıkar.',d:r`$S=3$, $P=2$ için $9-8=1$ ve $k=1$: ikisi de **tek**. $4P$ nin çift olması yalnız $S$ ile $k$ nın **aynı** teklikte olduğunu söyler. İspata bu yeter.`},
{id:'ikitoplam',p:'cebir/dizi',k:3,z:1,t:'sayma',y:r`$n$ tane çift var: $S=n(a_1+a_n)$.`,n:'Her çiftin toplamı aynı.',d:r`Çiftler **iki** toplamı birden sayar: biri düz, biri ters. $1+2+\cdots+10$ için bu satır $110$ der; doğrusu $55$.`},
{id:'eskenar',p:'geometri/pisagor',k:2,z:2,t:'ters',y:r`Ortadaki dörtgenin dört kenarı da $c$. Demek o bir **karedir**.`,n:'Dört kenarı eşit olan dörtgen karedir.',d:r`Her karenin kenarları eşittir, ama kenarları eşit her dörtgen kare değildir: eşkenar dörtgen yana yatmış olabilir. Açının $90^\circ$ olduğunu göstermek gerekir. Dik üçgen hipotezi tam burada kullanılır.`},
{id:'genisaci',p:'geometri/alan',k:3,z:2,t:'hal',a:[1,2,['Başka hâl yok. Formül her üçgende doğru.','Tepeden inen dikme üçgeni hep iki dik üçgene ayırır.']],d:r`Geniş açılı üçgende dikmenin ayağı tabanın **dışına** düşebilir; o zaman üçgen iki dik üçgene ayrılmaz. O hâlde büyük dik üçgenden küçüğü çıkarılır. Sonuç yine $\frac{ah}2$ olur, ama ispat onu da göstermek zorundaydı.`},
{id:'icnokta',p:'geometri/ucgen',k:5,z:2,t:'sayma',y:r`$n$⁠‑gende içeride bir nokta seç, bütün köşelere birleştir: $n$ üçgen çıkar. Toplam $n\cdot180^\circ$.`,n:'Üçgenlerin açıları, çokgenin açılarını doldurur.',d:r`Üçgenlerin içerideki noktada toplanan açıları çokgenin açısı değildir; onlar $360^\circ$ eder ve fazladan sayılmıştır. Çıkarınca $n\cdot180^\circ-360^\circ=(n-2)\cdot180^\circ$ kalır. Karede dene: $4\cdot180=720$, oysa dört dik açı $360$ eder.`},
{id:'esalan',p:'geometri/benzerlik',k:3,z:2,t:'ters',y:r`$DBE$ ile $DEC$ üçgenleri **eştir**, demek $[DBE]=[DEC]$.`,n:r`Tabanları ortak ($DE$) ve $DE\parallel BC$.`,d:r`Eş üçgenlerin alanı eşittir, ama alanları eşit üçgenler eş olmak zorunda değildir. Ortak tabana aynı uzaklıktaki iki tepe, bambaşka biçimli iki üçgen verebilir. Buradaki nedenden yalnız **alan** eşitliği çıkar.`},
{id:'paydatoplam',p:'geometri/analitik',k:3,z:2,t:'hesap',y:r`$H$ doğrunun üstünde olsun: $a(x_0-ta)+b(y_0-tb)+c=0$, demek

$$t=\frac{ax_0+by_0+c}{a+b}$$`,n:r`$t$ li terimleri bir yana topla.`,d:r`Açınca $t$ nin önünde $a\cdot a+b\cdot b=a^2+b^2$ durur, $a+b$ değil. Üstelik $a=1$, $b=-1$ olsaydı sıfıra bölerdik.`},
{id:'duzkose',p:'geometri/kati2',k:2,z:3,t:'yon',y:r`Toplamları $360^\circ$ ya da daha küçük olmalı: $q\cdot\frac{(p-2)\cdot180}p\le360$.`,n:r`Bir noktanın çevresine en çok $360^\circ$ sığar.`,d:r`Tam $360^\circ$ olunca köşe dümdüz olur; cisim kapanmaz, düzlem döşemesi çıkar. Eşitliğe izin versek kare, altıgen ve üçgen döşemeleri de çokyüzlü sayılırdı.`},
{id:'enaz',p:'fonksiyonlar/makine',k:3,z:2,t:'tanim',y:r`**Sağdan sola.** Bir $y\in B$ al. $f$ örten olduğu için $f(x)=y$ olan **tam bir** $x$ vardır.`,n:'Örten olmanın anlamı.',d:r`Örten olmak **en az** bir $x$ verir. $f(x)=x^2$ kuralı gerçek sayıları eksi olmayan sayılara örten biçimde götürür, ama $4$ e hem $2$ hem $-2$ gider. “En çok bir” kısmı birebir olmaktan gelir.`},
{id:'kaydirma',p:'fonksiyonlar/donusum',k:3,z:1,t:'isaret',y:r`Geri çöz: $p=X+h$, $q=Y-k$. Eski denklemde yerine koy: $Y-k=f(X+h)$.`,n:r`Sağa kaydırmak, $h$ eklemektir.`,d:r`Nokta sağa gitti: $X=p+h$. Geri dönmek için $h$ **çıkarılır**: $p=X-h$. Bu yüzden $f(x-3)$ grafiği sağa, $f(x+3)$ sola kayar.`},
{id:'usler',p:'fonksiyonlar/logaritma',k:2,z:1,t:'hesap',y:r`$xy=a^u\cdot a^v=a^{uv}$.`,n:'Kuvvetler çarpılıyor, üsler de çarpılır.',d:r`$2^2\cdot2^3=4\cdot8=32=2^5$; $2^6$ değil. Çarpmada üsler **toplanır**. Üslerin çarpılması $(a^u)^v$ içindir.`},
{id:'faktoriyel',p:'fonksiyonlar/ustel',k:4,z:3,t:'hesap',y:r`$k!\ge2^k$, demek

$$a_n\le1+\left(\frac12+\frac14+\cdots\right)<2$$`,n:r`$k!$ çarpımındaki her çarpan en az $2$. Geometrik toplam.`,d:r`Çarpımda $1$ de var: $3!=6$, ama $2^3=8$. Zaten $a_1=2$; demek $a_n<2$ olamaz. Doğrusu $k!\ge2^{k-1}$’dir ve sınır $3$ çıkar.`},
{id:'kolasagi',p:'fonksiyonlar/parabol',k:3,z:1,t:'yon',y:r`$(x-r)^2\ge0$, demek $a$ ne olursa olsun $y\ge k$. En küçük değer $k$’dır.`,n:'Kare hiçbir zaman eksi olmaz.',d:r`$a<0$ ise $a(x-r)^2\le0$ olur: parabol aşağı açılır ve $k$ en **büyük** değerdir. $y=-x^2$ yi dene: $k=0$, ama $x=1$’de $y=-1$.`},
{id:'uzundik',p:'trigonometri/oran',k:3,z:1,t:'hesap',y:r`Kenarı $2$ olan eşkenar üçgeni tepeden inen dikmeyle ikiye böl. Açılar $30^\circ,60^\circ,90^\circ$; kenarlar $1$, $\sqrt5$, $2$.`,n:r`Dikme tabanı ortalar, tepe açısını ikiye böler. $\sqrt{2^2+1^2}=\sqrt5$.`,d:r`$2$ burada **hipotenüstür**: $1^2+h^2=2^2$, demek $h=\sqrt3$. Zaten $\sqrt5>2$; dik kenar hipotenüsten uzun olamaz.`},
{id:'parantez',p:'trigonometri/toplam',k:4,z:2,t:'isaret',y:r`$\sin(\alpha+\beta)=\cos((90^\circ-\alpha)+\beta)$.`,n:r`$\sin\theta=\cos(90^\circ-\theta)$.`,d:r`$90^\circ-(\alpha+\beta)=90^\circ-\alpha-\beta$: parantezin önündeki eksi, içeridekilerin **ikisini** de değiştirir. $\alpha=\beta=45^\circ$ ile dene: sol taraf $\sin90^\circ=1$, sağ taraf $\cos90^\circ=0$.`},
{id:'genissinus',p:'trigonometri/teorem',k:3,z:2,t:'isaret',y:r`**$A$ geniş ise** $\angle D=180^\circ-A$. Demek $\sin D=-\sin A$.`,n:r`Karşılıklı yayları görürler; $180^\circ$’den çıkarınca işaret değişir.`,d:r`İşaret değiştiren **kosinüstür**. $\sin120^\circ$ ile $\sin60^\circ$ aynıdır: birim çemberde yükseklikleri eşittir. $\sin D$ eksi olsaydı kenar uzunluğu da eksi çıkardı.`},
{id:'tekcift',p:'trigonometri/fourier',k:5,z:3,t:'hesap',y:r`$\cos n\pi=(-1)^n$. $n$ çiftse $1-(-1)=2$, tekse $1-1=0$. Demek katsayılar yalnız çift $n$ için sıfırdan farklıdır.`,n:'Yerine koy.',d:r`$n$ çiftken $(-1)^n=1$ olur: $1-1=0$. Kare dalgayı **tek** frekanslar kurar: $\sin x+\frac13\sin3x+\frac15\sin5x+\cdots$`},
{id:'kesisim',p:'olasilik/olasilik',k:4,z:1,t:'sayma',y:r`Topla: $P(A)+P(B)=P(A\cup B)$.`,n:'Bütün parçalar hesaba katıldı.',d:r`Kesişim iki toplamda da vardı, **iki kez** sayıldı. Zarda $A$ çift gelmesi, $B$ üçten büyük gelmesi olsun: $\frac12+\frac12=1$ çıkar. Oysa $1$ ya da $3$ gelince ikisi de olmaz.`},
{id:'obekler',p:'olasilik/permutasyon',k:4,z:2,t:'sayma',y:r`Numaraları sil. Her gerçek dizilim $n_1!+n_2!+\cdots$ kez sayılmıştı.`,n:'Özdeşler kendi aralarında bu kadar biçimde yer değiştirir ve göz fark etmez.',d:r`Öbekler birbirinden bağımsız karışır; “ve” **çarpar**. $AAABB$ için $3!\cdot2!=12$ kez, $3!+2!=8$ kez değil. $\frac{120}{12}=10$ dizilim vardır.`},
{id:'ortvar',p:'olasilik/istatistik',k:4,z:3,t:'hesap',y:r`$E\left[\bar X^2\right]=\frac1n\cdot n\sigma^2=\sigma^2$.`,n:r`Çapraz terimler $0$; geriye $n$ tane $\sigma^2$ kalır.`,d:r`$\bar X$ nin karesinde dışarı $\frac1n$ değil $\frac1{n^2}$ çıkar. Ortalamanın varyansı $\frac{\sigma^2}n$’dir; çok ölçüm almak bu yüzden işe yarar. Bu satır doğru olsaydı bir sonraki adımda sonuç $0$ çıkardı.`},
{id:'veya',p:'dusunme/onerme',k:3,z:2,t:'tanim',y:r`$\neg p\lor\neg q$ sırayla **Y, D, D, Y**.`,n:'“Veya”, ikisinden yalnız biri doğruyken doğrudur.',d:r`Matematikte “veya” **en az biri** demektir. $p$ ile $q$ nun ikisi de yanlışsa $\neg p$ ile $\neg q$ nun ikisi de doğrudur ve “veya” yine doğru olur. “Yalnız biri” başka bir bağlaçtır: “ya … ya da …”.`},
{id:'koseler',p:'dusunme/polya',k:3,z:1,t:'hesap',y:'Karşılıklı köşeler **farklı** renktedir.',n:r`Birinden öbürüne $7+7=14$ adım gidilir; her adımda renk değişir.`,d:r`$14$ çift sayıdır: renk $14$ kez değişince **başladığı renge** döner. Kesilen iki kare aynı renkten gittiği için sayılar bozulur.`},
{id:'hicbir',p:'dusunme/guvercin',k:1,z:2,t:'degil',y:r`Tersini varsay: **bazı** kutularda en çok $\left\lceil\frac Nk\right\rceil-1$ nesne olsun.`,n:'“En az bir kutuda …” cümlesinin değili.',d:r`“En az bir kutuda çok nesne var” cümlesinin değili “**hiçbir** kutuda çok nesne yok”tur: **her** kutuda en çok $\left\lceil\frac Nk\right\rceil-1$ nesne. “Bazı kutularda az” demek yetmez; öbür kutular dolu olabilir, toplam hesaplanamaz.`},
{id:'sabit',p:'analiz/temel',k:5,z:2,t:'ters',y:r`$G'=f$ ise $G'=F'$, demek $G=F$.`,n:'Türevleri aynı olan fonksiyonlar aynıdır.',d:r`Türev, sabit farkı görmez: $x^2$ ile $x^2+7$ nin türevi aynıdır. Ortalama değer teoremi yalnız $G-F$ nin **sabit** olduğunu söyler. Belirsiz integraldeki $+C$ budur.`},
{id:'ustsinir',p:'analiz/donel',k:4,z:2,t:'yon',y:r`Karekök $1$’den büyük, demek yüzey **en çok** $2\pi\int_1^b\frac1x\,dx=2\pi\ln b$.`,n:'Karekökü at, kolay integrale indir.',d:r`$1$’den büyük bir çarpanı atınca sayı **küçülür**: bu bir alt sınırdır, yüzey **en az** $2\pi\ln b$’dir. Üst sınırın sonsuza gitmesi hiçbir şey göstermezdi; alt sınırın gitmesi gösterir.`},
{id:'terimler',p:'analiz/turev',k:4,z:2,t:'limit',y:r`$h\to0$ iken $h$ li terimler gider; toplamdan geriye bir tek $x^{n-1}$ kalır.`,n:'Çarpımların ve toplamların limiti.',d:r`Terimlerin hiçbiri $0$ a gitmez: $u\to x$ olunca $n$ terimin **her biri** $x^{n-1}$ olur. $n=2$’de $u+x\to2x$; bir tek $x$ değil.`},
{id:'tepemi',p:'analiz/coklu',k:2,z:3,t:'hal',y:r`$D>0$ ise sağ taraf, başlangıç dışında hep artıdır. Demek $q>0$: **çukur**.`,n:r`Sağ taraf $0$ ise önce $y=0$, sonra $x=0$.`,d:r`Sağ taraf $q$ değil, $A\,q$’dur. $A<0$ ise $q$ eksi olur: **tepe**. $q=-x^2-y^2$ için $D=1>0$, ama başlangıç en yüksek noktadır.`},
{id:'dikmi',p:'lineer/vektor',k:5,z:2,t:'kosul',y:r`$|\vec u+\vec v|^2=|\vec u|^2+|\vec v|^2\le\left(|\vec u|+|\vec v|\right)^2$.`,n:'Pisagor; sonra karekök.',d:r`Pisagor yalnız $\vec u$ ile $\vec v$ **dikken** geçer. Açınca ortada $2\vec u\cdot\vec v$ de vardır. $\vec v=\vec u$ ile dene: sol taraf $4|\vec u|^2$, ortadaki $2|\vec u|^2$.`},
{id:'sirabozma',p:'lineer/carpim',k:4,z:2,t:'kosul',y:r`$(AB)(A^{-1}B^{-1})=(AA^{-1})(BB^{-1})=I$, demek $(AB)^{-1}=A^{-1}B^{-1}$.`,n:'Parantezleri kaydırabiliyoruz, artık hakkımız var.',d:r`Burada kayan parantez değil, **sıra**: $B$ ile $A^{-1}$ yer değiştirdi. Matris çarpımında $BA^{-1}$ ile $A^{-1}B$ genelde farklıdır. Doğrusu $B^{-1}A^{-1}$’dir: son giyilen önce çıkar.`},
{id:'sifircarpan',p:'lineer/ozdeger',k:2,z:3,t:'kosul',y:r`$M\vec v=0$ ve $\vec v\neq0$. Demek $M=0$, öyleyse $\det M=0$.`,n:'Çarpım sıfırsa çarpanlardan biri sıfırdır.',d:r`Bu kural sayılar içindir. $M=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ matrisi $(1,0)$ vektörünü sıfıra götürür ama kendisi sıfır değildir. Çıkan tek şey, $M$ nin **tersinin olmadığıdır**; $\det M=0$ oradan gelir.`},
{id:'enbuyukbit',p:'bilgisayar/ikili',k:1,z:1,t:'hesap',y:r`En büyük sayı: $1+2+4+\cdots+2^{n-1}=2^n$.`,n:'Her terim bir öncekinin iki katı.',d:r`$n=3$’te $1+2+4=7$ eder, $2^3=8$ değil. $n$ bitle $2^n$ **tane** sayı yazılır, ama sayma $0$’dan başladığı için en büyüğü $2^n-1$’dir.`},
{id:'yanlisyari',p:'bilgisayar/algoritma',k:2,z:1,t:'yon',y:r`Ortadaki sayı $x$’ten küçükse **sağ** yarıyı at. Değişmez bozulmaz.`,n:r`Liste sıralı: $x$ o yarıda olamaz.`,d:r`Liste küçükten büyüğe. Ortadaki sayı $x$’ten küçükse onun **solundakiler** daha da küçüktür; atılacak yarı soldur. Sağı atınca $x$ in kendisini de atmış olabilirsin.`},
{id:'eksikenar',p:'bilgisayar/graf',k:4,z:3,t:'kosul',y:r`$d(y)\le$ ($u$ nun gerçek uzaklığı) $<d(u)$. Bazı kenar uzunlukları eksi olsa da bu doğrudur.`,n:r`$y$, en kısa yolda $u$’dan önce gelir.`,d:r`Eksi uzunluklu bir kenar varsa $y$’den $u$ ya giden parça toplamı **azaltabilir**; o zaman $u$, kendisinden önceki $y$’den daha yakın olur. Dijkstra’nın yöntemi eksi kenarlarda gerçekten yanılır. Hipotez tam bu adım için var.`},
{id:'ikibolen',p:'bilgisayar/rsa',k:5,z:3,t:'kosul',y:r`$m^{ed}-m$ hem $p$ ye hem $q$ ya bölünür. İki sayıya bölünen her sayı çarpımlarına da bölünür: $pq=n$ ye de.`,n:'Bölünebilme kuralı.',d:r`$12$ hem $4$ e hem $6$ ya bölünür, ama $24$ e bölünmez. Kural, iki sayı **aralarında asalken** geçer. Burada sonuç doğrudur, çünkü $p$ ile $q$ farklı asallardır; ispat bunu söylemek zorunda.`},
{id:'alanboyu',p:'doga/agac',k:2,z:1,t:'oran',y:r`$n$ adım sonra $3^n$ üçgen var, her birinin kenarı $\frac1{2^n}$, alanı ilk alanın $\frac1{2^n}$ i.`,n:'Kenar yarıya inince alan da yarıya iner.',d:r`Alan, uzunluğun **karesiyle** küçülür: kenar yarıya inince alan dörtte bire iner. Bu satır doğru olsaydı toplam alan $\left(\frac32\right)^n$ ile büyürdü. Parça çıkararak alan büyütülemez.`},
{id:'katlanma',p:'doga/kaos',k:4,z:1,t:'oran',y:r`Başta açıda $\delta$ kadar hata varsa $n$ adım sonra hata $2n\delta$’dır.`,n:'Her adımda iki kat.',d:r`Her adımda hata **iki ile çarpılır**: $2\delta,\;4\delta,\;8\delta,\ldots$ yani $2^n\delta$. $n=50$ için $2n=100$, ama $2^{50}$ bir katrilyondan büyüktür. Kaosu kaos yapan bu farktır.`},
{id:'tamtur',p:'burclar/kavusum',k:2,z:1,t:'kosul',y:r`İkisi de tam tur atıp başladıkları yere dönünce yeniden buluşurlar.`,n:'Buluşma, başlangıç noktasında olur.',d:r`Buluşmak için başladıkları yere dönmeleri gerekmez; **aynı doğrultuda** olmaları yeter. Akrep ile yelkovan $12$’de üst üstedir, ama bir sonraki buluşma saat $1$’i yaklaşık $5,5$ dakika geçedir.`},
{id:'merkezcekim',p:'burclar/gunes',k:3,z:2,t:'kosul',y:r`İvme gidiş yönündedir: $x''=c\,x'$ ve $y''=c\,y'$.`,n:'Gezegen gittiği yöne doğru hızlanır.',d:r`İvme hızın değil, **çekimin** yönündedir; o da Güneş’e doğrudur. Gidiş yönünde bir ivme olsaydı $A''=c\,A'$ çıkar, taranan alan her saniye büyürdü.`},
{id:'tekcozum',p:'burclar/yukselen',k:5,z:3,t:'kok',y:r`$\sin\lambda$ lı terimi karşıya at ve böl: formül çıkar. Bir turda **tek** çözüm vardır.`,n:'Tanjantı bilinen açı bellidir.',d:r`Tanjant $180°$’de bir aynı değeri alır: bir turda iki açı vardır. Hesap makinesinin tek cevap vermesi seni yanıltmasın. Yanlış olanı seçersen yükselen yerine **alçalanı**, yani karşı burcu bulursun.`},
{id:'olasiliktoplam',p:'burclar/sinama',k:4,z:2,t:'sans',y:r`Bağımsız olsun olmasın $P(\text{en az bir})=n\alpha$.`,n:'Olasılıklar toplanır.',d:r`$n=24$ ve $\alpha=0,05$ koy: $n\alpha=1,2$. Olasılık $1$ i geçemez. Toplama yalnız **aynı anda olamayan** olaylarda eşitlik verir; burada iki soru birlikte yanlış çıkabilir. $n\alpha$ olasılık değil, **beklenen buluş sayısıdır**.`},
{id:'yavrular',p:'tarih/fibonacci',k:3,z:1,t:'kosul',y:r`Bu ay doğan çiftler, geçen ay var olan bütün çiftler kadardır: $T_{n+1}$.`,n:'Her çift her ay yeni bir çift doğurur.',d:r`Geçen ay doğanlar henüz yavrudur, doğuramaz. Doğuranlar **iki** ay önce var olanlardır: $T_n$ tane. Bu satır doğru olsaydı sayı her ay ikiye katlanırdı.`},
{id:'sifirsifir',p:'tarih/brahmagupta',k:4,z:1,t:'sifir',y:r`$\frac00$’da pay ile payda aynı. Demek $\frac00=1$.`,n:r`Bir sayının kendisine bölümü $1$’dir.`,d:r`$\frac00=x$ demek $x\cdot0=0$ demektir; bunu $1$ de sağlar, $7$ de. “Kendisine bölümü $1$” kuralı sıfırdan farklı sayılar içindir. Tek bir değer seçilemediği için $\frac00$ **belirsizdir**.`},
{id:'sifirsatir',p:'tarih/dokuzbolum',k:2,z:2,t:'sifir',y:r`Her işlemin **geri dönüşü** vardır: yerleri yine değiştir; $c$ hangi sayı olursa olsun $\frac1c$ ile çarp; eklediğin katı çıkar.`,n:'Çarpmanın tersi bölmektir.',d:r`$c=0$ ise $\frac1c$ yoktur: satır $0=0$ olur ve içindeki bilgi geri gelmez. Yeni sistemin fazladan çözümleri olabilir. İzin verilen işlem bu yüzden “sıfırdan **farklı** bir sayıyla çarp” diye yazıldı.`},
{id:'ikiside',p:'hipotez/epi',k:5,z:2,t:'degil',a:[1,2,3,4,[r`Varsayım yanlışmış. Demek $e+\pi$ de $e\pi$ de aşkındır.`,'Tersini varsaymıştık.']],c:[r`Varsayım yanlışmış. Demek $e+\pi$ ile $e\pi$ sayılarından **en az biri** aşkındır.`],d:r`Yanlış çıkan cümle “ikisi de aşkın değil”di. Onun değili “**en az biri** aşkın”dır, “ikisi de aşkın” değil. Hangisi olduğunu bugün hâlâ kimse bilmiyor.`}
];

/* ---------- ünlü sahte ispatlar ---------- */
const F=[
{id:'bireiki',b:r`$1=2$`,z:1,t:'sifir',l:'cebir/ozdeslik',v:r`$a=b$ ve ikisi de $0$’dan farklı.`,g:r`$1=2$`,k:4,a:[
[r`$a=b$ eşitliğini $a$ ile çarp: $a^2=ab$.`,'Eşitliğin iki yanı aynı sayıyla çarpılır.'],
[r`$b^2$ çıkar: $a^2-b^2=ab-b^2$.`,'İki yandan aynı şey çıkarılır.'],
[r`Çarpanlara ayır: $(a-b)(a+b)=b(a-b)$.`,'İki kare farkı ve ortak çarpan.'],
[r`$a-b$ ye böl: $a+b=b$.`,'Ortak çarpanı sadeleştir.'],
[r`$a$ yerine $b$ koy: $2b=b$. Demek $2=1$.`,r`$b\neq0$ ile sadeleştir.`]],
d:r`$a=b$ idi, demek $a-b=0$. **Sıfıra bölündü.** 3. satır yalnız $0=0$ diyor; bu doğru ama hiçbir şey anlatmıyor. Sıfıra bölmeye izin verirsen her sayı her sayıya eşit çıkar.`},
{id:'atlar',b:'Bütün atlar aynı renktir',z:2,t:'hal',l:'dusunme/tumevarim',v:r`$n\ge1$ tane at.`,g:r`Hangi $n$ atı seçersen seç, hepsi aynı renktir.`,k:4,a:[
[r`$n=1$: tek bir at, kendisiyle aynı renktedir. İlk domino düştü.`,'Başlangıç adımı.'],
[r`Her $n$ atın aynı renk olduğunu kabul et. Şimdi $n+1$ at al, yan yana diz.`,'Tümevarım varsayımı.'],
[r`İlk $n$ at aynı renktir. Son $n$ at da aynı renktir.`,r`İki öbekte de $n$ at var; varsayımı iki kez kullan.`],
[r`İki öbeğin ortak atları var. Demek $n+1$ atın hepsi aynı renktir.`,'Ortadaki atlar iki öbeği birbirine bağlar.'],
['Her domino sonrakini düşürüyor: bütün atlar aynı renktir.','Tümevarım.']],
d:r`$n=1$’den $2$ ye geçerken ilk öbek yalnız birinci at, son öbek yalnız ikinci attır: **ortak at yok**. Öbür bütün geçişler doğru, ama ilk domino ikinciye değmiyor. Zincir tam orada kopuk.`},
{id:'ikizkenar',b:'Her üçgen ikizkenardır',z:3,t:'resim',l:'geometri/ucgen',v:r`Herhangi bir $ABC$ üçgeni.`,g:r`$AB=AC$`,k:5,a:[
[r`$A$ nın açıortayı ile $BC$ nin orta dikmesi $P$’de kesişsin.`,'Paralel ya da çakışık olsalardı üçgen zaten ikizkenar olurdu.'],
[r`$P$’den $AB$ ye $PE$, $AC$ ye $PF$ dikmelerini in. $PE=PF$ ve $AE=AF$.`,'Açıortayın noktaları iki kola eşit uzaklıktadır.'],
[r`$PB=PC$.`,'Orta dikmenin noktaları iki uca eşit uzaklıktadır.'],
[r`$PEB$ ile $PFC$ dik üçgenleri eştir: $EB=FC$.`,'Hipotenüsleri ve birer dik kenarları eşit.'],
[r`$AB=AE+EB$ ve $AC=AF+FC$. Demek $AB=AC$.`,r`Şekle bak: $E$ ile $F$ kenarların üzerinde.`]],
d:r`Şekil yalan söylüyordu; şimdi doğrusunu çizdim. $P$ hep üçgenin **dışındadır** ve dikme ayaklarından biri kenarın üzerine, öbürü kenarın **uzantısına** düşer. Burada $AB=AE+EB$, ama $AC=AF-FC$.`,
al:[-1.75,1.75,-1.6,1.3],c(S,coz){ const A=coz?[.55,.95]:[.14,.95],B=[-1.15,-.45],C=[1.05,-.45]; const ay=(p,a,b)=>{ const d=[b[0]-a[0],b[1]-a[1]],t=((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/(d[0]*d[0]+d[1]*d[1]); return [a[0]+d[0]*t,a[1]+d[1]*t]; }; const u=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]); let P; if(coz){ const m=(B[0]+C[0])/2,c=u(A,B),b=u(A,C),D=[(B[0]*b+C[0]*c)/(b+c),B[1]]; const t=(m-A[0])/(D[0]-A[0]); P=[m,A[1]+(D[1]-A[1])*t]; } else P=[-.05,-.06];
  const E=ay(P,A,B),K=ay(P,A,C); S.p([A,B,C],2,'m',3,.12); if(coz&&u(A,K)>u(A,C)) S.d([C,K],'s',2.2,[6,6]); const M=[(B[0]+C[0])/2,B[1]]; S.d([M,P],3,2.2); S.d([A,P],1,2.4); S.d([P,E],'m',2.2); S.d([P,K],'m',2.2); S.d([P,B],'s',2,[5,5]); S.d([P,C],'s',2,[5,5]); S.a(E,P,A,20,'m',null,1); S.a(K,P,A,20,'m',null,1); S.n(P,'P',coz?'a':'ar',1); S.n(E,'E','l'); S.n(K,'F','r'); S.y(A,'A','u'); S.y(B,'B','l'); S.y(C,'C',coz?'ur':'r'); }},
{id:'eksibir',b:r`$-1=1$`,z:2,t:'kosul',l:'lineer/karmasik',v:r`$i^2=-1$`,g:r`$-1=1$`,k:2,a:[
[r`$-1=i\cdot i=\sqrt{-1}\cdot\sqrt{-1}$.`,r`$i$ nin tanımı.`],
[r`$\sqrt{-1}\cdot\sqrt{-1}=\sqrt{(-1)\cdot(-1)}$.`,'Köklerin çarpımı, çarpımın köküdür.'],
[r`$(-1)\cdot(-1)=1$, demek sağ taraf $\sqrt1$’dir.`,'Eksi çarpı eksi, artı eder.'],
[r`$\sqrt1=1$. Demek $-1=1$.`,'Baştaki ve sondaki aynı sayı.']],
d:r`$\sqrt a\cdot\sqrt b=\sqrt{ab}$ kuralı $a$ ve $b$ **eksi değilken** kanıtlandı. İspatı, iki yanın da eksi olmayan sayılar olmasına dayanır. Eksi sayılarda çalışmaz: $\sqrt{-1}\cdot\sqrt{-1}$, $-1$’dir.`},
{id:'altmisbes',b:r`$64=65$`,z:2,t:'resim',l:'doga/altin',v:r`Kenarı $8$ olan bir kare. Alanı $64$.`,g:r`$64=65$`,k:3,a:[
[r`Kareyi iki dik üçgene (dik kenarları $3$ ve $8$) ve iki yamuğa (paralel kenarları $3$ ve $5$, yüksekliği $5$) ayır.`,r`Alanları $12+12+20+20=64$.`],
['Parçaları kaydırmak ve döndürmek alanı değiştirmez.','Uzunluklar ve açılar korunur.'],
[r`Dört parça, $5\times13$ dikdörtgeni **boşluksuz** kaplar.`,'Şekle bak.'],
[r`$5\cdot13=65$. Demek $64=65$.`,'Aynı parçaların alanını iki yoldan bulduk.']],
d:r`Parçalar tam oturmuyor. Üçgenin eğimi $\frac38=0{,}375$, yamuğunki $\frac25=0{,}4$. “Köşegen” aslında ince uzun bir **yarıktır**; şekilde şimdi renkli. Alanı tam $1$. Sayılar da rastgele değil: $5,8,13$ ardışık Fibonacci sayılarıdır.`,
al:[-.4,13.4,-6.6,8.5],c(S,coz){ const G=(n,r1,al)=>S.p(n,r1,'m',coz?1.2:2.6,al); G([[0,8],[8,8],[8,5]].map(([x,y])=>[x,y]),1,.5); G([[0,8],[0,5],[8,5]],2,.45); G([[0,0],[3,0],[5,5],[0,5]],3,.5); G([[3,0],[8,0],[8,5],[5,5]],'s',.3); S.y([10.7,4.4],'8 × 8','o','m',1.1); S.y([6.5,-6],'5 × 13','o','m',1.1);
  const y=-5.2,q=n=>n.map(([a,b])=>[a,b+y]); G(q([[0,0],[8,0],[8,3]]),2,.45); G(q([[5,5],[13,5],[5,2]]),1,.5); G(q([[8,0],[13,0],[13,5],[8,3]]),3,.5); G(q([[0,0],[0,5],[5,5],[5,2]]),'s',.3); if(coz) S.p(q([[0,0],[8,3],[13,5],[5,2]]),'#E5534B','#E5534B',1,1); else S.d(q([[0,0],[13,5]]),'m',4.5); }},
{id:'pidort',b:r`$\pi=4$`,z:2,t:'limit',l:'geometri/cember',v:r`Çapı $1$ olan çember. Çevresi $\pi$.`,g:r`$\pi=4$`,k:4,a:[
[r`Çemberin dışına kenarı $1$ olan kare çiz. Çevresi $4$.`,r`$4\cdot1$.`],
[r`Köşeleri çembere değecek biçimde içeri katla. Çevre yine $4$.`,'Katlanan yatay ve dikey parçaların toplamı değişmez.'],
['Katlamayı sürdür. Merdiven çizgi çembere istediğin kadar yaklaşır.','Basamaklar küçülür; hiçbir nokta çemberden uzakta kalmaz.'],
['Çizgiler çembere yaklaşıyorsa uzunlukları da çemberin uzunluğuna yaklaşır.','Limit.'],
[r`Uzunlukları hep $4$. Demek $\pi=4$.`,r`Hep $4$ olan bir dizinin limiti $4$’tür.`]],
d:r`Noktalar yaklaşıyor ama **yönler** yaklaşmıyor: basamaklar hep yatay ya da dikey, çember ise her yöne döner. Uzunluğun limite geçmesi için doğrultuların da yaklaşması gerekir. Aynı oyunla karenin köşegeni de $\sqrt2$ yerine $2$ çıkar.`,
al:[-1.25,1.25,-1.15,1.15],c(S,coz,t){ const n=t?Math.floor(t/1.6)%6:4; S.c([0,0],1,1,3,1,.12); const q=[]; const N=2**n; for(let i=0;i<=N;i++){ const a=Math.PI/2*i/N; q.push([Math.cos(a),Math.sin(a)]); } const m=[[1,0]]; for(let i=1;i<=N;i++){ m.push([q[i-1][0],q[i][1]],q[i]); } [[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([a,b])=>S.d(m.map(([x,y])=>[x*a,y*b]),'m',2.4)); S.y([0,0],coz?'uzunluk 4, ama hep yatay ya da dikey':'uzunluk 4','o','m',coz?.86:1); }},
{id:'eksitoplam',b:r`$1+2+4+8+\cdots=-1$`,z:2,t:'varlik',l:'analiz/seri',v:r`$2$ nin bütün kuvvetleri: $1,2,4,8,\ldots$`,g:r`Toplamları $-1$’dir.`,k:1,a:[
[r`$1+2+4+8+\cdots$ toplamı bir sayıdır; ona $S$ de.`,'Her toplamın bir sonucu vardır.'],
[r`İki katını al: $2S=2+4+8+16+\cdots$`,'Dağılma.'],
[r`Sağ taraf, $S$ nin ilk terimi atılmış hâlidir: $2S=S-1$.`,r`Yalnız baştaki $1$ eksik.`],
[r`İki yandan $S$ çıkar: $S=-1$.`,'Eşitlik bozulmaz.']],
d:r`Kısmi toplamlar $1,3,7,15,\ldots$ hiçbir sayıya yaklaşmaz; ortada $S$ diye bir sayı **yok**. Olmayan bir sayıyla hesap yapınca sonuç da anlamsız olur. Aynı hesap $1+\frac12+\frac14+\cdots$ için işe yarar, çünkü o toplam gerçekten vardır: $2$.`},
{id:'enbuyuk',b:r`En büyük tam sayı $1$’dir`,z:2,t:'varlik',l:'sayilar/basamak',v:'Pozitif tam sayılar.',g:r`En büyükleri $1$’dir.`,k:1,a:[
[r`En büyük pozitif tam sayıya $N$ de.`,'Ad vermek serbest.'],
[r`$N^2$ de pozitif bir tam sayıdır, demek $N^2\le N$.`,r`$N$ en büyüktü.`],
[r`$N$ ye böl: $N\le1$.`,r`$N>0$, yön değişmez.`],
[r`$1$’den küçük pozitif tam sayı yoktur, demek $N=1$.`,'Geriye tek seçenek kaldı.']],
d:r`En büyük pozitif tam sayı **yoktur**: $N$ ne olursa olsun $N+1$ daha büyüktür. Öbür üç adım kusursuz; yalnız var olmayan bir şeyden söz ediyorlar. Sorunun çözümü varsa şudur demek, çözüm var demek değildir.`},
{id:'oklid',b:'Asallar bitmez, kulaktan dolma',z:2,t:'hal',l:'sayilar/asal',dg:1,v:r`$p_1,p_2,\ldots,p_k$ asallarından oluşan bir liste.`,g:'Listede olmayan bir asal vardır.',k:3,a:[
[r`Hepsini çarp, bir ekle: $N=p_1p_2\cdots p_k+1$.`,'Öklid’in hamlesi.'],
[r`$N$, listedeki hiçbir asala bölünmez.`,r`Hangisine bölersen böl, $1$ kalır.`],
[r`Demek $N$ asaldır.`,'Hiçbir asala bölünmüyor.'],
[r`$N$ listede yoktur. Demek liste eksik.`,r`$N$, listedekilerin hepsinden büyük.`]],
c:[r`$N$ nin bir asal böleni vardır ve o, listede **yoktur**.`],d:r`$N$, **listede olmayan** bir asala bölünebilir. $2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30031=59\cdot509$: asal değil. Yeni asal $N$ nin kendisi değil, bir bölenidir. Bu yanlış anlatım çok yaygındır; ispatın aslı kütüphanede.`},
{id:'kokdort',b:r`$\sqrt4$ irrasyoneldir`,z:2,t:'kosul',l:'dusunme/celiski',v:r`$\sqrt4$, karesi $4$ olan pozitif sayı.`,g:r`$\sqrt4=\frac pq$ olan tam sayılar yoktur.`,k:2,a:[
[r`Tersini varsay: $\sqrt4=\frac pq$ ve kesir sadeleşmiş olsun.`,'Her kesir sadeleştirilebilir.'],
[r`Karesini al: $p^2=4q^2$. $p^2$, $4$ e bölünür; demek $p$ de $4$ e bölünür.`,r`$\sqrt2$ için kullandığımız düşünce.`],
[r`$p=4k$ yaz: $16k^2=4q^2$, yani $q^2=4k^2$. Demek $q$ çifttir.`,'Karesi çift olan sayı çifttir.'],
[r`$p$ de $q$ da çiftse kesir sadeleşmemiştir. Çelişki.`,'1. adımda sadeleşmiş demiştik.']],
d:r`$p=2$ için $p^2=4$, $4$ e bölünür; ama $2$ bölünmez. Karesi $4$ e bölünen bir sayının yalnız **çift** olması gerekir. Aynı düşünce $\sqrt2$’de çalışır, çünkü $2$ **asaldır**: bir asal, kareyi bölüyorsa sayıyı da böler.`},
{id:'ilkdomino',b:'Her sayı bir sonrakine eşittir',z:1,t:'hal',l:'dusunme/tumevarim',v:r`$n\ge1$ tam sayı.`,g:r`$n=n+1$`,k:4,a:[
[r`$n$ için doğru olduğunu kabul et: $n=n+1$.`,'Tümevarım varsayımı.'],
[r`İki yana $1$ ekle: $n+1=n+2$.`,'Eşitlik bozulmaz.'],
[r`Bu, cümlenin $n+1$ için hâlidir. Yani her domino bir sonrakini düşürür.`,r`$n$ yerine $n+1$ koy, aynısı.`],
[r`Demek cümle her $n$ için doğrudur.`,'Tümevarım tamam.']],
d:r`Dominolar birbirini düşürüyor, ama **ilkini kimse düşürmedi**: $1=2$ yanlış. Başlangıç adımı olmayan tümevarım hiçbir şey göstermez.`},
{id:'kesirler',b:'Kesirler listelenemez',z:3,t:'iddia',l:'dusunme/sonsuz',v:r`$0$ ile $1$ arasındaki bütün **kesirlerin** bir listesi: $r_1,r_2,r_3,\ldots$`,g:'Liste eksiktir. Demek kesirler listelenemez.',k:4,a:[
[r`$r_n$ in virgülden sonraki $n$. basamağına $d_n$ de.`,'Köşegendeki basamaklar.'],
[r`Yeni bir $x$ kur: $n$. basamağı, $d_n=5$ ise $6$; değilse $5$.`,'Köşegenle her yerde anlaşmazlık.'],
[r`$x$, listedeki hiçbir sayıya eşit değildir.`,r`$r_n$’den $n$. basamakta ayrılır.`],
[r`$x$ de $0$ ile $1$ arasında bir kesirdir.`,r`Bütün basamakları belli: yalnız $5$ ve $6$.`],
['Listede olmayan bir kesir bulundu: liste eksik.','Cantor’un köşegeni.']],
d:r`$x$ in **kesir** olduğunu kimse göstermedi. Kesirlerin basamakları bir yerden sonra tekrar eder; köşegenden kurulan $x$ in tekrar etmesi için hiçbir neden yok. Gerçekte kesirler listelenebilir; öyleyse bu $x$ mutlaka irrasyoneldir. Gerçek sayılarda aynı ispat doğrudur, çünkü orada $x$ in gerçek sayı olması yeter.`},
{id:'kirkbir',b:r`$n^2+n+41$ hep asal verir`,z:1,t:'ornek',l:'hipotez/uretec',v:r`$f(n)=n^2+n+41$ ve $n=0,1,2,\ldots$`,g:r`Her $n$ için $f(n)$ asaldır.`,k:4,a:[
[r`$f(0)=41$, $f(1)=43$, $f(2)=47$, $f(3)=53$: hepsi asal.`,'Yerine koy.'],
[r`$f(10)=151$, $f(20)=461$, $f(30)=971$: yine asal.`,'Küçük bölenleri dene.'],
[r`$n=0$’dan $39$ a kadar kırk sayının hepsi asaldır.`,'Tek tek denendi.'],
[r`Kırk denemede bir kez bile bozulmadı. Demek kural her $n$ için doğrudur.`,'Bu kadarı rastlantı olamaz.']],
d:r`$f(40)=40^2+40+41=41^2=1681$: asal değil. Kırk örnek de, bir milyar örnek de ispat değildir. Pólya’nın sanısı $906\,150\,257$ ye kadar hiç bozulmamıştı; orada bozuldu.`},
{id:'zincir',b:'Zincir kuralı, kestirmeden',z:3,t:'sifir',l:'analiz/kurallar',dg:1,v:r`$g$, $a$’da; $f$, $g(a)$’da türevli.`,g:r`$(f\circ g)'(a)=f'(g(a))\cdot g'(a)$`,k:2,a:[
[r`$x\to a$ iken şu oranın limitine bakacağız:

$$\frac{f(g(x))-f(g(a))}{x-a}$$`,'Türevin tanımı.'],
[r`$g(x)-g(a)$ ile çarpıp böl:

$$\frac{f(g(x))-f(g(a))}{g(x)-g(a)}\cdot\frac{g(x)-g(a)}{x-a}$$`,'Aynı sayıyla çarpıp bölmek hiçbir şeyi değiştirmez.'],
[r`İkinci çarpan $g'(a)$ ya gider.`,'Türevin tanımı.'],
[r`$g(x)\to g(a)$ olduğu için birinci çarpan $f'(g(a))$ ya gider.`,r`$g$ türevli olduğu için süreklidir.`],
['Çarpımın limiti, limitlerin çarpımıdır. Kural çıktı.','Limit kuralı.']],
c:[r`Önce, $y=g(a)$’daki boşluğu $f'(g(a))$ ile doldurulmuş bir yardımcı fonksiyon kur; onunla çarp.`],d:r`$x\neq a$ iken bile $g(x)-g(a)$ **sıfır olabilir**: $g$ sabitse hep öyledir. O zaman sıfıra bölmüş oluruz. Kural doğru; ama ispatı, bu boşluğu dolduran bir yardımcı fonksiyon ister. Derste öylesi var.`},
{id:'eksialan',b:'Artı eğrinin eksi alanı',z:2,t:'kosul',l:'analiz/temel',v:r`$f(x)=\frac1{x^2}$. Her $x\neq0$ için $f(x)>0$.`,g:r`$-1$ ile $1$ arasında, eğrinin altındaki alan $-2$’dir.`,k:2,a:[
[r`$F(x)=-\frac1x$ in türevi $\frac1{x^2}$’dir.`,r`$x^{-1}$ in türevi $-x^{-2}$.`],
[r`Alan, uçlardaki farktır: $\int_{-1}^1\frac1{x^2}\,dx=F(1)-F(-1)$.`,r`Analizin temel teoremi; $F'=f$.`],
[r`$F(1)=-1$ ve $F(-1)=1$.`,'Yerine koy.'],
[r`$-1-1=-2$. Alan $-2$ çıktı.`,'Çıkar.']],
d:r`Temel teorem, $f$ **bütün aralıkta sürekliyken** geçer. $\frac1{x^2}$, $0$’da sonsuza fırlar. Gerçekte bu alan sonsuzdur. Hep artı olan bir eğrinin altında eksi alan çıkması, bir şeyin ters gittiğini zaten haber veriyordu.`},
{id:'xkup',b:r`$x^3$ ün gizli tepesi`,z:1,t:'ters',l:'analiz/ekstremum',v:r`$f(x)=x^3$`,g:r`$f$, $x=0$’da bir tepe ya da çukur yapar.`,k:4,a:[
[r`$f'(x)=3x^2$.`,'Kuvvetin türevi.'],
[r`$f'(0)=0$.`,'Yerine koy.'],
[r`Türevli bir fonksiyonun tepesinde ve çukurunda türev $0$’dır.`,'Orada teğet yataydır.'],
[r`$x=0$’da türev $0$. Demek orada bir tepe ya da çukur vardır.`,'3. adım.']],
d:r`3. adım “tepe ya da çukursa türev $0$” der. 4. adım onu **tersinden** okudu. $x^3$ her yerde artar; $0$’da yalnız bir an yatay geçer. Yağmur yağınca yer ıslanır, ama ıslak yer yağmur yağdığının kanıtı değildir.`},
{id:'birussu',b:r`$1$ in sonsuzuncu kuvveti`,z:2,t:'limit',l:'fonksiyonlar/ustel',v:r`$a_n=\left(1+\frac1n\right)^n$`,g:r`$a_n\to1$`,k:4,a:[
[r`$n\to\infty$ iken $\frac1n\to0$.`,'Payda büyüyor.'],
[r`Demek $1+\frac1n\to1$.`,r`$1$ sabit kalır.`],
[r`$1$ in bütün kuvvetleri $1$’dir.`,r`$1\cdot1\cdot1\cdots=1$.`],
[r`Demek $\left(1+\frac1n\right)^n\to1$.`,r`Tabanın yerine limitini, $1$ i koy.`]],
d:r`Taban $1$ e yaklaşırken üs **aynı anda** büyüyor; önce birini sonsuza götürüp sonra öbürüne geçemezsin. Taban hiçbir zaman $1$ olmaz. $a_{1000}\approx2{,}717$; limit $e\approx2{,}718$.`},
{id:'kempe',b:'Dört renk: on bir yıl yaşayan hata',z:3,t:'iddia',l:'bilgisayar/graf',dg:1,v:r`Üçgenlere bölünmüş düzlemsel bir çizge. En çok $5$ komşulu bir $v$ noktası silinmiş, kalanı $4$ renkle doğru boyanmış.`,g:r`$v$ de boyanabilir. Demek dört renk her haritaya yeter.`,k:5,a:[
[r`$v$ nin komşularında dört rengin hepsi yoksa boşta kalan rengi ver.`,'Kolay durum.'],
[r`Yalnız iki renkli noktalarla yürünen yola **zincir** de. Bir zincirde iki rengi değiş tokuş etmek hiçbir komşuluğu bozmaz. Böylece çoğu durumda bir renk boşalır.`,'Zincire değen öbür noktalar başka renktedir.'],
[r`En zor durum: beş komşunun renkleri sırayla $1,2,1,3,4$ ve $2$ renkli komşudan hem $3$ e hem $4$ e giden zincirler var.`,'Zincir yoksa değiş tokuşla iş biterdi.'],
[r`$2$–$3$ zinciri, ortadaki $1$ i $4$’ten ayırır: orada $1$–$4$ değiş tokuşu yapılabilir. $2$–$4$ zinciri, baştaki $1$ i $3$’ten ayırır: orada $1$–$3$ değiş tokuşu yapılabilir.`,'Kapalı bir halka düzlemi iç ve dış diye ikiye böler.'],
[r`İkisini art arda yap. İki $1$ de kaybolur; $v$ ye $1$ ver.`,'İki değiş tokuşun ikisi de yapılabiliyordu.']],
c:[r`İkisinden **yalnız biri** güvenle yapılabilir. İkinciden önce zincirlere yeniden bakmak gerekir.`],d:r`Her biri **tek başına** güvenli, ama birincisi ikincinin dayandığı zinciri bozabilir: $1$–$4$ değiş tokuşu, $2$–$4$ zincirindeki bir $4$ ü $1$ yapabilir; halka açılır. Kempe bu ispatı 1879’da yayımladı, Heawood hatayı 1890’da buldu. Aynı düşünce beş renk için sağlamdır. Dört renk 1976’yı bekledi.`},
{id:'logyon',b:r`$\frac18>\frac14$`,z:2,t:'yon',l:'fonksiyonlar/logaritma',v:r`$3>2$`,g:r`$\frac18>\frac14$`,k:1,a:[
[r`$3>2$. İki yanı $\log\frac12$ ile çarp: $3\log\frac12>2\log\frac12$.`,'Eşitsizliğin iki yanı aynı sayıyla çarpıldı.'],
[r`Katsayıları üsse taşı: $\log\left(\frac12\right)^3>\log\left(\frac12\right)^2$.`,r`$n\log x=\log x^n$.`],
[r`Büyük logaritma, büyük sayı demektir: $\left(\frac12\right)^3>\left(\frac12\right)^2$.`,'Onluk logaritma artandır.'],
[r`Demek $\frac18>\frac14$.`,'Kuvvetleri al.']],
d:r`$\log\frac12$ **eksidir**, yaklaşık $-0{,}3$. Eksi bir sayıyla çarpınca eşitsizlik yön değiştirir: $3\log\frac12<2\log\frac12$. Öbür adımlar bu doğru satırdan başlasaydı $\frac18<\frac14$ bulurlardı.`},
{id:'akhilleus',b:'Akhilleus kaplumbağayı yakalayamaz',z:1,t:'limit',l:'analiz/seri',v:r`Akhilleus saniyede $10$ metre, kaplumbağa $1$ metre gidiyor. Kaplumbağa $10$ metre önden başlıyor.`,g:'Akhilleus onu hiçbir zaman yakalayamaz.',k:4,a:[
[r`Akhilleus ilk $10$ metreyi $1$ saniyede koşar. O sırada kaplumbağa $1$ metre gider.`,'Yol eşittir hız çarpı süre.'],
[r`O $1$ metreyi $\frac1{10}$ saniyede koşar. Kaplumbağa $\frac1{10}$ metre daha gider.`,'Aynı hesap.'],
['Bu böyle sürer: Akhilleus, kaplumbağanın bıraktığı yere her vardığında kaplumbağa biraz öndedir.','Kaplumbağa hiç durmuyor.'],
['Sonsuz tane parça var. Hepsinin toplam süresi sonsuzdur; demek hiç yakalayamaz.','Sonsuz tane süre toplanıyor.']],
d:r`Süreler $1+\frac1{10}+\frac1{100}+\cdots=\frac{10}9$ saniye eder: **sonlu**. Akhilleus $1{,}11$ saniye sonra, yaklaşık $11{,}1$ metrede yakalar ve geçer. Sonsuz tane sayının toplamı sonlu olabilir. Zenon’un bu bilmecesi iki bin yıldan eskidir.`},
{id:'dokuzlar',b:r`$0{,}999\ldots$ birden küçüktür`,z:2,t:'limit',l:'analiz/limit',v:r`$0{,}999\ldots$: virgülden sonra sonsuz tane $9$.`,g:r`$0{,}999\ldots<1$`,k:4,a:[
[r`$0{,}9<1$, $\;0{,}99<1$, $\;0{,}999<1$.`,r`Farklar $0{,}1$, $0{,}01$, $0{,}001$.`],
[r`Kaç tane $9$ yazarsan yaz, sonuç $1$’den küçüktür.`,r`$n$ tane $9$ varsa fark $\frac1{10^n}>0$.`],
[r`$0{,}999\ldots$ bu sayıların limitidir.`,'Sonsuz basamaklı yazılışın anlamı budur.'],
[r`Hepsi $1$’den küçük olduğu için limitleri de $1$’den küçüktür.`,'Eşitsizlik limitte korunur.']],
d:r`Limitte $<$, ancak $\le$ olarak korunur: $\frac1n>0$’dır ama limiti $0$’dır. Farklar $\frac1{10^n}$, $0$ a gider; demek $0{,}999\ldots=1$. Aynı sayının iki yazılışıdır.`},
{id:'yazitura',b:'Sıra turada',z:1,t:'sans',l:'olasilik/montecarlo',v:'Hilesiz bir para. Üst üste beş kez yazı geldi.',g:'Altıncı atışta tura gelmesi daha olasıdır.',k:4,a:[
[r`Hilesiz parada yazının da turanın da olasılığı $\frac12$’dir.`,'İki yüz eşit olası.'],
[r`Çok atış yapılırsa turaların oranı $\frac12$ ye yaklaşır.`,'Büyük sayılar yasası.'],
['Beş yazı geldi: turalar şu an geride.','Sayım.'],
[r`Oranın dengelenmesi için turaların arayı kapatması gerekir. Demek altıncı atışta tura olasılığı $\frac12$’den büyüktür.`,'2. adım.']],
d:r`Paranın **belleği yoktur**; altıncı atış da $\frac12$’dir. Oran, tura arayı kapattığı için değil, beş yazı binlerce atışın içinde **önemsizleştiği** için dengelenir. Sonraki $10\,000$ atışın yarısı tura gelse oran $0{,}49975$ olur; açık hiç kapanmadan.`},
{id:'yarisi',b:'Kendisinin yarısına eşit olan toplam',z:3,t:'kosul',l:'analiz/seri',v:r`$S=1-\frac12+\frac13-\frac14+\cdots$`,g:r`$S=\frac S2$`,k:2,a:[
[r`Bu seri yakınsar: $S$ bir sayıdır ve $\frac12$’den büyüktür.`,r`Terimler küçülerek $0$ a gider, işaretler sırayla değişir.`],
[r`Terimleri başka bir sırayla diz; toplam yine $S$’dir:

$$1-\frac12-\frac14+\frac13-\frac16-\frac18+\cdots$$`,'Toplamada sıra önemsizdir.'],
[r`Her artı terimi, ardından gelen eksiyle topla:

$$\frac12-\frac14+\frac16-\frac18+\cdots$$`,r`$1-\frac12=\frac12$, $\;\frac13-\frac16=\frac16$.`],
[r`Ortak çarpan: $\frac12\left(1-\frac12+\frac13-\frac14+\cdots\right)=\frac S2$.`,'Parantezin içi serinin kendisi.'],
[r`Demek $S=\frac S2$.`,'2. ve 4. adım.']],
d:r`Sıranın önemsizliği **sonlu** toplamlar içindir. Artıları ve eksileri ayrı ayrı sonsuza giden bir seride sıra değişince toplam da değişebilir. Buradaki yeni diziliş gerçekten $\frac S2$ eder. Riemann, böyle bir serinin uygun sıralamayla **istenen her sayıya** götürülebileceğini gösterdi.`},
{id:'sifiriki',b:r`$0=2$`,z:2,t:'kok',l:'trigonometri/ozdeslik',v:r`$\sin^2x+\cos^2x=1$`,g:r`$0=2$`,k:2,a:[
[r`$\cos^2x=1-\sin^2x$.`,'Özdeşliği düzenle.'],
[r`Karekök al: $\cos x=\sqrt{1-\sin^2x}$.`,'Eşit sayıların karekökü eşittir.'],
[r`İki yana $1$ ekle: $1+\cos x=1+\sqrt{1-\sin^2x}$.`,'Eşitlik bozulmaz.'],
[r`$x=\pi$ koy: sol taraf $1-1=0$, sağ taraf $1+1=2$.`,r`$\cos\pi=-1$ ve $\sin\pi=0$.`]],
d:r`Karekök, karesi alınanın **mutlak değerini** verir: $\sqrt{\cos^2x}=|\cos x|$. $\cos\pi=-1$ olduğu için işaret kaybolur. Bu satır yalnız kosinüsün eksi olmadığı açılarda doğrudur.`},
{id:'fazlakok',b:'Fazladan gelen kök',z:1,t:'ters',l:'cebir/ikinci',v:r`$\sqrt x=x-2$`,g:r`Çözümler $1$ ve $4$’tür.`,k:4,a:[
[r`İki yanın karesini al: $x=x^2-4x+4$.`,'Eşit sayıların kareleri eşittir.'],
[r`Düzenle: $x^2-5x+4=0$.`,'Her şeyi bir yana topla.'],
[r`Çarpanlara ayır: $(x-1)(x-4)=0$. Demek $x=1$ ya da $x=4$.`,'Çarpım sıfırsa çarpanlardan biri sıfırdır.'],
['Bu iki sayının ikisi de ilk denklemin çözümüdür.','Denklemi yalnız düzenledik.']],
d:r`Kare almak **geri alınamaz**: $a^2=b^2$ iken $a=-b$ de olabilir. $x=1$ koy: $\sqrt1=1$, ama $1-2=-1$. Kök değil. Yalnız $x=4$ çözümdür. Kare alarak bulunan her sayı ilk denklemde denenmelidir.`},
{id:'ortalamahiz',b:r`Giderken $60$, dönerken $40$`,z:1,t:'butun',l:'cebir/oran',v:r`Bir yolu giderken saatte $60$, dönerken saatte $40$ kilometre hızla gittin.`,g:r`Ortalama hızın saatte $50$ kilometredir.`,k:3,a:[
['Gidiş ve dönüş yolları eşit uzunluktadır.','Aynı yol.'],
['Ortalama hız, toplam yolun toplam süreye bölümüdür.','Tanım.'],
[r`Yollar eşit olduğu için bu, iki hızın ortalamasıdır: $\frac{60+40}2$.`,'İki parçanın ağırlığı aynı.'],
[r`Sonuç: saatte $50$ kilometre.`,r`$\frac{100}2=50$.`]],
d:r`Yollar eşit, ama **süreler** eşit değil: yavaş gidilen yol daha uzun sürer. Yol $120$ kilometre olsun: $2+3=5$ saatte $240$ kilometre gidilir. Ortalama $48$’dir.`},
{id:'nilufer',b:'Göl ne zaman yarı doludur?',z:1,t:'oran',l:'doga/faiz',v:r`Nilüferlerin kapladığı alan her gün iki katına çıkıyor. $30$. günde göl tam doluyor.`,g:r`Göl $15$. günde yarı doludur.`,k:3,a:[
['Her gün, bir önceki günün iki katı kadar alan kaplıdır.','Verilen.'],
[r`$30$. günde gölün tamamı kaplıdır.`,'Verilen.'],
[r`Yarısı için sürenin yarısı yeter: $30:2=15$.`,'Yarım iş, yarım süre.'],
[r`Demek göl $15$. günde yarı doludur.`,'3. adım.']],
d:r`Alan eşit adımlarla değil, **katlanarak** büyüyor. Son gün iki katına çıkıp doldurduğuna göre göl **29. günde** yarı doludur. $15$. günde gölün yalnız $\frac1{32768}$ i kaplıdır; bakan kimse bir tehlike görmez.`}
];

/* oyunun kullandığı biçim: {id,b,z,t,v,g,a:[[adım,neden]…],k (0'dan),d,dog:[adım,neden]?,sahte,dg (hüküm doğru mu),l (bağ),grup} */
SZ.ispatHata=()=>SZ._ispatHata=SZ._ispatHata||[
  ...F.map(f=>({...f,k:f.k-1,dog:f.c&&Array.isArray(f.c)?f.c:null,c:typeof f.c==='function'?f.c:null,sahte:1,grup:f.l.split('/')[0]})),
  ...B.map(x=>{ const p=SZ.ispatlar[x.p],a=x.a?x.a.map(s=>typeof s==='number'?p.a[s-1]:s):p.a.map((s,i)=>i===x.k-1?[x.y,x.n]:s); return {id:x.id,b:p.b,z:x.z,t:x.t,v:p.v,g:p.g,a,k:x.k-1,d:x.d,dog:x.c||p.a[x.k-1],dg:1,l:x.p,grup:p.grup,p}; })];
})();
