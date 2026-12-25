/* İspat kütüphanesi: bütün ispatlar, yöntemlerine göre; tam sayfa okuyucu */
(function(){
'use strict';
const h=SZ.h; const GR=['sayilar','cebir','geometri','fonksiyonlar','trigonometri','olasilik','dusunme','analiz','lineer','bilgisayar','doga','burclar','tarih','hipotez'];
const grAd=g=>g==='hipotez'?'Hipotezler':SZ.evren(g).ad; const grTema=g=>SZ.evren(g==='hipotez'?'cozulmemis':g).tema;
const liste=()=>GR.flatMap(g=>Object.values(SZ.ispatlar).filter(p=>p.grup===g&&!p.ayni)); SZ.ispatListe=liste;
/* ispatın ait olduğu yer */
const nere=p=>{ if(p.grup==='tarih') return ['#/tarih/'+p.id,'Tarih Müzesi’ndeki durağı']; if(p.grup==='hipotez') return ['#/hipotez/'+p.id,'Hipotezin sayfası']; const y=SZ.ispatDers(p); return ['#/'+y,'Dersi: '+SZ.dersBilgi(y).ad]; }; SZ.ispatNere=nere; SZ.ispatAd=grAd; SZ.ispatTema=grTema;
SZ.ozel=SZ.ozel||{};
SZ.ozel.ispat=async function(kok,grup,par,e,dg){
  const yuk=h('div.yukle',{role:'status','aria-label':'Yükleniyor'},h('i')); kok.append(yuk); const no=SZ._isp=(SZ._isp||0)+1; await SZ.ispatYukle(); if(no!==SZ._isp||!yuk.isConnected) return; yuk.remove();
  let p=grup&&dg&&dg[0]?SZ.ispatlar[grup+'/'+dg[0]]:null; if(p) return oku(kok,SZ.ispatGercek(p)); kitaplik(kok,GR.includes(grup)?grup:'',par);
};
function oku(kok,p){
  const L=liste(),i=L.indexOf(p),on=L[i-1],so=L[i+1],T=grTema(p.grup),[u,ad]=nere(p); SZ.temaUygula(T); document.title=p.b.replace(/\$/g,'')+' · İspat · Sonsuz';
  const kutu=SZ.ispatKutu(p,T,{bas:'h1',acik:0}); const alt=(q,k)=>q?h('a',{href:'#/ispat/'+q.yol},h('small',k),h('b',{m:q.b})):h('a',{href:'#/ispat'},h('small','Hepsi'),h('b','İspat kütüphanesi'));
  kok.append(h('div.sayfa.ders',h('div.kap',{stil:{paddingBottom:'60px'}},h('p.isl-iz',h('a',{href:'#/ispat'},'İspat kütüphanesi'),h('span',{'aria-hidden':'true'},'/'),h('a',{href:'#/ispat/'+p.grup},grAd(p.grup))),kutu,h('div.baglar',{stil:{marginTop:'26px'}},h('a',{href:'#/ispatoyunu/kur/'+p.yol},'Bu ispatı kendin kur'),h('a',{href:u},ad)),h('nav.ders-alt',{'aria-label':'İspatlar arası'},alt(on,'Önceki ispat'),alt(so,'Sonraki ispat')))));
}
function kitaplik(kok,grup,par){
  const L=liste(),ok=SZ.kayit.veri.ispat||{}; let yon='',g=grup,ara=''; const K=s=>s.toLocaleLowerCase('tr').replace(/[$\\{}\u2060]/g,'').replace(/\u2011/g,'-').replace(/[ıİ]/g,'i').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ç/g,'c').replace(/â/g,'a').replace(/î/g,'i').replace(/û/g,'u');
  const gir=h('input.giris-alan',{type:'search',placeholder:'İspat ara: Pisagor, asal, Euler…','aria-label':'İspatlarda ara',autocomplete:'off',oninput(){ ara=K(gir.value.trim()); ciz(); }}); const sec=h('select.giris-alan',{'aria-label':'Konu',onchange(){ g=sec.value; history.replaceState(null,'','#/ispat'+(g?'/'+g:'')); ciz(); }},h('option',{value:''},'Bütün konular'),GR.map(x=>h('option',{value:x},grAd(x)))); sec.value=g;
  const Y=Object.keys(SZ.yontemler),ac=h('p.isl-yon',{'aria-live':'polite'}),yd=h('div.secim',{role:'group','aria-label':'İspat yöntemi'},['',...Y].map(y=>{ const b=h('button',{type:'button',onclick(){ yon=y; SZ.ses.tik(); ciz(); }},y||'Bütün yöntemler'); b._y=y; return b; })); const go=h('div');
  const ciz=()=>{ [...yd.children].forEach(b=>b.setAttribute('aria-pressed',b._y===yon)); ac.innerHTML=SZ.metin(yon?`**${yon}.** ${SZ.yontemler[yon]}`:'Bir ispat yöntemi seç: her birinin nasıl düşündüğünü bir cümlede anlatayım.'); let top=0; SZ.bosalt(go); GR.forEach(x=>{ if(g&&x!==g) return; const l=L.filter(p=>p.grup===x&&(!yon||p.y===yon)&&(!ara||K(p.b+' '+p.g+' '+nere(p)[1]).includes(ara))); if(!l.length) return; top+=l.length; go.append(h('section.isl-grup',h('h2',grAd(x),h('small',l.length+' ispat')),h('ul.isl',l.map(p=>h('li',h('a',{href:'#/ispat/'+p.yol},h('b',{m:p.b}),h('small',p.y+(p.c?' · şekilli':'')),ok[p.yol]?h('i',{title:'Bitirdin','aria-label':'Bitirdin'},'✓'):null)))))); }); if(!top) go.append(h('p','Bu aramaya uyan ispat yok. Başka bir sözcük dene.')); };
  const bit=L.filter(p=>ok[p.yol]).length; kok.append(h('div.sayfa.ders',h('div.kap',{stil:{paddingBottom:'60px'}},h('header.ders-bas',h('h1','İspat kütüphanesi'),h('p.merak',`${L.length} ispat. Her dersin, tarihteki her durağın ve her büyük sorunun ispatı burada; her satırın yanında nedeni yazar.${bit?` ${bit} tanesini bitirdin.`:''}`),h('div.serit-sira',SZ.ispatOyunSerit(),h('a.film-serit',{href:'#/hipotez'},h('i.uc',{'aria-hidden':'true'},'?'),h('span',h('small','Hipotezler'),'Henüz ispatı olmayanlar ve yıkılanlar')))),h('div.isl-ust',h('div',h('h2.hp-av','İspat nasıl okunur?'),h('p',{m:'**Hipotez**, doğru kabul ettiğin başlangıçtır. **Hüküm**, varacağın yerdir. Aradaki her adım ya hipotezden, ya bir tanımdan, ya da daha önce kanıtlanmış bir şeyden gelir. “Belli ki” yoktur.'}),h('p','Okurken her adımda “neden?” diye sor. Hazırsan nedenleri gizle ve kendin söylemeyi dene.')),h('div.isl-ara',gir,sec)),h('div.isl-yont',yd,ac),go))); ciz();
}
})();
