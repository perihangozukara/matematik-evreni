/* İspatlar: Fonksiyonlar */
(function(){ 'use strict'; const r=String.raw;
SZ.ispat('fonksiyonlar',{
makine:{b:'Bir fonksiyon ne zaman geri çevrilebilir?',y:'Doğrudan',v:r`$f:A\to B$ bir fonksiyon.`,g:r`$f$ nin tersi vardır $\Leftrightarrow$ $f$ birebir ve örtendir.`,a:[
[r`**Soldan sağa.** Ters $g$ olsun. $f(x_1)=f(x_2)$ ise iki tarafa $g$ uygula: $x_1=x_2$. Demek $f$ **birebir**.`,r`$g(f(x))=x$.`],
[r`Herhangi bir $y\in B$ için $y=f(g(y))$. Demek $y$ bir çıktıdır: $f$ **örten**.`,r`$f(g(y))=y$.`],
[r`**Sağdan sola.** Bir $y\in B$ al. Örten: $f(x)=y$ olan **en az** bir $x$ var. Birebir: **en çok** bir $x$ var.`,'Hipotezin iki yarısı.'],
[r`$g(y)$ yi o tek $x$ olarak tanımla. $g(f(x))=x$ ve $f(g(y))=y$: ters kuruldu.`,r`Tek olduğu için $g$ gerçekten bir fonksiyondur.`]],
s:r`$x^2$ yi bütün gerçek sayılarda geri çeviremezsin, çünkü $3$ ve $-3$ aynı yere gider. Yalnız $x\ge0$ alırsan birebir olur ve tersi $\sqrt x$ doğar.`},

dogrusal:{b:'İki noktadan tam bir doğru geçer',y:'Doğrudan',v:r`$(x_1,y_1)$ ve $(x_2,y_2)$, $x_1\neq x_2$.`,g:r`İkisinden de geçen tek bir $y=mx+n$ vardır.`,a:[
[r`Geçiyorsa $y_1=mx_1+n$ ve $y_2=mx_2+n$.`,'Noktaları yerine koy.'],
[r`Çıkar: $y_2-y_1=m(x_2-x_1)$, demek $m=\frac{y_2-y_1}{x_2-x_1}$.`,r`$x_1\neq x_2$ olduğu için bölebiliriz.`],
[r`$n=y_1-mx_1$. Başka seçenek kalmadı: en çok bir doğru.`,'Birinci denklem.'],
[r`Bu $m$ ve $n$ iki denklemi de sağlar: $mx_2+n=y_1+m(x_2-x_1)=y_2$. Doğru var.`,'Sağlama.']],
s:r`$x_1=x_2$ iken noktalar üst üstedir, geçen doğru dikeydir. Dikey doğru bir fonksiyonun grafiği değildir; hipotez onu bu yüzden dışarıda bırakır.`},

parabol:{b:'Parabolün tepe noktası ve simetrisi',y:'Doğrudan',v:r`$y=ax^2+bx+c$, $a\neq0$.`,g:r`$y=a(x-r)^2+k$, $r=-\frac b{2a}$, $k=c-\frac{b^2}{4a}$. $a>0$ ise en küçük değer $k$’dır; grafik $x=r$ ye göre simetriktir.`,a:[
[r`$a$ parantezine al, kareye tamamla:

$$ax^2+bx=a\left(x+\frac b{2a}\right)^2-\frac{b^2}{4a}$$`,r`$(x+t)^2=x^2+2tx+t^2$, $t=\frac b{2a}$.`],
[r`$c$ yi ekle: $y=a(x-r)^2+k$.`,r`$r=-\frac b{2a}$.`],
[r`$(x-r)^2\ge0$ ve $a>0$ ise $y\ge k$. Eşitlik yalnız $x=r$’de.`,r`Kare hiçbir zaman eksi olmaz. $a<0$ ise $k$ en büyük değerdir.`],
[r`$x=r+t$ ve $x=r-t$ aynı değeri verir: $at^2+k$.`,r`$(-t)^2=t^2$. Demek grafik $x=r$ doğrusuna göre simetriktir.`]],
s:'Türev bilmeden en küçük değeri bulduk. “Kare eksi olamaz” cümlesi, matematikte en çok iş gören cümlelerden biridir.',
al:[-1.2,5.4,-1.2,4.2],c(S){ const f=x=>.62*(x-2.2)**2+.5; S.ok([-1,0],[5.3,0],'s',1.8); S.ok([0,-1],[0,4.1],'s',1.8); S.e(f,-.2,4.6,1,3.5); S.v(2,()=>(S.n([2.2,.5],'','a',2,6),S.y([2.75,.5],'(r, k)','a',2))); S.v(3,()=>S.d([[-1,.5],[5.2,.5]],2,2,[7,6])); S.v(4,()=>{ S.d([[2.2,-.9],[2.2,4]],3,2,[7,6]); const t=1.6; S.d([[2.2-t,f(2.2-t)],[2.2+t,f(2.2+t)]],3,2.5); S.n([2.2-t,f(2.2-t)],'r − t','ur',3); S.n([2.2+t,f(2.2+t)],'r + t','ul',3); }); }},

donusum:{b:'Kaydırılmış grafiğin denklemi',y:'Doğrudan',v:r`$y=f(x)$ in grafiği. Her noktasını $h$ sağa, $k$ yukarı taşı.`,g:r`Yeni grafiğin denklemi $y=f(x-h)+k$.`,a:[
[r`Eski noktalar: $(p,q)$, $q=f(p)$.`,'Grafiğin tanımı.'],
[r`Yeni nokta $(X,Y)=(p+h,\;q+k)$.`,'Taşıma.'],
[r`Geri çöz: $p=X-h$, $q=Y-k$. Eski denklemde yerine koy: $Y-k=f(X-h)$.`,'Yeni noktanın nereden geldiğini sorduk.'],
[r`$Y=f(X-h)+k$.`,'Düzenle.'],
[r`Tersine, bunu sağlayan her $(X,Y)$ geri taşınınca eski grafiğe düşer. Fazla nokta da yok, eksik de.`,'Adımların hepsi geri okunabilir.']],
s:r`Sağa kaydırırken neden **eksi**? Çünkü denklem “nerede duruyorsun?” diye değil “nereden geldin?” diye sorar.`,
al:[-3,5,-1,3.8],c(S){ const f=x=>.9*Math.exp(-x*x)*1.7,h=2.4,k=1.1; S.ok([-2.9,0],[4.9,0],'s',1.8); S.ok([0,-.8],[0,3.7],'s',1.8); S.e(f,-2.6,2.4,1,3.5); S.n([.5,f(.5)],'(p, q)','al',1); S.v(2,a=>{ S.e(x=>f(x-h*a)+k*a,-2.6+h*a,2.4+h*a,2,3.5); S.n([.5+h*a,f(.5)+k*a],'','ur',2); S.y([.75+h*a,f(.5)+k*a],'(X, Y)','ur',2); S.ok([.5,f(.5)],[.5+h*a,f(.5)+k*a],3,2.5); }); }},

bileske:{b:'Bileşkenin tersi: önce son giyileni çıkar',y:'Doğrudan',v:r`$f$ ve $g$ nin tersleri var.`,g:r`$(f\circ g)^{-1}=g^{-1}\circ f^{-1}$`,a:[
[r`$h=g^{-1}\circ f^{-1}$ adayını dene.`,'Tahmin et, sonra denetle.'],
[r`$h(f(g(x)))=g^{-1}\left(f^{-1}(f(g(x)))\right)=g^{-1}(g(x))=x$.`,r`Önce $f$ ile $f^{-1}$, sonra $g$ ile $g^{-1}$ birbirini götürür.`],
[r`$f(g(h(y)))=f\left(g(g^{-1}(f^{-1}(y)))\right)=f(f^{-1}(y))=y$.`,'Öbür sıra da tamam.'],
[r`Ters tektir: $h_1$ ve $h_2$ ikisi de $F$ nin tersiyse $h_1=h_1\circ F\circ h_2=h_2$.`,'Demek bulduğumuz aday tersin kendisidir.']],
s:'Sabah önce çorabı, sonra ayakkabıyı giyersin. Akşam önce ayakkabıyı çıkarırsın. Matrislerin tersinde de aynı kural karşına çıkacak.'},

ustel:{b:'e sayısı gerçekten vardır',y:'Sıkıştırma',v:r`$a_n=\left(1+\frac1n\right)^n$`,g:r`$a_n$ artar ve hep $3$’ten küçük kalır. Öyleyse bir limiti vardır; adı $e$’dir.`,a:[
[r`Binomla aç. $k$. terim

$$\frac1{k!}\left(1-\frac1n\right)\left(1-\frac2n\right)\cdots\left(1-\frac{k-1}n\right)$$`,r`$\binom nk\frac1{n^k}$ nın düzenlenmiş hâli.`],
[r`$n$ büyüyünce her çarpan büyür, sona pozitif bir terim daha eklenir: $a_n<a_{n+1}$.`,r`$\frac jn$ küçülür, $1-\frac jn$ büyür.`],
[r`Çarpanlar $1$ i geçmez: $a_n\le1+1+\frac1{2!}+\frac1{3!}+\cdots+\frac1{n!}$.`,'1. adım.'],
[r`$k!\ge2^{k-1}$, demek

$$a_n\le1+\left(1+\frac12+\frac14+\cdots\right)<1+2=3$$`,r`$k!=1\cdot2\cdot3\cdots k$ çarpımında $1$ dışındaki her çarpan en az $2$. Geometrik toplam.`],
[r`Sürekli artan ama $3$ ü hiç geçmeyen dizi bir sayıya yaklaşır. O sayı $e\approx2{,}71828$.`,'Gerçek sayılarda boşluk yoktur: artan ve sınırlı her dizinin limiti vardır.']],
s:r`Son adım, kesirlerde **çalışmaz**. $e$ bir kesir değildir; ispatı Analiz gezegeninde, “Taylor” durağında.`},

logaritma:{b:'Logaritma, çarpmayı toplamaya çevirir',y:'Doğrudan',v:r`$a>0$, $a\neq1$, $x,y>0$. $\log_ax=u$ demek $a^u=x$ demektir.`,g:r`$\log_a(xy)=\log_ax+\log_ay$ ve $\log_ax^n=n\log_ax$`,a:[
[r`$u=\log_ax$, $v=\log_ay$ de. $x=a^u$ ve $y=a^v$.`,'Tanım.'],
[r`$xy=a^u\cdot a^v=a^{u+v}$.`,'Üsler toplanır.'],
[r`$\log_a(xy)=u+v=\log_ax+\log_ay$.`,'Tanımı tersinden oku.'],
[r`$x^n=(a^u)^n=a^{nu}$, demek $\log_ax^n=nu=n\log_ax$.`,'Üssün üssü çarpılır.'],
[r`Aynı yolla $\frac xy=a^{u-v}$, demek $\log_a\frac xy=\log_ax-\log_ay$.`,'Üsler çıkarılır.']],
s:r`$\log(x+y)$ için böyle bir kural **yoktur**, çünkü $a^u+a^v$ sadeleşmez. Hipotez de önemli: $x$ ve $y$ pozitif olmalı.`},

parcali:{b:'Tam değerin ikiye katlama kuralı',y:'Hâllere ayırma',v:r`$x$ herhangi bir gerçek sayı. $\lfloor x\rfloor$, $x$ i geçmeyen en büyük tam sayı.`,g:r`$\lfloor x\rfloor+\left\lfloor x+\frac12\right\rfloor=\lfloor2x\rfloor$`,a:[
[r`$x=n+t$ yaz: $n$ tam sayı, $0\le t<1$.`,r`$n=\lfloor x\rfloor$.`],
[r`**$t<\frac12$ ise** $\lfloor x\rfloor=n$, $\left\lfloor x+\frac12\right\rfloor=n$, toplam $2n$. Sağda $2x=2n+2t$ ve $2t<1$: yine $2n$.`,r`$t+\frac12<1$.`],
[r`**$t\ge\frac12$ ise** $\lfloor x\rfloor=n$, $\left\lfloor x+\frac12\right\rfloor=n+1$, toplam $2n+1$. Sağda $1\le2t<2$: yine $2n+1$.`,r`$1\le t+\frac12<\frac32$.`],
[r`Her $x$ bu iki hâlden birindedir. Eşitlik her zaman doğru.`,'Hâller bitti.']],
s:r`$x=-1{,}3$’te dene: $-2+(-1)=-3$ ve $\lfloor-2{,}6\rfloor=-3$. Eksi sayılarda bile çalışır, çünkü $n$ nin işaretini hiç kullanmadık.`}
}); })();
