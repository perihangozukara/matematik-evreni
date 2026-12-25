/* Evren kaydı: tema, konum, ders listesi ve kavram bağlantıları */
(function(){
'use strict';
const D=(id,ad,sim,ne,on='')=>({id,ad,sim,ne,on:on?on.split(' '):[]});
const T=(koyu,zemin,panel,murekkep,soluk,a1,a2,a3)=>({koyu,zemin,panel,murekkep,soluk,a1,a2,a3,izgara:SZ.c2.saydam(murekkep,koyu?.1:.1),eksen:SZ.c2.saydam(murekkep,.5),cizgi:SZ.c2.saydam(murekkep,.18)});
const E=(id,ad,duzey,soz,tema,dersler=[],oz={})=>({id,ad,duzey,soz,tema,dersler,...oz});
SZ.evrenler=[
E('minik','Minik Kâşifler','3–7 yaş','Say, eşleştir, patlat. Okuma bilmeyen de oynar, sesli anlatır.',T(false,'#D8F0FF','#FFFFFF','#17305C','#4B6592','#D6336C','#1C7ED6','#2B8A3E'),[],{ozel:'minik'}),
E('sayilar','Sayılar Gezegeni','Temel','Sıfırdan başla: sayının ne olduğunu gör, dört işlemi elinle yap.',T(false,'#FFF1CC','#FFFAEC','#3B1D06','#7F5B36','#C2410C','#0F6FA8','#6B8E00'),[
 D('basamak','Sayılar ve basamak değeri','10','Bir rakamın değeri neden yerine göre değişir?'),
 D('toplama','Toplama ve çıkarma','＋','Sayı doğrusunda ileri ve geri zıpla.','sayilar/basamak'),
 D('carpma','Çarpma bir alandır','×','Çarpım tablosu aslında bir dikdörtgenler atlası.','sayilar/toplama'),
 D('bolme','Bölme ve kalan','÷','Paylaştır, artanı gör.','sayilar/carpma'),
 D('negatif','Negatif sayılar','−3','Sıfırın altında ne var?','sayilar/toplama'),
 D('kesir','Kesirler','¾','Bütünü parçala, parçaları topla.','sayilar/bolme'),
 D('yuzde','Ondalık ve yüzde','%','Aynı sayının üç kıyafeti: kesir, ondalık, yüzde.','sayilar/kesir'),
 D('asal','Asal sayılar','7','Sayıların atomlarını eleyerek bul.','sayilar/bolme'),
 D('ebob','EBOB ve EKOK','∩','Kareyle döşe, dişlileri buluştur.','sayilar/asal'),
 D('us','Üslü sayılar','2ⁿ','Bir kâğıdı 42 kez katlarsan ne olur?','sayilar/carpma'),
 D('kok','Köklü sayılar','√','Alanı bilinen karenin kenarını bul.','sayilar/us')]),
E('zihin','Zihin Dojosu','Temel → Orta','Zihnindeki abaküsü kur. Büyük işlemleri saniyeler içinde yapmanın yolları.',T(true,'#2A0E0B','#3B1713','#FBE9DD','#C99F8E','#E8894A','#5B9BE0','#D45A7E'),[],{ozel:'zihin'}),
E('cebir','Cebir Ormanı','Temel → Orta','Bilinmeyene bir harf ver, dengeyi bozmadan izini sür.',T(true,'#0F2B24','#17392F','#ECF5EA','#9CBBAA','#EDBB3A','#4BA3EA','#E8705A'),[
 D('degisken','Harfler neden var?','x','Bir örüntünün 1000. adımını saymadan bul.','sayilar/toplama'),
 D('denklem','Denklem bir terazidir','=','İki kefeye aynı şeyi yap, denge bozulmaz.','cebir/degisken sayilar/negatif'),
 D('oran','Oran ve orantı','a:b','Büyüt, küçült, şekil bozulmasın.','sayilar/kesir'),
 D('ozdeslik','Özdeşlikler','(a+b)²','Formülü ezberleme, kareyi kes ve gör.','cebir/degisken sayilar/us'),
 D('carpan','Çarpanlara ayırma','( )( )','Karolarla dikdörtgen kur.','cebir/ozdeslik'),
 D('ikinci','İkinci derece denklem','Δ','Kareye tamamla, formül kendiliğinden çıksın.','cebir/carpan sayilar/kok'),
 D('esitsizlik','Eşitsizlik ve mutlak değer','|x|','Tek bir sayı değil, bir aralık ara.','cebir/denklem'),
 D('sistem','Denklem sistemleri','{','İki doğru nerede buluşuyor?','cebir/denklem'),
 D('polinom','Polinomlar','P(x)','Kökleri sürükle, eğriyi bük.','cebir/carpan'),
 D('dizi','Diziler ve seriler','Σ','Küçük Gauss’un sınıfı şaşırtan toplamı.','cebir/degisken')]),
E('geometri','Geometri Atölyesi','Temel → Orta','Pergel, cetvel ve merak. Her teorem elinde hareket eder.',T(true,'#0F357F','#17418F','#F2F6FF','#A9C1EE','#F2B02C','#58B8E8','#EE6A93'),[
 D('aci','Açılar','∠','İki ışın, sonsuz yön.'),
 D('ucgen','Üçgenin iç açıları','△','Köşeleri kopar, düz bir çizgi yap.','geometri/aci'),
 D('pisagor','Pisagor teoremi','a²+b²','Dört üçgeni kaydır, ispat gözünün önünde.','geometri/ucgen sayilar/kok'),
 D('benzerlik','Benzerlik','∼','Bir çubukla piramidin boyunu ölç.','geometri/ucgen cebir/oran'),
 D('alan','Alanlar','▱','Şekli kaydır, alan değişmez.','sayilar/carpma'),
 D('cember','Çember ve π','π','Daireyi dilimle, dikdörtgen yap.','geometri/alan'),
 D('cevre','Çevre açı','◠','Noktayı gezdir, açı aynı kalır.','geometri/cember geometri/aci'),
 D('analitik','Analitik geometri','(x,y)','Şekle adres ver, cebirle çöz.','geometri/pisagor cebir/denklem'),
 D('kati','Katı cisimler','⬡','Beş kusursuz cisim ve bir küre.','geometri/alan'),
 D('donusum','Dönüşüm ve simetri','✶','Çizdiğin her çizgi bir kar tanesine dönüşsün.','geometri/aci')]),
E('fonksiyonlar','Fonksiyon Takımadaları','Orta','Giren, çıkan ve aradaki kural. Grafikleri elinle bük.',T(false,'#F1F6EF','#FFFFFF','#11302F','#51706C','#D7263D','#00856A','#3C5BD0'),[
 D('makine','Fonksiyon makinesi','f','Bir sayı at, kuralı tahmin et.','cebir/degisken'),
 D('dogrusal','Doğrusal fonksiyon','mx+n','Eğim nedir, neyi anlatır?','fonksiyonlar/makine geometri/analitik'),
 D('parabol','Parabol','x²','Atılan her topun çizdiği eğri.','fonksiyonlar/dogrusal cebir/ikinci'),
 D('donusum','Grafik dönüşümleri','f(x−h)','Kaydır, esnet, ters çevir.','fonksiyonlar/parabol'),
 D('bileske','Bileşke ve ters fonksiyon','f∘g','Makineleri art arda bağla, sonra geri sar.','fonksiyonlar/makine'),
 D('ustel','Üstel fonksiyon','eˣ','Büyüme hızı kendisi olan fonksiyon.','sayilar/us fonksiyonlar/donusum'),
 D('logaritma','Logaritma','log','Devasa sayıları avucuna sığdır.','fonksiyonlar/ustel fonksiyonlar/bileske'),
 D('parcali','Parçalı ve mutlak değer','⌊x⌋','Kural yolda değişirse?','fonksiyonlar/dogrusal cebir/esitsizlik')]),
E('trigonometri','Dalga Denizi','Orta → İleri','Üçgenden çembere, çemberden dalgaya. Ses de buradan geçer.',T(true,'#042F3A','#0A3F4C','#E6FAF8','#8FC0C2','#22B8A0','#F0785F','#6C93F0'),[
 D('oran','Dik üçgende oranlar','sin','Açı aynıysa oran da aynıdır.','geometri/benzerlik geometri/pisagor'),
 D('cember','Birim çember','◯','Noktayı döndür, sinüs ve kosinüs doğsun.','trigonometri/oran geometri/analitik'),
 D('radyan','Radyan','2π','Açıyı yarıçapla ölç.','trigonometri/cember geometri/cember'),
 D('dalga','Dalgalar','∿','Dönen nokta dalgaya dönüşür. Sesini aç.','trigonometri/radyan fonksiyonlar/donusum'),
 D('ozdeslik','Trigonometrik özdeşlikler','s²+c²','Pisagor kılık değiştirmiş.','trigonometri/cember'),
 D('toplam','Toplam ve iki kat açı','α+β','İki açıyı üst üste koy.','trigonometri/ozdeslik'),
 D('teorem','Sinüs ve kosinüs teoremleri','abc','Dik olmayan üçgeni de çöz.','trigonometri/oran'),
 D('fourier','Fourier: her şey dalgadır','∑∿','Bir şekil çiz, dönen çemberler onu yeniden çizsin.','trigonometri/dalga cebir/dizi')]),
E('olasilik','Olasılık Bahçesi','Orta','Şans kuralsız değildir. Zarı at, düzeni gör.',T(false,'#FFECE6','#FFF9F6','#3A1220','#835361','#C81E4A','#1F6FD1','#B07400'),[
 D('sayma','Sayma kuralı','⑂','Üç tişört, iki pantolon: kaç kombin?','sayilar/carpma'),
 D('permutasyon','Permütasyon','n!','Sıra önemliyse.','olasilik/sayma'),
 D('kombinasyon','Kombinasyon ve Pascal','C(n,r)','Sıra önemsizse.','olasilik/permutasyon'),
 D('olasilik','Olasılık','P(A)','Bin kez zar at, kuram haklı mı?','olasilik/sayma sayilar/kesir'),
 D('kosullu','Koşullu olasılık ve Bayes','P(A|B)','Test pozitif çıktı. Ne kadar korkmalısın?','olasilik/olasilik'),
 D('monty','Monty Hall','3→2','Kapını değiştirmeli misin?','olasilik/kosullu'),
 D('istatistik','Ortalama ve sapma','σ','Bir sayı yığınını iki sayıyla anlat.','sayilar/bolme'),
 D('normal','Normal dağılım','⌒','Toplar düşer, çan eğrisi çıkar.','olasilik/istatistik olasilik/kombinasyon'),
 D('montecarlo','Rastgelelikle hesap','⁘','Dart atarak π’yi bul.','olasilik/olasilik geometri/cember')]),
E('dusunme','Mantık Kalesi','Orta','Doğru olduğunu nasıl bilirsin? İspatın ve sonsuzluğun kapısı.',T(true,'#1B1548','#27205E','#F1EEFF','#ACA4DE','#D9A62E','#5E93F0','#E0608F'),[
 D('onerme','Önermeler ve mantık','p∧q','Lamba yanar ya da yanmaz.'),
 D('kume','Kümeler','A∩B','Bölgelere tıkla, işlemi bul.','dusunme/onerme'),
 D('tumevarim','Tümevarım','n→n+1','İlk domino düşerse hepsi düşer.','cebir/dizi dusunme/onerme'),
 D('celiski','Çelişkiyle ispat','⊥','√2 neden kesir olamaz?','sayilar/kok dusunme/onerme'),
 D('guvercin','Güvercin yuvası','n+1','İstanbul’da saç sayısı aynı iki kişi var. Kesin.','dusunme/onerme'),
 D('moduler','Modüler aritmetik','mod','Saat matematiği ve çarpım tablosunun gizli çiçekleri.','sayilar/bolme'),
 D('sonsuz','Hilbert Oteli','∞','Dolu otele bir kişi daha.','dusunme/kume'),
 D('cantor','Cantor’un köşegeni','ℵ','Bazı sonsuzluklar daha büyüktür.','dusunme/sonsuz dusunme/celiski'),
 D('polya','Problem çözme sanatı','?','Takılınca ne yapmalı? Polya’nın dört adımı.')]),
E('lgs','LGS Üssü','8. sınıf','On iki konu, sınırsız özgün soru, süreli deneme. Eksik kalan dersi sana o söyler.',T(false,'#F3EFFF','#FFFFFF','#21163F','#5F5480','#6334D1','#C2410C','#0B7A5C'),[],{ozel:'lgs'}),
E('yks','YKS Üssü','Sınav','Soru tipini tanı, stratejini seç, sınırsız özgün soruyla dene.',T(false,'#FFF6F8','#FFFFFF','#2B1420','#77535F','#D6145F','#0B6BB5','#2E7D32'),[],{ozel:'yks'}),
E('analiz','Analiz Zirvesi','İleri','Değişimin ve birikimin matematiği: limit, türev, integral.',T(true,'#2A1030','#3A1942','#FBEAF6','#C59CC4','#F08A24','#D9538F','#4C9BE8'),[
 D('limit','Limit','lim','Yaklaş, yaklaş ama dokunma.','fonksiyonlar/makine'),
 D('turev','Türev','dy/dx','Tam şu anda ne kadar hızlısın?','analiz/limit fonksiyonlar/dogrusal'),
 D('kurallar','Türev kuralları','f′','Bir eğri ve onun hız günlüğü.','analiz/turev fonksiyonlar/bileske'),
 D('ekstremum','En iyisini bulmak','max','En büyük kutuyu kes.','analiz/kurallar'),
 D('integral','İntegral','∫','Sonsuz ince dikdörtgen, tek bir alan.','analiz/limit geometri/alan'),
 D('temel','Analizin temel teoremi','F′=f','Türev ile integral neden terstir?','analiz/integral analiz/kurallar'),
 D('teknik','İntegral teknikleri','u·v','Değişken değiştir, parçala, yönet.','analiz/temel'),
 D('donel','Dönel cisimler','⟲','Eğriyi döndür, vazoyu gör.','analiz/integral geometri/kati'),
 D('taylor','Taylor polinomları','xⁿ/n!','Sinüsü yalnız çarpma ve toplamayla taklit et.','analiz/kurallar cebir/polinom'),
 D('seri','Sonsuz seriler','Σ∞','Sonsuz terim topla, sonlu sonuç bul. Bazen.','analiz/limit cebir/dizi'),
 D('diferansiyel','Diferansiyel denklemler','y′=','Kuralı ver, geleceği çiz.','analiz/temel fonksiyonlar/ustel'),
 D('coklu','Çok değişkenli analiz','∇f','Dağda en dik yol hangisi?','analiz/ekstremum lineer/vektor')]),
E('lineer','Vektör Şehri','İleri','Uzayı esnet, döndür, katla. Yapay zekânın ve 3B grafiğin dili.',T(false,'#E1E9F1','#F7FAFD','#0E2238','#4D647C','#0A55E0','#D9480F','#7A3FC4'),[
 D('vektor','Vektörler','→','Yönü olan sayılar.','geometri/analitik'),
 D('matris','Matris bir dönüşümdür','[ ]','İki oku çek, bütün uzay gelsin.','lineer/vektor cebir/sistem'),
 D('determinant','Determinant','det','Alan kaç katına çıktı?','lineer/matris geometri/alan'),
 D('carpim','Matris çarpımı','AB','Sıra değişirse sonuç değişir.','lineer/matris fonksiyonlar/bileske'),
 D('ozdeger','Özdeğer ve özvektör','λ','Yönünü hiç değiştirmeyen oklar.','lineer/determinant cebir/ikinci'),
 D('karmasik','Karmaşık sayılar','i','−1’in karekökü bir dönüştür.','cebir/ikinci trigonometri/cember'),
 D('uzay','Üç boyutlu dönüşümler','3D','Bir küpü uzayda bük.','lineer/determinant geometri/kati')]),
E('bilgisayar','Makine Dünyası','Orta → İleri','Ekrandaki her şeyin altında matematik var. Kapağı kaldır.',T(true,'#140D02','#221804','#FFEFCF','#C2A46C','#F2A60D','#5AAEE6','#E0634A'),[
 D('ikili','İkili sayılar','101','Yalnız 0 ve 1 ile her sayı.','sayilar/basamak sayilar/us'),
 D('kapi','Mantık kapıları','⊕','Anahtarlardan toplama yapan makine.','bilgisayar/ikili dusunme/onerme'),
 D('algoritma','Algoritma ve karmaşıklık','O(n)','Aynı işi 1000 kat hızlı yapmak.','fonksiyonlar/logaritma'),
 D('graf','Graflar ve en kısa yol','⚯','Navigasyonun beyni.','dusunme/kume'),
 D('rsa','Şifreleme: RSA','p·q','Asal sayılar bankanı nasıl koruyor?','sayilar/asal dusunme/moduler'),
 D('goruntu','Görüntü bir matristir','▦','Fotoğraf filtresi nasıl çalışır?','lineer/matris'),
 D('sinir','Yapay sinir ağı','⋈','Tarayıcında gerçek bir ağ eğit.','lineer/carpim analiz/coklu'),
 D('yasam','Yaşam Oyunu','▪','Dört kural, sınırsız dünya.','dusunme/onerme')]),
E('doga','Doğa ve Kaos','Her düzey','Ayçiçeği, şimşek, müzik, salgın. Doğa hangi dilde yazılmış?',T(true,'#06231B','#0E3327','#EDF8EC','#98BFA8','#4DB56A','#F2A73B','#A98BF0'),[
 D('altin','Altın açı ve ayçiçeği','φ','Bitkiler neden Fibonacci sayar?','cebir/dizi geometri/aci'),
 D('fraktal','Mandelbrot kümesi','∞','Tek satırlık formül, sonsuz ayrıntı.','lineer/karmasik'),
 D('agac','Kendine benzeyen ağaçlar','Y','Aynı kuralı küçülterek tekrarla.','geometri/benzerlik'),
 D('kaos','Kelebek etkisi','δx','Minicik fark, bambaşka gelecek.','analiz/diferansiyel'),
 D('muzik','Müziğin matematiği','♪','Uyumlu notalar basit kesirlerdir.','trigonometri/dalga sayilar/kesir'),
 D('salgin','Salgın modeli','SIR','Eğriyi yatıştırmak ne demek?','analiz/diferansiyel'),
 D('faiz','Bileşik büyüme','%ⁿ','Sabırlı sayının gücü ve $e$ nin doğuşu.','fonksiyonlar/ustel sayilar/yuzde'),
 D('gps','GPS nasıl çalışır?','⌖','Üç çember, tek nokta.','geometri/analitik cebir/sistem')]),
E('tarih','Tarih Müzesi','Her düzey','Çentikli kemikten yapay zekâya: matematiği kuran insanlar.',T(false,'#EFE5CF','#FBF5E6','#1C2748','#66647A','#1D4ED8','#B45309','#0A7D4F'),[],{ozel:'tarih'}),
E('cozulmemis','Kara Delik','İleri','Riemann, Collatz, P=NP: insanlığın sınırındaki sorular ve 2026’da değişenler.',T(true,'#050507','#121218','#F4EFE9','#9C96A3','#EE8A3C','#5B8DEF','#C75B9B'),[],{ozel:'cozulmemis'}),
E('oyunlar','Oyun Kuşağı','Her düzey','Sekiz oyun. Hepsinin içinde gerçek matematik saklı.',T(true,'#1D0F45','#2A1A5C','#F6EEFF','#B4A2DB','#EB5C9E','#2BC0DA','#E0AC1C'),[],{ozel:'oyunlar'}),
E('laboratuvar','Laboratuvar','Her düzey','Sorunu yaz, adım adım çöz. Her fonksiyonu çiz, 3B yüzeyleri döndür.',T(true,'#0C1522','#15212F','#E9F2FB','#8FA5BC','#2FA8E0','#EE7F3B','#9B78EA'),[],{ozel:'laboratuvar'})
];
SZ.evren=id=>SZ.evrenler.find(e=>e.id===id);
SZ.dersBilgi=yol=>{ const [e,d]=yol.split('/'); const ev=SZ.evren(e); return ev&&ev.dersler.find(x=>x.id===d); };
SZ.tumDersler=()=>SZ.evrenler.flatMap(e=>e.dersler.map(d=>({...d,yol:e.id+'/'+d.id,evren:e})));
/* Sinema: afis = [sahne, ilerleme] */
SZ.filmListe=[
 ['eksi','Eksi çarpı eksi neden artı?','Ezber değil: bir örüntü ve iki yarım tur.','sayilar/negatif','Temel',4,.9],
 ['sifir','Sıfıra neden bölünmez?','On iki elma, sıfırarlı gruplar ve kaçan bir eğri.','sayilar/bolme','Temel',3,.62],
 ['gauss','Çocuk Gauss’un hilesi','1’den 100’e kadar toplamak, tek satırda.','cebir/dizi','Temel',4,.99],
 ['asal','Asallar bitmez','Öklid’in 2300 yıllık ispatı.','sayilar/asal','Temel',0,.99],
 ['pisagor','Pisagor’un hareketli ispatı','Dört üçgeni kaydır, teorem ortaya çıksın.','geometri/pisagor','Temel',3,.4],
 ['daire','Dairenin alanı','Bir pastayı dikdörtgene çevirmek.','geometri/cember','Temel',2,.5],
 ['kokiki','√2 neden kesir olamaz?','İki kareyi üst üste koy, çelişkiyi gör.','dusunme/celiski','Orta',3,.6],
 ['sinus','Çemberden dalgaya','Sinüs aslında dönen bir noktanın gölgesi.','trigonometri/dalga','Orta',1,.8],
 ['monty','Üç kapı bilmecesi','Kapını değiştirmeli misin?','olasilik/monty','Orta',1,.6],
 ['bayes','Test pozitif çıktı','Korkmadan önce bin kişiye bak.','olasilik/kosullu','Orta',3,.75],
 ['e','e sayısı nereden çıktı?','Bir lira, yüzde yüz faiz ve sabırsız bir banka.','fonksiyonlar/ustel','Orta',2,.98],
 ['seri','Sonsuz tane sayıyı toplamak','Hiç bitmeyen bir toplamın sonucu: bir.','analiz/seri','Orta',1,.85],
 ['turev','Tam şu anki hız','Türev, yaklaşan iki noktanın hikâyesi.','analiz/turev','İleri',2,.45],
 ['integral','Alan ile hızın sırrı','Türev ile integral neden birbirinin tersi?','analiz/temel','İleri',3,.6],
 ['matris','Matris uzayı nasıl büker?','İki oku taşı, bütün düzlem peşinden gelsin.','lineer/matris','İleri',3,.6],
 ['euler','En güzel eşitlik','e, i, π, 1 ve 0 nasıl bir araya geldi?','lineer/karmasik','İleri',2,.62],
 ['fourier','Her şekil bir dalgadır','Dönen çemberler köşeli bir dalga çiziyor.','trigonometri/fourier','İleri',2,.6],
 ['cantor','Büyük sonsuz, küçük sonsuz','Cantor’un köşegeni: listeye sığmayan sayı.','dusunme/cantor','İleri',3,.45]
].map(([id,ad,soz,ders,duzey,s,u])=>({id,ad,soz,ders,duzey,afis:[s,u]}));
SZ.filmBul=yol=>SZ.filmListe.filter(f=>f.ders===yol);
SZ.filmBetik=['js/ozel/sinema.js','js/film/temel.js','js/film/ileri.js'];
SZ.uzayTema=T(true,'#070B18','#101830','#EEF2FF','#98A5CC','#FFC95C','#6FB3FF','#FF8FB0');
})();
