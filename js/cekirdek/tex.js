/* Küçük TeX → MathML çevirici (dış kütüphane yok). */
(function(){
'use strict';
const SEM={alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',varepsilon:'ε',zeta:'ζ',eta:'η',theta:'θ',lambda:'λ',mu:'μ',nu:'ν',xi:'ξ',pi:'π',rho:'ρ',sigma:'σ',tau:'τ',phi:'φ',varphi:'φ',chi:'χ',psi:'ψ',omega:'ω',
 Gamma:'Γ',Delta:'Δ',Theta:'Θ',Lambda:'Λ',Pi:'Π',Sigma:'Σ',Phi:'Φ',Psi:'Ψ',Omega:'Ω',infty:'∞',partial:'∂',nabla:'∇',ell:'ℓ',hbar:'ℏ',emptyset:'∅',aleph:'ℵ'};
const OP={cdot:'·',times:'×',div:'÷',pm:'±',mp:'∓',le:'≤',leq:'≤',ge:'≥',geq:'≥',ne:'≠',neq:'≠',approx:'≈',equiv:'≡',to:'→',rightarrow:'→',Rightarrow:'⇒',Leftrightarrow:'⇔',leftrightarrow:'↔',mapsto:'↦',in:'∈',notin:'∉',subset:'⊂',subseteq:'⊆',cup:'∪',cap:'∩',setminus:'∖',land:'∧',lor:'∨',lnot:'¬',neg:'¬',forall:'∀',exists:'∃',mid:'∣',nmid:'∤',parallel:'∥',perp:'⊥',angle:'∠',sim:'∼',cong:'≅',propto:'∝',circ:'∘',degree:'°',ldots:'…',cdots:'⋯',vdots:'⋮',ddots:'⋱',triangle:'△',star:'⋆',oplus:'⊕',langle:'⟨',rangle:'⟩',lfloor:'⌊',rfloor:'⌋',lceil:'⌈',rceil:'⌉',vert:'|',checkmark:'✓',Uparrow:'⇑',leftarrow:'←',uparrow:'↑',downarrow:'↓'};
const BUYUK={sum:'∑',prod:'∏',int:'∫',iint:'∬',iiint:'∭',oint:'∮',bigcup:'⋃',bigcap:'⋂'};
const FN=['sin','cos','tan','cot','sec','csc','ln','log','exp','arcsin','arccos','arctan','tanh','sinh','cosh','det','dim','max','min','mod','gcd','ker','sup','inf','deg'];
const BB={R:'ℝ',N:'ℕ',Z:'ℤ',Q:'ℚ',C:'ℂ',P:'ℙ'};
const ka=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const mi=s=>`<mi>${ka(s)}</mi>`, mo=(s,o='')=>`<mo${o}>${ka(s)}</mo>`, mr=s=>`<mrow>${s}</mrow>`;

function cevir(src){
  let i=0; const n=src.length;
  const bos=()=>{ while(i<n&&/\s/.test(src[i])) i++; };
  function komut(){ i++; let s=''; if(/[a-zA-Z]/.test(src[i])) while(i<n&&/[a-zA-Z]/.test(src[i])) s+=src[i++]; else s=src[i++]; return s; }
  function ham(){ bos(); if(src[i]!=='{') return src[i++]; let d=1,s=''; i++; while(i<n&&d){ if(src[i]==='{')d++; if(src[i]==='}'){d--; if(!d){i++;break;}} s+=src[i++]; } return s; }
  function arg(tek){ bos(); if(src[i]==='{'){ i++; const r=dizi('}'); i++; return mr(r); } if(tek&&/[0-9]/.test(src[i]||'')) return `<mn>${src[i++]}</mn>`; return atom(); }
  // dizi: bitiş karakterine/komutuna kadar
  function dizi(son){
    let out='';
    while(i<n){
      bos(); if(i>=n) break;
      if(son && src[i]===son) break;
      if(son===']' && src[i]===']') break;
      if(src[i]==='&'||(src[i]==='\\'&&src[i+1]==='\\')) break;
      if(src.startsWith('\\right',i)&&!/[a-z]/i.test(src[i+6]||'')) break;
      if(src.startsWith('\\end',i)) break;
      out+=uslu();
    }
    return out;
  }
  function uslu(){
    const fm=src[i]==='\\'&&src.slice(i).match(/^\\(sin|cos|tan|cot|sec|csc|ln|log|arcsin|arccos|arctan|det)(?![a-zA-Z])/); if(fm){ const once=/[a-zA-Z0-9})]\s*$/.test(src.slice(0,i))&&!/\\[a-zA-Z]+\s*$/.test(src.slice(0,i)); const ic=uslu2(); bos(); return (once?'<mspace width="0.14em"/>':'')+ic+(src[i]==='('||src[i]==='}'||i>=n?'':'<mspace width="0.14em"/>'); } return uslu2(); }
  function uslu2(){ /* türev işareti (′) yazı tipinde zaten yukarıdadır; üs yapılmaz, yanına konur */
    const bas=i; let limits=false;
    if(src[i]==='\\'){ const m=src.slice(i).match(/^\\(sum|prod|lim|max|min|bigcup|bigcap)(?![a-zA-Z])/); if(m) limits=true; }
    let a=atom(), alt=null, ust=null, ussu='';
    for(;;){ bos(); if(src[i]==='_'&&alt==null){i++;alt=arg();} else if(src[i]==='^'&&ust==null){i++;ust=arg();} else if(src[i]==="'"){ let k='';while(src[i]==="'"){k+='′';i++;} ussu+=`<mo class="ussu" form="postfix" lspace="0.03em" rspace="0em">${k}</mo>`;} else break; }
    if(i===bas) { i++; return ''; }
    if(ussu&&(alt||ust)) return `<mrow>${alt?`<msub>${a}${alt}</msub>`:a}${ust?`<msup>${ussu}${ust}</msup>`:ussu}</mrow>`; if(ussu) return `<mrow>${a}${ussu}</mrow>`;
    if(alt&&ust) return limits?`<munderover>${a}${alt}${ust}</munderover>`:`<msubsup>${a}${alt}${ust}</msubsup>`;
    if(alt) return limits?`<munder>${a}${alt}</munder>`:`<msub>${a}${alt}</msub>`;
    if(ust) return limits?`<mover>${a}${ust}</mover>`:`<msup>${a}${ust}</msup>`;
    return a;
  }
  function tablo(tur){
    const sat=[[]];
    while(i<n){ sat[sat.length-1].push(dizi(null)); if(src[i]==='&'){i++;continue;} if(src.startsWith('\\\\',i)){i+=2;sat.push([]);continue;} break; }
    if(src.startsWith('\\end',i)){ i+=4; ham(); }
    if(sat.length>1&&sat[sat.length-1].every(x=>!x)) sat.pop();
    const hiza=tur==='cases'?'left':(tur==='aligned'?null:'center');
    const t='<mtable'+(tur==='aligned'?' class="hizali"':tur==='cases'?' class="durum"':'')+'>'+sat.map(s=>'<mtr>'+s.map((c,k)=>`<mtd style="text-align:${hiza||(k%2?'left':'right')}">${c}</mtd>`).join('')+'</mtr>').join('')+'</mtable>';
    if(tur==='pmatrix') return mr(mo('(')+t+mo(')')); if(tur==='bmatrix') return mr(mo('[')+t+mo(']')); if(tur==='vmatrix') return mr(mo('|',' stretchy="true"')+t+mo('|',' stretchy="true"')); if(tur==='cases') return mr(mo('{')+t);
    return t;
  }
  const ayrac=()=>{ bos(); if(src[i]==='\\'){const k=komut(); return k==='{'?'{':k==='}'?'}':(OP[k]||k);} return src[i++]; };
  const onek=j=>/(^|[({[=,;+<>&|:]|\\(cdot|times|le|ge|ne|to|Rightarrow|div|left\(|quad|approx|in|\\))\s*$/.test(src.slice(0,j))?' form="prefix"':'';
  function atom(){
    bos(); const c=src[i]; if(c==null) return '';
    if(c==='{'){ i++; const r=dizi('}'); i++; return mr(r); }
    if(/[0-9]/.test(c)){ let s=''; while(i<n&&(/[0-9]/.test(src[i])||(/[.,]/.test(src[i])&&/[0-9]/.test(src[i+1]||'')))) s+=src[i++]; return `<mn>${s}</mn>`; }
    if(/[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(c)){ i++; return mi(c); }
    if(c==='\\'){
      const k=komut();
      if(k==='frac'||k==='dfrac'||k==='tfrac'){ const a=arg(1),b=arg(1); return `<mfrac${k==='dfrac'?' displaystyle="true"':''}>${a}${b}</mfrac>`; }
      if(k==='binom'){ const a=arg(),b=arg(); return mr(mo('(')+`<mfrac linethickness="0">${a}${b}</mfrac>`+mo(')')); }
      if(k==='sqrt'){ bos(); if(src[i]==='['){ i++; const d=dizi(']'); i++; const a=arg(); return `<mroot>${a}${mr(d)}</mroot>`; } return `<msqrt>${arg()}</msqrt>`; }
      if(k==='text'||k==='mathrm'){ const y=ka(ham()).replace(/^ | $/g,'\u00a0'); return /[^\s\u00a0]/.test(y)?`<mi mathvariant="normal" class="fn">${y}</mi>`:`<mtext>${y}</mtext>`; } // mtext boşluk sayılır, yanındaki işaretin aralığını yutar
      if(k==='mathbb'){ const x=ham(); return mi(BB[x]||x); }
      if(k==='mathbf'||k==='bf') return `<mi class="kalin" mathvariant="normal">${ka(ham())}</mi>`;
      if(k==='c'){ const r=ham(); return `<mrow class="r-${r}">${arg()}</mrow>`; } // \c{1}{...} renkli
      if(k==='vec') return `<mover accent="true">${arg()}${mo('→')}</mover>`;
      if(k==='hat') return `<mover accent="true">${arg()}${mo('^')}</mover>`;
      if(k==='overline'||k==='bar') return `<mover accent="true">${arg()}${mo('¯')}</mover>`;
      if(k==='boxed') return `<mrow class="kutulu">${arg()}</mrow>`;
      if(k==='cancel') return `<mrow class="cizik">${arg()}</mrow>`;
      if(k==='left'){ const a=ayrac(); const ic=dizi(null); let b='.'; if(src.startsWith('\\right',i)){ i+=6; b=ayrac(); } return mr((a==='.'?'':mo(a,' stretchy="true" fence="true"'))+ic+(b==='.'?'':mo(b,' stretchy="true" fence="true"'))); }
      if(k==='begin') return tablo(ham());
      if(k==='lim') return `<mo movablelimits="false">lim</mo>`;
      if(BUYUK[k]) return `<mo largeop="true" movablelimits="false">${BUYUK[k]}</mo>`;
      if(FN.includes(k)) return `<mi class="fn">${k}</mi>`;
      if(SEM[k]) return mi(SEM[k]);
      if(k==='pm'||k==='mp') return mo(OP[k],onek(i-3)); if(k==='cdots'||k==='ldots') return mo(OP[k],' lspace=".08em" rspace=".08em"'); if(OP[k]) return mo(OP[k]);
      if(k===','||k===':'||k===';') return '<mspace width="0.22em"/>'; if(k==='!') return ''; if(k===' ') return '<mspace width="0.3em"/>'; if(k==='quad') return '<mspace width="1em"/>'; if(k==='qquad') return '<mspace width="2em"/>';
      if('{}%$#&_|'.includes(k)) return k==='%'?mi('%'):mo(k);
      return mi(k);
    }
    i++;
    if(c==='-') return mo('−',onek(i-1)); if(c==='+') return mo('+',onek(i-1)); if(c==='*') return mo('·'); if(c==='%') return mi('%');
    if(c==='|') return mo(c,' stretchy="false" lspace="0.05em" rspace="0.05em"'); if('()[]'.includes(c)) return mo(c,' stretchy="false"');
    if('}'===c) return '';
    return mo(c);
  }
  return dizi(null);
}
const bellek=new Map();
SZ.tex=function(s,blok){ const a=(blok?'B':'S')+s; if(!bellek.has(a)){ let ic; try{ ic=cevir(s).replace(/^<mo>(?=[=≈⇒→≤≥≠≡∈⊂]|&[lg]t;)/,'<mo lspace="0em">').replace(/^<mo lspace="0em">([^<]*<\/mo>)$/,'<mo lspace="0em" rspace="0em">$1');}catch(e){ ic=`<mtext>${ka(s)}</mtext>`; } bellek.set(a,`<math${blok?' display="block"':''} class="${blok?'mb':'ms'}"><mrow>${ic}</mrow></math>`); } return bellek.get(a); };
SZ.texB=s=>SZ.tex(s,true);
/* uzun formülü en dıştaki işaretlerden böler (=, ≈, ⇒, <, \quad; parça hâlâ uzunsa +, −): dar ekranda satıra iner, hiçbir parçası gizlenmez */
{ const L1=/^(approx|Rightarrow|implies|Leftrightarrow|to|rightarrow|leftarrow|le|leq|ge|geq|ne|neq|equiv)$/,L2=/^(pm|mp|lor|land|vee|wedge|text)$/,HARF=/\\(alpha|beta|gamma|delta|varepsilon|epsilon|zeta|eta|theta|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|varphi|phi|chi|psi|omega|Delta|Omega|infty|cdots|ldots|dots|circ)\s*$/; const boy=x=>x.replace(/\\(sin|cos|tan|cot|log|lim|int|sum)/g,'xxx').replace(/\\(d?frac|left|right|text|sqrt|,|;|!|:)/g,'').replace(/\\[a-zA-Z]+/g,'x').replace(/[{}^_\s]/g,'').length;
const bolum=(s,ust)=>{ const p=[]; let d=0,b=0,bs=false; const kes=(i,j,bosluk)=>{ const x=s.slice(b,i).trim(); if(x){ p.push([x,bs]); bs=bosluk; } else bs=bs||bosluk; b=j; };
  for(let i=0;i<s.length;i++){ const c=s[i]; const uygun=()=>ust||(boy(s.slice(b,i))>=7&&!/[=<>(^_+\-,;:]\s*$/.test(s.slice(b,i))&&(!/\\[a-zA-Z]+\s*$/.test(s.slice(b,i))||HARF.test(s.slice(b,i)))); if(c==='\\'){ const m=/^\\([a-zA-Z]+|[^])/.exec(s.slice(i)),k=m[1]; if(k==='left'||k==='begin'){ if(!ust&&!d&&/\)(\^\{?\w\}?)?\s*$/.test(s.slice(b,i))&&boy(s.slice(b,i))>=6) kes(i,i,false); d++; } else if(k==='right'||k==='end') d--; else if(!d){ if(ust&&(k==='quad'||k==='qquad')) kes(i,i+m[0].length,true); else if(ust?L1.test(k):L2.test(k)&&uygun()) kes(i,i,false); } i+=m[0].length-1; }
    else if('{(['.includes(c)){ if(!ust&&!d&&c==='('&&/\)(\^\{?\w\}?)?\s*$/.test(s.slice(b,i))&&boy(s.slice(b,i))>=6) kes(i,i,false); d++; } else if('})]'.includes(c)) d--; else if(!d&&(ust?'=<>'.includes(c):'+-'.includes(c)&&uygun())) kes(i,i,false); }
  kes(s.length,s.length,false); return p; };
SZ.texBol=(s,buyuk)=>{ let p=bolum(s,true); for(let i=0;i<p.length-1;i++) if((!i||p[i][1])&&!p[i+1][1]&&boy(p[i][0])<=9&&boy(p[i][0]+p[i+1][0])<=26) p.splice(i,2,[p[i][0]+' '+p[i+1][0],p[i][1]]); p=p.flatMap(([x,b])=>boy(x)>17?bolum(x,false).map((q,i)=>[q[0],i?false:b]):[[x,b]]);
  return `<span class="bolf${buyuk?' by':''}">`+p.map(([x,b],i)=>(i?b?'<i class="ar"> </i>':'<wbr>':'')+SZ.tex(x).replace('<math ',buyuk?'<math displaystyle="true" ':'<math ').replace(/<mrow><mo([^>]*)>([^<]*)<\/mo>/,(t,o,c)=>i&&!b||/^[=<>]/.test(x)?(/^([=<>≈⇒⇔→←≤≥≠≡+−±∓∨∧]|&[lg]t;)$/.test(c)?'<mrow><mo form="infix" lspace="0.24em" rspace="0.24em">'+c+'</mo>':t):t)).join('')+'</span>'; }; }
})();
