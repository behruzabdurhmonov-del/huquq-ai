'use strict';
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const app=$('#app'), dlg=$('#dlg');
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const TG=()=>window.Telegram?.WebApp;
const BOT='uzhuquqai_bot';
const M={'1.1':'Davlat va jamiyat nazariyasi','1.2':'Huquq, normalar va manbalar','1.3':'Huquqbuzarlik va javobgarlik','1.4':'Voyaga yetmaganlar huquqlari','2.1':'Konstitutsiya va huquqiy davlat','2.2':'O‘zbekiston fuqaroligi','2.3':'Inson huquqlari va burchlari','2.4':'Davlat hokimiyati','2.5':'Xalqaro hamjamiyat','3.1':'Oila huquqi','3.2':'Fuqarolik huquqi','3.3':'Mehnat huquqi','3.4':'Ma’muriy huquq','3.5':'Jinoyat huquqi va protsessi','3.6':'Ekologiya huquqi','4.1':'Jazo turlari'};
const B={1:'Davlat va huquq nazariyasi',2:'Konstitutsiyaviy huquq',3:'Huquq sohalari',4:'Jazo va atamalar'};
const X={
 sert:{n:'Milliy sertifikat',son:[32,3,10],daq:90,t:'45 topshiriq, 90 daqiqa',iz:'Har bir savol agentlik e’lon qilgan rasmiy namunadagi o‘rni, sohasi va shakliga mos: 32 ta yopiq, bitta matnga 3 ta savol, 10 ta qisqa javob.'},
 kir:{n:'Kirish imtihoni: huquq qismi',son:[30,0,0],daq:60,ball:3.1,t:'30 savol, 93 ball',iz:'Har bir to‘g‘ri javob 3,1 ball. Savollar shu agentlik namunasidagi yopiq shakllarda. 60 daqiqa mutaxassislik fanlariga ajratilgan umumiy vaqtdan kelib chiqib olingan; haqiqiy imtihonda vaqt barcha fanlar uchun umumiy.'}};
// ---------- xotira
const KEY='huquqai1';
let S={st:{},h:[],ex:null,kun:{},sana:''};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const saqla=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const bugun=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let Q=[],QI={},KON={},LAWS=[],ATM=[],HOL=[];const LC={};
const ol=u=>fetch(u).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
const qonun=k=>LC[k]||(LC[k]=ol(`data/q/${k}.json`).catch(e=>{delete LC[k];throw e}));
// ---------- yordamchi
const ar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const lotin=s=>{const m={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'x',ц:'s',ч:'ch',ш:'sh',ъ:'',ь:'',э:'e',ю:'yu',я:'ya',ў:'o',қ:'q',ғ:'g',ҳ:'h'};return s.toLowerCase().replace(/[а-яёўқғҳ]/g,c=>m[c]??c)};
const nor=s=>lotin(String(s)).replace(/[‘’'`ʻʼ´]/g,'').replace(/x/g,'h').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const ochiqTogri=(q,a)=>!!a&&q.j.some(j=>nor(j)===nor(a));
const togri=(q,a)=>q.t==='o'?ochiqTogri(q,a):a===0;
const yoz=(q,ok)=>{const s=S.st[q.i]||(S.st[q.i]=[0,0,0]);s[ok?0:1]++;s[2]=ok?1:0;S.kun[bugun()]=(S.kun[bugun()]||0)+1};
const tanla=(p,n)=>ar(p).sort((a,b)=>{const f=q=>{const s=S.st[q.i];return s?s[0]+s[1]:0};return f(a)-f(b)}).slice(0,n);
const xatolar=()=>Q.filter(q=>S.st[q.i]&&!S.st[q.i][2]);
const daraja=m=>{const p=Q.filter(q=>q.m===m);return{n:p.length,ok:p.filter(q=>S.st[q.i]?.[2]).length}};
const ketma=()=>{let n=0,d=new Date();const f=()=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!S.kun[f()])d.setDate(d.getDate()-1);while(S.kun[f()]){n++;d.setDate(d.getDate()-1)}return n};
const tit=t=>TG()?.HapticFeedback?.notificationOccurred?.(t);
// Anonim hisoblagich: faqat umumiy sonlar (+1), foydalanuvchi haqida hech narsa yuborilmaydi
const sana1=k=>{if(!location.hostname.endsWith('github.io'))return;fetch('https://abacus.jasoncameron.dev/hit/huquqai-ilova/'+k,{mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{})};
const birMarta=k=>{S.sanoq=S.sanoq||{};if(S.sanoq[k]||!navigator.onLine)return;S.sanoq[k]=Date.now();saqla();sana1(k)};
const tashrif=()=>{birMarta('yangi');const k=(Date.now()-(S.sanoq?.yangi||Date.now()))/864e5;if(k>=7&&k<14)birMarta('qaytdi7')};
const ulashish=(ok,n)=>{const u=`https://t.me/share/url?url=${encodeURIComponent('https://t.me/'+BOT+'?startapp')}&text=${encodeURIComponent(`Men huquq testida ${n} tadan ${ok} ta topdim. Sen nechta topasan?`)}`;sana1('ulashdi');TG()?.initData?TG().openTelegramLink(u):window.open(u,'_blank','noopener')};
const bot=t=>{const u=`https://t.me/${BOT}?text=${encodeURIComponent(t)}`;TG()?.initData?TG().openTelegramLink(u):window.open(u,'_blank','noopener')};
function sora(t,m,ha,fn,yoq='Orqaga'){dlg.innerHTML=`<h2 style="margin-top:0">${E(t)}</h2><p>${E(m)}</p><button class="b" id="ha">${E(ha)}</button><button class="b i" id="yo">${E(yoq)}</button>`;$('#ha').onclick=()=>{dlg.close();fn()};$('#yo').onclick=()=>dlg.close();dlg.showModal()}
// ---------- savol tanasi: matn, ro‘yxat, jadval, diagramma
const RIM=['I','II','III','IV','V','VI','VII'];
const venn=g=>`<figure class="venn"><svg viewBox="0 0 320 150" role="img" aria-label="Eyler-Venn diagrammasi: I va II doira, umumiy qismi III"><circle cx="120" cy="75" r="68"/><circle cx="200" cy="75" r="68"/><text x="85" y="81">I</text><text x="160" y="81">III</text><text x="235" y="81">II</text></svg><figcaption>I: ${E(g[0])}<br>II: ${E(g[1])}<br>III: ${E(g[2])}</figcaption></figure>`;
const tana=q=>`${q.x?`<div class="matn">${E(q.x)}</div>`:''}<p class="sav">${E(q.q)}</p>${q.vn?venn(q.gr):q.gr?`<ul class="gr">${q.gr.map((g,i)=>`<li><b>${'abc'[i]})</b> ${E(g)}</li>`).join('')}</ul>`:''}${q.b?`<ol class="bd${q.rm?' rm':''}">${q.b.map((b,i)=>`<li><b>${q.rm?RIM[i]+'.':i+1+')'}</b><span>${E(b)}</span></li>`).join('')}</ol>`:''}${q.ch?`<ol class="bd">${q.ch.map((b,i)=>`<li><b>${i+1}</b><span>${E(b)}</span></li>`).join('')}</ol><ol class="bd">${q.on.map((b,i)=>`<li><b>${'abcdefgh'[i]}</b><span>${E(b)}</span></li>`).join('')}</ol>`:''}${q.tb?`<div class="tbw" tabindex="0" role="region" aria-label="Jadval"><table><thead><tr><th>№</th>${q.tb[0].map(c=>`<th>${E(c)}</th>`).join('')}</tr></thead><tbody>${q.tb.slice(1).map((t,i)=>`<tr><td>${i+1}</td>${t.map(c=>`<td>${E(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}`;
// ---------- sahifalar
const R={};let soat=null;
// Telegram ishga tushirish ma’lumotini ham # dan keyin yozadi, u sahifa manzili emas
const yol=()=>location.hash.startsWith('#/')?location.hash.slice(2):'';
const bor=h=>{if(location.hash===h)yon();else location.hash=h};
const IK={'':'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',imtihon:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="9" cy="8" r="1.3"/><circle cx="9" cy="12" r="1.3"/><circle cx="9" cy="16" r="1.3"/><path d="M13 8h3M13 12h3M13 16h3"/>',mavzu:'<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>',qonun:'<path d="M12 4v16M7 20h10M5 8h14M5 8l-3 6h6zM19 8l-3 6h6z"/>'};
const IC={nish:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>',xato:'<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"/><path d="M12 8v5M12 16v.1"/>',bot:'<path d="M4 5h16v11h-9l-4 4v-4H4z"/><path d="M8.5 10.5h.1M12 10.5h.1M15.5 10.5h.1"/>',atama:'<rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 7V4h13v13h-5M7 12h5M7 15.500h3"/>',hisob:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 12h.1M12 12h.1M15 12h.1M9 16h.1M12 16h.1M15 16h.1"/>',sana:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',fayl:'<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',1:'<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>',2:'<path d="M3 9l9-5 9 5zM5 9v8M10 9v8M14 9v8M19 9v8M3 20h18"/>',3:'<path d="M12 4v16M7 20h10M5 8h14M5 8l-3 6h6zM19 8l-3 6h6z"/>',4:'<path d="M13 4l6 6M10 7l6 6M11.500 5.500l6 6M13 10l-8.500 8.500M4 21h9"/>'};
const ic=(n,g)=>`<span class="ic${g?' g':''}" aria-hidden="true"><svg viewBox="0 0 24 24">${IC[n]||IK[n]}</svg></span>`;
const foiz=(a,b)=>`style="--p:${b?Math.round(a/b*100):0}%"`;
const mavzuQ=m=>{const d=daraja(m);return`<a href="#/mavzu/${m}">${ic(m[0],m[0]%2===0)}<span class="o"><b>${M[m]}</b>${d.n?`<span class="ch" ${foiz(d.ok,d.n)}></span>`:''}</span>${d.n?`<span class="s">${d.ok}/${d.n}</span>`:''}</a>`};
function nav(p){const t=[['','Bosh sahifa'],['imtihon','Imtihon'],['mavzu','Mavzular'],['qonun','Qonunlar']];$('#nav').innerHTML=t.map(([h,n])=>`<a href="#/${h}"${p===h?' aria-current="page"':''}><span><svg viewBox="0 0 24 24" aria-hidden="true">${IK[h]}</svg></span>${n}</a>`).join('')}
async function yon(){
 clearInterval(soat);const [p='',...a]=yol().split('/').map(decodeURIComponent);
 const toliq=['sinov','mashq'].includes(p);document.body.classList.toggle('toliq',toliq);
 nav(['natija'].includes(p)?'imtihon':['karta','mavzu'].includes(p)?'mavzu':['modda','qonun'].includes(p)?'qonun':p==='hisob'?'imtihon':p);
 const bb=TG()?.BackButton;if(bb){p?bb.show():bb.hide()}
 try{await(R[p]||R[''])(...a)}catch(e){console.error(e);app.innerHTML=`<h1>Ochib bo‘lmadi</h1><p>Internet aloqasini tekshirib, qayta urinib ko‘ring.</p><button class="b" onclick="yon()">Qayta urinish</button>`}
 if(!toliq)scrollTo(0,0);
}
R['']=()=>{
 const x=xatolar().length,k=ketma(),bk=S.kun[bugun()]||0;let kun='';
 if(S.sana){const n=Math.round((new Date(S.sana+'T00:00')-new Date(bugun()+'T00:00'))/864e5);kun=n>0?`Imtihonga ${n} kun qoldi.`:n===0?'Imtihon bugun. Omad!':''}
 const MAQ=10,past=Object.keys(M).filter(m=>daraja(m).n).sort((a,b)=>{const f=m=>{const d=daraja(m);return d.ok/d.n};return f(a)-f(b)}).slice(0,3),h=S.h[0];
 app.innerHTML=`<section class="bosh"><div class="y"><h1><small>${kun||(k>1?`Ketma-ket ${k} kun shug‘ullandingiz`:'Huquq Ai')}</small>${bk>=MAQ?'Bugungi reja bajarildi':'Bugun nimani o‘rganamiz?'}</h1><img src="boyqush.webp" alt="" width="138" height="109"></div>
 ${S.ex?`<a class="b" href="#/sinov">Imtihonni davom ettirish</a>`:`<button class="b" id="k10">${bk>=MAQ?'Yana 10 savol yechish':'10 savol yechish'}</button>`}
 <p class="kr"><span>Bugungi reja</span><b>${bk<MAQ?`${bk} / ${MAQ} savol`:`${bk} ta savol`}</b></p><span class="ch" ${foiz(Math.min(bk,MAQ),MAQ)}></span></section>
 <div class="plit"><a href="#/imtihon">${ic('imtihon')}<span class="o"><b>Sinov imtihoni</b><span class="x k">${h?`Oxirgi natija: ${h.ok}/${h.ids.length}`:'Haqiqiy shaklda, vaqt bilan'}</span></span></a><button id="xb"${x?'':' disabled'}>${ic('xato',1)}<span class="o"><b>Xatolarim</b><span class="x k">${x?`${x} ta savolni qayta yeching`:'Hozircha xato yo‘q'}</span></span></button></div>
 <div class="sarl"><h2>Keyingi mavzular</h2><a href="#/mavzu">Hammasi</a></div><div class="royx">${past.map(mavzuQ).join('')}</div>
 <h2>Yordam</h2><div class="royx"><button id="bs">${ic('bot')}<span class="o"><b>Botdan so‘rash</b><span class="x k">Tushunmagan savolingizni yozing</span></span></button><a href="#/karta">${ic('atama',1)}<span class="o"><b>Huquqiy atamalar</b><span class="x k">${ATM.length} ta kartochka</span></span></a><a href="#/hisob">${ic('hisob')}<span class="o"><b>Ball hisoblagich</b><span class="x k">189 balldan nechta olasiz</span></span></a></div>
 <label class="sana">${ic('sana',1)}<span class="o">Imtihon sanasi</span><input type="date" id="sn" value="${E(S.sana)}" min="${bugun()}"></label>`;
 if($('#k10'))$('#k10').onclick=()=>mashq(ar([...tanla(Q.filter(q=>!q.o),5),...tanla(Q.filter(q=>q.o),5)]),'Bugungi 10 savol');
 if($('#xb'))$('#xb').onclick=()=>mashq(ar(xatolar()).slice(0,20),'Xatolar ustida ishlash');
 $('#bs').onclick=()=>bot('Savolim bor: ');$('#sn').onchange=e=>{S.sana=e.target.value;saqla();yon()};
};
R.imtihon=()=>{
 app.innerHTML=`<h1>Sinov imtihoni</h1><p class="x">Javoblar oxirida ochiladi. Ilova yopilsa ham vaqt to‘xtamaydi.</p>
 ${S.ex?`<a class="b" href="#/sinov">Davom ettirish: ${E(X[S.ex.k].n)}</a><br>`:''}
 ${Object.entries(X).map(([k,x])=>`<div class="varaq"><div class="imt">${ic(k==='sert'?'imtihon':'nish',k!=='sert')}<div><h2>${x.n}</h2><p class="x">${x.t}</p></div></div><button class="b${S.ex?' i':''}" data-k="${k}">Boshlash</button><details><summary class="k">Bu imtihon haqida</summary><p class="x k">${x.iz}</p></details></div>`).join('')}
 <h2>Rasmiy manbalar</h2><div class="royx"><a href="https://api-portal.gov.uz/uploads/165/2026/11/17/c220c414-535c-f61e-f618-5704d3cbc1e3_media_.pdf" target="_blank" rel="noopener">${ic('fayl')}<span class="o"><b>Agentlikning namunaviy varianti</b><span class="x k">45 topshiriq, PDF</span></span></a><a href="https://api-portal.gov.uz/uploads/165/2026/11/17/3b10f62b-456a-3cd1-17c6-1b535340a062_media_.pdf" target="_blank" rel="noopener">${ic('fayl')}<span class="o"><b>Test tafsiloti</b><span class="x k">Mavzular va qonunlar ro‘yxati, PDF</span></span></a><a href="https://api-portal.gov.uz/uploads/9/2026/04/16/c93eccd9-593e-50db-f610-8f1c674552a2_media_.pdf" target="_blank" rel="noopener">${ic('fayl')}<span class="o"><b>11-sinf yakuniy attestatsiyasi</b><span class="x k">Davlat va huquq asoslari savollar bazasi, PDF</span></span></a></div>
 <p class="x k">Ilovadagi savollar rasmiy variantdan ko‘chirilmagan, uning shakli va mavzulari bo‘yicha tuzilgan mashqlardir. Ona tili, matematika, O‘zbekiston tarixi va chet tili bu yerda yo‘q.</p>
 <div class="royx"><a href="#/hisob"><span class="o"><b>Ball hisoblagich</b><span class="x k">Beshta fan bo‘yicha umumiy ball</span></span></a></div>
 ${S.h.length?`<h2>Oldingi natijalar</h2><div class="royx">${S.h.map((h,i)=>`<a href="#/natija/${i}"><span class="o"><b>${E(X[h.k].n)}</b><span class="x k">${new Date(h.v).toLocaleDateString('ru-RU')}</span></span><span class="s">${h.ok} / ${h.ids.length}</span></a>`).join('')}</div>`:''}`;
 $$('[data-k]').forEach(b=>b.onclick=()=>{const f=()=>boshla(b.dataset.k);S.ex?sora('Yangi imtihon boshlansinmi?','Boshlangan imtihon javoblari o‘chadi.','Yangisini boshlash',f):f()});
};
// Har bir o‘rin (1–45) rasmiy namunadagi soha va savol shakliga mos
function boshla(k){
 const x=X[k],bir=n=>tanla(Q.filter(q=>q.o===n),1)[0],all=[];
 let or=Array.from({length:32},(_,i)=>i+1);
 if(k==='kir'){const t=ar(or.filter(n=>n!==1)).slice(0,2);or=or.filter(n=>!t.includes(n))}
 or.forEach(n=>{const q=bir(n);if(q)all.push(q)});
 if(k==='sert'){const b=bir(33);if(b)all.push(...Q.filter(q=>q.g===b.g).sort((a,c)=>a.o-c.o));for(let n=36;n<46;n++){const q=bir(n);if(q)all.push(q)}}
 S.ex={k,ids:all.map(q=>q.i),o:all.map(q=>q.v?ar([0,1,2,3]):0),a:{},f:{},c:0,b:Date.now(),e:Date.now()+x.daq*6e4};saqla();bor('#/sinov');
}
const vaqt=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
R.sinov=(bet)=>{
 const x=S.ex;if(!x)return bor('#/imtihon');
 if(x.ids.some(i=>!QI[i])){S.ex=null;saqla();return bor('#/imtihon')}
 if(Date.now()>=x.e)return tugat();
 const n=x.ids.length,q=QI[x.ids[x.c]],o=x.o[x.c],jv=Object.values(x.a).filter(v=>v!==''&&v!=null).length;
 const tp=`<div class="tepa" ${foiz(jv,n)}><span class="vaqt" id="vq" role="timer"></span><span class="sp"></span>`;
 if(bet){app.innerHTML=tp+`<button id="qt">Savolga qaytish</button></div><h1>Javoblar varaqasi</h1><p class="x">${jv} ta belgilangan, ${n-jv} ta bo‘sh. Sariq nuqta: keyin qaytish uchun belgilangan.</p><div class="tor">${x.ids.map((_,i)=>`<button data-i="${i}" class="${x.a[i]!=null&&x.a[i]!==''?'t ':''}${x.f[i]?'f ':''}${i===x.c?'h1':''}" aria-label="${i+1}-savol${x.a[i]!=null&&x.a[i]!==''?', javob berilgan':''}">${i+1}</button>`).join('')}</div><button class="b" id="tg">Imtihonni yakunlash</button><button class="b q" id="bk">Imtihonni bekor qilish</button>`;
  $('#qt').onclick=()=>bor('#/sinov');$$('.tor button').forEach(b=>b.onclick=()=>{x.c=+b.dataset.i;saqla();bor('#/sinov')});
  $('#tg').onclick=()=>sora('Imtihon yakunlansinmi?',n-jv?`${n-jv} ta savol javobsiz qoladi.`:'Hamma savolga javob berdingiz.','Yakunlash',tugat);
  $('#bk').onclick=()=>sora('Imtihon bekor qilinsinmi?','Javoblar o‘chadi, natija saqlanmaydi.','Bekor qilish',()=>{S.ex=null;saqla();bor('#/imtihon')});
 }else{
  app.innerHTML=tp+`<button id="bl" aria-pressed="${!!x.f[x.c]}">${x.f[x.c]?'Belgilandi':'Belgilash'}</button><button id="vr">${jv}/${n}</button></div><p class="x k">${x.c+1}-savol. ${{y:'Bitta to‘g‘ri javob',v:'Vaziyatli savol',o:'Qisqa javob yozing'}[q.t]}</p>${tana(q)}${q.v?o.map((v,i)=>`<button class="v${x.a[x.c]===v?' t':''}" data-v="${v}" aria-pressed="${x.a[x.c]===v}"><span class="d">${'ABCD'[i]}</span><span>${E(q.v[v])}</span></button>`).join(''):`<label>Javobingiz<input type="text" id="oj" autocomplete="off" autocapitalize="off" spellcheck="false" value="${E(x.a[x.c]??'')}"></label>`}<div class="past"><div class="qator"><button class="b i" id="ol"${x.c?'':' disabled'}>Oldingi</button><button class="b" id="ke">${x.c<n-1?'Keyingi':'Varaqani ko‘rish'}</button></div></div>`;
  $$('.v').forEach(b=>b.onclick=()=>{const v=+b.dataset.v;x.a[x.c]===v?delete x.a[x.c]:x.a[x.c]=v;saqla();yon()});
  if($('#oj')){$('#oj').oninput=e=>{x.a[x.c]=e.target.value.trim();saqla()};$('#oj').onkeydown=e=>{if(e.key==='Enter')$('#ke').click()}}
  $('#ol').onclick=()=>{x.c--;saqla();yon();scrollTo(0,0)};$('#ke').onclick=()=>{if(x.c<n-1){x.c++;saqla();yon();scrollTo(0,0)}else bor('#/sinov/varaq')};
  $('#bl').onclick=()=>{x.f[x.c]?delete x.f[x.c]:x.f[x.c]=1;saqla();yon()};$('#vr').onclick=()=>bor('#/sinov/varaq');
 }
 const tk=()=>{const r=x.e-Date.now(),el=$('#vq');if(r<=0){clearInterval(soat);return tugat()}if(el){el.textContent=vaqt(r);el.classList.toggle('oz',r<3e5)}};tk();if(S.ex)soat=setInterval(tk,500);
};
function tugat(){
 const x=S.ex;if(!x)return;clearInterval(soat);if(dlg.open)dlg.close();let ok=0;
 x.ids.forEach((id,i)=>{const r=togri(QI[id],x.a[i]);if(r)ok++;yoz(QI[id],r)});
 S.h.unshift({k:x.k,v:Date.now(),s:Math.min(Date.now(),x.e)-x.b,ids:x.ids,o:x.o,a:x.a,ok});S.h=S.h.slice(0,20);S.ex=null;saqla();birMarta('test1');tit('success');location.replace('#/natija/0');
}
R.natija=(n,i)=>{
 const h=S.h[+n];if(!h||h.ids.some(x=>!QI[x]))return bor('#/imtihon');const x=X[h.k];
 if(i!=null){i=+i;const q=QI[h.ids[i]];app.innerHTML=`<p class="x k">${i+1}-savol, ${M[q.m]}</p>${korsat(q,h.o[i],h.a[i])}<div class="qator"><button class="b i" id="ol"${i?'':' disabled'}>Oldingi</button><button class="b" id="ke"${i<h.ids.length-1?'':' disabled'}>Keyingi</button></div><br><a class="b i" href="#/natija/${n}">Natijaga qaytish</a>`;ulash(q);$('#ol').onclick=()=>location.replace(`#/natija/${n}/${i-1}`);$('#ke').onclick=()=>location.replace(`#/natija/${n}/${i+1}`);return}
 const g={};h.ids.forEach((id,i)=>{const q=QI[id],e=g[q.m]??=[0,0];e[1]++;if(togri(q,h.a[i]))e[0]++});
 const past=Object.entries(g).filter(([,e])=>e[0]<e[1]).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).slice(0,3);
 app.innerHTML=`<p class="x urta">${x.n}</p><div class="halqa" ${foiz(h.ok,h.ids.length)}><div><b>${h.ok}</b><span class="x">${h.ids.length} tadan</span></div></div><p class="urta">${x.ball?`<b>${(h.ok*x.ball).toFixed(1).replace('.',',')} ball</b> (93 balldan). `:''}Sarflangan vaqt: ${vaqt(h.s)}.</p><button class="b" id="ul">Do‘stga yuborish</button>
 ${h.k==='sert'?'<p class="x k">Haqiqiy sertifikat bali Rash modeli bilan hisoblanadi, shuning uchun bu son sertifikat darajasini bildirmaydi.</p>':''}
 ${past.length?`<h2>Avval shularni takrorlang</h2><div class="royx">${past.map(([m,e])=>`<a href="#/mavzu/${m}"><span class="o"><b>${M[m]}</b></span><span class="s">${e[0]} / ${e[1]}</span></a>`).join('')}</div>`:''}
 <h2>Javoblar tahlili</h2><p class="x k">To‘ldirilgan doira: to‘g‘ri. Chizilgan bo‘sh doira: xato. Raqamni bossangiz, izoh ochiladi.</p><div class="tor">${h.ids.map((id,i)=>{const r=togri(QI[id],h.a[i]);return`<button data-i="${i}" class="${r?'ok':'no'}" aria-label="${i+1}-savol, ${r?'to‘g‘ri':'xato'}">${i+1}</button>`}).join('')}</div><a class="b" href="#/imtihon">Yana imtihon topshirish</a>`;
 $('#ul').onclick=()=>ulashish(h.ok,h.ids.length);
 $$('.tor button').forEach(b=>b.onclick=()=>bor(`#/natija/${n}/${b.dataset.i}`));
};
function korsat(q,o,a){const ok=togri(q,a),bosh=a==null||a==='';
 return`${tana(q)}${q.v?o.map((v,i)=>`<div class="v${v===0?' ok':a===v?' no':''}"><span class="d">${'ABCD'[i]}</span><span>${E(q.v[v])}${v===0?'<small>To‘g‘ri javob</small>':a===v?'<small>Sizning javobingiz</small>':''}</span></div>`).join(''):`<p>Sizning javobingiz: <b>${bosh?'yozilmagan':E(a)}</b></p>${ok?'':`<p>To‘g‘ri javob: <b>${E(q.j[0])}</b></p>`}`}<div class="izoh ${ok?'ok':'no'}"><p><b>${ok?'To‘g‘ri':bosh?'Javob berilmagan':'Xato'}</b></p>${q.z?`<p>${E(q.z)}</p>`:''}${q.dl?`<details><summary>Qonundagi asosi</summary>${q.dl.map(([r,t],i)=>`<p class="k"><b>${q.b&&!q.gr&&q.dl.length===q.b.length?(q.rm?RIM[i]:i+1)+') ':''}</b>${E(t)} <a href="#/modda/${r.replace(':','/')}">${E(qn(r))}</a></p>`).join('')}</details>`:q.p?`<q>${E(q.p)}</q>`:''}${q.r?`<button class="h" id="md">${E(qn(q.r))}</button>`:'<p class="k x">Huquq nazariyasi savoli: qonun moddasiga emas, darslikdagi umumiy bilimga tayanadi.</p>'}<br><button class="h" id="bt">Botdan tushuntirib berishini so‘rash</button></div>`}
const nom=k=>LAWS.find(l=>l[0]===k)?.[1].replace(/^O‘zbekiston Respublikasi(ning)? /,'')||'';
const qn=r=>{const[k,n]=r.split(':');return`${nom(k)}, ${n}-modda`};
const ulash=q=>{if($('#md'))$('#md').onclick=()=>bor('#/modda/'+q.r.replace(':','/'));if($('#bt'))$('#bt').onclick=()=>bot(`Shu test savolini tushuntirib ber: ${q.x?q.x+' ':''}${q.q} ${(q.b||[]).map((b,i)=>i+1+') '+b).join(' ')} To‘g‘ri javob: ${q.v?q.v[0]:q.j[0]}.${q.r?' Manba: '+qn(q.r)+'.':''}`)};
// ---------- mashq
let P=null;
function mashq(q,n,m){if(!q.length)return;P={q,o:q.map(x=>x.v?ar([0,1,2,3]):0),a:{},c:0,n,m};bor('#/mashq')}
R.mashq=()=>{
 if(!P)return bor('#/');const n=P.q.length;
 if(P.c>=n){const ok=P.q.filter((q,i)=>togri(q,P.a[i])).length;document.body.classList.remove('toliq');app.innerHTML=`<p class="x urta">${E(P.n)}</p><div class="halqa" ${foiz(ok,n)}><div><b>${ok}</b><span class="x">${n} tadan</span></div></div><p class="urta">${ok===n?'Hammasi to‘g‘ri.':'Xato qilganlaringiz “Xatolar ustida ishlash”ga qo‘shildi.'}</p><button class="b" id="yn">Yana mashq qilish</button><button class="b i" id="ul">Do‘stga yuborish</button><a class="b i" href="#/">Bosh sahifa</a>`;birMarta('test1');$('#ul').onclick=()=>ulashish(ok,n);$('#yn').onclick=()=>{const p=P.m?Q.filter(q=>q.m===P.m):Q;mashq(tanla(p,10),P.m?P.n:'10 ta savol',P.m)};return}
 const q=P.q[P.c],o=P.o[P.c],b=P.c in P.a;
 app.innerHTML=`<div class="tepa" ${foiz(P.c+(b?1:0),n)}><span class="k">${E(P.n)}</span><span class="sp"></span><b>${P.c+1}/${n}</b><button id="yp">Yopish</button></div>${b?korsat(q,o,P.a[P.c]):`${tana(q)}${q.v?o.map((v,i)=>`<button class="v" data-v="${v}"><span class="d">${'ABCD'[i]}</span><span>${E(q.v[v])}</span></button>`).join(''):`<label>Javobingiz<input type="text" id="oj" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`}`}${b||!q.v?`<div class="past"><div><button class="b" id="ke">${b?(P.c<n-1?'Keyingi savol':'Natijani ko‘rish'):'Tekshirish'}</button></div></div>`:''}`;
 const jv=a=>{P.a[P.c]=a;const k=togri(q,a);yoz(q,k);saqla();tit(k?'success':'error');yon()};
 $('#yp').onclick=()=>bor(P.m?'#/mavzu/'+P.m:'#/');$$('button.v').forEach(x=>x.onclick=()=>jv(+x.dataset.v));
 if(b)ulash(q);if($('#ke'))$('#ke').onclick=()=>{if(b){P.c++;yon();scrollTo(0,0)}else if($('#oj').value.trim())jv($('#oj').value.trim());else $('#oj').focus()};
 if($('#oj'))$('#oj').onkeydown=e=>{if(e.key==='Enter')$('#ke').click()};
};
// ---------- mavzular
R.mavzu=m=>{
 if(!M[m]){app.innerHTML=`<h1>Mavzular</h1><p class="x">Huquqshunoslik bo‘yicha rasmiy spetsifikatsiyadagi bo‘limlar.</p>${Object.keys(B).map(b=>`<h2>${B[b]}</h2><div class="royx">${Object.keys(M).filter(m=>m[0]===b&&(daraja(m).n||KON[m])).map(mavzuQ).join('')}${b==='4'?`<a href="#/karta">${ic('atama',1)}<span class="o"><b>Huquqiy atamalar</b></span><span class="s">${ATM.length}</span></a>`:''}</div>`).join('')}`;return}
 const d=daraja(m),k=KON[m]||[];
 app.innerHTML=`<h1>${M[m]}</h1>${d.n?`<p class="x">${d.n} savoldan ${d.ok} tasi o‘zlashtirilgan.</p><button class="b" id="ms">Asosiy bilim: 10 ta savol</button>${Q.some(q=>q.m===m&&q.o)?'<button class="b i" id="mi">Imtihon shaklidagi savollar</button>':''}`:''}${k.length?`<h2>Qisqa konspekt</h2><div class="varaq">${k.map(b=>`<div class="band"><b>${E(b.s)}</b><p>${E(b.t)}</p>${b.r?`<button class="h k" data-r="${b.r}">${E(qn(b.r))}</button>`:''}</div>`).join('')}</div>`:''}<button class="b i" id="bs">Botdan shu mavzuni so‘rash</button>`;
 if($('#ms'))$('#ms').onclick=()=>mashq(tanla(Q.filter(q=>q.m===m&&!q.o),10),M[m],m);if($('#mi'))$('#mi').onclick=()=>mashq(tanla(Q.filter(q=>q.m===m&&q.o),10),M[m],m);$$('[data-r]').forEach(b=>b.onclick=()=>bor('#/modda/'+b.dataset.r.replace(':','/')));$('#bs').onclick=()=>bot(`“${M[m]}” mavzusini abituriyentga tushunarli qilib tushuntirib ber.`);
};
let K={i:0,o:false,t:null};
R.karta=()=>{K.t??=ar(ATM);const[a,b]=K.t[K.i];app.innerHTML=`<h1>Huquqiy atamalar</h1><p class="x">${K.i+1} / ${K.t.length}. Ma’nosini eslab ko‘ring, keyin kartani bosing.</p><button class="karta" id="kt"><b>${E(a)}</b>${K.o?`<span>${E(b)}</span>`:'<span class="x k">Ma’nosini ko‘rsatish</span>'}</button><br><div class="qator"><button class="b i" id="ol">Oldingi</button><button class="b" id="ke">Keyingi</button></div>`;const s=d=>{K.i=(K.i+d+K.t.length)%K.t.length;K.o=false;yon()};$('#kt').onclick=()=>{K.o=!K.o;yon()};$('#ol').onclick=()=>s(-1);$('#ke').onclick=()=>s(1)};
R.hisob=()=>{
 const F=[['Ona tili',10,1.1],['Matematika',10,1.1],['O‘zbekiston tarixi',10,1.1],['Huquqshunoslik fanlari',30,3.1],['Chet tili',30,2.1]];S.hs??=[0,0,0,0,0];
 app.innerHTML=`<h1>Ball hisoblagich</h1><p class="x">Yurisprudensiya yo‘nalishi, 2026/2027-o‘quv yili mezoni. To‘g‘ri javoblar sonini suring.</p><div class="varaq">${F.map(([n,m,b],i)=>`<label class="son"><span>${n} <span class="x k">(${String(b).replace('.',',')} balldan)</span></span><b id="s${i}"></b><input type="range" min="0" max="${m}" value="${S.hs[i]}" data-i="${i}"></label>`).join('')}</div><p class="katta" id="jm" aria-live="polite"></p><p class="x">189 balldan. O‘tish bali har yili o‘zgaradi, uni rasmiy manbadan tekshiring.</p>`;
 const u=()=>{F.forEach((f,i)=>$('#s'+i).textContent=`${S.hs[i]} / ${f[1]}`);$('#jm').textContent=F.reduce((s,f,i)=>s+f[2]*S.hs[i],0).toFixed(1).replace('.',',')};u();$$('input[type=range]').forEach(r=>r.oninput=()=>{S.hs[+r.dataset.i]=+r.value;saqla();u()});
};
// ---------- qonunlar
let QS='';
const sna=a=>LAWS.find(l=>l[0]===a);
R.qonun=async k=>{
 if(k){const l=sna(k);if(!l)return bor('#/qonun');const t=await qonun(k);let c=null;app.innerHTML=`<h1>${E(l[1])}</h1><p class="x k">${l[3]} modda. <a href="${l[2]}" target="_blank" rel="noopener">Rasmiy matn: lex.uz</a></p>${t.map((a,i)=>{const h=a[2]!==c?(c=a[2],`${i?'</div>':''}<h2>${E(c)}</h2><div class="royx">`):i?'':'<div class="royx">';return h+`<a href="#/modda/${k}/${encodeURIComponent(a[0])}"><span class="o"><b>${E(a[0])}-modda</b><span class="x k">${E(a[1]||a[3][0]?.slice(0,90)||'')}</span></span></a>`}).join('')}</div>`;return}
 app.innerHTML=`<h1>Qonunlar</h1><form id="qf"><label>Nimani qidiryapsiz?<input type="search" id="qi" value="${E(QS)}" placeholder="Masalan: ishdan bo‘shatish" enterkeyhint="search"></label><br><button class="b">Qidirish</button></form><div id="nt"></div>
 <div id="ry"><h2>Hayotiy vaziyatlar</h2><div class="royx">${HOL.map((h,i)=>`<button data-h="${i}"><span class="o"><b>${E(h.t)}</b></span><span class="s">${E(h.g)}</span></button>`).join('')}</div><h2>Hamma hujjatlar</h2><div class="royx">${LAWS.map(l=>`<a href="#/qonun/${l[0]}"><span class="o">${E(l[1])}</span><span class="s">${l[3]}</span></a>`).join('')}</div></div>
 <p class="x k">Matnlar lex.uz saytidan 2026-yil 19-dekabrda olingan. Qonun keyin o‘zgargan bo‘lishi mumkin. Ilova maslahatchi yurist o‘rnini bosmaydi.</p>`;
 $('#qf').onsubmit=e=>{e.preventDefault();QS=$('#qi').value.trim();$('#qi').blur();qidir()};$$('[data-h]').forEach(b=>b.onclick=()=>bor('#/holat/'+b.dataset.h));if(QS)await qidir();
};
R.holat=async i=>{const h=HOL[+i];if(!h)return bor('#/qonun');const r=await Promise.all(h.r.map(async x=>{const[k,n]=x.split(':');return[k,(await qonun(k)).find(a=>a[0]===n)]}));app.innerHTML=`<h1>${E(h.t)}</h1><p class="x">Shu masalaga oid asosiy moddalar.</p>${natl(r)}<button class="b i" id="bs">Botdan so‘rash</button>`;$('#bs').onclick=()=>bot(h.t+'. Nima qilishim kerak?')};
const natl=r=>`<div class="royx">${r.map(([k,a])=>`<a href="#/modda/${k}/${encodeURIComponent(a[0])}"><span class="o"><b>${E(a[1]||a[0]+'-modda')}</b><span class="x k">${E(nom(k))}, ${E(a[0])}-modda</span></span></a>`).join('')}</div>`;
const SIN={'ajrash':['nikohni','tugatish'],'ajrashish':['nikohdan','ajratish'],'otpuska':['tatil'],'maosh':['mehnat','haqi'],'oylik':['mehnat','haqi'],'meros':['meros'],'ogrilik':['ogrilik'],'ishdan':['mehnat','shartnomasini'],'boshatish':['bekor','qilish']};
let QB=null;
async function qidir(){
 const el=$('#nt');if(!el)return;$('#ry').hidden=!!QS;if(!QS){el.innerHTML='';return}
 el.innerHTML='<p class="yuk">Qidirilmoqda…</p>';
 try{QB??=(await Promise.all(LAWS.map(async l=>(await qonun(l[0])).map(a=>[l[0],a,' '+nor(a[1]),' '+nor(a[3].join(' '))])))).flat()}catch{el.innerHTML='<p>Qonunlarni yuklab bo‘lmadi. Internetni tekshirib, qayta qidiring.</p>';return}
 if(!$('#nt'))return;
 const w0=nor(QS).split(' ').filter(w=>w.length>2||/^\d+$/.test(w)),w=[...new Set(w0.flatMap(x=>[x,...(SIN[x]||[])]))].map(x=>' '+(x.length>7?x.slice(0,-2):x.length>5?x.slice(0,-1):x));
 const df=w.map(x=>QB.reduce((s,b)=>s+(b[2].includes(x)||b[3].includes(x)),0));
 const r=QB.map(b=>{let s=0,n=0;w.forEach((x,i)=>{const id=Math.log(QB.length/(1+df[i]));const h=b[2].includes(x),t=b[3].includes(x);if(h||t)n++;s+=id*((h?4:0)+(t?1:0))});return[s*(n/(w.length||1)),b]}).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,25);
 el.innerHTML=`<h2>${r.length?'Topilgan moddalar':`“${E(QS)}” bo‘yicha modda topilmadi`}</h2>${r.length?natl(r.map(x=>[x[1][0],x[1][1]])):'<p>Boshqa so‘z bilan qidirib ko‘ring yoki botdan so‘rang.</p>'}<button class="b i" id="bq">Botdan so‘rash</button><button class="b i" id="tz">Qidiruvni tozalash</button>`;$('#bq').onclick=()=>bot(QS);$('#tz').onclick=()=>{QS='';yon()};
}
R.modda=async(k,n)=>{const l=sna(k),t=await qonun(k),i=t.findIndex(a=>a[0]===n);if(i<0)return bor('#/qonun');const a=t[i];
 app.innerHTML=`<p class="k"><a href="#/qonun/${k}">${E(l[1])}</a></p><h1>${E(n)}-modda${a[1]?'. '+E(a[1]):''}</h1><p class="x k">${E(a[2])}</p><div class="varaq">${a[3].map(p=>`<p>${E(p)}</p>`).join('')}</div><p class="k"><a href="${l[2]}${a[4]?'#'+a[4]:''}" target="_blank" rel="noopener">lex.uz saytida ochish</a></p><div class="qator"><button class="b i" id="ol"${i?'':' disabled'}>Oldingi</button><button class="b i" id="ke"${i<t.length-1?'':' disabled'}>Keyingi</button></div><br><button class="b" id="bt">Botdan tushuntirib berishini so‘rash</button>`;
 $('#ol').onclick=()=>location.replace(`#/modda/${k}/${encodeURIComponent(t[i-1][0])}`);$('#ke').onclick=()=>location.replace(`#/modda/${k}/${encodeURIComponent(t[i+1][0])}`);$('#bt').onclick=()=>bot(`${l[1]}, ${n}-moddani oddiy tilda tushuntirib ber.`)};
// ---------- ishga tushirish
const tema=()=>{const t=TG();document.documentElement.dataset.tema=(t?.initData?t.colorScheme:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');const f=getComputedStyle(document.documentElement).getPropertyValue('--fon').trim();if(t?.initData)try{t.setHeaderColor(f);t.setBackgroundColor(f);t.setBottomBarColor?.(f)}catch{}};
let tgb=false;const tgUla=()=>{const t=TG();if(!t||tgb)return;tgb=true;t.ready();t.expand();t.disableVerticalSwipes?.();t.BackButton.onClick(()=>{const p=location.hash.split('/')[1];if(p==='sinov'||p==='natija'&&!location.hash.split('/')[3])bor('#/imtihon');else if(p==='mashq')bor(P?.m?'#/mavzu/'+P.m:'#/');else if(['imtihon','mavzu','qonun'].includes(p)&&!location.hash.split('/')[2])bor('#/');else history.back()});t.onEvent('themeChanged',tema);tema();if(yol())t.BackButton.show()};
tema();matchMedia('(prefers-color-scheme:dark)').addEventListener('change',tema);
$('script[src*="telegram"]').addEventListener('load',tgUla);tgUla();
addEventListener('hashchange',yon);window.yon=yon;
(async function ish(){try{[Q,KON,LAWS,ATM,HOL]=await Promise.all(['savollar','konspekt','qonunlar','atamalar','holatlar'].map(f=>ol(`data/${f}.json`)));Q.forEach(q=>QI[q.i]=q);yon();tashrif()}catch(e){app.innerHTML='<h1>Yuklab bo‘lmadi</h1><p>Internet aloqasini tekshirib, qayta oching.</p><button class="b" onclick="location.reload()">Qayta urinish</button>'}})();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
