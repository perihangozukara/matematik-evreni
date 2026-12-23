(function(){ 'use strict'; const r=String.raw;
SZ.derin('lineer',{
vektor:{ n:['İki iç çarpım formülü neden aynı şeyi verir?',r`$\vec u-\vec v$, iki okun uçlarını birleştiren oktur. Uzunluğunun karesini iki yoldan yaz. Kosinüs teoremiyle:

$$|\vec u-\vec v|^2=|\vec u|^2+|\vec v|^2-2|\vec u||\vec v|\cos\theta$$

Koordinatlarla açınca ise son terim $-2(u_1v_1+u_2v_2)$ olur. Geri kalan her şey aynı, demek

$$u_1v_1+u_2v_2=|\vec u||\vec v|\cos\theta$$

Sol taraf bilgisayarın hesaplayabildiği, sağ taraf gözün görebildiği şeydir. İç çarpım bu iki dünyanın köprüsü ve $300$ boyutta bile çalışır.`],
 o:[{s:r`$\vec v=(5;5)$ vektörünün $\vec u=(3;4)$ üzerine dik izdüşümü?`,c:[r`Formül: $\frac{\vec u\cdot\vec v}{\vec u\cdot\vec u}\,\vec u$.`,r`$\vec u\cdot\vec v=35$, $\vec u\cdot\vec u=25$: oran $1,4$.`,r`$(4,2;\;5,6)$. Kontrol: artan $(0,8;-0,6)$, $\vec u$ ya dik.`]},
 {s:r`Köşeleri $A(1;1)$, $B(4;5)$, $C(5;1)$ olan üçgenin alanı?`,c:[r`$\vec{AB}=(3;4)$ ve $\vec{AC}=(4;0)$.`,r`Paralelkenar alanı $|3\cdot0-4\cdot4|=16$.`,r`Üçgen yarısı: $8$.`]}]},
matris:{ n:['Neden yalnız iki oku bilmek yetiyor?',r`Doğrusal dönüşümün iki sözü vardır: toplamı toplama, katı kata götürür.

$$T(\vec u+\vec v)=T(\vec u)+T(\vec v),\qquad T(k\vec u)=k\,T(\vec u)$$

Herhangi bir nokta $x\hat i+y\hat j$ olduğundan $T(x\hat i+y\hat j)=x\,T(\hat i)+y\,T(\hat j)$. İki okun adresi, sonsuz noktanın adresini belirledi.

Orijin de yerinden oynayamaz: $T(\vec0)=\vec0$. Öteleme bu yüzden $2\times2$ matrisle yapılamaz; oyun programcıları bunun için bir boyut ödünç alır, $3\times3$ kullanır.`],
 o:[{s:r`$90^\circ$ döndürme matrisini yaz ve $(3;1)$ e uygula.`,c:[r`$\hat i\to(0;1)$, $\hat j\to(-1;0)$. Sütunlara koy.`,r`$\begin{bmatrix}0&-1\\1&0\end{bmatrix}\begin{bmatrix}3\\1\end{bmatrix}$`,r`$(-1;3)$.`]},
 {s:r`Bir dönüşüm $(1;0)$ ı $(2;1)$ e, $(1;1)$ i $(3;4)$ e götürüyor. Matrisi nedir?`,c:[r`$\hat j=(1;1)-(1;0)$. Doğrusallıktan $T(\hat j)=T(1;1)-T(1;0)$.`,r`$(3;4)-(2;1)=(1;3)$.`,r`$\begin{bmatrix}2&1\\1&3\end{bmatrix}$.`]}]},
determinant:{ n:[r`$ad-bc$ yi kes-yapıştırla bul`,r`$(a;c)$ ve $(b;d)$ oklarının paralelkenarını, kenarları $a+b$ ve $c+d$ olan dikdörtgenin içine koy. Dışarıda kalanları çıkar: iki tane $b\times c$ dikdörtgen, iki üçgen ($\frac{ac}2$), iki üçgen ($\frac{bd}2$).

$$(a+b)(c+d)-2bc-ac-bd=ad-bc$$

İşaret de bir şey söyler: eksi çıkarsa dönüşüm düzlemi **ters yüzüne** çevirmiştir, bir harf aynadaki gibi görünür. $\det(AB)=\det A\cdot\det B$ ise artık bir cümle: önce $3$ kat, sonra $2$ kat büyüten şey $6$ kat büyütür.`],
 o:[{s:r`$2\times2$ bir $A$ matrisi için $\det A=5$. $\det(3A)$ ve $\det(A^{-1})$?`,c:[r`$3A$, iki yönde de $3$ kat uzatır: alan $9$ kat.`,r`$\det(3A)=45$. ($15$ değil!)`,r`$\det(A^{-1})=\frac15$: geri dönüş, alanı geri küçültür.`]},
 {s:r`$\begin{vmatrix}1&2&3\\0&4&5\\1&0&6\end{vmatrix}$ kaçtır?`,c:[r`Birinci satıra göre aç: $1\cdot(4\cdot6-5\cdot0)-2\cdot(0\cdot6-5\cdot1)+3\cdot(0\cdot0-4\cdot1)$.`,r`$24+10-12$.`,r`$22$. Üç okun kurduğu kutunun hacmi.`]}]},
carpim:{ n:['Trigonometriyi matrisle kanıtla',r`Önce $\beta$, sonra $\alpha$ döndür: toplamda $\alpha+\beta$ döndürdün. Matrisle:

$$R_\alpha R_\beta=R_{\alpha+\beta}$$

Soldaki çarpımın sol üst köşesi $\cos\alpha\cos\beta-\sin\alpha\sin\beta$. Sağdakinin sol üst köşesi $\cos(\alpha+\beta)$. Toplam formülü, tek satırda.

Çarpım neden $BA$ dan farklı? Önce ceketini giyip sonra gömleğini giymeyi dene. Dönmelerin düzlemde yer değiştirebilmesi istisnadır; üç boyutta o da bozulur.`],
 o:[{s:r`$\begin{bmatrix}1&1\\1&0\end{bmatrix}^5$ nedir?`,c:[r`Kare: $\begin{bmatrix}2&1\\1&1\end{bmatrix}$. Dördüncü kuvvet: onun karesi, $\begin{bmatrix}5&3\\3&2\end{bmatrix}$.`,r`Bir kez daha çarp.`,r`$\begin{bmatrix}8&5\\5&3\end{bmatrix}$. **Fibonacci** sayıları! Kare alarak ilerlemek, milyonuncu Fibonacci sayısını $20$ adıma indirir.`]},
 {s:r`$A$ ve $B$ terslenebilir. $(AB)^{-1}=B^{-1}A^{-1}$ olduğunu göster.`,c:[r`$AB$ ile çarpıp birim matris çıkıyor mu, bak: $(AB)(B^{-1}A^{-1})$.`,r`Parantezleri kaydır: $A(BB^{-1})A^{-1}=A\,I\,A^{-1}$.`,r`$=AA^{-1}=I$. En son giydiğini ilk çıkarırsın.`]}]},
ozdeger:{ n:[r`$A^{100}$ ü nasıl hesaplarız?`,r`$\vec v$ özvektörse $A^{100}\vec v=\lambda^{100}\vec v$: matris çarpmaya hiç gerek yok. Herhangi bir vektörü özvektörlerin toplamı olarak yaz, her parçayı ayrı ayrı uzat, geri topla.

$n$ büyüdükçe **en büyük** özdeğerin parçası öbürlerini ezer. Yani tekrar tekrar uygulanan her doğrusal sistem, sonunda baskın özvektörün yönüne bakar. Google’ın ilk sıralama yöntemi PageRank buydu: milyarlarca sayfalık bir matrisin baskın özvektörü.`],
 o:[{s:r`$\begin{bmatrix}4&1\\2&3\end{bmatrix}$ nin özdeğerleri ve özvektörleri?`,c:[r`$\lambda^2-7\lambda+10=0$ (iz $7$, determinant $10$): $\lambda=5$ ve $2$.`,r`$\lambda=5$: $-x+y=0$, yön $(1;1)$.`,r`$\lambda=2$: $2x+y=0$, yön $(1;-2)$.`]},
 {s:r`Aynı $A$ için $A^n\begin{bmatrix}3\\0\end{bmatrix}$ yi $n$ ye bağlı yaz.`,c:[r`Parçala: $(3;0)=2\cdot(1;1)+1\cdot(1;-2)$.`,r`Her parça kendi özdeğeriyle uzar: $2\cdot5^n(1;1)+2^n(1;-2)$.`,r`$\left(2\cdot5^n+2^n;\;2\cdot5^n-2\cdot2^n\right)$. $n=1$ dene: $(12;6)$. Doğrudan çarpım da $(12;6)$.`]}]},
karmasik:{ n:['Çarpma neden döndürür?',r`$z=\cos\alpha+i\sin\alpha$ ile $w=\cos\beta+i\sin\beta$ yı çarp, $i^2=-1$ yaz:

$$zw=(\cos\alpha\cos\beta-\sin\alpha\sin\beta)+i(\sin\alpha\cos\beta+\cos\alpha\sin\beta)$$

Parantezler toplam formülleri: $zw=\cos(\alpha+\beta)+i\sin(\alpha+\beta)$. Açılar toplandı.

$z^n=1$ denkleminin $n$ çözümü de bundan görünür: her biri $\frac{360^\circ}n$ döner. Birim çemberde **düzgün $n$⁠‑gen** oluşturan noktalar. Cebirin temel teoremi: $n$. dereceden her denklemin karmaşık sayılarda (katlarıyla) tam $n$ kökü vardır.`],
 o:[{s:r`$(1+i)^8$ kaçtır?`,c:[r`$|1+i|=\sqrt2$, açısı $45^\circ$.`,r`Uzunluk $(\sqrt2)^8=16$, açı $8\cdot45^\circ=360^\circ$.`,r`$16$. Kısa yol: $(1+i)^2=2i$, $(2i)^4=16$.`]},
 {s:r`$z^3=8$ denkleminin bütün köklerini bul.`,c:[r`Uzunluk $2$. Açının üç katı $360^\circ$ nin katı olmalı: $0^\circ,120^\circ,240^\circ$.`,r`$2(\cos120^\circ+i\sin120^\circ)=-1+\sqrt3\,i$.`,r`$2$, $-1+\sqrt3\,i$ ve $-1-\sqrt3\,i$. Eşkenar üçgenin köşeleri.`]}]},
uzay:{ n:['Vektörel çarpım: bir ok, iki bilgi',r`$\vec u\times\vec v$ hem $\vec u$ ya hem $\vec v$ ye **dik** bir oktur. Uzunluğu $|\vec u||\vec v|\sin\theta$, yani kurdukları paralelkenarın **alanı**.

Dik olduğunu görmek kolay: $\vec u\cdot(\vec u\times\vec v)$, iki satırı aynı olan bir determinanttır; hacmi sıfır olan ezik bir kutu.

Üç boyutlu grafikler bu tek işlemle aydınlanır. Her üçgenin iki kenarını vektörel çarp: yüzeyin baktığı yön çıkar. Işık yönüyle iç çarpımını al: o üçgen ne kadar parlak, buldun. Bu sitedeki üç boyutlu yüzeyler de böyle ışıklanıyor.`],
 o:[{s:r`$(1;2;3)\times(4;5;6)$`,c:[r`$x$: $2\cdot6-3\cdot5=-3$. $y$: $3\cdot4-1\cdot6=6$.`,r`$z$: $1\cdot5-2\cdot4=-3$.`,r`$(-3;6;-3)$. Kontrol: $(1;2;3)$ ile iç çarpımı $-3+12-9=0$.`]},
 {s:r`$(1;0;0)$, $(0;2;0)$, $(0;0;3)$ noktalarından geçen düzlem ve orijine uzaklığı?`,c:[r`Eksenleri kestiği yerler belli: $\frac x1+\frac y2+\frac z3=1$.`,r`$6$ ile çarp: $6x+3y+2z=6$. Normali $(6;3;2)$, uzunluğu $\sqrt{36+9+4}=7$.`,r`Uzaklık: $\frac67$.`]}]}
}); })();
