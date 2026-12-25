# Sonsuz · Matematik Evreni

Sıfırdan ileri düzeye, Türkçe ve etkileşimli bir matematik evreni. Her gezegen bir konu; her durakta dokunup değiştirebildiğin bir sahne var.

## İçinde ne var?

- **19 gezegen, 100 ders.** Sayılar, cebir, geometri, fonksiyonlar, trigonometri, olasılık, mantık, analiz, lineer cebir, matematiğin bilgisayardaki yeri, doğa ve kaos.
- **Derine in.** Her dersin sonunda bir neden ya da ispat, ardından adım adım açılan iki zor örnek.
- **İspat kütüphanesi.** 177 adım adım ispat, 57’si canlı şekilli: 100 dersin, Tarih Müzesi’ndeki 42 olayın ve 34 hipotezin her biri için. Her ispatta “Hipotez (verilen)” ve “Hüküm (gösterilecek)” ayrı yazılır, adımların nedeni istenince açılır.
- **İspat oyunu.** 177 ispatın karışık adımlarını sıraya diz ya da 74 bozuk ispattaki hatayı bul: 47’si gerçek ispatların içine gizlendi, 27’si ünlü sahte ispat. Birden çok doğru sıra varsa hepsi kabul edilir.
- **Hipotezler.** 34 hipotez: ispatlanan, çürütülen, bağımsız olan ve hâlâ açık olanlar; bir kısmında karşı örnek avı. Açık olanlara ispat uydurulmaz, yalnız bugün kanıtlanabilen parça gösterilir.
- **Sinema.** 18 kısa matematik filmi; tarayıcıda çizilir, durdurulup geri sarılır, istenirse sesli okunur.
- **İşlem atölyesi.** Dört işlem kareli kâğıtta, elde ve onluk bozma gösterilerek; ondalıklı sayılar dahil.
- **Çalışma kâğıdı.** Konu seç, yazdır: cevap anahtarı ayrı sayfada. Aynı kâğıt numarası hep aynı soruları getirir.
- **Soru çözücü.** Yazılan soruyu adım adım çözer: denklem, eşitsizlik, sistem, türev, integral, limit, matris, sayı problemleri ve bazı sözel problemler. Anlamadığı soruda bunu söyler.
- **Zihin Dojosu.** Soroban (Japon abaküsü), zihinden abaküs canlandırması, 14 hızlı hesap tekniği, hız arenası.
- **LGS Üssü.** 8. sınıf matematiğinin 12 konusu, 72 özgün soru kalıbı (29’u şekilli), strateji, tuzaklar ve net hesabı. Çıkmış soru içermez.
- **YKS Üssü.** 24 soru tipi ve strateji, her seferinde yeni sayılarla üretilen özgün sorular. Çıkmış soru içermez.
- **Süreli deneme.** LGS ve YKS için dörder deneme türü. Aynı numara herkese aynı soruları getirir; yarım kalan deneme saklanır. Sonuçta net, süre ve “önce şu derse dön” listesi çıkar. Kâğıda da basılır.
- **Minik Kâşifler.** Okuma bilmeyen çocuklar için sesli oyunlar.
- **Oyun Kuşağı, Tarih Müzesi, Kara Delik** (çözülmemiş sorular), **Laboratuvar** (2B ve 3B grafik çizer).
- **Kavram haritası.** 100 durak, 142 bağ: hangi konu hangisine dayanıyor?
- **Seyir defteri.** Aralıklı tekrar takvimi, ilerleme, yedek alma. Seviye belirleme sınavı.

- **İnternetsiz kullanım.** Site bir kez açıldıktan sonra bağlantı olmadan da çalışır; telefona ya da bilgisayara uygulama gibi eklenebilir.

## Nasıl çalıştırılır?

`index.html` dosyasını tarayıcıda açman yeterli. Kurulum, derleme ya da dış kütüphane yok.

GitHub Pages için: bu klasörün içeriğini deponun köküne koy, Settings → Pages → `main` / root seç. Bütün yollar göreli olduğu için alt adreste de çalışır.

Dosyalar değişince iki yerde sürüm artırılır: `js/cekirdek/yardimci.js` içindeki `surum` ve `sw.js` içindeki `AD`. Yeni bir `js` dosyası eklenirse `sw.js` listesine de yazılır.

## Gizlilik

İlerleme yalnız ziyaretçinin kendi tarayıcısında (`localStorage`) tutulur, hiçbir yere gönderilmez. İnternetsiz açılabilmesi için site dosyalarının bir kopyası da tarayıcıda saklanır. Site analiz aracı ya da çerez kullanmaz. Yazı tipleri (Onest, Unbounded) Google Fonts’tan yüklenir; yüklenemezse sistem yazı tipi kullanılır.

## Klasörler

| Yol | Ne işe yarar? |
|---|---|
| `js/cekirdek/` | Sembolik hesap, formül yazımı, 2B ve 3B çizim motoru |
| `js/evrenler.js` | Gezegen ve ders listesi, dersler arası bağlar, renkler |
| `js/dersler/` | Derslerin anlatımı, sahneleri ve soru üreteçleri |
| `js/derin/` | “Derine in” bölümleri |
| `js/ispat.js`, `js/ispat/` | İspat okuyucusu, ispat metinleri; `oyun.js`: adımların bağlılığı ve bozuk ispatlar |
| `js/film/` | Sinema filmleri |
| `sw.js`, `manifest.webmanifest`, `simge/` | İnternetsiz kullanım, uygulama simgeleri, paylaşım görseli |
| `js/ozel/` | Sinema oynatıcısı, işlem atölyesi, çalışma kâğıdı, zihin, LGS, YKS, ikisinin ortak deneme motoru (`sinav.js`), oyunlar, minikler, tarih, hipotezler, ispat kütüphanesi, ispat oyunu, laboratuvar, harita, defter |
| `js/cozucu.js` | Soru çözücü |

## Güncel kalması gereken yer

Kara Delik sayfasındaki durum bilgileri **23 Aralık 2026** tarihlidir. Riemann hipotezi ve Navier–Stokes ile ilgili gelişmeler sürüyor; `js/ozel/cozulmemis.js` ara ara gözden geçirilmeli. Hipotezler sayfasındaki “Bugünkü durum” yazıları **23 Aralık 2026** tarihlidir (`js/ozel/hipotez.js`, `TARIH`).

LGS sayfasındaki soru sayıları ve katsayılar MEB’in **2026** kılavuzundan, sınav tarihi (13 Haziran 2027) MEB’in 26 Kasım 2026 duyurusundandır. 2027 kılavuzu çıkınca `js/ozel/lgs.js` içindeki `TEST`, `SINAV` ve `KILAVUZ` gözden geçirilmeli.
