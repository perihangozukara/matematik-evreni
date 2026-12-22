(function(){ 'use strict'; const r=String.raw;
SZ.derin('olasilik',{
sayma:{ n:['Bazen tersini saymak daha kolaydır',r`“En az bir” geçen sorularda istenen durumlar dağınıktır: bir tane, iki tane, üç tane… Tersi ise tek bir durumdur: **hiç**.

$$\text{en az bir}=\text{hepsi}-\text{hiç}$$

İki özelliğin birleşimini sayarken de aynı dikkat gerekir. $A$ yı say, $B$ yi say, topla; ikisinde birden olanları iki kez saydın, bir kez çıkar. Üç kümede ise bir kez fazla çıkarırsın ve geri eklemen gerekir. Buna **dâhil etme-dışlama** denir.`],
 o:[{s:r`$4$ haneli kaç şifrede en az bir rakam tekrar eder?`,c:[r`Hepsi: $10^4=10.000$.`,r`Hiç tekrar etmeyen: $10\cdot9\cdot8\cdot7=5040$.`,r`$10.000-5040=4960$. Neredeyse yarısı.`]},
 {s:r`$1$ den $1000$ e kadar kaç sayı $3$ e ya da $5$ e bölünür?`,c:[r`$3$ ün katları $333$, $5$ in katları $200$.`,r`İkisine birden bölünenler $15$ in katları: $66$.`,r`$333+200-66=467$.`]}]},
permutasyon:{ n:[r`$0!$ neden $1$?`,r`$n!$, $n$ nesneyi sıraya dizmenin yol sayısı. Hiç nesne yoksa kaç dizilim var? Bir tane: **boş sıra**. Hiçbir şey yapmamanın tek yolu vardır.

Kural da bunu ister: $n!=n\cdot(n-1)!$ olduğundan $1!=1\cdot0!$, yani $0!=1$.

Yuvarlak masada $n$ e bölmemizin sebebi de saymadır. Herkes bir sandalye kayınca kimsenin komşusu değişmez; aynı oturuş, düz sıralamada $n$ kez sayılmıştır: $\frac{n!}n=(n-1)!$.`],
 o:[{s:r`$5$ arkadaş yan yana dizilecek. Ali ile Berk ayrılmıyor. Kaç diziliş var?`,c:[r`İkisini iple bağla, tek kişi say: $4$ “kişi” $4!=24$ yolla dizilir.`,r`İp içinde Ali-Berk ya da Berk-Ali: $2$ yol.`,r`$48$.`]},
 {s:r`$6$ kişi sıraya girecek; belirli $3$ kişiden hiçbiri birbirinin yanında olmasın. Kaç diziliş?`,c:[r`Önce öbür $3$ kişiyi diz: $3!=6$.`,r`Aralarında ve uçlarda $4$ boşluk oluştu. Üçünü farklı boşluklara koy: $4\cdot3\cdot2=24$.`,r`$6\cdot24=144$.`]}]},
kombinasyon:{ n:[r`Pascal satırının toplamı neden $2^n$?`,r`$n$ kişilik gruptan herhangi büyüklükte bir ekip kur. İki yoldan say.

**Birinci yol:** ekip $0$, $1$, $2$… kişilik olabilir: $\binom n0+\binom n1+\cdots+\binom nn$.

**İkinci yol:** kişileri tek tek çağır, “geliyor musun?” diye sor. Her biri evet ya da hayır der: $2\cdot2\cdots2=2^n$.

Aynı şeyi saydın, sonuçlar eşit. **Çift sayma** denen bu hile, formülle bir sayfa süren kanıtları bir cümleye indirir.`],
 o:[{s:r`Sekizgenin kaç köşegeni vardır?`,c:[r`$8$ köşeden ikisini seçince bir doğru parçası: $\binom82=28$.`,r`Bunların $8$ i kenardır.`,r`$20$ köşegen.`]},
 {s:r`$x+y+z=10$ denkleminin negatif olmayan kaç tam sayı çözümü vardır?`,c:[r`$10$ yıldız çiz, araya $2$ çubuk koy. Çubuklar yıldızları üç gruba böler.`,r`$12$ yerin hangi ikisi çubuk? $\binom{12}2$.`,r`$66$. Aynı düşünce “$10$ topu $3$ kutuya dağıt” sorusudur.`]}]},
olasilik:{ n:['Neden toplamda 1 eder?',r`Bütün sonuçların olasılıkları toplamı $1$ olmalı, çünkü “bir şey olacak” kesindir. Geri kalan her kural bundan çıkar.

$A$ ile $A'$ birlikte her şeyi kaplar ve kesişmezler: $P(A)+P(A')=1$.

Kesişen iki olayda toplamak, ortak parçayı iki kez sayar: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Rus matematikçi **Kolmogorov** 1933’te bütün olasılık kuramını yalnız üç cümle üzerine kurdu: olasılık negatif olmaz, tümü $1$ dir, ayrık olaylar toplanır.`],
 o:[{s:r`İki zar atılıyor. Toplamın en az $10$ olma olasılığı?`,c:[r`$36$ eş olasılıklı sonuç var.`,r`$10$: üç yol, $11$: iki yol, $12$: bir yol. Toplam $6$.`,r`$\frac6{36}=\frac16$.`]},
 {s:r`$23$ kişilik bir sınıfta en az iki kişinin doğum gününün aynı olma olasılığı? ($365$ gün eşit kabul edilsin.)`,c:[r`Tersini bul: hepsi farklı. $\frac{365}{365}\cdot\frac{364}{365}\cdots\frac{343}{365}$.`,r`Bu çarpım yaklaşık $0,493$.`,r`$1-0,493\approx0,507$. Yarıdan fazla! Kişi değil **çift** say: $\binom{23}2=253$ çift var.`]}]},
kosullu:{ n:['Bayes formülü tek bir dikdörtgendir',r`$A$ ve $B$ nin birlikte olma olasılığını iki sırayla yazabilirsin:

$$P(A)\,P(B|A)=P(A\cap B)=P(B)\,P(A|B)$$

İki ucu eşitle, $P(B)$ ye böl: Bayes çıktı. Zor olan formül değil, **okun yönü**: $P(\text{belirti}|\text{hastalık})$ ile $P(\text{hastalık}|\text{belirti})$ çok farklı sayılardır.

Bayes, yeni bilgi gelince inancını ne kadar değiştirmen gerektiğini söyler. İstenmeyen e-posta süzgeçleri uzun süre tam olarak bununla çalıştı.`],
 o:[{s:r`Torbada $3$ kırmızı, $2$ mavi top var. Geri koymadan iki top çekiliyor. İkisinin de kırmızı olma olasılığı?`,c:[r`İlki kırmızı: $\frac35$.`,r`Artık torbada $4$ top, $2$ si kırmızı: $\frac24$.`,r`$\frac35\cdot\frac12=\frac3{10}$.`]},
 {s:r`Ürünlerin $\%60$ ını A makinesi ($\%2$ bozuk), $\%40$ ını B ($\%5$ bozuk) yapıyor. Eline bozuk bir ürün geldi. B’den gelmiş olma olasılığı?`,c:[r`$1000$ ürün düşün: A’dan $600$, $12$ si bozuk. B’den $400$, $20$ si bozuk.`,r`Toplam $32$ bozuk ürün var.`,r`$\frac{20}{32}=\frac58$. B daha az üretiyor ama bozukların çoğu onun.`]}]},
monty:{ n:['Sunucu bilmeseydi?',r`Sunucunun arabanın yerini **bilmesi** her şeydir. Diyelim ki bilmiyor, rastgele bir kapı açtı ve şans eseri keçi çıktı.

Araba sende ($\frac13$): keçi göstermesi kesin. Araba sende değil ($\frac23$): keçi gösterme ihtimali $\frac12$. Yani “keçi çıktı” bilgisiyle:

$$P(\text{sende})=\frac{\frac13\cdot1}{\frac13\cdot1+\frac23\cdot\frac12}=\frac12$$

Bu kez değiştirmek fark etmez! Aynı görüntü, farklı olasılık. Bir bilginin değeri, **nasıl elde edildiğine** bağlıdır.`],
 o:[{s:r`$4$ kapı var. Seçiyorsun, sunucu bildiği $1$ boş kapıyı açıyor. Kalan iki kapıdan birine geçersen kazanma olasılığın?`,c:[r`İlk seçimin $\frac14$. Diğerlerinin toplamı $\frac34$.`,r`Boş kapı açılınca $\frac34$, iki kapıya paylaşılır.`,r`$\frac38$. Kalmaktan ($\frac14$) yine iyi.`]},
 {s:r`Bir ailenin iki çocuğu var ve en az birinin kız olduğunu biliyorsun. İkisinin de kız olma olasılığı?`,c:[r`Eş olasılıklı dört durum: KK, KE, EK, EE.`,r`“En az biri kız” bilgisi EE’yi siler; üç durum kalır.`,r`$\frac13$. “Büyük çocuk kız” deseydik $\frac12$ olurdu.`]}]},
istatistik:{ n:['Ortalama neyi en küçük yapar?',r`Verileri tek bir $m$ sayısıyla özetleyeceksin. Hataların **karelerinin** toplamını en küçük yapmak istersen:

$$\sum(x_i-m)^2\;\text{nin türevi}\;-2\sum(x_i-m)=0\;\Rightarrow\;m=\bar x$$

Hataların **mutlak değerlerini** toplarsan cevap ortanca olur. Kare, uzaktaki değeri çok ağır cezalandırır; bu yüzden ortalama aykırı değere koşar, ortanca yerinden kıpırdamaz. Gelir dağılımında ortancaya bakılmasının sebebi budur.`],
 o:[{s:r`$20$ kişilik sınıfın ortalaması $70$, $30$ kişilik sınıfınki $80$. İkisinin birlikte ortalaması?`,c:[r`Ortalamaların ortalaması olmaz, sınıflar eşit değil.`,r`Toplam puan: $20\cdot70+30\cdot80=3800$.`,r`$\frac{3800}{50}=76$.`]},
 {s:r`Bir veri kümesinin ortalaması $40$, standart sapması $5$. Her değer $2$ ile çarpılıp $3$ eklenirse yeni ortalama ve sapma?`,c:[r`Ortalama aynı işlemden geçer: $2\cdot40+3=83$.`,r`Hepsini $3$ kaydırmak yayılmayı değiştirmez. $2$ ile çarpmak uzaklıkları ikiye katlar.`,r`Ortalama $83$, sapma $10$.`]}]},
normal:{ n:[r`$z$ puanı: her çanı tek bir çana indirmek`,r`Boylar santimetre, notlar puan, ağırlıklar gram. Hepsinin çanı farklı ama **şekli** aynı. $z=\frac{x-\mu}\sigma$ yazınca ortalama $0$, sapma $1$ olur. $z$, “ortalamadan kaç sapma uzaktasın?” sorusunun cevabıdır ve birimi yoktur.

Böylece bir matematik notuyla bir koşu süresini karşılaştırabilirsin. Dikkat: her veri çan değildir. Gelirler, deprem büyüklükleri, takipçi sayıları uzun kuyrukludur; orada bu yüzdeler yanıltır.`],
 o:[{s:r`Boy ortalaması $170$ cm, sapması $8$ cm. $162$ ile $178$ cm arasında yaklaşık yüzde kaç kişi vardır?`,c:[r`$\frac{162-170}8=-1$ ve $\frac{178-170}8=1$.`,r`Ortalamadan bir sapma aşağı ve yukarı.`,r`Yaklaşık $\%68$.`]},
 {s:r`$10.000$ kişilik sınavda ortalama $50$, sapma $15$. Dağılım normalse $80$ in üstünde yaklaşık kaç kişi vardır?`,c:[r`$z=\frac{80-50}{15}=2$.`,r`$\pm2$ sapma arasında yaklaşık $\%95,4$; dışarıda $\%4,6$, yarısı üstte: $\%2,3$.`,r`Yaklaşık $230$ kişi.`]}]},
montecarlo:{ n:[r`Hata neden $\frac1{\sqrt n}$ kadar?`,r`Bağımsız denemelerin **varyansları** (sapmanın karesi) toplanır. $n$ denemede toplamın varyansı $n\sigma^2$, sapması $\sqrt n\,\sigma$ olur. Ortalama almak için $n$ ye bölersin:

$$\frac{\sqrt n\,\sigma}n=\frac\sigma{\sqrt n}$$

Rastgele hatalar birbirini kısmen götürür ama tamamen değil. Anket şirketlerinin yaklaşık $1000$ kişiyle yetinmesinin sebebi bu: hata $\frac1{\sqrt{1000}}\approx\%3$. Bunu $\%1,5$ e indirmek için $4000$ kişi gerekir.`],
 o:[{s:r`Bir benzetimde hatayı $10$ kat küçültmek istiyorsun. Deneme sayısı kaç kat artmalı?`,c:[r`$\frac1{\sqrt{kn}}=\frac1{10}\cdot\frac1{\sqrt n}$.`,r`$\sqrt k=10$.`,r`$100$ kat.`]},
 {s:r`$0$ ile $1$ arasından rastgele iki sayı seçiliyor. Farklarının $\frac13$ ten küçük olma olasılığı?`,c:[r`Sayıları $(x;y)$ olarak birim karede bir nokta say. Olasılık bir alandır.`,r`İstenmeyen: köşelerdeki iki dik üçgen, dik kenarları $\frac23$. Toplam alanları $\left(\frac23\right)^2=\frac49$.`,r`$1-\frac49=\frac59$.`]}]}
}); })();
