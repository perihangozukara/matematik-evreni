/* İspatlar: Lineer cebir */
(function(){ 'use strict'; const r=String.raw,PI=Math.PI,co=Math.cos,si=Math.sin;
SZ.ispat('lineer',{
vektor:{b:'Cauchy–Schwarz ve üçgen eşitsizliği',y:'Doğrudan',v:r`$\vec u$ ve $\vec v$ herhangi iki vektör (kaç boyutta olursa olsun).`,g:r`$|\vec u\cdot\vec v|\le|\vec u||\vec v|$ ve $|\vec u+\vec v|\le|\vec u|+|\vec v|$`,a:[
[r`Her $t$ için $|\vec u-t\vec v|^2\ge0$.`,'Uzunluğun karesi eksi olamaz.'],
[r`Aç: $|\vec u|^2-2t\,\vec u\cdot\vec v+t^2|\vec v|^2\ge0$.`,'İç çarpım dağılır.'],
[r`$\vec v\neq0$ ise $t=\frac{\vec u\cdot\vec v}{|\vec v|^2}$ koy: $|\vec u|^2-\frac{(\vec u\cdot\vec v)^2}{|\vec v|^2}\ge0$.`,r`Sol tarafı en küçük yapan $t$. ($\vec v=0$ iken cümle zaten açık.)`],
[r`$(\vec u\cdot\vec v)^2\le|\vec u|^2|\vec v|^2$. Karekök al.`,'Birinci cümle bitti.'],
[r`$|\vec u+\vec v|^2=|\vec u|^2+2\vec u\cdot\vec v+|\vec v|^2\le\left(|\vec u|+|\vec v|\right)^2$.`,'4. adım; sonra karekök.']],
s:r`İspatta açı, şekil, boyut hiç geçmedi. O yüzden $1000$ boyutlu vektörlerde de geçerlidir; yapay zekânın “benzerlik” ölçüsü $\frac{\vec u\cdot\vec v}{|\vec u||\vec v|}$ bu sayede hep $-1$ ile $1$ arasında kalır.`},

matris:{b:'Matris doğruyu doğruya, paraleli paralele götürür',y:'Doğrudan',v:r`$L(\vec x)=A\vec x$ ve $A$ nın tersi var.`,g:'Doğrular doğru, paraleller paralel, orta noktalar orta nokta kalır.',a:[
[r`$L(\vec p+t\vec v)=L(\vec p)+t\,L(\vec v)$.`,'Matris çarpımı toplamaya dağılır, sayı dışarı çıkar.'],
[r`$\vec p+t\vec v$ bir doğruydu. Görüntüsü $A\vec p+t\,A\vec v$ de bir doğrudur.`,r`$A\vec v\neq0$, çünkü $A$ nın tersi var.`],
[r`Paralel doğruların yönü aynı $\vec v$’dir; görüntülerinin yönü de aynı $A\vec v$. Paralellik korunur.`,'2. adım.'],
[r`$t=\frac12$ koy: orta nokta, orta noktaya gider. $t$ ne ise oran da odur.`,'Doğru üzerindeki bölüşüm korunur.'],
[r`$L(0)=0$: başlangıç noktası kımıldamaz.`,r`$A\cdot0=0$.`]],
s:'Ekranındaki her döndürme, büyütme ve eğme bu yüzden kareli kâğıdı kareli bırakır: ızgara eğilir ama kırılmaz.'},

determinant:{b:'Determinantlar çarpılır',y:'Doğrudan',v:r`$A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$, $B=\begin{bmatrix}p&q\\u&v\end{bmatrix}$`,g:r`$\det(AB)=\det A\cdot\det B$`,a:[
[r`$AB=\begin{bmatrix}ap+bu&aq+bv\\cp+du&cq+dv\end{bmatrix}$`,'Satır çarpı sütun.'],
[r`$\det(AB)=(ap+bu)(cq+dv)-(aq+bv)(cp+du)$.`,r`$\det=$ köşegen çarpımlarının farkı.`],
[r`Aç. $apcq$ ve $budv$ birbirini götürür; kalan

$$ad(pv-qu)-bc(pv-qu)$$`,r`$apdv-aqdu$ ve $bucq-bvcp$ yi öbekle.`],
[r`$=(ad-bc)(pv-qu)=\det A\cdot\det B$.`,'Ortak çarpan.'],
[r`$A$ nın tersi varsa $\det A\cdot\det A^{-1}=\det I=1$, demek $\det A\neq0$.`,'Bedava sonuç.']],
s:r`Alan olarak oku: $B$ alanı $\det B$ katına, $A$ da $\det A$ katına çıkarır. Art arda uygularsan katlar çarpılır. Hesap, gözün gördüğünü doğruluyor.`},

carpim:{b:'Matris çarpımında parantez önemli değildir',y:'Sayma',v:r`$A$, $B$, $C$ boyutları çarpılmaya uygun matrisler.`,g:r`$(AB)C=A(BC)$ ve $(AB)^{-1}=B^{-1}A^{-1}$`,a:[
[r`$(AB)C$ nin $i,j$ girdisi

$$\sum_l\left(\sum_ka_{ik}b_{kl}\right)c_{lj}$$`,'Tanımı iki kez uygula.'],
[r`Bu, bütün $k$ ve $l$ ler için $a_{ik}b_{kl}c_{lj}$ lerin toplamıdır.`,'Dağılma. Sonlu toplamda sıra önemsiz.'],
[r`Önce $l$ üzerinden topla: $\sum_ka_{ik}\left(\sum_lb_{kl}c_{lj}\right)$. Bu, $A(BC)$ nin $i,j$ girdisidir.`,'Aynı terimleri başka öbekledik.'],
[r`$(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AA^{-1}=I$.`,'Parantezleri kaydırabiliyoruz, artık hakkımız var.']],
s:r`Kaydırabildiğimiz **parantezdir**, sıra değil: $AB$ ile $BA$ genellikle farklıdır. İspatta $a$, $b$, $c$ nin sırası hiç değişmedi.`},

ozdeger:{b:'Özdeğerler nereden bulunur?',y:'Doğrudan',v:r`$A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$. $A\vec v=\lambda\vec v$ ve $\vec v\neq0$ ise $\lambda$ özdeğerdir.`,g:r`$\lambda$ özdeğer $\Leftrightarrow\det(A-\lambda I)=0$. Toplamları $a+d$, çarpımları $\det A$.`,a:[
[r`$A\vec v=\lambda\vec v\Leftrightarrow(A-\lambda I)\vec v=0$. $M=A-\lambda I$ de.`,'Her şeyi bir yana topla.'],
[r`$M$ nin tersi olsaydı $\vec v=M^{-1}0=0$ olurdu. Oysa $\vec v\neq0$. Demek $\det M=0$.`,r`$\det M\neq0$ olsaydı ters formülü çalışırdı.`],
[r`Tersine, $M=\begin{bmatrix}m&n\\p&q\end{bmatrix}$ ve $\det M=0$ olsun. $\vec v=(n,-m)$ için $M\vec v=(0,\;pn-qm)=0$.`,r`$pn-qm=-\det M$. ($m=n=0$ ise $(q,-p)$ yi al; o da $0$ ise $M=0$ ve her vektör olur.)`],
[r`$\det(A-\lambda I)=\lambda^2-(a+d)\lambda+(ad-bc)$.`,r`$(a-\lambda)(d-\lambda)-bc$ yi aç.`],
[r`Kökler toplamı $a+d$, çarpımı $ad-bc$.`,'İkinci derece denklemde Vieta.']],
s:r`Bulduğun özdeğerleri denetlemenin en hızlı yolu: toplamları köşegenin toplamı mı?`},

karmasik:{b:'De Moivre formülü',y:'Tümevarım',v:r`$\theta$ gerçek sayı, $n\ge1$ tam sayı.`,g:r`$(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$`,a:[
[r`$n=1$: iki taraf aynı.`,'İlk domino.'],
[r`$n$ için doğru olsun. Bir kez daha çarp:

$$(\cos n\theta+i\sin n\theta)(\cos\theta+i\sin\theta)$$`,'Tümevarım varsayımı.'],
[r`Gerçek kısım $\cos n\theta\cos\theta-\sin n\theta\sin\theta$, sanal kısım $\sin n\theta\cos\theta+\cos n\theta\sin\theta$.`,r`$i^2=-1$.`],
[r`Bunlar $\cos(n+1)\theta$ ve $\sin(n+1)\theta$’dır.`,'Toplam formülleri. Zincir tamam.']],
s:r`$n=3$ koy, gerçek kısımları eşitle: $\cos3\theta=4\cos^3\theta-3\cos\theta$. Trigonometri formülleri artık ezber değil, bir çarpma.`,
al:[-1.5,1.6,-1.3,1.35],c(S){ const a=.62; S.ok([-1.4,0],[1.5,0],'s',1.8); S.ok([0,-1.25],[0,1.3],'s',1.8); S.c([0,0],1,'m',2.5); const n=Math.max(1,Math.min(5,S.k+1)); for(let j=1;j<=n;j++){ S.d([[0,0],[co(a*j),si(a*j)]],j===n?1:2,j===n?4:2.5); S.n([co(a*j),si(a*j)],['z','z²','z³','z⁴','z⁵'][j-1],co(a*j)>0?'ur':'ul',j===n?1:2); S.a([0,0],[co(a*(j-1)),si(a*(j-1))],[co(a*j),si(a*j)],20+j*4,3); } }},

uzay:{b:'Vektörel çarpım diktir ve alanı ölçer',y:'Doğrudan',v:r`$\vec u=(u_1,u_2,u_3)$, $\vec v=(v_1,v_2,v_3)$.`,g:r`$\vec u\times\vec v$ ikisine de diktir; uzunluğu $|\vec u||\vec v|\sin\theta$.`,a:[
[r`$\vec u\cdot(\vec u\times\vec v)$ yi yaz:

$$u_1(u_2v_3-u_3v_2)+u_2(u_3v_1-u_1v_3)+u_3(u_1v_2-u_2v_1)$$`,'Tanım.'],
[r`Altı terim ikişer ikişer silinir: sonuç $0$. $\vec v$ ile de aynısı olur. Demek **dik**.`,r`Örneğin $u_1u_2v_3$ bir artı, bir eksi gelir.`],
[r`Uzunluğun karesini aç, düzenle (Lagrange özdeşliği):

$$|\vec u\times\vec v|^2=|\vec u|^2|\vec v|^2-(\vec u\cdot\vec v)^2$$`,r`İki yanı da açınca aynı dokuz terim çıkar.`],
[r`$\vec u\cdot\vec v=|\vec u||\vec v|\cos\theta$ koy: $=|\vec u|^2|\vec v|^2(1-\cos^2\theta)$.`,'İç çarpımın iki yüzü.'],
[r`Karekök: $|\vec u||\vec v|\sin\theta$. Bu, iki vektörün kurduğu paralelkenarın alanıdır.`,r`$0\le\theta\le180^\circ$ iken sinüs eksi değildir. Taban $|\vec u|$, yükseklik $|\vec v|\sin\theta$.`]],
s:r`Paralel vektörlerde $\sin\theta=0$: vektörel çarpım sıfır olur ve “dik yön” tanımsız kalır. Bir düzlem kurmak için gerçekten iki ayrı yön gerekir.`}
}); })();
