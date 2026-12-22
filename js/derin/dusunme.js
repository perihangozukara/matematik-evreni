(function(){ 'use strict'; const r=String.raw;
SZ.derin('dusunme',{
onerme:{ n:['Karşıt ters: arka kapıdan ispat',r`$p\Rightarrow q$ ile $\neg q\Rightarrow\neg p$ aynı sözü verir. Bazen ikincisini göstermek çok daha kolaydır.

İddia: $n^2$ çift ise $n$ çifttir. Önden saldırırsan kök almak gerekir. Arkadan gel: $n$ **tek** ise $n=2k+1$ ve

$$n^2=4k^2+4k+1=2(2k^2+2k)+1$$

yani $n^2$ de tek. Bitti. Dikkat: $q\Rightarrow p$ (karşıt) bambaşka bir iddiadır. “Yağmur yağarsa yer ıslanır” doğru, “yer ıslaksa yağmur yağmıştır” doğru değil.`],
 o:[{s:r`“Her öğrenci en az bir kitap okudu” önermesinin olumsuzu nedir?`,c:[r`“Her” olumsuzlanınca “en az biri” olur.`,r`“En az bir kitap” olumsuzlanınca “hiç kitap” olur.`,r`“En az bir öğrenci hiç kitap okumadı.”`]},
 {s:r`Dört kart: E, K, $4$, $7$. Her kartın bir yüzünde harf, öbür yüzünde sayı var. “Bir yüzde ünlü varsa öbür yüzde çift sayı vardır” kuralını denetlemek için hangi kartları çevirmelisin?`,c:[r`Kural yalnız “ünlü ve tek” birlikteyse bozulur.`,r`E: arkası tek çıkabilir, çevir. $7$: arkası ünlü çıkabilir, çevir.`,r`K hakkında kural konuşmuyor. $4$ ün arkasında ne olsa kural bozulmaz.`,r`E ve $7$. Çoğu yetişkin $4$ ü seçer; yön hatası.`]}]},
kume:{ n:[r`$2^n$ alt küme: her eleman bir anahtar`,r`$n$ elemanlı kümenin bir alt kümesini kurarken her elemana tek soru sorarsın: içeride mi, dışarıda mı? $n$ tane iki seçenekli soru: $2^n$ alt küme. Hepsine “hayır” dersen **boş küme**, hepsine “evet” dersen kümenin kendisi.

De Morgan kuralı da aynı sorudan çıkar. Bir eleman $A\cup B$ nin **dışındaysa** ne $A$ dadır ne $B$’de:

$$(A\cup B)'=A'\cap B'$$

“Veya”nın olumsuzu “ve”dir.`],
 o:[{s:r`$\{a,b,c,d,e\}$ kümesinin kaç alt kümesinde $a$ bulunur ama $b$ bulunmaz?`,c:[r`$a$ nın ve $b$ nin anahtarı belli: birer yol.`,r`$c,d,e$ serbest: $2^3$.`,r`$8$.`]},
 {s:r`$100$ kişiden $50$ si çay, $40$ ı kahve, $30$ u süt içiyor. Çay-kahve $20$, çay-süt $15$, kahve-süt $10$, üçünü birden içen $5$ kişi. Hiçbirini içmeyen kaç kişi?`,c:[r`Topla: $120$. İkilileri çıkar: $120-45=75$.`,r`Üçünü içenler üç kez eklendi, üç kez çıkarıldı; bir kez geri ekle: $80$.`,r`$100-80=20$ kişi.`]}]},
tumevarim:{ n:['Bütün atlar aynı renk mi?',r`“$n$ at hep aynı renktir.” $n=1$ doğru. Geçiş: $n+1$ atın ilk $n$ tanesi aynı renk, son $n$ tanesi aynı renk; ortadakiler ikisini bağlar, hepsi aynı renk. İspat bitti mi?

Hata $1\to2$ geçişinde. İki atta “ilk bir” ile “son bir” in **ortak atı yok**, bağlayan kimse kalmıyor. Geçiş adımı tek bir $n$’de bile kırılırsa zincirin gerisi düşmez.

Ders: başlangıç adımı süs değildir ve geçişin **her** $n$ için çalıştığını kontrol etmelisin.`],
 o:[{s:r`$1+2+4+\cdots+2^n=2^{n+1}-1$ olduğunu göster.`,c:[r`$n=0$: $1=2-1$. Doğru.`,r`$n=k$ için doğru say, iki tarafa $2^{k+1}$ ekle: $2^{k+1}-1+2^{k+1}$.`,r`$=2\cdot2^{k+1}-1=2^{k+2}-1$. $k+1$ için de doğru.`]},
 {s:r`$n\ge5$ için $2^n>n^2$ olduğunu göster.`,c:[r`$n=5$: $32>25$. Doğru.`,r`$2^k>k^2$ ise $2^{k+1}=2\cdot2^k>2k^2$.`,r`$2k^2\ge(k+1)^2$ olması yeter: $k^2-2k-1\ge0$. $k\ge5$ iken $25-10-1=14$, doğru.`,r`Geçiş tamam. ($n=3$ te iddia yanlıştır; başlangıcın $5$ olması boşuna değil.)`]}]},
celiski:{ n:['En küçüğü seç, daha küçüğünü bul',r`“En küçük pozitif kesir yoktur.” Diyelim ki var ve $q$. O hâlde $\frac q2$ de pozitif bir kesirdir ve daha küçüktür. $q$ en küçük değilmiş. Çelişki.

Bu kalıbın adı **sonsuz iniş**. Fermat çok severdi: bir çözüm varsa ondan daha küçük bir çözüm üret; pozitif tam sayılarda sonsuza kadar küçülemezsin, demek hiç çözüm yok. $\sqrt2$ nin filmdeki kareli ispatı da bir sonsuz iniştir.`],
 o:[{s:r`$\sqrt2$ nin irrasyonel olduğunu biliyorsun. $\sqrt2+1$ in de irrasyonel olduğunu göster.`,c:[r`Tersini varsay: $\sqrt2+1=q$ rasyonel olsun.`,r`O hâlde $\sqrt2=q-1$. İki rasyonelin farkı rasyoneldir.`,r`$\sqrt2$ rasyonel çıktı. Çelişki.`]},
 {s:r`$\log_23$ ün irrasyonel olduğunu göster.`,c:[r`Tersini varsay: $\log_23=\frac pq$, $p$ ve $q$ pozitif tam sayılar.`,r`$2^{p/q}=3$, yani $2^p=3^q$.`,r`Sol taraf çift, sağ taraf tek. Hiçbir zaman eşit olamazlar. Çelişki.`]}]},
guvercin:{ n:['Neden bu kadar basit bir şey bu kadar güçlü?',r`İspatı bir satır: her kutuda en çok bir nesne olsaydı toplam nesne kutu sayısını geçemezdi.

Güç, **kutuyu seçmekte**. Bir partide herkes tanıdıklarıyla tokalaşıyor. İddia: aynı sayıda tokalaşan iki kişi mutlaka vardır. $n$ kişi var, tokalaşma sayısı $0,1,\ldots,n-1$ olabilir; $n$ kutu, $n$ kişi, ilke işlemez görünür. Ama $0$ ile $n-1$ aynı anda dolu olamaz: herkesle tokalaşan varsa hiç tokalaşmayan yoktur. Kutular $n-1$ e indi. Bitti.`],
 o:[{s:r`Kenarı $2$ olan karenin içine $5$ nokta konuyor. Aralarındaki uzaklık en çok $\sqrt2$ olan iki nokta bulunduğunu göster.`,c:[r`Kareyi kenarı $1$ olan $4$ küçük kareye böl.`,r`$5$ nokta, $4$ kutu: iki nokta aynı küçük karede.`,r`Küçük karede en uzak iki nokta köşegen uçlarıdır: $\sqrt2$.`]},
 {s:r`$6$ kişilik her grupta ya birbirini tanıyan $3$ kişi ya da birbirine yabancı $3$ kişi vardır. Neden?`,c:[r`Bir kişi seç: Ada. Öbür $5$ kişi “tanıyor” ve “tanımıyor” diye iki kutuya ayrılır; birinde en az $3$ kişi olur.`,r`Diyelim ki $3$ kişiyi tanıyor. Bu üçünden herhangi ikisi tanışıyorsa Ada ile birlikte üçlü tamam.`,r`Hiçbiri tanışmıyorsa o üçü birbirine yabancı üçlüdür.`,r`Öbür kutu için aynı cümleleri ters çevir. Bu, **Ramsey** kuramının ilk basamağıdır.`]}]},
moduler:{ n:['11 e bölünme kuralı',r`$10\equiv-1\;(\text{mod }11)$. O hâlde $10^2\equiv1$, $10^3\equiv-1$… Basamaklar sırayla artı ve eksi alır:

$$abcd\equiv-a+b-c+d\;(\text{mod }11)$$

$2728$ için $-2+7-2+8=11\equiv0$: bölünür. ($2728=11\cdot248$.)

Kredi kartı, IBAN ve T.C. kimlik numaralarındaki son rakamlar da böyle kalan hesaplarıdır. Bir rakamı yanlış yazarsan kalan tutmaz ve sistem “hatalı numara” der.`],
 o:[{s:r`$3^{2026}$ nın son basamağı?`,c:[r`$3^1,3^2,3^3,3^4$ ün son basamakları: $3,9,7,1$. Dörtte bir tekrar.`,r`$2026=4\cdot506+2$.`,r`İkinci sıradaki: $9$.`]},
 {s:r`$3$ e bölününce $2$, $5$ e bölününce $3$, $7$ ye bölününce $2$ kalan en küçük pozitif sayı?`,c:[r`$3$ ve $7$’de kalan aynı ($2$): sayı $21k+2$ biçiminde.`,r`$2,23,44,\ldots$ içinde $5$ e bölününce $3$ kalan ilk sayı $23$.`,r`$23$. Bu soru $1500$ yıldan eski bir Çin kitabında, Sun Zi’ninkinde geçer; yöntemin adı **Çin kalan teoremi**.`]}]},
sonsuz:{ n:['Kesirleri tek sıraya dizmek',r`Pozitif kesirleri bir tabloya yaz: satır pay, sütun payda. Satır satır gidersen birinci satır hiç bitmez. **Köşegen köşegen** git: pay $+$ payda $=2$, sonra $3$, sonra $4$…

$$\frac11;\;\frac12,\frac21;\;\frac13,\frac31;\;\frac14,\frac23,\frac32,\frac41;\ldots$$

(Tekrarları atladık.) Her köşegen **sonludur**, bu yüzden her kesre er geç sıra gelir. $\frac{355}{113}$’de pay $+$ payda $=468$ olan köşegende bekliyor. Sırası geliyorsa sayılabilir demektir.`],
 o:[{s:r`Çift sayılar kümesi doğal sayılardan küçük müdür?`,c:[r`$n\mapsto2n$ eşlemesini kur: $0\to0,\;1\to2,\;2\to4,\ldots$`,r`Her çift sayıya tam bir doğal sayı düşer, açıkta kimse kalmaz.`,r`Eşit büyüklükte. Sonsuzda parça, bütüne eşit olabilir.`]},
 {s:r`Dolu Hilbert oteline, her birinde sonsuz yolcu olan sonsuz tane otobüs geldi. Herkesi nasıl yerleştirirsin?`,c:[r`Oteldeki $n$. odadakini $2^n$ numaralı odaya al.`,r`$1$. otobüsün $k$. yolcusu $3^k$, $2$. otobüsünki $5^k$, $3$. otobüsünki $7^k$… her otobüse bir asal.`,r`Çarpanlara ayırma tektir: hiçbir oda iki kişiye düşmez. Üstelik $6$, $10$, $12$ gibi sonsuz oda boş kalır.`]}]},
cantor:{ n:['Hiçbir bilgisayarın yazamayacağı sayılar',r`Bir bilgisayar programı, sonlu uzunlukta bir yazıdır. Bütün programları önce kısalar sonra uzunlar diye sıraya dizebilirsin: **sayılabilirler**.

Gerçek sayılar ise sayılamaz. Demek öyle gerçek sayılar var ki ne kadar beklersen bekle, hiçbir program onların basamaklarını yazamaz. Üstelik bunlar istisna değil, çoğunluk!

$\pi$, $e$, $\sqrt2$ hepsi hesaplanabilir. Rastgele bir gerçek sayı seçersen, $1$ olasılıkla hiçbir zaman adını koyamayacağın bir sayıdır. Turing 1936’da bu kapıdan girdi.`],
 o:[{s:r`$(0;1)$ aralığıyla $(0;10)$ aralığından hangisinde daha çok sayı var?`,c:[r`$x\mapsto10x$ eşlemesine bak.`,r`Her $x$ tek bir $10x$ e gider ve geri dönülebilir: $\frac y{10}$.`,r`Eşit. Uzunluk ile eleman sayısı ayrı kavramlardır.`]},
 {s:r`$(0;1)$ aralığını bütün gerçek sayılarla eşle.`,c:[r`Sonlu bir aralığı sonsuza uzatan bir eğri ara: tanjant, $-\frac\pi2$ ile $\frac\pi2$ arasında bütün değerleri bir kez alır.`,r`$(0;1)$ i oraya taşı: $x\mapsto\pi\left(x-\frac12\right)$.`,r`$x\mapsto\tan\left(\pi\left(x-\frac12\right)\right)$. Bir santimlik çizgide, bütün doğru kadar nokta var.`]}]},
polya:{ n:['Değişmeyeni ara',r`Bir sürü hamle var ve “şuraya ulaşılabilir mi?” diye soruluyorsa hamleleri denemeyi bırak. Her hamlede **aynı kalan** bir şey ara: toplamın tekliği, renklerin farkı, bir kalan.

Tahtada $1,2,\ldots,10$ yazıyor. İki sayı siliyor, farklarını yazıyorsun. Sonunda tek sayı kalıyor. $0$ olabilir mi? $a+b$ ile $a-b$ nin tekliği aynıdır, demek toplamın tekliği değişmez. Toplam $55$, tek. Son sayı da tek olmak zorunda: $0$ **olamaz**. Milyonlarca oyunu tek cümleyle bitirdin.`],
 o:[{s:r`Satranç tahtasının iki karşı köşesi kesildi. Kalan $62$ kare, $31$ domino taşıyla kaplanabilir mi?`,c:[r`Her domino bir siyah, bir beyaz kare kaplar.`,r`Karşı köşeler **aynı renktir**. Kesince $32$ ye $30$ kaldı.`,r`$31$ domino $31$ siyah, $31$ beyaz ister. Kaplanamaz.`]},
 {s:r`$100$ kapalı dolap var. $1$. öğrenci hepsini açıyor, $2$. öğrenci $2$ nin katlarını, $3$. öğrenci $3$ ün katlarını tersine çeviriyor… $100$. öğrenciden sonra kaç dolap açık?`,c:[r`$n$ numaralı dolap, $n$ nin bölen sayısı kadar el değiştirir.`,r`Bölenler çift çift gelir ($d$ ile $\frac nd$). Çiftin ikisi aynıysa, yani $n$ **tam kareyse** sayı tektir.`,r`Tek kez değişen açık kalır: $1,4,9,\ldots,100$.`,r`$10$ dolap.`]}]}
}); })();
