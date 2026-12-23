/* İspatlar: Cebir */
(function(){ 'use strict'; const r=String.raw;
SZ.ispat('cebir',{
degisken:{b:'Her x için eşit olan iki ifadenin katsayıları aynıdır',y:'Doğrudan',v:r`**Her** $x$ için $ax+b=cx+d$.`,g:r`$a=c$ ve $b=d$`,a:[
[r`$x=0$ koy: $b=d$.`,'Eşitlik her sayı için geçerli; istediğimizi seçebiliriz.'],
[r`$x=1$ koy: $a+b=c+d$.`,'Bir başka seçim.'],
[r`$b=d$ olduğu için $a=c$.`,'1. adımı çıkar.']],
s:r`“Her $x$ için” sözcükleri hipotezin kalbidir. $2x+1=x+3$ eşitliği yalnız $x=2$ için doğrudur; katsayılar eşit değildir. Birincisi özdeşlik, ikincisi denklemdir.`},

denklem:{b:'Birinci derece denklemin tek çözümü vardır',y:'Doğrudan',v:r`$a\neq0$ ve $ax+b=c$.`,g:r`Çözüm vardır, tektir: $x=\frac{c-b}a$.`,a:[
[r`$x$ bir çözüm olsun. İki taraftan $b$ çıkar: $ax=c-b$.`,'Eşit kollardan eşit ağırlık alınca denge bozulmaz.'],
[r`$a$ ya böl: $x=\frac{c-b}a$. Demek çözüm **varsa budur**.`,r`$a\neq0$.`],
[r`Şimdi deneyelim:

$$a\cdot\frac{c-b}a+b=(c-b)+b=c$$`,'Bulduğumuz sayı gerçekten çözüm.'],
[r`Çözüm var ve tek.`,'2. ve 3. adım birlikte.']],
s:r`İki yön ayrı iştir. 2. adım “başkası olamaz”, 3. adım “bu olur” der. $a=0$ ise: $b=c$ iken her sayı çözüm, $b\neq c$ iken hiçbir sayı.`},

oran:{b:'Eşit oranlar toplanınca oran bozulmaz',y:'Doğrudan',v:r`$\frac ab=\frac cd=k$, paydalar ve $b+d$ sıfır değil.`,g:r`$\frac{a+c}{b+d}=k$`,a:[
[r`$a=kb$ ve $c=kd$.`,'Oranın anlamı.'],
[r`$a+c=kb+kd=k(b+d)$.`,'Dağılma.'],
[r`$b+d$ ye böl: $\frac{a+c}{b+d}=k$.`,r`$b+d\neq0$.`]],
s:r`Oranlar eşit **değilse** ne olur? $\frac12$ ile $\frac13$ ten $\frac25$ çıkar: ikisinin arasında bir sayı. İki şekerli suyu karıştırınca tadın ikisinin arasında kalması da budur.`},

ozdeslik:{b:'Tam kare ve iki kare farkı',y:'Doğrudan',v:'Çarpma toplamaya dağılır, çarpmada sıra önemsizdir.',g:r`$(a+b)^2=a^2+2ab+b^2$ ve $(a-b)(a+b)=a^2-b^2$`,a:[
[r`$(a+b)^2=(a+b)(a+b)=a(a+b)+b(a+b)$.`,'Dağılma.'],
[r`$=a^2+ab+ba+b^2$.`,'İki kez daha dağılma.'],
[r`$ab=ba$, demek $(a+b)^2=a^2+2ab+b^2$.`,'Sıra önemsiz.'],
[r`$b$ yerine $-b$ koy: $(a-b)^2=a^2-2ab+b^2$.`,'Özdeşlik her sayı için doğrudur.'],
[r`$(a-b)(a+b)=a^2+ab-ba-b^2=a^2-b^2$.`,'Ortadaki iki terim birbirini götürür.']],
s:r`3. adım $ab=ba$ ya dayanır. Matrislerde bu yanlıştır, o yüzden orada $(A+B)^2$ genellikle $A^2+2AB+B^2$ **değildir**.`,
al:[-.7,5.6,-.7,5.6],c(S){ const a=3.3,b=1.7,t=a+b; S.p([[0,0],[a,0],[a,a],[0,a]],1,1); S.p([[a,a],[t,a],[t,t],[a,t]],2,2); S.p([[a,0],[t,0],[t,a],[a,a]],3,3); S.p([[0,a],[a,a],[a,t],[0,t]],3,3); S.y([a/2,-.05],'a','a'); S.y([a+b/2,-.05],'b','a'); S.y([-.1,a/2],'a','l'); S.y([-.1,a+b/2],'b','l'); S.v(2,()=>{ S.y([a/2,a/2],'a²','o','m',1.4); S.y([a+b/2,a+b/2],'b²','o','m',1.2); S.y([a+b/2,a/2],'ab','o','m',1.2); S.y([a/2,a+b/2],'ab','o','m',1.2); }); S.v(3,()=>S.p([[0,0],[t,0],[t,t],[0,t]],null,'m',4)); }},

carpan:{b:'Tam sayılarla çarpanlara ayrılır mı? Tek bakışta test',y:'Doğrudan',v:r`$S$ ve $P$ tam sayı.`,g:r`$x^2+Sx+P=(x+p)(x+q)$ olan $p,q$ tam sayıları vardır $\Leftrightarrow$ $S^2-4P$ tam karedir.`,a:[
[r`**Soldan sağa.** Çarpımı aç: $p+q=S$ ve $pq=P$.`,'Katsayıları eşitle.'],
[r`$S^2-4P=(p+q)^2-4pq=(p-q)^2$. Tam kare.`,r`$p-q$ bir tam sayıdır.`],
[r`**Sağdan sola.** $S^2-4P=k^2$ olsun. $4P$ çift olduğu için $S^2$ ile $k^2$, demek $S$ ile $k$ aynı tekliktedir.`,'Tek sayının karesi tek, çift sayınınki çifttir.'],
[r`$p=\frac{S+k}2$ ve $q=\frac{S-k}2$ tam sayıdır.`,r`$S+k$ ve $S-k$ çift.`],
[r`$p+q=S$ ve $pq=\frac{S^2-k^2}4=P$.`,'İstenen çarpanlar kuruldu.']],
s:r`$x^2+5x+5$ te boşuna arama: $25-20=5$ tam kare değil. $x^2+5x+6$’da $25-24=1$, demek çarpanlar var.`},

ikinci:{b:'İkinci derece formülü ve kökler toplamı',y:'Doğrudan',v:r`$ax^2+bx+c=0$, $a\neq0$, $\Delta=b^2-4ac$.`,g:r`$\Delta\ge0$ ise $x=\frac{-b\pm\sqrt\Delta}{2a}$; kökler toplamı $-\frac ba$, çarpımı $\frac ca$. $\Delta<0$ ise gerçek kök yoktur.`,a:[
[r`$a$ ya böl: $x^2+\frac bax=-\frac ca$.`,r`$a\neq0$.`],
[r`İki tarafa $\frac{b^2}{4a^2}$ ekle, sol taraf tam kare olur:

$$\left(x+\frac b{2a}\right)^2=\frac{b^2-4ac}{4a^2}$$`,r`$(x+t)^2=x^2+2tx+t^2$, burada $t=\frac b{2a}$.`],
[r`$\Delta<0$ ise sağ taraf eksidir. Bir gerçek sayının karesi eksi olamaz: gerçek kök yok.`,r`$4a^2>0$.`],
[r`$\Delta\ge0$ ise $x+\frac b{2a}=\pm\frac{\sqrt\Delta}{2a}$, yani $x=\frac{-b\pm\sqrt\Delta}{2a}$.`,r`Karesi verilen sayı en çok iki tanedir: biri artı, biri eksi.`],
[r`Toplayınca kökler birbirini götürür: $x_1+x_2=\frac{-2b}{2a}=-\frac ba$.`,r`$+\sqrt\Delta$ ile $-\sqrt\Delta$.`],
[r`$x_1x_2=\frac{(-b)^2-\Delta}{4a^2}=\frac{4ac}{4a^2}=\frac ca$.`,'İki kare farkı.']],
s:r`Bütün formül tek fikirdir: **kareye tamamla**. Harezmî bunu $1200$ yıl önce gerçek karelerle, kâğıt üstünde kesip yapıştırarak yaptı.`},

esitsizlik:{b:'Mutlak değerli eşitsizlik bir aralıktır',y:'Hâllere ayırma',v:r`$b>0$.`,g:r`$|x-a|<b\Leftrightarrow a-b<x<a+b$`,a:[
[r`$t=x-a$ de. $|t|<b\Leftrightarrow-b<t<b$ olduğunu göstermek yeter.`,r`Sonunda her yere $a$ ekleriz.`],
[r`$t\ge0$ ise $|t|=t$. Sol taraf $t<b$ der. $-b<t$ zaten doğrudur.`,r`$-b<0\le t$.`],
[r`$t<0$ ise $|t|=-t$. Sol taraf $-t<b$, yani $-b<t$ der. $t<b$ zaten doğrudur.`,r`Eksiyle çarpınca yön döner. $t<0<b$.`],
[r`Her iki hâlde de iki taraf aynı şeyi söylüyor. $a$ ekle: $a-b<x<a+b$.`,'Bütün hâller bitti.']],
s:r`$|x-a|$, “$x$ ile $a$ arası uzaklık” demektir. Cümle şunu söylüyor: $a$ ya uzaklığı $b$’den az olanlar, $a$ nın iki yanındaki $b$ genişliğindeki şerittir.`,
al:[-1,9,-1.6,1.8],c(S){ S.ok([-.8,0],[8.8,0],'s',2); S.d([[1.5,0],[6.5,0]],1,7); S.c([1.5,0],.16,1,3,'z',1); S.c([6.5,0],.16,1,3,'z',1); S.n([4,0],'a','a','m'); S.y([1.5,-.15],'a − b','a'); S.y([6.5,-.15],'a + b','a'); S.v(2,()=>{ S.d([[4,.7],[6.5,.7]],2,3); S.y([5.25,.75],'b','u'); }); S.v(3,()=>{ S.d([[1.5,.7],[4,.7]],3,3); S.y([2.75,.75],'b','u'); }); }},

sistem:{b:'İki bilinmeyenli sistemin tek çözümü ne zaman vardır?',y:'Doğrudan',v:r`$a_1x+b_1y=c_1$, $a_2x+b_2y=c_2$ ve $D=a_1b_2-a_2b_1\neq0$.`,g:r`Tek çözüm vardır: $x=\frac{c_1b_2-c_2b_1}D$, $y=\frac{a_1c_2-a_2c_1}D$.`,a:[
[r`Birinciyi $b_2$, ikinciyi $b_1$ ile çarp, çıkar. $y$ ler gider:

$$D\,x=c_1b_2-c_2b_1$$`,'Yok etme yöntemi.'],
[r`Aynı şeyi $x$ i yok etmek için yap: $D\,y=a_1c_2-a_2c_1$.`,r`Bu kez $a_1$ ve $a_2$ ile çarp.`],
[r`$D\neq0$, demek $x$ ve $y$ ancak yazılan sayılar olabilir: **en çok bir** çözüm.`,r`$D$ ye bölebiliriz.`],
[r`Yerine koy:

$$a_1(c_1b_2-c_2b_1)+b_1(a_1c_2-a_2c_1)=c_1(a_1b_2-a_2b_1)=c_1D$$`,r`$a_1b_1c_2$ li terimler birbirini götürür. İkinci denklem de aynı biçimde sağlanır.`],
[r`Sayılar gerçekten çözüm. Çözüm var ve tek.`,'3. ve 4. adım.']],
s:r`$D=0$ iken doğrular ya paraleldir (çözüm yok) ya da çakışıktır (sonsuz çözüm). $D$ sayısının adı **determinanttır**; Lineer Cebir gezegeninde bir alan olduğunu göreceksin.`},

polinom:{b:'Kalan teoremi',y:'Doğrudan',v:r`$P(x)=c_nx^n+\cdots+c_1x+c_0$ ve bir $a$ sayısı.`,g:r`$P(x)=(x-a)\,B(x)+P(a)$: $x-a$ ile bölümünden kalan $P(a)$’dır.`,a:[
[r`Her $k$ için

$$x^k-a^k=(x-a)(x^{k-1}+x^{k-2}a+\cdots+a^{k-1})$$`,'Sağ tarafı aç: ortadaki terimler ikişer ikişer silinir.'],
[r`$P(x)-P(a)=c_n(x^n-a^n)+\cdots+c_1(x-a)$.`,r`$c_0$ lar birbirini götürür.`],
[r`Her terim $x-a$ nın katı, demek toplam da: $P(x)-P(a)=(x-a)B(x)$.`,'1. adım, ortak çarpan parantezi.'],
[r`$P(x)=(x-a)B(x)+P(a)$.`,r`$P(a)$ yı karşıya geçir.`],
[r`Sonuç: $x-a$ çarpandır $\Leftrightarrow P(a)=0$.`,r`Kalan $0$ ise çarpandır. Çarpansa $x=a$ koyunca $0$ çıkar.`]],
s:'Koca bir bölmeyi yapmak yerine tek bir sayıyı yerine koyuyorsun. AYT’deki polinom sorularının yarısı bu cümledir.'},

dizi:{b:'Aritmetik dizinin toplamı',y:'Sayma',v:r`$a_n=a_1+(n-1)d$ ve $S=a_1+a_2+\cdots+a_n$.`,g:r`$S=\frac{n(a_1+a_n)}2$`,a:[
[r`Toplamı bir düz, bir ters yaz:

$$S=a_1+a_2+\cdots+a_n$$

$$S=a_n+a_{n-1}+\cdots+a_1$$`,'Sıra toplamı değiştirmez.'],
[r`Alt alta gelen her çiftin toplamı aynıdır: $a_k+a_{n+1-k}=2a_1+(n-1)d=a_1+a_n$.`,r`Üstteki $d$ kadar artarken alttaki $d$ kadar azalır.`],
[r`$n$ tane çift var: $2S=n(a_1+a_n)$.`,'Aynı toplamı ikinci kez, bu kez sütun sütun saydık.'],
[r`$S=\frac{n(a_1+a_n)}2$.`,r`$2$ ye böl.`]],
s:r`$1+2+\cdots+100=\frac{100\cdot101}2=5050$. Şekildeki iki merdiven birleşince dikdörtgen oluyor: formül, bir dikdörtgenin alanının yarısı.`,
al:[-1.8,7.6,-.9,8.4],c(S){ const n=7; for(let i=0;i<n;i++){ S.p([[i,0],[i+1,0],[i+1,i+1],[i,i+1]],1,1,2,.45); S.v(1,a=>{ const y=(1-a)*1.2; S.p([[i,i+1+y],[i+1,i+1+y],[i+1,n+1+y],[i,n+1+y]],2,2,2,.35); }); } S.y([n/2,-.05],'n sütun','a'); S.v(3,()=>{ S.p([[0,0],[n,0],[n,n+1],[0,n+1]],null,'m',4); S.y([-.1,(n+1)/2],'n + 1','l'); }); }}
}); })();
