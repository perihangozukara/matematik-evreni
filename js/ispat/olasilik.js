/* İspatlar: Olasılık */
(function(){ 'use strict'; const r=String.raw;
SZ.ispat('olasilik',{
sayma:{b:'“Ve” çarpar: çarpma kuralı',y:'Sayma',v:r`Bir iş iki adımda yapılıyor: ilki $m$ yoldan, ilki ne olursa olsun ikincisi $n$ yoldan.`,g:r`Toplam $m\cdot n$ yol vardır.`,a:[
[r`Her sonucu bir çift olarak yaz: (birinci seçim, ikinci seçim).`,'İki sonuç aynıysa çiftleri de aynıdır, farklıysa farklı.'],
[r`Çiftleri $m$ satırlı, $n$ sütunlu bir tabloya koy. Her çift tam bir hücrede, her hücrede tam bir çift.`,'Bire bir eşleme.'],
[r`Her satırda $n$ hücre, $m$ satır: $m\cdot n$.`,'Tabloyu satır satır say.'],
[r`Daha çok adımda ilk ikisini tek adım say, sürdür: $n_1\cdot n_2\cdots n_k$.`,'Tümevarım.']],
s:r`“İlki ne olursa olsun” koşulu önemli. $1,2,3$ ten farklı iki rakam seçerken ikinci adımda **hangi** rakamların kaldığı değişir ama **kaç tane** kaldığı değişmez: $3\cdot2=6$.`},

permutasyon:{b:'Sıralama sayısı ve tekrarlı harfler',y:'Sayma',v:r`$n$ farklı nesne; $r\le n$. İkinci soruda nesnelerin $n_1$ tanesi, $n_2$ tanesi… kendi arasında özdeş.`,g:r`$P(n,r)=\frac{n!}{(n-r)!}$; özdeşler varsa $\frac{n!}{n_1!\,n_2!\cdots}$`,a:[
[r`Birinci yere $n$, ikinciye $n-1$, …, $r$. yere $n-r+1$ seçenek var.`,'Her yerleştirme bir nesneyi harcar.'],
[r`$n(n-1)\cdots(n-r+1)=\frac{n!}{(n-r)!}$.`,'Çarpma kuralı; eksik çarpanları pay ve paydaya ekle.'],
[r`Özdeşler için önce onları gizlice numaralandır. Artık hepsi farklı: $n!$ dizilim.`,'Hile: farklıymış gibi yap.'],
[r`Numaraları sil. Her gerçek dizilim $n_1!\cdot n_2!\cdots$ kez sayılmıştı.`,'Özdeşler kendi aralarında bu kadar biçimde yer değiştirir ve göz fark etmez.'],
[r`Böl: $\frac{n!}{n_1!\,n_2!\cdots}$.`,'Fazla sayılanı geri al.']],
s:r`MATEMATİK sözcüğünde $9$ harf var; M, A ve T ikişer kez: $\frac{9!}{2!\,2!\,2!}=45360$ dizilim.`},

kombinasyon:{b:'Binom teoremi ve Pascal kuralı',y:'Sayma',v:r`$n\ge1$ tam sayı. $\binom nk$, $n$ nesneden $k$ tane seçme sayısı.`,g:r`$$(a+b)^n=\sum_{k=0}^n\binom nka^{n-k}b^k$$

ve $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$`,a:[
[r`$(a+b)^n$, yan yana $n$ parantezdir. Açılımdaki her terim, her parantezden **bir** harf seçerek oluşur.`,'Dağılma.'],
[r`$a^{n-k}b^k$, $b$ nin tam $k$ parantezden seçildiği terimdir. Bu parantezler $\binom nk$ biçimde seçilir.`,'Kombinasyonun tanımı.'],
[r`Hepsini topla: binom açılımı.`,r`$k=0,1,\ldots,n$.`],
[r`Pascal: nesnelerden birine işaret koy. Ya seçilmiştir (kalan $n-1$’den $k-1$ tane seç) ya seçilmemiştir ($n-1$’den $k$ tane).`,r`Bu iki durum ayrıktır ve her şeyi kapsar.`],
[r`Topla: $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$.`,'“Veya” toplar.']],
s:r`$a=b=1$ koy: $\binom n0+\binom n1+\cdots+\binom nn=2^n$. Tek bir hesap yapmadan, yalnızca **ne saydığına** bakarak.`},

olasilik:{b:'İki olayın birleşimi',y:'Sayma',v:r`$A$ ve $B$ iki olay. Aynı anda olamayan olayların olasılıkları toplanır; $P(\text{her şey})=1$.`,g:r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$ ve $P(A')=1-P(A)$`,a:[
[r`$A\cup B$, birbirine değmeyen üç parçadır: yalnız $A$, ikisi birden, yalnız $B$.`,'Şekle bak.'],
[r`$P(A)=P(\text{yalnız }A)+P(A\cap B)$.`,'Ayrık parçalar toplanır.'],
[r`$P(B)=P(\text{yalnız }B)+P(A\cap B)$.`,'Aynı neden.'],
[r`Topla: $P(A)+P(B)=P(A\cup B)+P(A\cap B)$.`,'Kesişim iki kez sayıldı.'],
[r`$A$ ve $A'$ ayrıktır, birlikte her şeydir: $P(A)+P(A')=1$.`,'İkinci cümle.']],
s:r`“En az bir” sorularında $1-P(\text{hiç})$ hilesinin dayanağı son adımdır.`,
al:[-2.3,2.3,-1.35,1.45],c(S){ const A=[-.62,0],B=[.62,0]; S.c(A,1.1,1,3,1,.25); S.c(B,1.1,2,3,2,.25); S.y([-1.15,0],'yalnız A','o','m',.92); S.y([1.15,0],'yalnız B','o','m',.92); S.y([0,0],'ikisi','o','m',.92); S.y([-1.2,1.05],'A','u'); S.y([1.2,1.05],'B','u'); }},

kosullu:{b:'Bağımsızlık tümleyene de geçer',y:'Doğrudan',v:r`$A$ ve $B$ bağımsız: $P(A\cap B)=P(A)\cdot P(B)$.`,g:r`$A$ ile $B'$ de, $A'$ ile $B'$ de bağımsızdır.`,a:[
[r`$A$ ikiye ayrılır: $P(A)=P(A\cap B)+P(A\cap B')$.`,r`$B$ ya olur ya olmaz.`],
[r`$P(A\cap B')=P(A)-P(A)P(B)$.`,'Hipotez.'],
[r`$=P(A)\left(1-P(B)\right)=P(A)\cdot P(B')$.`,'Ortak çarpan. Birinci cümle bitti.'],
[r`Aynı ispatı $B'$ ile $A$ çiftine uygula: $A'$ ile $B'$ de bağımsız.`,'Az önce kanıtladığımızı hipotez yaptık.'],
[r`$P(B)>0$ ise $P(A|B)=\frac{P(A)P(B)}{P(B)}=P(A)$: $B$ yi öğrenmek $A$ hakkında **hiçbir şey** söylemez.`,'Koşullu olasılığın tanımı.']],
s:r`Bağımsız ile **ayrık** karıştırılır. İkisi de olabilen iki olay ayrıksa biri olunca öbürü kesin olmaz: bu, bağımlılığın en uç hâlidir.`},

monty:{b:'Kapıyı değiştiren üçte iki kazanır',y:'Hâllere ayırma',v:'Ödül üç kapının birinde, eşit olasılıkla. Sunucu yeri **bilir** ve her zaman senin seçmediğin **boş** bir kapıyı açar.',g:r`$P(\text{değiştir ve kazan})=\frac23$`,a:[
[r`İlk seçimin doğru olma olasılığı $\frac13$, yanlış olma olasılığı $\frac23$.`,'Üç kapı, eşit olasılık.'],
[r`**İlk seçim doğruysa** değiştiren kaybeder.`,'Ödülü bırakıp gitti.'],
[r`**İlk seçim yanlışsa** kalan iki kapıdan birinde ödül vardır. Sunucu öbürünü, boş olanı açmak **zorundadır**. Kapalı kalan kapı ödüllüdür: değiştiren kazanır.`,'Hipotez: sunucu biliyor ve boş kapı açıyor.'],
[r`Demek değiştiren, tam olarak ilk seçimi yanlış olduğunda kazanır: $\frac23$.`,'1. adım.']],
s:r`İspat sunucunun **bildiğine** dayanır. Rastgele açsaydı ve kapı şans eseri boş çıksaydı olasılık $\frac12$ olurdu. Hipotez değişti, sonuç değişti.`},

istatistik:{b:'Örneklemde neden n − 1’e bölünür?',y:'Doğrudan',v:r`$X_1,\ldots,X_n$ bağımsız; hepsinin ortalaması $\mu$, varyansı $\sigma^2$. $\bar X$ örneklemin ortalaması.`,g:r`$$E\left[\sum(X_i-\bar X)^2\right]=(n-1)\sigma^2$$`,a:[
[r`$\mu=0$ alabiliriz.`,'Bütün sayıları aynı miktarda kaydırmak farkları değiştirmez.'],
[r`$\sum(X_i-\bar X)^2=\sum X_i^2-n\bar X^2$.`,r`Kareyi aç, $\sum X_i=n\bar X$ kullan.`],
[r`$E\left[\sum X_i^2\right]=n\sigma^2$.`,r`$\mu=0$ iken $E[X_i^2]=\sigma^2$.`],
[r`$E\left[\bar X^2\right]=\frac1{n^2}\cdot n\sigma^2=\frac{\sigma^2}n$.`,r`Çapraz terimler $E[X_iX_j]=0$: bağımsızlar ve ortalamaları $0$.`],
[r`$n\sigma^2-n\cdot\frac{\sigma^2}n=(n-1)\sigma^2$.`,'2., 3. ve 4. adım.'],
[r`Demek $n-1$ e bölünce **ortalama olarak** tam $\sigma^2$ çıkar.`,r`$n$ ye bölmek sistemli biçimde küçük tahmin eder.`]],
s:r`Sezgisi: $\bar X$, verinin kendisinden hesaplandığı için veriye gerçek ortalamadan daha yakındır. Farklar olduğundan küçük çıkar; $n-1$ bunu tam olarak onarır.`},

normal:{b:'Çan eğrisinin altındaki alan',y:'Sayma',v:r`$I=\int_{-\infty}^{\infty}e^{-x^2/2}\,dx$`,g:r`$I=\sqrt{2\pi}$. Bu yüzden çan eğrisinin önünde $\frac1{\sigma\sqrt{2\pi}}$ durur.`,a:[
[r`İntegral sonludur: $(|x|-1)^2\ge0$ olduğu için $e^{-x^2/2}\le e^{1/2-|x|}$.`,'Sağdaki fonksiyonun alanı sonlu.'],
[r`Aynı sayıyı iki kez çarp:

$$I^2=\iint e^{-(x^2+y^2)/2}\,dx\,dy$$`,'Biri yatay, biri dikey eksende. Üç boyutlu bir tepe oldu.'],
[r`Tepenin hacmini dilim dilim değil **halka halka** say. Yarıçapı $\rho$, kalınlığı $d\rho$ olan halkanın alanı $2\pi\rho\,d\rho$:

$$I^2=\int_0^\infty e^{-\rho^2/2}\cdot2\pi\rho\,d\rho$$`,r`$x^2+y^2=\rho^2$: yükseklik yalnız uzaklığa bağlı.`],
[r`$I^2=2\pi\left[-e^{-\rho^2/2}\right]_0^\infty=2\pi$.`,r`$\rho$ çarpanı sayesinde integral artık kolay: $u=\frac{\rho^2}2$.`],
[r`$I>0$, demek $I=\sqrt{2\pi}$. $z=\frac{x-\mu}\sigma$ koyunca toplam olasılık tam $1$ olur.`,'Değişken değiştirme.']],
s:r`$e^{-x^2/2}$ nin bilinen fonksiyonlarla yazılan bir ters türevi **yoktur**. Tek boyutta kapalı olan kapı, iki boyuta çıkınca açılıyor.`},

montecarlo:{b:'Çok atarsan oran, olasılığa yaklaşır',y:'Doğrudan',v:r`$n$ bağımsız deneme, her birinde başarı olasılığı $p$. Başarı sayısı $K$.`,g:r`Her $\varepsilon>0$ için

$$P\left(\left|\frac Kn-p\right|\ge\varepsilon\right)\le\frac1{4n\varepsilon^2}$$`,a:[
[r`$Y\ge0$ ise $P(Y\ge t)\le\frac{E[Y]}t$.`,r`$Y\ge t$ olan durumlar ortalamaya en az $t\cdot P(Y\ge t)$ katar (Markov).`],
[r`$Y=\left(\frac Kn-p\right)^2$ al. $E[Y]=\frac{p(1-p)}n$.`,r`Tek denemenin varyansı $p(1-p)$; bağımsızlarda varyanslar toplanır, $n^2$ ye bölünür.`],
[r`$p(1-p)\le\frac14$.`,r`$\left(p-\frac12\right)^2\ge0$ ı aç.`],
[r`$t=\varepsilon^2$ koy: olasılık en çok $\frac1{4n\varepsilon^2}$.`,'1., 2. ve 3. adım.'],
[r`$n$ büyüdükçe sağ taraf $0$ a gider: büyük sapma neredeyse imkânsız olur.`,'Büyük sayılar yasası.']],
s:r`Hatayı $10$ kat küçültmek için $100$ kat çok nokta gerekir: sınırda $n\varepsilon^2$ var. Monte Carlo yavaş ama şaşmazdır.`}
}); })();
