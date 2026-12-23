/* Çevrimdışı kullanım. Bağlantı varsa her zaman yeni sürüm gelir; yoksa daha önce inen kopya açılır. */
const AD='sonsuz-1.3.0';
const CEKIRDEK=["./", "index.html", "css/stil.css", "simge.svg", "manifest.webmanifest", "js/cekirdek/yardimci.js", "js/cekirdek/tex.js", "js/cekirdek/cas.js", "js/cekirdek/sahne2.js", "js/cekirdek/sahne3.js", "js/evrenler.js", "js/cozucu.js", "js/gezegen-doku.js", "js/uzay.js", "js/ortamlar.js", "js/ispat.js", "js/ders.js", "js/ana.js"];
const KALAN=["js/derin/analiz.js", "js/derin/bilgisayar.js", "js/derin/cebir.js", "js/derin/doga.js", "js/derin/dusunme.js", "js/derin/fonksiyonlar.js", "js/derin/geometri.js", "js/derin/lineer.js", "js/derin/olasilik.js", "js/derin/sayilar.js", "js/derin/trigonometri.js", "js/dersler/analiz.js", "js/dersler/bilgisayar.js", "js/dersler/cebir.js", "js/dersler/doga.js", "js/dersler/dusunme.js", "js/dersler/fonksiyonlar.js", "js/dersler/geometri.js", "js/dersler/lineer.js", "js/dersler/olasilik.js", "js/dersler/sayilar.js", "js/dersler/trigonometri.js", "js/film/ileri.js", "js/film/temel.js", "js/ispat/analiz.js", "js/ispat/bilgisayar.js", "js/ispat/cebir.js", "js/ispat/doga.js", "js/ispat/dusunme.js", "js/ispat/fonksiyonlar.js", "js/ispat/geometri.js", "js/ispat/hipotez.js", "js/ispat/lineer.js", "js/ispat/olasilik.js", "js/ispat/oyun.js", "js/ispat/sayilar.js", "js/ispat/tarih.js", "js/ispat/trigonometri.js", "js/ozel/cozulmemis.js", "js/ozel/defter.js", "js/ozel/harita.js", "js/ozel/hipotez.js", "js/ozel/islem.js", "js/ozel/ispat.js", "js/ozel/ispatoyunu.js", "js/ozel/kagit.js", "js/ozel/laboratuvar.js", "js/ozel/minik.js", "js/ozel/oyunlar.js", "js/ozel/sinema.js", "js/ozel/tarih.js", "js/ozel/yks.js", "js/ozel/zihin.js"];
const anahtar=u=>{ const y=new URL(u); y.search=''; y.hash=''; if(y.pathname.endsWith('/index.html')) y.pathname=y.pathname.slice(0,-10); return y.href; };
const sakla=async(u,r)=>{ if(r&&(r.ok||r.type==='opaque')){ const c=await caches.open(AD); await c.put(anahtar(u),r); } };
const getir=async(l)=>{ for(let i=0;i<l.length;i+=6) await Promise.all(l.slice(i,i+6).map(async y=>{ const u=new URL(y,registration.scope).href; const r=await fetch(u,{cache:'no-cache'}); if(!r.ok) throw new Error(y+' '+r.status); await sakla(u,r); })); };
self.addEventListener('install',e=>{ e.waitUntil(getir(CEKIRDEK).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(a=>a.startsWith('sonsuz-')&&a!==AD).map(a=>caches.delete(a)))).then(()=>self.clients.claim())); });
/* sayfa boşta kalınca bütün dersler iner; bitince haber verilir */
const YAZI=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('message',e=>{ const d=e.data||{}; if(d.is!=='hepsi') return; e.waitUntil((async()=>{ const c=await caches.open(AD),v=new Set((await c.keys()).map(r=>r.url)); const l=KALAN.filter(y=>!v.has(new URL(y,registration.scope).href));
  /* yazı tipi: tanımın içindeki Latin dosyaları da iner; inmezse sistem yazısı kullanılır */
  if(YAZI.test(d.yazi||'')) try{ const r=await fetch(d.yazi); if(r.ok){ await c.put(d.yazi,r.clone()); const m=await r.text(); const dosya=new Set(m.split('/*').filter(b=>/^\s*latin(-ext)?\s*\*\//.test(b)).map(b=>(b.match(/url\((https:[^)]+)\)/)||[])[1]).filter(y=>y&&YAZI.test(y)&&!v.has(y)));
    await Promise.all([...dosya].map(async y=>{ const q=await fetch(y); if(q.ok) await c.put(y,q); })); } }catch(x){}
  try{ await getir(l); if(l.length&&e.source) e.source.postMessage('hazir'); }catch(x){} })()); });
self.addEventListener('fetch',e=>{ const q=e.request; if(q.method!=='GET') return; const u=new URL(q.url); 
  if(YAZI.test(q.url)){ e.respondWith(caches.open(AD).then(async c=>{ const v=await c.match(q.url,{ignoreVary:true}); if(v) return v; const r=await fetch(q); if(r.ok||r.type==='opaque') c.put(q.url,r.clone()); return r; })); return; }
  if(u.origin!==location.origin||!u.href.startsWith(registration.scope)) return;
  e.respondWith((async()=>{ const c=await caches.open(AD),eski=await c.match(anahtar(q.url)); const ag=fetch(q.mode==='navigate'?q.url:q,{cache:'no-cache'}).then(r=>{ if(r.ok) e.waitUntil(sakla(q.url,r.clone())); return r; });
    if(!eski) return ag; /* zayıf bağlantıda dört saniyeden fazla bekletme */
    return Promise.race([ag.then(r=>r.ok||r.status===404?r:eski).catch(()=>eski),new Promise(ok=>setTimeout(()=>ok(eski),4000))]); })()); });
