(function(){ 'use strict'; const r=String.raw;
SZ.derin('geometri',{
aci:{ n:['Yürüyerek ispat: dış açılar toplamı 360°',r`Bir çokgenin kenarları boyunca yürü. Her köşede biraz dön. Başladığın yere, başladığın yöne baktığında tam **bir tur** dönmüşsündür: $360^\circ$. Köşe sayısı hiç önemli değil.

Buradan iç açılar da çıkar. Her köşede iç ve dış açı $180^\circ$ eder: $n\cdot180^\circ-360^\circ=(n-2)\cdot180^\circ$.

$360$ sayısı ise doğadan değil, Babil’in altmışlı sayı düzeninden kalma bir alışkanlıktır; kolay bölündüğü için tutmuştur.`],
 o:[{s:r`Saat tam $3.30$ iken akreple yelkovan arasındaki küçük açı kaç derecedir?`,c:[r`Yelkovan $6$ nın üstünde: $180^\circ$.`,r`Akrep $3$ ile $4$ ün ortasında: $3,5\cdot30^\circ=105^\circ$.`,r`$180^\circ-105^\circ=75^\circ$. ($90^\circ$ diyenler akrebin yürüdüğünü unutur.)`]},
 {s:r`İki paralel doğrudan üsttekinde $A$, alttakinde $C$ var; $B$ ikisinin arasında ve sağda. $AB$ üst doğruyla, $CB$ alt doğruyla sağa doğru $40^\circ$ ve $35^\circ$ lik açı yapıyor. $ABC$ açısı kaç derecedir?`,c:[r`$B$ den paralel bir üçüncü doğru çiz.`,r`Açı ikiye bölündü. Üst parça iç ters açıdan $40^\circ$, alt parça $35^\circ$.`,r`$40^\circ+35^\circ=75^\circ$.`]}]},
ucgen:{ n:['Üçgen tek noktada dengede durur',r`Bir köşeyi karşı kenarın ortasına birleştir: **kenarortay**. Üçgeni alanları eşit iki parçaya böler, çünkü tabanlar eşit, yükseklik ortak.

Üç kenarortay tek noktada, ağırlık merkezinde kesişir ve bu nokta her kenarortayı köşeden itibaren $2:1$ böler. Neden? Üç kenarortay üçgeni eşit alanlı altı parçaya ayırır. Bir kenarortayın köşe tarafındaki üçgende iki parça, kenar tarafındakinde bir parça vardır; yükseklikleri aynı olduğuna göre tabanları $2:1$ dir. Kartondan bir üçgen kes, o noktadan iğneyle destekle: düşmez.`],
 o:[{s:r`İki kenarı $5$ ve $9$ olan üçgenin üçüncü kenarı kaç farklı tam sayı olabilir?`,c:[r`Üçgen eşitsizliği: $9-5<c<9+5$.`,r`$4<c<14$: $5,6,\ldots,13$.`,r`$9$ değer.`]},
 {s:r`$ABC$ üçgeninde $A=70^\circ$. $B$ ve $C$ nin iç açıortayları $I$’da kesişiyor. $BIC$ açısı kaç derecedir?`,c:[r`$B+C=110^\circ$. Açıortaylar bunu yarılar: $\frac B2+\frac C2=55^\circ$.`,r`$BIC$ üçgeninde kalan açı: $180^\circ-55^\circ$.`,r`$125^\circ$. Genelde $90^\circ+\frac A2$.`]}]},
pisagor:{ n:['Bir ispat daha: üçgen kendi içinde iki kopyasını saklar',r`Dik açıdan hipotenüse bir yükseklik in. Hipotenüs $c$, $p$ ve $q$ diye ikiye bölünür. Oluşan iki küçük üçgen, büyüğüyle aynı açılara sahiptir; benzerlikten:

$$\frac ac=\frac pa\Rightarrow a^2=pc,\qquad\frac bc=\frac qb\Rightarrow b^2=qc$$

Topla: $a^2+b^2=(p+q)c=c^2$. Bu satır fazladan iki hediye verir: $a^2=pc$ ve $h^2=pq$. Bunlara **Öklid bağıntıları** denir.`],
 o:[{s:r`Kenarları $3$, $4$ ve $12$ olan kutunun içine sığan en uzun çubuk?`,c:[r`Önce tabanın köşegeni: $\sqrt{3^2+4^2}=5$.`,r`Sonra bu köşegenle yükseklik: $\sqrt{5^2+12^2}$.`,r`$13$. Kısaca $\sqrt{a^2+b^2+c^2}$.`]},
 {s:r`$3\times4\times5$ bir kutunun köşesindeki karınca, yüzeyden yürüyerek en uzak köşeye gidecek. En kısa yol?`,c:[r`Kutuyu aç, yüzler düzleşsin. En kısa yol düz çizgidir.`,r`Üç farklı açılış var: $\sqrt{(3+4)^2+5^2}=\sqrt{74}$, $\sqrt{(3+5)^2+4^2}=\sqrt{80}$, $\sqrt{(4+5)^2+3^2}=\sqrt{90}$.`,r`En kısası $\sqrt{74}\approx8,6$.`]}]},
benzerlik:{ n:[r`Alan neden $k^2$ ile büyür?`,r`Şekli minik karelerle kapla. Şekli $k$ kat büyütünce her minik karenin kenarı $k$ kat olur, alanı $k\cdot k$. Kare **sayısı** değişmez. Eğri büğrü bir ada için bile doğrudur.

Bunun canlılarda bedeli ağırdır. Boyu $2$ katına çıkan hayvanın ağırlığı $8$ kat, bacak kesiti yalnız $4$ kat artar; kemiğe binen yük ikiye katlanır. Dev karınca filmlerde yaşar, doğada yaşayamaz.`],
 o:[{s:r`$ABC$ üçgeninde $DE\parallel BC$, $AD=4$, $DB=6$, $DE=6$. $BC$ kaçtır?`,c:[r`$ADE$ ile $ABC$ benzer. Oran $\frac{AD}{AB}=\frac4{10}$; $AD$ yi $DB$ ye oranlama.`,r`$\frac6{BC}=\frac4{10}$.`,r`$BC=15$.`]},
 {s:r`Aynı şekilde $ADE$ nin alanı $8$ ise $DBCE$ yamuğunun alanı?`,c:[r`Benzerlik oranı $\frac25$, alanlar oranı $\frac4{25}$.`,r`$\frac8{A(ABC)}=\frac4{25}$, yani $A(ABC)=50$.`,r`$50-8=42$.`]}]},
alan:{ n:['Yamuk formülü: iki tanesini yan yana koy',r`Aynı yamuktan bir tane daha al, ters çevir, yanına yapıştır. Tabanı $a+c$, yüksekliği $h$ olan bir **paralelkenar** oldu. Alanı $(a+c)h$. Bir yamuk bunun yarısı.

$c=0$ yazarsan üçgen formülü, $c=a$ yazarsan paralelkenar formülü çıkar. Tek formül, üç şekil.

Yükseklik bilinmiyor ama üç kenar biliniyorsa **Heron** yetişir: $s=\frac{a+b+c}2$ için $A=\sqrt{s(s-a)(s-b)(s-c)}$.`],
 o:[{s:r`Köşegenleri $10$ ve $24$ olan eşkenar dörtgenin alanı ve kenarı?`,c:[r`Köşegenler dik kesişir ve birbirini ortalar. Alan: $\frac{10\cdot24}2=120$.`,r`Dört dik üçgen var, dik kenarları $5$ ve $12$.`,r`Kenar: $\sqrt{25+144}=13$.`]},
 {s:r`Kenarları $13,14,15$ olan üçgenin alanı ve $14$ e ait yüksekliği?`,c:[r`$s=\frac{42}2=21$.`,r`$A=\sqrt{21\cdot8\cdot7\cdot6}=\sqrt{7056}=84$.`,r`$\frac{14\cdot h}2=84$, $h=12$. (İçinde $5{-}12{-}13$ ve $9{-}12{-}15$ saklı.)`]}]},
cember:{ n:['Soğan ispatı: halkaları aç',r`Daireyi soğan gibi ince halkalara ayır. Her halkayı kesip düz bir şerit yap ve üst üste diz. En dıştaki şerit $2\pi r$, en içteki $0$ uzunlukta. Aradakiler düzgünce kısalır: bir **üçgen** oldu.

$$\text{Alan}=\frac{\text{taban}\cdot\text{yükseklik}}2=\frac{2\pi r\cdot r}2=\pi r^2$$

Aynı resim tersten okununca analizin bir cümlesidir: alanın yarıçapa göre türevi çevredir. Dairenin kenarına ince bir halka eklemek, çevre kadar alan ekler.`],
 o:[{s:r`Dünya’nın ekvatorunu sıkıca saran ipe $1$ metre ekleyip ipi her yerde eşit yükseltsek, yerden ne kadar kalkar?`,c:[r`Çevre $2\pi R$. Yeni çevre $2\pi(R+h)=2\pi R+1$.`,r`$2\pi h=1$. $R$ yok oldu!`,r`$h=\frac1{2\pi}\approx0,16$ m. Altından kedi geçer. Portakal için de aynıdır.`]},
 {s:r`Kenarı $4$ olan karenin iki karşı köşesinden $4$ yarıçaplı çeyrek daireler çiziliyor. Ortak bölgenin alanı?`,c:[r`Bir çeyrek dairenin alanı: $\frac{16\pi}4=4\pi$.`,r`İkisini toplarsan ortak bölge iki kez, karenin geri kalanı bir kez sayılır: $8\pi=16+X$.`,r`$X=8\pi-16\approx9,13$.`]}]},
cevre:{ n:['Kuvvet neden sabit?',r`Çemberin içindeki $P$ noktasından iki kiriş geçsin: $AB$ ve $CD$. $PAC$ ile $PDB$ üçgenlerine bak. $P$ deki açılar ters açı, $A$ ile $D$ aynı yayı gören çevre açılar. Üçgenler benzer:

$$\frac{PA}{PD}=\frac{PC}{PB}\;\Rightarrow\;PA\cdot PB=PC\cdot PD$$

Kirişi $P$ çevresinde döndür: parçalar değişir, çarpım değişmez. $P$ dışarıda ve kesen teğete dönüşmüşse iki uç birleşir: $PT^2=PA\cdot PB$.`],
 o:[{s:r`Çemberde kesişen iki kirişte $PA=3$, $PB=8$, $PC=4$. $PD$ kaçtır?`,c:[r`$PA\cdot PB=PC\cdot PD$.`,r`$24=4\cdot PD$.`,r`$PD=6$.`]},
 {s:r`Dışarıdaki $P$ den bir teğet ve bir kesen çiziliyor. Kesen çembere önce $A$’da, sonra $B$’de değiyor: $PA=4$, $AB=5$. Teğet parçası $PT$?`,c:[r`$PT^2=PA\cdot PB$. $PB$ nin tamamını al: $4+5=9$.`,r`$PT^2=36$.`,r`$PT=6$.`]}]},
analitik:{ n:[r`Dik doğrularda $m_1m_2=-1$ in sebebi`,r`Eğimi $m$ olan doğru, $1$ sağa $m$ yukarı gider: $(1;m)$ oku. Bu oku $90^\circ$ döndür. Dönmede $(x;y)\to(-y;x)$ olur:

$$(1;m)\to(-m;1)$$

Yeni okun eğimi $\frac1{-m}$. Çarp: $m\cdot\left(-\frac1m\right)=-1$. Yatay ve dikey doğru bu kurala uymaz görünür, çünkü dikey doğrunun eğimi tanımsızdır; ama dikliği okla görmek orada da çalışır.`],
 o:[{s:r`$A(1;2)$ ve $B(7;10)$ noktalarının orta dikme doğrusu?`,c:[r`Orta nokta $(4;6)$. $AB$ nin eğimi $\frac86=\frac43$.`,r`Dik eğim $-\frac34$: $y-6=-\frac34(x-4)$.`,r`$3x+4y=36$. Bu doğrudaki her nokta $A$ ve $B$ ye eşit uzaktır.`]},
 {s:r`$x^2+y^2-4x+6y-12=0$ çemberinin merkezi ve yarıçapı?`,c:[r`Kareye tamamla: $(x-2)^2-4+(y+3)^2-9-12=0$.`,r`$(x-2)^2+(y+3)^2=25$.`,r`Merkez $(2;-3)$, yarıçap $5$.`]}]},
kati:{ n:['Kürenin hacmi: Arşimet’in en sevdiği buluş',r`Yarıçapı ve yüksekliği $r$ olan bir silindir al, içinden ters duran bir koni oy. Yanına yarım küre koy. İkisini $h$ yüksekliğinde kes:

Yarım kürede kesit: yarıçapı $\sqrt{r^2-h^2}$ olan daire, alanı $\pi(r^2-h^2)$. Oyuk silindirde: $\pi r^2-\pi h^2$. **Aynı!**

Her katı eşit olan iki cismin hacmi eşittir (Cavalieri). $V_{\text{yarım}}=\pi r^3-\frac13\pi r^3=\frac23\pi r^3$. Arşimet mezarına bir küre ile silindir çizilmesini istemişti.`],
 o:[{s:r`Kenarı $6$ olan küpün içine sığan en büyük kürenin hacmi?`,c:[r`Küre karşılıklı yüzlere değer: çap $6$, $r=3$.`,r`$V=\frac43\pi\cdot27$.`,r`$36\pi$. Küpün yaklaşık $\%52$ si.`]},
 {s:r`Bir koni, yüksekliğinin tam ortasından tabana paralel kesiliyor. Alt parça koninin kaçta kaçıdır?`,c:[r`Üstteki küçük koni büyüğe benzer, oran $\frac12$.`,r`Hacimler oranı $\left(\frac12\right)^3=\frac18$.`,r`Alt parça $1-\frac18=\frac78$. Bardağın yarısına kadar dolu koni bardak sandığından çok daha boştur.`]}]},
donusum:{ n:['İki yansıma, bir dönme eder',r`Bir şekli önce bir doğruya, sonra onu $\theta$ açısıyla kesen ikinci bir doğruya göre yansıt. Sonuç, kesişim noktası çevresinde $2\theta$ dönmedir.

Neden: birinci doğruyla $\alpha$ açısı yapan nokta yansıyınca $-\alpha$ ya geçer. İkinci doğru $\theta$’da; yansıma $-\alpha$ yı $2\theta+\alpha$ ya taşır. Fark $2\theta$. Doğrular paralelse dönme yerine öteleme çıkar. Demek düzlemin bütün hareketleri **aynalardan** kurulur.`],
 o:[{s:r`$A(2;5)$ önce $y=x$ doğrusuna, sonra orijine göre yansıtılıyor. Vardığı nokta?`,c:[r`$y=x$ koordinatları yer değiştirir: $(5;2)$.`,r`Orijin ikisinin de işaretini çevirir.`,r`$(-5;-2)$.`]},
 {s:r`$A(1;4)$ ten çıkıp $x$ eksenine dokunan ve $B(6;3)$ e giden en kısa yol?`,c:[r`$B$ yi $x$ eksenine göre yansıt: $B'(6;-3)$. Eksendeki her $P$ için $PB=PB'$.`,r`$AP+PB'$ en kısa iken düz çizgidir.`,r`$|AB'|=\sqrt{5^2+7^2}=\sqrt{74}\approx8,6$. Işık da aynadan böyle seker.`]}]}
}); })();
