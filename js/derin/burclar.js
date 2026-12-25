(function(){ 'use strict'; const r=String.raw;
SZ.derin('burclar',{
cember:{ n:[r`$360$ neyi bölemez?`,r`$360$, kendisinden küçük bütün sayılardan daha çok bölene sahiptir. $1$’den $10$ a kadar olan sayıların **biri dışında** hepsine bölünür. Eksik olan $7$ dir.

$7$ ye de bölünsün isteseydik çemberi kaç dereceye ayırmalıydık? $1$’den $10$ a kadar bütün sayılara bölünen en küçük sayı:

$$\text{EKOK}(1,2,\ldots,10)=2^3\cdot3^2\cdot5\cdot7=2520$$

$2520$ derecelik bir açı ölçer pek kullanışlı olmazdı. Haftanın $7$ günü, ayların ve burçların arasına bu yüzden hiç düzgün oturmaz.`],
 o:[{s:r`Bir gezegenin boylamı $293°15'$. Hangi burcun kaçıncı derecesinde?`,c:[r`Bir derece $60$ dakikadır: $15'=0,25°$.`,r`$293,25=30\cdot9+23,25$.`,r`Dokuz burç geride: Oğlak burcu, $23°15'$.`]},
 {s:r`İki gezegenin boylamları $350°$ ve $20°$. Tam ortalarındaki nokta kaç derecedir?`,c:[r`Düz ortalama $\frac{350+20}2=185$ verir. Bu, çemberin **öbür yanıdır**.`,r`Kısa yoldan aralarında $30°$ var; yarısı $15°$.`,r`$350+15=365$, yani $5°$. Çemberde ortalama almak düz ortalama almak değildir.`]}]},
dizilim:{ n:[r`$9a+4b$ nereden geldi?`,r`İki anahtar sayı arıyoruz. Biri $4$ e bölününce $1$, $3$ e bölününce $0$ kalsın; öbürü tersi:

$$9\equiv1\;(\text{mod }4),\quad9\equiv0\;(\text{mod }3)$$

$$4\equiv0\;(\text{mod }4),\quad4\equiv1\;(\text{mod }3)$$

$9$ yalnız $a$ yı, $4$ yalnız $b$ yi taşır; birbirlerine karışmazlar. Bu yüzden $9a+4b$ her iki kalanı da doğru verir. Aynı kilit–anahtar düzeni her aralarında asal $p,q$ için kurulabilir.`],
 o:[{s:r`Toprak ve değişken olan burç hangisi?`,c:[r`Toprak $a=1$, değişken $b=2$.`,r`$9\cdot1+4\cdot2=17$, $12$ ye bölümünden kalan $5$.`,r`Koç $0$ sayılınca $5$. sıra: Başak.`]},
 {s:r`$4$ e bölününce $2$, $5$ e bölününce $3$, $3$ e bölününce $1$ kalan en küçük pozitif sayı kaçtır?`,c:[r`$4$ ve $5$ koşulu birlikte: $18$, $38$, $58,\ldots$ Hep $20$ artar.`,r`$3$ e bölününce kalanları: $0$, $2$, $1$.`,r`Cevap $58$. Sonrakiler $60$ ar artar.`]}]},
acilar:{ n:['Ortalama 12, peki kaça kadar olağan?',r`On gezegen, $45$ çift, her çift için olasılık $\frac{48}{180}=\frac4{15}$. Ortalama $12$. Dağılımın genişliği:

$$\sigma=\sqrt{45\cdot\frac4{15}\cdot\frac{11}{15}}\approx2,97$$

Demek $6$ ile $18$ arasında bir sayı çıkması hiç şaşırtıcı değildir. Çiftler tam bağımsız değildir ($A$ ile $B$, $B$ ile $C$ belliyse $A$ ile $C$ de bellidir), ama **ikişer ikişer** bağımsızdır. Varyansları toplamak için bu kadarı yeter.`],
 o:[{s:r`On iki noktada eşit adımlarla yürünerek bütün noktalara uğrayan kaç farklı şekil çizilir?`,c:[r`$k$ ile $12$ aralarında asal olmalı: $1$, $5$, $7$, $11$.`,r`$k$ adım ileri ile $12-k$ adım ileri aynı şekli ters yönde çizer.`,r`İki şekil: düzgün onikigen ve on iki köşeli tek bir yıldız.`]},
 {s:r`Hoşgörü $6°$ iken rastgele iki gezegenin “üçgen” sayılma olasılığı kaçtır?`,c:[r`$114°$ ile $126°$ arasındaki açılar sayılır: $12°$ lik bir aralık.`,r`Açı $0°$ ile $180°$ arasında düzgün dağılır.`,r`$\frac{12}{180}=\frac1{15}$.`]}]},
hayvan:{ n:['Altmışlık yıl numarası',r`Hayvan kalanı $h$ ($0$–$11$) ile onluk kalan $s$ ($0$–$9$) biliniyorsa yılın $60$ lık sırası tek formülle bulunur:

$$x\equiv6s-5h\;(\text{mod }60)$$

Sına: $x-s=5(s-h)$ ve $x-h=6(s-h)$. $s-h$ çift olduğu için ilki $10$ a, ikincisi $12$ ye bölünür. Demek $x$ iki kalanı da doğru veriyor. $s-h$ **tek** olsaydı formül çalışmazdı; zaten öyle bir yıl yoktur.`],
 o:[{s:r`$2024$ altmışlık döngünün kaçıncı yılıdır? ($4$ yılı birinci sayılır.)`,c:[r`$2024-4=2020$. Kalanlar: $h=4$ (ejder), $s=0$.`,r`$x\equiv6\cdot0-5\cdot4=-20\equiv40$.`,r`Sayma $0$’dan başladığı için $41$. yıl. Doğrusu: $2020=60\cdot33+40$.`]},
 {s:r`Bilge Kağan $734$ yılında öldü. Hesap hangi hayvanı verir?`,c:[r`$734-4=730$.`,r`$730=12\cdot60+10$.`,r`$10$ kalanı köpektir; eski Türkçe adıyla *it* yılı.`]}]},
gunes:{ n:['Kepler denklemi neden bir formülle çözülmez?',r`$M=E-e\sin E$. $E$’den $M$ yi bulmak kolay; tersi zor, çünkü $E$ hem dışarıda hem sinüsün içinde. Dört işlemle ve köklerle yazılmış sonlu bir çözümü bilinmiyor. Ama **adım adım** yaklaşılır:

$$E_0=M,\qquad E_{n+1}=M+e\sin E_n$$

Her adımda hata en az $e$ ile çarpılır. Yer için $e\approx0,0167$: her adım hatayı yaklaşık $60$ kat küçültür. Üç adım, bu sitedeki gökyüzü haritasına bol bol yeter.`],
 o:[{s:r`Yer için $e=0,0167$ ve $M=90°$. $E$ kaç derecedir?`,c:[r`$e$ yi dereceye çevir: $0,0167\cdot57,296\approx0,957°$.`,r`$E_1=90°+0,957°\cdot\sin90°=90,957°$.`,r`Bir adım daha: $\sin90,957°\approx0,99986$. Sonuç değişmiyor: $E\approx90,96°$.`]},
 {s:r`Halley kuyruklu yıldızı için $a\approx17,8$ ve $e\approx0,967$ (uzaklık birimi Güneş–Yer arası). En yakında, en uzaktakinin kaç katı hızla gider?`,c:[r`En yakın: $17,8\cdot0,033\approx0,59$. En uzak: $17,8\cdot1,967\approx35$.`,r`Bu iki noktada hız konuma diktir; $r\cdot v$ sabittir.`,r`$\frac{1,967}{0,033}\approx60$ kat. Bu yüzden ömrünün çoğunu uzakta geçirir.`]}]},
geri:{ n:['Merkür neden hep Güneş’in yanında?',r`İçteki bir gezegen, bakış doğrumuz yörüngesine **teğet** olduğunda Güneş’ten en uzak görünür. Teğet yarıçapa diktir; Güneş, Yer ve gezegen bir dik üçgen kurar:

$$\sin\alpha=\frac a1=a$$

Merkür için $a=0,387$ ve $\alpha\approx22,8°$. Venüs için $46,3°$. Merkür’ün yörüngesi epey basık olduğundan en uzak noktasında $0,467$ ye çıkar ve $\alpha$ yaklaşık $28°$ olur. Bir haritada Güneş ile Merkür arasında $90°$ yazıyorsa orada bir hesap hatası vardır.`],
 o:[{s:r`Venüs için $a=0,723$. Akşam göğünde Güneş’ten en çok kaç derece uzaklaşır?`,c:[r`$\sin\alpha=0,723$.`,r`$\alpha\approx46,3°$.`,r`Gökyüzü saatte $15°$ döner: Güneş battıktan en çok üç saat kadar sonra batar.`]},
 {s:r`Uzaklığı Yer’inkinin $4$ katı olan bir gezegen düşün. Kaç gün geri görünürdü?`,c:[r`$\cos\varphi=\frac2{1-2+4}=\frac23$, $\varphi\approx48,2°$.`,r`Kepler: $T=4^{3/2}=8$ yıl. $S=\frac{8}{8-1}$ yıl $\approx417,4$ gün.`,r`$\frac{48,2}{180}\cdot417,4\approx112$ gün.`]}]},
kavusum:{ n:[r`$\frac{13}8$ neden bu kadar iyi?`,r`Yer yılının Venüs yılına oranı $1,62552\ldots$ Bunu art arda ters çevirerek açalım:

$$1+\dfrac1{1+\dfrac1{1+\dfrac1{1+\dfrac1{2+\dfrac1{29+\cdots}}}}}$$

$29$ büyük bir sayıdır; tam onun önünde kesmek çok küçük bir hata bırakır. Orada kesince $\frac{13}8$ çıkar. Altın oranın açılımında ise yalnız $1$ ler vardır. Baştaki dört $1$ yüzünden ikisi birbirine **benzer**, ama aynı değildir.`],
 o:[{s:r`Mars $687$, Yer $365,26$ günde dolanıyor. Mars’a yolculuk için uygun hizalanma kaç günde bir gelir?`,c:[r`$S=\frac{687\cdot365,26}{687-365,26}$.`,r`$\approx780$ gün.`,r`Yaklaşık $26$ ay. Mars’a giden araçlar bu yüzden hep aynı dönemlerde fırlatılır.`]},
 {s:r`Akrep ile yelkovan bir günde kaç kez üst üste gelir?`,c:[r`$\frac1S=\frac11-\frac1{12}=\frac{11}{12}$ (saat olarak).`,r`$S=\frac{12}{11}$ saat.`,r`$24:\frac{12}{11}=22$ kez. $24$ değil.`]}]},
yukselen:{ n:['Aynı denklem, günün uzunluğu',r`Güneş’in eşlekten uzaklığı $\delta$ olsun. Yüksekliği sıfıra eşitlemek, doğuş ile öğle arasındaki $H$ açısını verir:

$$\cos H=-\tan\varphi\tan\delta$$

Gün uzunluğu $\frac{2H}{15}$ saattir. İlkbaharın ve sonbaharın ilk günü $\delta=0$: $H=90°$, her enlemde $12$ saat. $|\tan\varphi\tan\delta|>1$ olursa $H$ yoktur: Güneş o gün ya hiç batmaz ya hiç doğmaz. Işığın havada kırılması ve Güneş’in bir nokta değil daire olması günü birkaç dakika daha uzatır.`],
 o:[{s:r`Ankara’da ($\varphi=40°$) en kısa gün yaklaşık kaç saattir?`,c:[r`$\delta=-23,44°$: $\cos H=\tan40°\cdot\tan23,44°\approx0,364$.`,r`$H\approx68,7°$.`,r`$\frac{2\cdot68,7}{15}\approx9,2$ saat.`]},
 {s:r`Yıldız zamanı $\theta=90°$ iken hangi nokta doğar? Enleme bağlı mı?`,c:[r`Pay $\cos90°=0$, payda $-(\cos\varepsilon+\tan\varphi\sin\varepsilon)$ eksi.`,r`$\lambda=180°$: Terazi’nin başı.`,r`Enlem yalnız paydada ve pay sıfır: $66,6°$ nin altındaki **bütün enlemlerde** aynı.`]}]},
devinim:{ n:['Kutup Yıldızı da değişir',r`Yer’in ekseni, yörünge düzlemine dik doğrunun çevresinde yarım açısı $23,4°$ olan bir **koni** çizer. Bir tur $25\,772$ yıl. Eksenin gösterdiği nokta gökte bir çember dolanır; o çemberin yakınından geçen parlak yıldız, o çağın kutup yıldızı olur.

Bugün Küçük Ayı’daki Kutup Yıldızı. MÖ $2800$ dolayında Ejderha’daki Thuban’dı. Yaklaşık $12\,000$ yıl sonra parlak Vega olacak. “Hep kuzeyi gösteren yıldız” bile değişiyor.`],
 o:[{s:r`Astrolojide “çağ”, ilkbahar noktasının bir burç boyu ($30°$) kayma süresidir. Kaç yıldır?`,c:[r`$25\,772:12\approx2148$.`,r`Yaklaşık $2150$ yıl.`,r`“Kova çağı ne zaman?” sorusunun tek cevabı yoktur: takımyıldızların boyu eşit değil, sınırı kimin çizdiğine bağlı. $1930$ sınırlarıyla nokta Kova’ya $2600$ yılı dolayında girer.`]},
 {s:r`Hint astrolojisi ile Batı astrolojisinin boylamları arasında bugün yaklaşık $24,2°$ var. İkisi ne zaman aynıydı?`,c:[r`$71,6$ yılda $1°$: $24,2\cdot71,6\approx1733$ yıl.`,r`$2025-1733=292$.`,r`Üçüncü yüzyılın sonu. En yaygın kabul $285$ yılıdır; küçük fark yuvarlamadan.`]}]},
sinama:{ n:[r`$0,34\pm0,04$’teki $0,04$ nereden geliyor?`,r`Her harita için doğru profili şansla seçme olasılığı $\frac13$. $116$ denemede oranın beklenen oynaması:

$$\sqrt{\frac{\frac13\cdot\frac23}{116}}\approx0,044$$

Bulunan $0,34$, şansın verdiği $0,333$’ün hemen yanında: oynamanın altıda biri kadar uzakta. Astrologların beklediği $0,5$ ise neredeyse **dört oynama** ötede. Deney küçük bir etkiyi kaçırabilirdi, ama iddia edilen büyüklükteki bir etkiyi kaçırması çok zordu.`],
 o:[{s:r`Hiçbir gerçek etki yokken $20$ soru soran bir araştırmada %$5$ eşiğiyle en az bir “buluş” çıkma olasılığı kaçtır?`,c:[r`Hiç çıkmaması: $0,95^{20}\approx0,358$.`,r`$1-0,358=0,642$.`,r`Üç araştırmadan yaklaşık ikisi boş yere sevinir.`]},
 {s:r`Biri $40$ haritanın $20$ sini doğru eşliyor; şans $\frac13$. Bu bir kanıt mı?`,c:[r`Beklenen $\frac{40}3\approx13,3$. Oynama $\sqrt{40\cdot\frac13\cdot\frac23}\approx2,98$.`,r`$20$ ya da daha iyisi şansla yaklaşık %$2$ olasılıkla çıkar.`,r`İlginç, ama $50$ kişi denediyse birinin bunu şansla yapması beklenir. Yapılacak şey: **aynı kişiyle yeni haritalarla tekrarlamak**.`]}]}
}); })();
