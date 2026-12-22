# Sonsuz · Matematik Evreni

Sıfırdan ileri düzeye, Türkçe ve etkileşimli bir matematik evreni. Her gezegen bir konu; her durakta dokunup değiştirebildiğin bir sahne var.

## İçinde ne var?

- **18 gezegen, 100 ders.** Sayılar, cebir, geometri, fonksiyonlar, trigonometri, olasılık, mantık, analiz, lineer cebir, matematiğin bilgisayardaki yeri, doğa ve kaos.
- **Soru çözücü.** Yazılan soruyu adım adım çözer: denklem, eşitsizlik, sistem, türev, integral, limit, matris, sayı problemleri ve bazı sözel problemler. Anlamadığı soruda bunu söyler.
- **Zihin Dojosu.** Soroban (Japon abaküsü), zihinden abaküs canlandırması, 14 hızlı hesap tekniği, hız arenası.
- **YKS Üssü.** 24 soru tipi ve strateji, her seferinde yeni sayılarla üretilen özgün sorular. Çıkmış soru içermez.
- **Minik Kâşifler.** Okuma bilmeyen çocuklar için sesli oyunlar.
- **Oyun Kuşağı, Tarih Müzesi, Kara Delik** (çözülmemiş sorular), **Laboratuvar** (2B ve 3B grafik çizer).
- **Kavram haritası.** 100 durak, 142 bağ: hangi konu hangisine dayanıyor?
- **Seyir defteri.** Aralıklı tekrar takvimi, ilerleme, yedek alma. Seviye belirleme sınavı.

## Nasıl çalıştırılır?

`index.html` dosyasını tarayıcıda açman yeterli. Kurulum, derleme ya da dış kütüphane yok.

GitHub Pages için: bu klasörün içeriğini deponun köküne koy, Settings → Pages → `main` / root seç. Bütün yollar göreli olduğu için alt adreste de çalışır.

## Gizlilik

İlerleme yalnız ziyaretçinin kendi tarayıcısında (`localStorage`) tutulur, hiçbir yere gönderilmez. Site analiz aracı ya da çerez kullanmaz. Yazı tipleri (Onest, Unbounded) Google Fonts’tan yüklenir; yüklenemezse sistem yazı tipi kullanılır.

## Klasörler

| Yol | Ne işe yarar? |
|---|---|
| `js/cekirdek/` | Sembolik hesap, formül yazımı, 2B ve 3B çizim motoru |
| `js/evrenler.js` | Gezegen ve ders listesi, dersler arası bağlar, renkler |
| `js/dersler/` | Derslerin anlatımı, sahneleri ve soru üreteçleri |
| `js/ozel/` | Zihin, YKS, oyunlar, minikler, tarih, laboratuvar, harita, defter |
| `js/cozucu.js` | Soru çözücü |

## Güncel kalması gereken yer

Kara Delik sayfasındaki durum bilgileri **22 Aralık 2026** tarihlidir. Riemann hipotezi ve Navier–Stokes ile ilgili gelişmeler sürüyor; `js/ozel/cozulmemis.js` ara ara gözden geçirilmeli.
