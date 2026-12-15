const waLink=(msg,num=WA_NUMBER)=>'https://wa.me/'+num+'?text='+encodeURIComponent(msg);
const normWA=n=>{let d=String(n||'').replace(/\D/g,'');if(d.startsWith('0'))d='62'+d.slice(1);return d};
/* ============ PAGE GLOBALS ============ */
const PAGE=document.body.dataset.page;
const Q=Object.fromEntries(new URLSearchParams(location.search));
const go=u=>{location.href=u};
const plain=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent};

/* ============ UTIL & STORAGE ============ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mem={};
const store={
 get(k,d){try{const v=localStorage.getItem('do_'+k);return v?JSON.parse(v):d}catch(e){return k in mem?mem[k]:d}},
 set(k,v){try{localStorage.setItem('do_'+k,JSON.stringify(v));return true}catch(e){mem[k]=v;return false}}
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const DAY=864e5;
let toastT;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2400)}
function hash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return 'h'+(h>>>0).toString(36)+s.length}

const ICON={
 wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2A9.9 9.9 0 0 0 3.5 16.9L2 22l5.25-1.4A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.2 15.05l-.3-.18-3.1.82.83-3.03-.2-.31A8.1 8.1 0 0 1 12.04 3.8zM8.6 7.6c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.27s.97 2.63 1.1 2.81c.14.18 1.9 3 4.7 4.1 2.3.9 2.77.72 3.27.67.5-.05 1.6-.65 1.82-1.28.23-.63.23-1.17.16-1.28-.07-.12-.25-.18-.52-.32l-1.6-.8c-.22-.1-.38-.14-.54.14-.16.27-.62.8-.76.96-.14.16-.28.18-.55.05-.27-.14-1.13-.42-2.15-1.33-.8-.7-1.33-1.58-1.49-1.85-.16-.27-.02-.41.12-.55l.37-.45c.12-.14.16-.25.25-.41.08-.16.04-.3-.02-.43l-.73-1.77c-.19-.46-.4-.4-.54-.4z"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.500 15.400 12 20 12 20z"/></svg>',
 bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.200 4-6 8-6s7 1.800 8 6"/></svg>',
 truck:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h24v22H4zM28 20h10l6 7v7H28z"/><circle cx="14" cy="36" r="4" fill="#e6e4df"/><circle cx="36" cy="36" r="4" fill="#e6e4df"/></svg>',
 box:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 15l18-9 18 9v18L24 42 6 33z"/><path d="M6 15l18 9 18-9M24 24v18"/></svg>',
 badge:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="22" r="14"/><path d="M17 22l5 5 9-10M16 34l-3 10 11-4 11 4-3-10"/></svg>',
 lock:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="10" y="21" width="28" height="22" rx="2"/><path d="M16 21v-6a8 8 0 0 1 16 0v6M24 29v7"/></svg>',
 arrow:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
 filter:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h18M6 12h12M10 18h4"/></svg>'
};

/* ============ ILUSTRASI PRODUK (SVG) ============ */
const COLORS={Black:'#1a1a1a',White:'#efede8',Grey:'#8d8b87',Charcoal:'#3b3b3b',Beige:'#cdbfa6',Cream:'#e8dfca',Olive:'#5f6249',Navy:'#27304a',Brown:'#5b4332','Washed Blue':'#7f98b5',Denim:'#4a617f',Silver:'#bfc1c4'};
const colorHex=n=>COLORS[n]||'#333';
function lum(h){const n=parseInt(h.slice(1),16);return (.2126*(n>>16)+.7152*((n>>8)&255)+.0722*(n&255))/255}
function art(type,c='#222',gfx){
 const dk=lum(c)<.55,ink=dk?'rgba(255,255,255,.82)':'rgba(0,0,0,.7)';
 const st='stroke="rgba(0,0,0,.32)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
 const hi='rgba(255,255,255,.13)',sh='rgba(0,0,0,.2)';
 let b='',shadow='<ellipse cx="200" cy="462" rx="120" ry="9" fill="rgba(0,0,0,.12)"/>';
 switch(type){
 case 'tee':case 'shirt':
  b=`<path d="M135 105 L175 88 Q200 112 225 88 L265 105 L318 158 L284 192 L264 172 L264 408 L136 408 L136 172 L116 192 L82 158 Z" fill="${c}" ${st}/>`;
  if(type==='tee'){
   b+=`<path d="M175 88 Q200 112 225 88 Q222 102 200 106 Q178 102 175 88Z" fill="${sh}"/><path d="M136 172 L136 408 L170 408 L170 172Z" fill="${hi}"/>`;
   if(gfx)b+=`<circle cx="200" cy="228" r="36" fill="none" stroke="${ink}" stroke-width="3"/><path d="M181 240 L200 208 L219 240Z" fill="${ink}"/><text x="200" y="292" font-family="Archivo,Arial" font-weight="800" font-size="17" text-anchor="middle" fill="${ink}" letter-spacing="4">RETRO 94</text>`;
  }else{
   b+=`<path d="M172 88 L200 130 L228 88 L214 84 Q200 98 186 84Z" fill="${hi}" ${st}/><path d="M200 130 L200 408" stroke="rgba(0,0,0,.28)" stroke-width="2"/>`+[165,215,265,315,365].map(y=>`<circle cx="200" cy="${y}" r="3.500" fill="${ink}"/>`).join('')+`<rect x="224" y="200" width="30" height="34" fill="none" ${st}/><path d="M136 172 L136 408 L170 408 L170 172Z" fill="${hi}"/>`;
  }
  break;
 case 'jacket':
  b=`<path d="M272 104 L324 172 L334 410 L296 418 L270 215Z" fill="${c}" ${st}/><path d="M128 104 L76 172 L66 410 L104 418 L130 215Z" fill="${c}" ${st}/><path d="M128 104 L172 84 L200 128 L228 84 L272 104 L270 436 L130 436 Z" fill="${c}" ${st}/><path d="M172 84 L200 250 L228 84 L246 92 L218 150 L200 128 L182 150 L154 92Z" fill="${hi}" ${st}/><path d="M200 128 L200 436" stroke="rgba(0,0,0,.4)" stroke-width="2.500"/><rect x="144" y="320" width="42" height="9" rx="2" fill="${sh}"/><rect x="214" y="320" width="42" height="9" rx="2" fill="${sh}"/><path d="M130 436 L270 436" stroke="rgba(0,0,0,.3)" stroke-width="10"/>`;
  break;
 case 'jeans':case 'trousers':{
  const w=type==='jeans'?1:.82;
  b=`<path d="M132 88 L268 88 L${300+10*w} 450 L212 450 L200 200 L188 450 L${100-10*w} 450 Z" fill="${c}" ${st}/><path d="M132 88 L268 88 L270 112 L130 112Z" fill="${sh}" ${st}/><path d="M200 112 L200 200" stroke="rgba(0,0,0,.35)" stroke-width="2"/>`;
  if(type==='jeans')b+=`<path d="M140 112 Q166 150 170 170" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-dasharray="4 3"/><path d="M260 112 Q234 150 230 170" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-dasharray="4 3"/><path d="M104 380 L196 380M204 380 L296 380" stroke="${hi}" stroke-width="22"/>`;
  else b+=`<path d="M163 120 L135 450M237 120 L265 450" stroke="rgba(0,0,0,.2)" stroke-width="2"/><path d="M137 112 L110 150M263 112 L290 150" stroke="rgba(0,0,0,.25)" stroke-width="2" fill="none"/>`;
  break}
 case 'sneaker':
  b=`<g transform="translate(0,-62)"><path d="M66 330 Q66 282 108 278 L148 272 Q176 304 218 302 Q262 298 290 282 Q348 284 348 332 L348 356 L66 356Z" fill="${c}" ${st}/><path d="M108 278 L148 272 Q176 304 218 302 L218 322 Q150 326 92 322 Q70 322 66 330Z" fill="${hi}"/><path d="M168 284 l14 -8 M184 292 l14 -8 M200 298 l14 -8" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><path d="M96 330 Q150 304 214 326 L252 326 Q300 318 330 336" fill="none" stroke="${ink}" stroke-width="3" opacity=".7"/><path d="M62 350 L352 350 L352 372 Q352 380 342 380 L72 380 Q62 380 62 372Z" fill="${dk?'#efede8':'#2a2a2a'}" ${st}/></g>`;
  shadow='<ellipse cx="205" cy="338" rx="150" ry="9" fill="rgba(0,0,0,.14)"/>';break;
 case 'bag':
  b=`<g transform="translate(0,12)"><path d="M130 224 Q130 90 200 90 Q270 90 270 224" fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round"/><path d="M130 224 Q130 90 200 90 Q270 90 270 224" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="2"/><rect x="100" y="220" width="200" height="160" rx="16" fill="${c}" ${st}/><path d="M100 236 Q100 220 116 220 L284 220 Q300 220 300 236 L300 280 Q200 312 100 280Z" fill="${sh}" ${st}/><rect x="188" y="286" width="24" height="30" rx="3" fill="${ink}" opacity=".7"/></g>`;
  break;
 case 'watch':
  b=`<rect x="172" y="60" width="56" height="150" rx="8" fill="${dk?'#2a2a2a':'#222'}" ${st}/><rect x="172" y="290" width="56" height="150" rx="8" fill="${dk?'#2a2a2a':'#222'}" ${st}/><circle cx="200" cy="250" r="72" fill="${c}" ${st}/><circle cx="200" cy="250" r="56" fill="#141414"/>`+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<line x1="${200+46*Math.sin(a)}" y1="${250-46*Math.cos(a)}" x2="${200+52*Math.sin(a)}" y2="${250-52*Math.cos(a)}" stroke="#ddd" stroke-width="${i%3?1.500:3}"/>`}).join('')+`<line x1="200" y1="250" x2="200" y2="212" stroke="#eee" stroke-width="3.500" stroke-linecap="round"/><line x1="200" y1="250" x2="226" y2="262" stroke="#eee" stroke-width="2.500" stroke-linecap="round"/><circle cx="200" cy="250" r="4" fill="#eee"/><rect x="270" y="244" width="10" height="12" fill="${c}" ${st}/>`;
  shadow='';break;
 case 'cap':
  b=`<path d="M112 306 Q108 186 200 186 Q292 186 288 306Z" fill="${c}" ${st}/><path d="M200 186 L200 306M156 196 Q150 250 152 306M244 196 Q250 250 248 306" stroke="rgba(0,0,0,.22)" stroke-width="2" fill="none"/><path d="M96 306 L304 306 Q344 322 292 344 Q200 358 104 338Z" fill="${sh}" ${st}/><circle cx="200" cy="184" r="7" fill="${c}" ${st}/><path d="M112 306 Q108 186 200 186 L200 306Z" fill="${hi}"/>`;
  break;
 case 'chain':
  b=`<ellipse cx="200" cy="215" rx="92" ry="120" fill="none" stroke="${c}" stroke-width="7" stroke-dasharray="12 4" stroke-linecap="round"/><ellipse cx="200" cy="215" rx="92" ry="120" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1"/><path d="M200 335 l-18 -30 h36z" fill="${c}" ${st}/><circle cx="200" cy="352" r="22" fill="${c}" ${st}/><circle cx="200" cy="352" r="9" fill="${hi}"/>`;
  break;
 case 'glasses':
  b=`<g transform="translate(0,-30)"><rect x="76" y="250" width="116" height="84" rx="26" fill="${c}" ${st}/><rect x="208" y="250" width="116" height="84" rx="26" fill="${c}" ${st}/><path d="M192 268 Q200 256 208 268" fill="none" stroke="${c}" stroke-width="7"/><path d="M76 266 L48 252M324 266 L352 252" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M96 268 L120 268M228 268 L252 268" stroke="rgba(255,255,255,.28)" stroke-width="4" stroke-linecap="round"/></g>`;
  shadow='<ellipse cx="200" cy="330" rx="130" ry="8" fill="rgba(0,0,0,.12)"/>';break;
 }
 return `<svg viewBox="0 0 400 500" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${shadow}${b}</svg>`;
}
const TYPE_BY_CAT={Tops:'tee',Bottoms:'jeans',Jackets:'jacket',Shoes:'sneaker',Bags:'bag',Watches:'watch',Accessories:'cap'};

function heroFigure(){return `<svg viewBox="0 0 300 560" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<ellipse cx="150" cy="548" rx="96" ry="8" fill="rgba(0,0,0,.22)"/>
<path d="M104 330 L196 330 L212 500 L162 506 L150 392 L138 506 L88 500Z" fill="#1c1c1c"/>
<path d="M88 500 Q82 520 70 530 Q62 540 100 540 L134 540 Q144 532 138 506Z" fill="#cfcbc3"/><path d="M162 506 Q158 530 168 540 L214 540 Q240 538 212 520 Q214 510 212 500Z" fill="#cfcbc3"/>
<path d="M88 540 L138 540 L134 548 L84 548Z M162 540 L214 540 L218 548 L168 548Z" fill="#8a867e"/>
<path d="M116 100 Q150 88 184 100 L214 142 L230 336 L206 342 L196 200 L192 340 L108 340 L104 200 L94 342 L70 336 L86 142Z" fill="#76726a"/>
<path d="M116 100 L150 150 L184 100 L172 92 L150 114 L128 92Z" fill="#5c5952"/>
<path d="M150 150 L150 340" stroke="#4b4943" stroke-width="2.500"/>
<path d="M86 142 L70 336 L90 340 L104 200Z" fill="#6a665e"/><path d="M214 142 L230 336 L210 340 L196 200Z" fill="#6a665e"/>
<path d="M66 336 Q62 358 78 360 Q94 360 92 340Z" fill="#b3ada2"/><path d="M234 336 Q238 358 222 360 Q206 360 208 340Z" fill="#b3ada2"/>
<rect x="138" y="82" width="24" height="22" fill="#a8a296"/>
<ellipse cx="150" cy="62" rx="25" ry="29" fill="#b3ada2"/>
<path d="M120 54 Q122 22 152 22 Q184 22 184 52 L212 60 Q216 66 208 68 L120 66Z" fill="#1c1c1c"/>
</svg>`}

/* ============ DATA ============ */
const STYLES=['Classy','Y2K','Streetwear','Casual','Vintage','Old Money','Korean','Minimalist'];
const CATS=['Tops','Bottoms','Jackets','Shoes','Bags','Watches','Accessories'];
const APPAREL=['XS','S','M','L','XL','XXL'],SHOE=['39','40','41','42','43','44'],ONE=['One Size'];
const sizesFor=c=>c==='Shoes'?SHOE:(c==='Bags'||c==='Watches'||c==='Accessories')?ONE:APPAREL;
const BGS=['#e6e3dd','#dcd8cf','#e9e5dc','#d6d6d2','#e2ddd2'];
const STYLE_BG={Classy:'#d9d6cf',Y2K:'#cfd6de',Streetwear:'#c8c5be',Casual:'#e2ddd0',Vintage:'#d8cdb9','Old Money':'#e4dfd3',Korean:'#e8e2d6',Minimalist:'#e9e8e5'};
const STYLE_NOTE={Classy:'Sharp & elegant',Y2K:'Early-2000s nostalgia',Streetwear:'Urban & bold',Casual:'Easy, every day',Vintage:'Retro with character','Old Money':'Quiet luxury',Korean:'Soft & clean',Minimalist:'Less is more'};

/* Produk seed dibangun dari assets/products.js (CATALOG) setiap halaman dimuat,
   jadi perubahan nama/harga/style di file itu langsung terlihat. */
function seed(){
 const SELLER={sellerId:'seed0',sellerName:STORE_NAME,sellerCity:'Surakarta'},saved=store.get('seed_reviews',{})||{};
 return CATALOG.map((c,i)=>({id:c.id||i+1,slot:c.slot,photo:c.photo||'',name:c.name,cat:c.cat,styles:[...c.styles],price:c.price,
  type:TYPE_BY_CAT[c.cat],gfx:false,colors:[...c.colors],sizes:c.sizes||sizesFor(c.cat).filter(x=>!['XS','XXL'].includes(x)),stock:c.stock??10,sold:0,
  created:Date.now()-(c.age??30)*DAY,bg:PHOTO_BG,desc:c.desc||'',reviews:saved[c.slot]||[],imgs:[],...SELLER}));
}
const normP=x=>{x.styles=x.styles||(x.style?[x.style]:[]);delete x.style;return x};
const loadMine=()=>{let m=store.get('my_products',null);
 if(!m)m=(store.get('products_v5',[])||[]).filter(x=>!String(x.sellerId).startsWith('seed')&&x.id>1000);
 return (m||[]).map(normP)};
if(!store.get('catalog_v6',0)){store.set('cart',[]);store.set('wish',[]);store.set('catalog_v6',1)}  /* id lama tidak berlaku lagi */

/* ============ STATE ============ */
const S={
 products:[...seed(),...loadMine()],
 users:store.get('users',[]),me:store.get('me',null),
 cart:store.get('cart',[]),wish:store.get('wish',[]),orders:store.get('orders',[])
};
const save=k=>{if(k==='products'){const sr={};S.products.forEach(p=>{if(p.slot&&p.reviews.length)sr[p.slot]=p.reviews});store.set('seed_reviews',sr);return store.set('my_products',S.products.filter(p=>!p.slot))}return store.set(k,S[k])};
const user=()=>S.users.find(u=>u.id===S.me)||null;
const prod=id=>S.products.find(p=>p.id==id);
const avg=p=>p.reviews.length?p.reviews.reduce((a,r)=>a+r.rating,0)/p.reviews.length:0;
const isNew=p=>Date.now()-p.created<8*DAY;
const starsH=r=>`<span class="stars" style="--r:${(r/5*100).toFixed(0)}%">★★★★★</span>`;
/* Foto: assets/images/products/<kategori>/<slot>.jpg  -> kalau belum ada, tampil placeholder netral */
const slotPhoto=p=>p.photo||(p.slot?`${PHOTO_DIR}/${p.cat.toLowerCase()}/${p.slot.toLowerCase()}.${PHOTO_EXTS[0]}`:'');
const phHTML=(p,mode)=>mode==='tile'
 ?`<div class="phslot tile" role="img" aria-label="Photo placeholder"><span class="phs-brand">${esc(BRAND)}</span></div>`
 :`<div class="phslot" role="img" aria-label="${esc(p.name)} (photo slot)"><span class="phs-brand">${esc(BRAND)}</span><span class="phs-id">${esc(p.slot||'NO PHOTO')}</span><span class="phs-note">Photo slot</span></div>`;
const thumb=(p,mode)=>{mode=typeof mode==='string'?mode:'';const src=(p.imgs&&p.imgs[0])||slotPhoto(p);
 return src?`<img src="${esc(src)}" alt="${esc(p.name)}" data-pid="${p.id}" data-t="0" data-mode="${mode}" loading="lazy">`:phHTML(p,mode)};
document.addEventListener('error',e=>{const i=e.target;
 if(i&&i.tagName==='SOURCE'&&i.parentNode&&i.parentNode.id==='vfile'){if(i.nextElementSibling)return;const vf=$('#vfile');if(vf){vf.removeAttribute('autoplay');VM.playing=false;const b=$('[data-act="vplay"]');if(b)b.textContent='Play'}return}
 if(!i||i.tagName!=='IMG'||!i.dataset.pid)return;
 const p=prod(i.dataset.pid);if(!p)return;
 const src=i.getAttribute('src')||'',own=(p.imgs&&p.imgs[0])||p.photo;
 if(!own&&src.indexOf(PHOTO_DIR+'/')===0){const t=+(i.dataset.t||0)+1;if(t<PHOTO_EXTS.length){i.dataset.t=t;i.src=src.replace(/\.[a-z0-9]+$/i,'.'+PHOTO_EXTS[t]);return}}
 const d=document.createElement('div');d.innerHTML=phHTML(p,i.dataset.mode);i.replaceWith(d.firstElementChild)},true);
const nextId=()=>S.products.reduce((m,p)=>Math.max(m,p.id),1000)+1;  /* id penjual mulai dari 1001 */

/* ============ KOMPONEN ============ */
function card(p){
 const w=S.wish.includes(p.id),r=avg(p),out=p.stock<1;
 return `<article class="card"><div class="imgwrap" style="background:${p.bg||BGS[0]}">
 <a class="card-img" href="product.html?id=${p.id}" aria-label="${esc(p.name)}">${thumb(p)}</a>
 ${out?'<span class="badge out">SOLD OUT</span>':isNew(p)?'<span class="badge">NEW</span>':''}
 <button class="wish ${w?'on':''}" data-act="wish" data-id="${p.id}" aria-label="Wishlist">${ICON.heart}</button>
 <button class="quick" data-act="quick" data-id="${p.id}" ${out?'disabled':''}>Add to Cart</button></div>
 <div class="card-body"><div class="card-meta">${esc(p.cat)}</div><div class="card-style" title="${esc(p.styles.join(', '))}">${p.styles.map(esc).join(' · ')}</div>
 <a class="card-name" href="product.html?id=${p.id}">${esc(p.name)}</a>
 <div class="card-row"><b>${fmt(p.price)}</b><span class="rate">${starsH(r)} ${r?r.toFixed(1):'–'} <i>(${p.reviews.length})</i></span></div></div></article>`;
}
const gridOf=l=>`<div class="grid">${l.map(card).join('')}</div>`;
function styleCard(s){
 const ph=PHOTOS.styles[s],list=S.products.filter(x=>x.styles.includes(s)),p=list.find(x=>x.slot===STYLE_COVER[s])||list[0];
 return `<a class="cat" href="shop.html?style=${encodeURIComponent(s)}" style="background:${STYLE_BG[s]}">${ph?`<div class="ph" style="background-image:url('${esc(ph)}')"></div>`:`<div class="art">${p?thumb(p,'tile'):''}</div>`}
 <div class="lab"><div><small>${STYLE_NOTE[s]}</small><h3>${s} <span class="tn">${list.length} items</span></h3></div>${ICON.arrow}</div></a>`;
}
function addCart(id,size,color,qty=1,silent){
 const p=prod(id);if(!p)return false;
 if(p.stock<1){toast('Out of stock');return false}
 if(S.me&&p.sellerId===S.me){toast('You cannot buy your own product');return false}
 const ex=S.cart.find(i=>i.id===id&&i.size===size&&i.color===color);
 if(ex)ex.qty=Math.min(p.stock,ex.qty+qty);else S.cart.push({id,size,color,qty:Math.min(p.stock,qty)});
 save('cart');nav();if(!silent)toast(`${p.name} (${size}) added to cart`);return true;
}
function nav(){
 $('#sbtn').innerHTML=ICON.search;const wb=$('#wabtn');wb.innerHTML=ICON.wa;wb.href=waLink('Hello '+STORE_NAME+', I have a question.');
 const n=S.cart.reduce((a,i)=>a+i.qty,0),u=user();
 $('#wl').innerHTML=ICON.heart+`<span class="cnt" data-n="${S.wish.length}">${S.wish.length||''}</span>`;
 $('#ct').innerHTML=ICON.bag+`<span class="cnt" data-n="${n}">${n||''}</span>`;
 $('#pf').innerHTML=ICON.user+(u?`<span class="uname">${esc(u.name.split(' ')[0])}</span>`:'');
 $('#pf').style.width=u?'auto':'';$('#pf').style.borderRadius=u?'20px':'';$('#pf').style.padding=u?'0 8px':'';
 $('#pf').href=u?'profile.html':'login.html';
}

/* ============ HALAMAN ============ */
/* ---------- HOME ---------- */
const STYLE_DESC={Classy:'Tailored lines and polished pieces for sharp, confident dressing.',Y2K:'Early-2000s nostalgia: baggy fits, bold graphics, and chunky silhouettes.',Streetwear:'Oversized, layered, and unapologetically urban.',Casual:'Easy everyday pieces that look good without trying.',Vintage:'Retro textures and heritage details with real character.','Old Money':'Quiet luxury: refined knits, leather, and timeless tailoring.',Korean:'Soft, clean layers with a relaxed, effortless feel.',Minimalist:'Clean shapes, neutral tones, nothing you do not need.'};
let SI={style:'Old Money'},VM={muted:true,playing:true};
function heroVideo(){
 const file=(typeof HERO_VIDEO_FILE==='string'&&HERO_VIDEO_FILE)?HERO_VIDEO_FILE:'';
 const media=file
  ?`<video id="vfile" class="vfile" autoplay muted loop playsinline preload="auto" poster="assets/images/hero-poster.jpg"><source src="${esc(file)}" type="video/mp4"><source src="${esc(file.replace(/\.mp4$/i,'.webm'))}" type="video/webm"></video>`
  :`<img class="vposter" src="assets/images/hero-model.png" alt="">`;
 return `<section class="vhero"><div class="vstage">${media}<div class="vshade"></div></div>
 <div class="vcopy wrap"><div class="eyebrow">${esc(BRAND)} · Campaign ${new Date().getFullYear()}</div><h1>Find your style,<br>define yourself.</h1>
 <p>Discover the latest men's fashion. From timeless classics to modern streetwear, find your everyday outfit here.</p>
 <div class="row"><a class="btn light" href="shop.html">Shop Now</a><a class="btn ghostw" href="collection.html">Explore Collection</a></div></div>
 ${file?`<div class="vctl"><button type="button" class="vbtn" data-act="vplay" aria-label="Pause or play video">${VM.playing?'Pause':'Play'}</button><button type="button" class="vbtn" data-act="vmute" aria-label="Turn sound on or off">${VM.muted?'Sound off':'Sound on'}</button></div>`:''}</section>`;
}
const vEl=()=>$('#vfile');
function lookInfo(){const st=SI.style,list=S.products.filter(p=>p.styles.includes(st));return {st,list,total:list.reduce((a,p)=>a+p.price,0)}}
function inspoBody(){
 const st=SI.style,list=S.products.filter(p=>p.styles.includes(st)),total=list.reduce((a,p)=>a+p.price,0);
 const msg='Hello '+STORE_NAME+', I would like to order the "'+st+'" look:\n'+list.map((p,i)=>(i+1)+'. '+p.name+' ('+p.slot+') - '+fmt(p.price)).join('\n')+'\n\nTotal: '+fmt(total)+'\nPlease confirm size, color and availability.';
 return `<div class="ltiles">${list.map(p=>`<a class="ltile" href="product.html?id=${p.id}"><div class="lt-img" style="background:${PHOTO_BG}">${thumb(p)}</div><div class="lt-meta"><span>${esc(p.cat)}</span><b>${esc(p.name)}</b><i>${fmt(p.price)}</i></div></a>`).join('')}</div>
 <div class="lbar"><div><div class="eyebrow" style="color:#9b988f">${esc(STYLE_NOTE[st])}</div><h3>${esc(st)}</h3><p>${esc(STYLE_DESC[st])}</p></div>
 <div class="lbuy"><span>Complete look · ${list.length} pieces</span><b>${fmt(total)}</b><div class="row"><a class="btn light sm" href="shop.html?style=${encodeURIComponent(st)}">Shop this style</a><button type="button" class="btn wabtn sm" data-act="lookorder">${ICON.wa} Order this look</button></div></div></div>`;
}
function home(){
 const pick=c=>{const l=S.products.filter(p=>p.cat===c);return l[Math.floor(Math.random()*l.length)]};
 const cover={};CATS.forEach(c=>cover[c]=pick(c));
 const rest=S.products.filter(p=>!Object.values(cover).includes(p)),fresh=[...CATS.map(c=>cover[c]).filter(Boolean),...rest.sort(()=>Math.random()-.5)].slice(0,8).sort((a,b)=>CATS.indexOf(a.cat)-CATS.indexOf(b.cat));
 const wa=waLink('Hello '+STORE_NAME+', I have a question.');
 return heroVideo()+`

 <section class="sec"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">What everyone is shopping</div><h2>Trending Categories</h2></div>
 <div class="arrows"><button type="button" class="ar prev" data-act="tscroll" data-d="-1" aria-label="Previous">${ICON.arrow}</button><button type="button" class="ar" data-act="tscroll" data-d="1" aria-label="Next">${ICON.arrow}</button></div></div>
 <div class="trend" id="trend">${CATS.map(c=>{const rp=cover[c],n=S.products.filter(p=>p.cat===c).length;return `<a class="ccard" href="category.html?c=${c}" style="background:${PHOTO_BG}">${rp?thumb(rp,'tile'):''}<div class="lab"><div><small>${n} products</small><h3>${c}</h3></div>${ICON.arrow}</div></a>`}).join('')}</div></div></section>

 <section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Fresh picks across categories</div><h2>New Arrivals</h2></div><a class="ulink" href="shop.html?sort=newest&new=1">View all</a></div>${gridOf(fresh)}</div></section>

 <section class="sec" style="background:var(--stone);border-top:1px solid var(--line);border-bottom:1px solid var(--line)"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Mix &amp; match</div><h2>Style Inspiration</h2></div><a class="ulink" href="collection.html">All styles</a></div>
 <div class="chips" id="inspoTabs" style="margin-bottom:22px">${STYLES.map(x=>`<button type="button" class="chip ${SI.style===x?'on':''}" data-act="istyle" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>
 <div id="inspoBody">${inspoBody()}</div></div></section>

 <section class="sec"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Simple &amp; fast</div><h2>How to Order</h2></div><a class="btn wabtn sm" href="${wa}" target="_blank" rel="noopener">${ICON.wa} Chat on WhatsApp</a></div>
 <div class="hows"><div class="how"><b>01</b><h3>Pick your outfit</h3><p>Browse the shop and choose your size and color. Prices are shown right on every card.</p></div>
 <div class="how"><b>02</b><h3>Order via WhatsApp</h3><p>One tap opens WhatsApp with your order already written: product, size, color, quantity, and total.</p></div>
 <div class="how"><b>03</b><h3>Confirm &amp; receive</h3><p>Agree on shipping and payment with the seller in chat, then wait for your package.</p></div></div></div></section>`;
}
const CAT_INFO={
 Tops:['Tees, shirts, and polos for every mood, from plain basics to retro graphics.','tee'],
 Bottoms:['Baggy denim, wide legs, cargos, and chinos. The foundation of every outfit.','jeans'],
 Jackets:['From statement leather to corduroy truckers, the layer that finishes the look.','jacket'],
 Shoes:['From retro sneakers to chunky platforms, step out in style.','sneaker'],
 Bags:['Compact shoulder and crossbody bags for everyday carry.','bag'],
 Watches:['Classic watches that raise the level of any look.','watch'],
 Accessories:['Caps, chains, and sunglasses: the small details that make the difference.','cap']};
let C={};
function category(name){
 if(!CATS.includes(name))name='Tops';
 C={cat:name,style:'',sort:'newest'};
 const [d]=CAT_INFO[name],rep=S.products.find(p=>p.cat===name);
 const art_=rep?thumb(rep,'tile'):'';
 return `<section class="chero"><div class="gz">${name}</div><div class="wrap"><div><div class="crumb"><a href="index.html">Home</a> / <a href="collection.html">Collection</a> / ${name}</div><h1>${name}</h1><p>${d}</p><a class="btn ghost" href="shop.html?cat=${name}">Advanced filters in Shop</a></div><div class="cart-art">${art_}</div></div></section>
 <div class="wrap"><div class="ctabs">${CATS.map(c=>`<a href="category.html?c=${c}" class="${c===name?'on':''}">${c}</a>`).join('')}</div>
 <div class="toolbar" style="border:0;margin-bottom:10px;padding-bottom:0"><div class="chips" id="cstyles" style="flex:1"></div><select class="sel" id="csort" aria-label="Urutkan"><option value="newest">Sort by newest</option><option value="popular">Sort by popularity</option><option value="low">Lowest price</option><option value="high">Highest price</option></select><span class="count" id="ccount"></span></div>
 <div id="cgrid" style="padding:20px 0 90px"></div></div>`;
}
function paintCat(){
 const all=S.products.filter(p=>p.cat===C.cat),styles=STYLES.filter(v=>all.some(p=>p.styles.includes(v)));
 $('#cstyles').innerHTML=`<button class="chip ${C.style?'':'on'}" data-act="cf" data-v="">All</button>`+styles.map(v=>`<button class="chip ${C.style===v?'on':''}" data-act="cf" data-v="${esc(v)}">${esc(v)} <span class="cn">${all.filter(p=>p.styles.includes(v)).length}</span></button>`).join('');
 const so={newest:(a,b)=>b.created-a.created,popular:(a,b)=>b.sold-a.sold,low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price};
 const l=all.filter(p=>!C.style||p.styles.includes(C.style)).sort(so[C.sort]);
 $('#csort').value=C.sort;$('#ccount').textContent=`${l.length} products`;
 $('#cgrid').innerHTML=l.length?gridOf(l):`<div class="empty"><h3>No products yet</h3><p>Nothing here yet for this style.</p><a class="btn" href="sell.html">Sell Your Outfit</a></div>`;
}
let F={};
const PER=12;
const emptyF=()=>({cat:'',style:'',q:'',min:'',max:'',size:'',stock:false,sort:'newest',n:PER});
function shop(q){
 F={...emptyF(),cat:CATS.includes(q.cat)?q.cat:'',style:STYLES.includes(q.style)?q.style:'',q:q.q||'',min:/^\d+$/.test(q.min||'')?q.min:'',max:/^\d+$/.test(q.max||'')?q.max:'',sort:['newest','popular','low','high','rated'].includes(q.sort)?q.sort:'newest'};
 const t=q.new?'New Arrivals':q.style?esc(q.style):q.cat?esc(q.cat):q.q?`Results for “${esc(q.q)}”`:'Shop';
 const pr=S.products.map(x=>x.price),lo=Math.min(...pr),hi=Math.max(...pr);
 return `<section class="shophead"><div class="gz">Shop</div><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / Shop</div><div class="eyebrow">The full collection</div><h1>${t}</h1><p>All men's fashion from sellers on ${STORE_NAME}. Find it, then order straight on WhatsApp.</p>
 <div class="shopstats"><span><b>${S.products.length}</b>products</span><span><b>${CATS.length}</b>categories</span><span><b>${STYLES.length}</b>styles</span><span><b>${fmt(lo)} – ${fmt(hi)}</b>price range</span></div></div></section>
 <div class="wrap"><div class="ctabs" id="stabs" style="margin-bottom:0;border:0"></div></div>
 <div class="wrap shop" style="padding-top:26px"><aside class="filter" id="filter"></aside><div>
 <div class="toolbar"><button class="btn ghost sm fbtn" data-act="ftoggle">${ICON.filter} Filter</button>
  <div class="sbox">${ICON.search}<input id="shopq" placeholder="Search products" value="${esc(F.q)}"></div>
  <select class="sel" id="sortsel" aria-label="Sort by"><option value="newest">Newest</option><option value="popular">Most popular</option><option value="rated">Top rated</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
  <label class="stk"><input type="checkbox" id="stockOnly"> In stock only</label>
  <span class="count" id="count"></span></div>
 <div class="active" id="active"></div>
 <div id="sgrid"></div><div class="more" id="more"></div>
 <div class="helpband"><div><h3>Can't find your size or style?</h3><p>Ask us on WhatsApp. We'll check stock and help you pick.</p></div><a class="btn wabtn" href="${waLink('Hello '+STORE_NAME+', I need help finding a product.')}" target="_blank" rel="noopener">${ICON.wa} Chat on WhatsApp</a></div>
 </div></div>`;
}
const hay=p=>(p.name+' '+(p.slot||'')+' '+p.cat+' '+p.styles.join(' ')+' '+(p.desc||'')).toLowerCase();
const matchF=(p,skip)=>(skip==='cat'||!F.cat||p.cat===F.cat)&&(skip==='style'||!F.style||p.styles.includes(F.style))&&(!F.size||p.sizes.includes(F.size))&&(!F.min||p.price>=+F.min)&&(!F.max||p.price<=+F.max)&&(!F.stock||p.stock>0)&&(!F.q||hay(p).includes(F.q.trim().toLowerCase()));
function filtered(){
 const so={newest:(a,b)=>b.created-a.created,popular:(a,b)=>b.sold-a.sold,rated:(a,b)=>avg(b)-avg(a)||b.reviews.length-a.reviews.length,low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price};
 return S.products.filter(p=>matchF(p)).sort(so[F.sort]||so.newest);
}
/* Category & Style saling terhubung: jumlah di tiap chip mengikuti filter lain yang aktif */
function paintFacets(){
 const cnt={cat:{},style:{}};
 CATS.forEach(c=>cnt.cat[c]=S.products.filter(p=>matchF(p,'cat')&&p.cat===c).length);
 STYLES.forEach(v=>cnt.style[v]=S.products.filter(p=>matchF(p,'style')&&p.styles.includes(v)).length);
 const chips=(arr,key)=>arr.map(v=>{const n=cnt[key]?cnt[key][v]:null,on=F[key]===v,off=n===0&&!on;
  return `<button class="chip ${on?'on':''}" ${off?'disabled':''} data-act="f" data-k="${key}" data-v="${esc(v)}">${esc(v)}${n===null?'':` <span class="cn">${n}</span>`}</button>`}).join('');
 const total=S.products.filter(p=>matchF(p,'cat')).length;
 $('#stabs').innerHTML=['',...CATS].map(c=>{const n=c?cnt.cat[c]:total,on=F.cat===c,off=n===0&&!on;return `<button class="${on?'on':''}" ${off?'disabled':''} data-act="f" data-k="cat" data-v="${c}">${c||'All'} <span style="opacity:.6">(${n})</span></button>`}).join('');
 $('#fCat').innerHTML=chips(CATS,'cat');$('#fStyle').innerHTML=chips(STYLES,'style');
 $('#fSize').innerHTML=chips([...APPAREL,...SHOE,'One Size'],'size');
 $('#fPrice').innerHTML=[[100000,200000],[200000,300000],[300000,400000],[400000,500000]].map(r=>`<button class="chip ${F.min==r[0]&&F.max==r[1]?'on':''}" data-act="prange" data-min="${r[0]}" data-max="${r[1]}">${r[0]/1000}k–${r[1]/1000}k</button>`).join('');
}
function paintShop(){
 $('#filter').innerHTML=`<div class="fgroup"><h4>Category</h4><div class="chips" id="fCat"></div></div>
 <div class="fgroup"><h4>Style</h4><div class="chips" id="fStyle"></div></div>
 <div class="fgroup"><h4>Price (Rp)</h4><div class="chips" id="fPrice" style="margin-bottom:10px"></div><div class="prange"><input class="inp" type="number" min="0" placeholder="Min" data-f="min" value="${esc(F.min)}"><span>–</span><input class="inp" type="number" min="0" placeholder="Max" data-f="max" value="${esc(F.max)}"></div></div>
 <div class="fgroup"><h4>Size</h4><div class="chips" id="fSize"></div></div>
 <div class="fgroup" style="border:0"><button class="btn ghost sm" data-act="freset" style="width:100%">Reset Filters</button></div>`;
 paintFacets();paintGrid();
}
function paintGrid(){
 paintFacets();
 const l=filtered(),shown=l.slice(0,F.n);
 $('#count').textContent=l.length?`Showing ${shown.length} of ${l.length}`:'0 products';
 $('#sortsel').value=F.sort;
 const a=[];
 if(F.cat)a.push(['cat',F.cat]);
 if(F.style)a.push(['style',F.style]);
 if(F.size)a.push(['size','Size '+F.size]);
 if(F.min||F.max)a.push(['price',(F.min?fmt(+F.min):'Rp0')+' – '+(F.max?fmt(+F.max):'any')]);
 if(F.q)a.push(['q','“'+F.q+'”']);
 if(F.stock)a.push(['stock','In stock']);
 $('#active').innerHTML=a.length?a.map(x=>`<button class="chip on x" data-act="rm" data-k="${x[0]}">${esc(x[1])}</button>`).join('')+`<button class="tlink" data-act="freset" style="margin-left:6px">Clear all</button>`:'';
 $('#sgrid').innerHTML=l.length?gridOf(shown):`<div class="empty"><h3>No products found</h3><p>${a.length?'No item matches '+esc(a.map(x=>x[1]).join(' + '))+'. Try removing a filter.':'Nothing to show yet.'}</p><button class="btn" data-act="freset">Reset Filters</button></div>`;
 $('#more').innerHTML=l.length>shown.length?`<button class="btn ghost" data-act="more">Load more · ${l.length-shown.length} left</button>`:'';
 try{const q=new URLSearchParams();['cat','style','q','min','max'].forEach(k=>{if(F[k])q.set(k,F[k])});if(F.sort!=='newest')q.set('sort',F.sort);history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:''))}catch(e){}
}

let D={};
function detail(id){
 const p=prod(id);
 if(!p)return `<div class="wrap" style="padding:90px 0"><div class="empty"><h3>Product not found</h3><a class="btn" href="shop.html">Back to Shop</a></div></div>`;
 if(D.id!==p.id)D={id:p.id,size:p.sizes[0],color:p.colors[0],qty:1,img:0};
 const r=avg(p),own=S.me&&p.sellerId===S.me,w=S.wish.includes(p.id);
 const hasImgs=p.imgs&&p.imgs.length;
 const main=hasImgs?`<img src="${p.imgs[D.img]||p.imgs[0]}" alt="${esc(p.name)}" data-pid="${p.id}" data-mode="">`:thumb(p);
 const thumbs=hasImgs&&p.imgs.length>1?`<div class="thumbs">${p.imgs.map((m,i)=>`<button class="${i===D.img?'on':''}" data-act="img" data-i="${i}"><img src="${m}" alt=""></button>`).join('')}</div>`:'';
 const sellerCount=S.products.filter(x=>x.sellerId===p.sellerId).length;
 const rel=S.products.filter(x=>x.id!==p.id).map(x=>({x,k:x.styles.filter(v=>p.styles.includes(v)).length*2+(x.cat===p.cat?1:0)})).filter(o=>o.k>0).sort((a,b)=>b.k-a.k).slice(0,4).map(o=>o.x);
 const dist=[5,4,3,2,1].map(n=>({n,c:p.reviews.filter(x=>x.rating===n).length}));
 const u=user();
 return `<div class="wrap"><div class="crumb" style="padding-top:28px"><a href="index.html">Home</a> / <a href="shop.html?cat=${p.cat}">${p.cat}</a> / ${esc(p.name)}</div>
 <div class="pd"><div class="gal ${thumbs?'':'single'}">${thumbs}<div class="main-img" style="background:${p.bg}">${main}</div></div>
 <div class="info"><div class="eyebrow"><a href="shop.html?cat=${encodeURIComponent(p.cat)}">${esc(p.cat)}</a> · ${p.styles.map(v=>`<a href="shop.html?style=${encodeURIComponent(v)}">${esc(v)}</a>`).join(' · ')}${p.slot?` · <span class="slotid">${esc(p.slot)}</span>`:''}</div><h1>${esc(p.name)}</h1>
 <div class="rate" style="font-size:13px">${starsH(r)} ${r?r.toFixed(1):'No ratings yet'} <i>(${p.reviews.length} reviews)</i>${p.sold?` · ${p.sold} sold`:''}</div>
 <div class="price">${fmt(p.price)}</div><p class="desc">${p.desc?esc(p.desc):'Product details will be added soon.'}</p>
 ${p.colors.length?`<div class="lbl">Color <span>${esc(D.color)}</span></div><div class="swatches">${p.colors.map(c=>`<button class="sw ${c===D.color?'on':''}" style="background:${colorHex(c)}" data-act="color" data-v="${esc(c)}" aria-label="${esc(c)}"></button>`).join('')}</div>`:''}
 <div class="lbl">Size <span>In stock: ${p.stock}</span></div><div class="sizes">${p.sizes.map(s=>`<button class="${s===D.size?'on':''}" data-act="size" data-v="${esc(s)}">${esc(s)}</button>`).join('')}</div>
 <div class="lbl">Quantity</div><div class="qty"><button data-act="dqty" data-d="-1" aria-label="Decrease">−</button><b>${D.qty}</b><button data-act="dqty" data-d="1" aria-label="Increase">+</button></div>
 <div class="buyrow">${own?`<a class="btn" href="sell.html?id=${p.id}">Edit Product</a>`:`<button class="btn ghost" data-act="dadd" ${p.stock<1?'disabled':''}>Add to Cart</button><button class="btn wabtn" data-act="wanow" ${p.stock<1?'disabled':''}>${ICON.wa} Order via WhatsApp</button>`}
 <button class="btn ghost" style="flex:0 0 auto;min-width:0" data-act="wish" data-id="${p.id}"><span class="wish ${w?'on':''}" style="position:static;background:none;width:auto;height:auto;pointer-events:none">${ICON.heart}</span></button></div>
 <div class="seller"><div class="ava">${esc((p.sellerName||'?')[0].toUpperCase())}</div><div><b>${esc(p.sellerName)}</b><small>${esc(p.sellerCity||'Indonesia')} · ${sellerCount} products</small></div></div>
 <div class="perks"><span>✓ Order directly via WhatsApp, no hassle</span><span>✓ Shipping &amp; payment confirmed by the seller via chat</span><span>✓ Easy returns within 15 days</span></div></div></div>

 <div class="reviews"><div><div class="eyebrow">Ratings &amp; Reviews</div><div class="sumbox"><div class="big">${r?r.toFixed(1):'–'}</div><div>${starsH(r)}<div class="count">${p.reviews.length} reviews</div></div></div>
 ${dist.map(d=>`<div class="rate" style="gap:10px;margin:4px 0"><span style="width:14px">${d.n}★</span><div style="flex:1;height:5px;background:var(--stone)"><div style="width:${p.reviews.length?d.c/p.reviews.length*100:0}%;height:100%;background:var(--ink)"></div></div><span style="width:20px;text-align:right">${d.c}</span></div>`).join('')}
 <div style="margin-top:30px">${u&&!own?`<form id="rvForm" class="form"><div class="field"><label>Write a review</label><select class="sel" name="rating" style="width:100%"><option value="5">★★★★★ — 5 · Excellent</option><option value="4">★★★★ — 4 · Good</option><option value="3">★★★ — 3 · Fair</option><option value="2">★★ — 2 · Poor</option><option value="1">★ — 1 · Bad</option></select></div><div class="field"><textarea class="inp" name="text" rows="3" placeholder="Tell us about your experience..." required></textarea></div><button class="btn sm" style="justify-self:start">Submit Review</button></form>`:own?'<p class="note">You cannot review your own product.</p>':`<p class="note">Please <a href="login.html?next=${encodeURIComponent('product.html?id='+p.id)}" style="text-decoration:underline">log in</a> to write a review.</p>`}</div></div>
 <div>${p.reviews.length?[...p.reviews].sort((a,b)=>b.date-a.date).map(v=>`<div class="rv"><div class="rv-h"><b>${esc(v.user)}</b><span style="color:var(--mute)">${new Date(v.date).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}</span></div>${starsH(v.rating)}<p>${esc(v.text)}</p></div>`).join(''):'<div class="empty">No reviews yet.</div>'}</div></div>
 ${rel.length?`<div class="sec-head"><h2 style="font-size:28px">You may also like</h2></div>${gridOf(rel)}<div style="height:80px"></div>`:''}</div>`;
}

function wishlist(){
 const l=S.wish.map(prod).filter(Boolean);
 return `<div class="pagehead"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / Wishlist</div><h1>Wishlist</h1><p>${l.length} saved items.</p></div></div>
 <div class="wrap" style="padding:40px 28px 90px">${l.length?gridOf(l):`<div class="empty"><h3>Your wishlist is empty</h3><p>Tap the heart icon on a product to save it here.</p><a class="btn" href="shop.html">Browse Products</a></div>`}</div>`;
}

const shipFee=sub=>sub>=500000||sub===0?0:20000;
function cartItems(list){return list.map(i=>({...i,p:prod(i.id)})).filter(i=>i.p)}
function lineT(i){return thumb(i.p,Math.max(0,i.p.colors.indexOf(i.color)))}
function waGroups(){
 const g={};
 cartItems(S.cart).forEach(i=>{const n=WA_NUMBER;(g[n]=g[n]||{num:n,seller:STORE_NAME,items:[]}).items.push({id:i.id,size:i.size,color:i.color,qty:i.qty})});
 return Object.values(g);
}
function buyer(){return store.get('buyer',{name:'',addr:'',note:''})}
function buildMsg(items,b){
 const L=cartItems(items);let tot=0;
 const lines=L.map((i,n)=>{const sub=i.p.price*i.qty;tot+=sub;return `${n+1}. ${i.p.name}\n   Size: ${i.size} | Color: ${i.color} | Qty: ${i.qty}\n   Price: ${fmt(i.p.price)} x ${i.qty} = ${fmt(sub)}`}).join('\n\n');
 let m=`Hello ${STORE_NAME}, I would like to order:\n\n${lines}\n\nTotal: ${fmt(tot)} (excluding shipping)`;
 m+=`\n\nName: ${b.name}`;
 m+=`\nShipping address: ${b.addr}`;
 if(b.note)m+=`\nNote: ${b.note}`;
 return m+`\n\nCould you please confirm availability, shipping cost, and payment details? Thank you!`;
}
function sendWA(num,items,seller){
 const L=cartItems(items);if(!L.length)return;
 openOrderForm({title:'Order details',sub:L.length+' item'+(L.length>1?'s':'')+' · '+fmt(L.reduce((a,i)=>a+i.p.price*i.qty,0)),
  msg:b=>buildMsg(items,b),
  rec:()=>({id:'WA-'+Date.now().toString().slice(-8),date:Date.now(),status:'Sent to WhatsApp',seller:STORE_NAME,total:L.reduce((a,i)=>a+i.p.price*i.qty,0),items:L.map(i=>({name:i.p.name,price:i.p.price,size:i.size,color:i.color,qty:i.qty}))})});
}
/* Wajib isi: Name + Shipping address. Note opsional. Pesan selalu dikirim ke WA_NUMBER. */
function openOrderForm(o){
 const b=buyer();let m=$('#ordModal');if(m)m.remove();
 m=document.createElement('div');m.id='ordModal';m.className='ordm';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
 m.innerHTML=`<div class="ordbox"><button type="button" class="ordx" aria-label="Close">×</button><div class="eyebrow">Checkout via WhatsApp</div><h3>${esc(o.title)}</h3><p class="count">${esc(o.sub||'')}</p>
 <form id="ordForm" novalidate class="form" style="gap:14px;margin-top:14px">
 <div class="field"><label>Name <b style="color:#b3261e">*</b></label><input class="inp" name="name" autocomplete="name" required placeholder="Your full name" value="${esc(b.name)}"></div>
 <div class="field"><label>Shipping address <b style="color:#b3261e">*</b></label><textarea class="inp" name="addr" rows="3" autocomplete="street-address" required placeholder="Street, district, city, postal code" >${esc(b.addr)}</textarea></div>
 <div class="field"><label>Note <span style="color:var(--mute)">(optional)</span></label><input class="inp" name="note" placeholder="e.g. preferred size, courier, color" value="${esc(b.note)}"></div>
 <div class="err" id="ordErr" role="alert"></div>
 <button class="btn wabtn" type="submit">${ICON.wa} Send order to WhatsApp</button></form></div>`;
 document.body.appendChild(m);document.body.classList.add('noscroll');
 const close=()=>{m.remove();document.body.classList.remove('noscroll')};
 m.querySelector('.ordx').onclick=close;m.addEventListener('mousedown',e=>{if(e.target===m)close()});
 m.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 const f=m.querySelector('form');setTimeout(()=>f.name.focus(),30);
 f.addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();
  const v={name:f.name.value.trim(),addr:f.addr.value.trim(),note:f.note.value.trim()},er=m.querySelector('#ordErr');
  f.name.classList.toggle('bad',!v.name);f.addr.classList.toggle('bad',!v.addr);
  if(!v.name||!v.addr){er.textContent=!v.name?'Please enter your name.':'Please enter your shipping address.';(v.name?f.addr:f.name).focus();return}
  if(v.addr.length<10){er.textContent='Please enter a complete shipping address.';f.addr.classList.add('bad');f.addr.focus();return}
  store.set('buyer',v);S.orders.push(o.rec());save('orders');
  window.open(waLink(o.msg(v),WA_NUMBER),'_blank','noopener');close();toast('Opening WhatsApp...');
 });
}
function cart(){
 const items=cartItems(S.cart),sub=items.reduce((a,i)=>a+i.p.price*i.qty,0),b=buyer(),gr=waGroups();
 return `<div class="pagehead"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / Cart</div><h1>Shopping Cart</h1><p>Review your order, then send it via WhatsApp.</p></div></div>
 <div class="wrap">${items.length?`<div class="cart"><div>${items.map((i,x)=>`<div class="line"><div class="t" style="background:${i.p.bg}">${lineT(i)}</div><div><h4><a href="product.html?id=${i.p.id}">${esc(i.p.name)}</a></h4><small>Size ${esc(i.size)} · ${esc(i.color)} · ${fmt(i.p.price)}</small><div class="qty"><button data-act="cqty" data-x="${x}" data-d="-1" aria-label="Decrease">−</button><b>${i.qty}</b><button data-act="cqty" data-x="${x}" data-d="1" aria-label="Increase">+</button></div></div><div class="lp"><b>${fmt(i.p.price*i.qty)}</b><button class="rm" data-act="crm" data-x="${x}">Remove</button></div></div>`).join('')}</div>
 <div class="summary"><h3>Summary</h3><div class="sr tot" style="border:0;margin:0;padding-top:8px"><span>Subtotal</span><span>${fmt(sub)}</span></div><p class="count" style="margin:4px 0 18px">Shipping and payment are confirmed by the seller via chat.</p>
 <div class="form" style="gap:10px">${gr.map((g,i)=>`<button class="btn wabtn" data-act="wacart" data-g="${i}">${ICON.wa} Checkout via WhatsApp</button>`).join('')}</div>
 <a class="tlink" style="display:inline-block;margin-top:18px" href="shop.html">Continue shopping</a></div></div>`
 :`<div style="padding:60px 0 100px"><div class="empty"><h3>Your cart is empty</h3><p>Go find your favorite outfit.</p><a class="btn" href="shop.html">Start Shopping</a></div></div>`}</div>`;
}

let CO=null;
function orders(){
 const l=[...S.orders].sort((a,b)=>b.date-a.date);
 return `<div class="pagehead"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / Orders</div><h1>Order History</h1><p>Orders you sent via WhatsApp from this device.</p></div></div>
 <div class="wrap" style="padding:40px 28px 90px">${l.length?l.map(o=>`<div class="order"><div class="order-h"><span><b>${esc(o.id)}</b> · ${new Date(o.date).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}</span><span class="pill g">${esc(o.status)}</span></div><div class="order-b">${o.items.map(i=>`<div class="sr"><span>${esc(i.name)} <small style="color:var(--mute)">· ${esc(i.size)} · ${esc(i.color)} ×${i.qty}</small></span><span>${fmt(i.price*i.qty)}</span></div>`).join('')}<div class="sr tot"><span>Total (excluding shipping)</span><span>${fmt(o.total)}</span></div><p class="count" style="padding-bottom:14px">Ordered from ${esc(o.seller||STORE_NAME)}</p></div></div>`).join(''):`<div class="empty"><h3>No orders yet</h3><p>Orders you send via WhatsApp will be recorded here.</p><a class="btn" href="shop.html">Start Shopping</a></div>`}</div>`;
}

let A={mode:Q.mode==='register'?'register':'login'};
function login(q){
 if(user()){go('profile.html');return ''}
 const reg=A.mode==='register';
 return `<div class="wrap" style="padding:70px 28px 110px"><div class="narrow card-box"><div class="center" style="margin-bottom:26px"><div class="eyebrow">${reg?'Create a new account':'Welcome back'}</div><h1 style="font-size:36px;font-weight:800">${reg?'Register':'Login'}</h1></div>
 <form class="form" id="authForm" data-next="${esc(q.next||'')}">${reg?'<div class="field"><label>Full name</label><input class="inp" name="name" required></div>':''}
 <div class="field"><label>Email</label><input class="inp" type="email" name="email" required></div>
 <div class="field"><label>Password</label><input class="inp" type="password" name="pass" required minlength="6" placeholder="At least 6 characters"></div>
 <div class="err" id="autherr"></div><button class="btn">${reg?'Sign Up':'Log In'}</button></form>
 <p class="center count" style="margin-top:22px">${reg?'Already have an account?':'No account yet?'} <button class="tlink" data-act="authmode">${reg?'Login':'Register'}</button></p>
 <p class="note" style="margin-top:20px">Demo: accounts are stored in this browser only (localStorage), not on a server.</p></div></div>`;
}

let P={tab:Q.tab==='produk'?'produk':'akun'};
function profile(){
 const u=user();if(!u){go('login.html?next=profile.html');return ''}
 const mine=S.products.filter(p=>p.sellerId===u.id);
 const tabs=[['akun','Account'],['produk',`My Products (${mine.length})`]];
 let body='';
 if(P.tab==='akun')body=`<form class="form" id="profForm" style="max-width:560px"><div class="f2"><div class="field"><label>Name</label><input class="inp" name="name" required value="${esc(u.name)}"></div><div class="field"><label>WhatsApp number</label><input class="inp" name="phone" value="${esc(u.phone||'')}" placeholder="08xxxxxxxxxx"></div></div><div class="field"><label>Email</label><input class="inp" value="${esc(u.email)}" disabled></div><div class="field"><label>City</label><input class="inp" name="city" value="${esc(u.city||'')}"></div><div class="field"><label>Shipping address</label><textarea class="inp" name="addr" rows="3">${esc(u.addr||'')}</textarea></div><div class="field"><label>Seller bio</label><textarea class="inp" name="bio" rows="2" placeholder="Tell us about your shop or style">${esc(u.bio||'')}</textarea></div><div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn">Save</button><a class="btn ghost" href="orders.html">Order History</a><button type="button" class="btn ghost" data-act="logout">Logout</button></div></form>`;
 if(P.tab==='produk')body=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><span class="count">${mine.length} products listed</span><a class="btn sm" href="sell.html">+ Add Product</a></div>${mine.length?mine.map(p=>`<div class="mine"><div class="t" style="background:${p.bg}">${thumb(p)}</div><div><a href="product.html?id=${p.id}"><b>${esc(p.name)}</b></a><div class="count">${fmt(p.price)} · stock ${p.stock} · ${p.sold} sold</div></div><div class="acts"><a class="btn ghost sm" href="sell.html?id=${p.id}">Edit</a><button class="btn ghost sm" data-act="delp" data-id="${p.id}">Delete</button></div></div>`).join(''):'<div class="empty"><h3>No products yet</h3><a class="btn" href="sell.html">List Your First Outfit</a></div>'}`;
 return `<div class="pagehead"><div class="wrap" style="display:flex;gap:20px;align-items:center"><div class="ava" style="width:68px;height:68px;font-size:26px">${esc(u.name[0].toUpperCase())}</div><div><h1 style="font-size:36px">${esc(u.name)}</h1><p>${esc(u.email)} · Buyer &amp; Seller</p></div></div></div>
 <div class="wrap" style="padding:30px 28px 90px"><div class="tabs">${tabs.map(t=>`<button class="${P.tab===t[0]?'on':''}" data-act="ptab" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>${body}</div>`;
}

let SELL={imgs:[],sizes:[],colors:[]};
function sell(id){
 const u=user();if(!u){go('login.html?next='+encodeURIComponent('sell.html'+(id?'?id='+id:'')));return ''}
 const p=id?prod(id):null;
 if(id&&(!p||p.sellerId!==u.id))return `<div class="wrap" style="padding:90px 28px"><div class="empty"><h3>Product not found</h3><a class="btn" href="profile.html">Back</a></div></div>`;
 SELL=p?{id:p.id,imgs:[...(p.imgs||[])],sizes:[...p.sizes],colors:[...p.colors],styles:[...(p.styles||[])]}:{imgs:[],sizes:[],colors:[],styles:[]};
 const cat=p?p.cat:'Tops';
 return `<div class="pagehead"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / Sell Your Outfit</div><h1>${p?'Edit Product':'Sell Your Outfit'}</h1><p>List your fashion items and start selling.</p></div></div>
 <div class="wrap" style="padding:40px 28px 100px"><form class="form card-box" id="sellForm" style="max-width:760px;margin:auto" data-id="${p?p.id:''}">
 <div class="field"><label>Product photos <small>(max 4, JPG/PNG)</small></label><label class="drop"><input type="file" id="imgIn" accept="image/*" multiple><b>Click to upload photos</b><br><small>Without photos, a neutral placeholder is shown</small></label><div class="prev" id="imgPrev"></div></div>
 <div class="field"><label>Product name</label><input class="inp" name="name" required maxlength="70" value="${esc(p?.name||'')}" placeholder="e.g. Oversized Denim Jacket"></div>
 <div class="f2"><div class="field"><label>Category</label><select class="sel" style="width:100%" name="cat" id="sCat">${CATS.map(c=>`<option ${c===cat?'selected':''}>${c}</option>`).join('')}</select></div><div class="field"><label>Style tags <small>(pick one or more)</small></label><div class="chips" id="styleBox">${STYLES.map(c=>`<button type="button" class="chip ${SELL.styles.includes(c)?'on':''}" data-act="sstyle" data-v="${c}">${c}</button>`).join('')}</div></div></div>
 <div class="field"><label>Description</label><textarea class="inp" name="desc" rows="4" required placeholder="Material, condition, size details...">${esc(p?.desc||'')}</textarea></div>
 <div class="f2"><div class="field"><label>Price (Rp100.000 – Rp500.000)</label><input class="inp" type="number" name="price" min="100000" max="500000" step="5000" required value="${p?p.price:''}"></div><div class="field"><label>Stock</label><input class="inp" type="number" name="stock" min="1" required value="${p?p.stock:1}"></div></div>
 <div class="field"><label>Seller WhatsApp number</label><input class="inp" name="wa" required value="${esc(p&&p.wa?'0'+p.wa.slice(2):(u.phone||''))}" placeholder="08xxxxxxxxxx"><small>Contact number for your listing. Orders placed on this site are sent to the NOIRÉ store WhatsApp.</small></div>
 <div class="field"><label>Available sizes</label><div class="chips" id="sizeBox"></div></div>
 <div class="field"><label>Colors <small>(optional)</small></label><div class="chips" id="colorBox">${Object.keys(COLORS).map(c=>`<button type="button" class="chip ${SELL.colors.includes(c)?'on':''}" data-act="scolor" data-v="${c}"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${COLORS[c]};border:1px solid rgba(0,0,0,.3);margin-right:6px"></span>${c}</button>`).join('')}</div></div>
 <div class="err" id="sellerr"></div><div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn">${p?'Save Changes':'Publish Product'}</button><a class="btn ghost" href="profile.html">Cancel</a></div></form></div>`;
}
function paintSizes(){
 const c=$('#sCat').value;
 $('#sizeBox').innerHTML=sizesFor(c).map(s=>`<button type="button" class="chip ${SELL.sizes.includes(s)?'on':''}" data-act="ssize" data-v="${s}">${s}</button>`).join('');
}
function paintPrev(){
 $('#imgPrev').innerHTML=SELL.imgs.map((m,i)=>`<div><img src="${m}" alt=""><button type="button" data-act="idel" data-i="${i}" aria-label="Remove">×</button></div>`).join('');
}
function resizeImg(file){return new Promise((res,rej)=>{
 const fr=new FileReader();fr.onerror=rej;
 fr.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{
  const m=900,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');
  c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  res(c.toDataURL('image/jpeg',.78))};im.src=fr.result};
 fr.readAsDataURL(file)})}

const PAGES={
 guide:['Shopping Guide','<h2>1. Find a product</h2><p>Use the search bar and the category, price, size, and style filters on the Shop page.</p><h2>2. Choose size &amp; color</h2><p>Open the product page, pick your options, then Add to Cart or order straight away via WhatsApp.</p><h2>3. Order via WhatsApp</h2><p>Your message is filled in automatically with the product, size, color, quantity, and total price. Send it to the seller, then confirm shipping and payment in the chat. Your order history is saved on your device.</p>'],
 returns:['Returns &amp; Exchanges','<p>Sample policy, please adapt it to your store: return or exchange requests are accepted within 15 days of receiving your order, for items that are unused and in original condition.</p><h2>How to request</h2><p>Open the <a href="contact.html" style="text-decoration:underline">Customer Service form</a>, choose “Refund request” or “Return / Exchange”, and enter your Order ID. Send photos of the item in the WhatsApp chat that opens. Shipping costs and refund or exchange details are confirmed by our team.</p>'],
 privacy:['Privacy Policy','<p>Demo version: account, cart, and order data are stored only in your device\'s browser. A complete privacy policy must be drafted before real-world use.</p>'],
 terms:['Terms &amp; Conditions','<p>Demo version. Official terms covering transactions, returns, and seller responsibilities must be drafted before the platform goes live.</p>']
};
function infoPage(k){const p=PAGES[k]||PAGES.guide;return `<div class="pagehead"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / ${p[0]}</div><h1>${p[0]}</h1></div></div><div class="wrap prose" style="padding:40px 28px 100px">${p[1].replace('{{WA}}',waLink('Hello '+STORE_NAME+', I have a question.')).replace(/\{\{BRAND\}\}/g,BRAND).replace('{{EMAIL}}',STORE_EMAIL)}</div>`}



const socialLinks=()=>[['instagram','IG','Instagram'],['tiktok','TT','TikTok'],['youtube','YT','YouTube'],['x','X','X']].map(x=>`<a href="${esc(SOCIAL[x[0]]||'#')}" aria-label="${x[2]}"${SOCIAL[x[0]]?' target="_blank" rel="noopener"':''}>${x[1]}</a>`).join('');
const priceRange=()=>{const pr=S.products.map(x=>x.price);return fmt(Math.min(...pr))+' – '+fmt(Math.max(...pr))};

/* ---------- COLLECTION PAGE ---------- */
function collectionPage(){
 const best=['Tops','Jackets','Shoes','Watches'].map(c=>S.products.find(p=>p.cat===c)).filter(Boolean);
 return `<section class="shophead"><div class="gz">Collection</div><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / Collection</div><div class="eyebrow">Browse by style or product type</div><h1>Collection</h1><p>Eight styles and seven product categories. Start from the look you love, or from the piece you need.</p>
 <div class="shopstats"><span><b>${STYLES.length}</b>styles</span><span><b>${CATS.length}</b>categories</span><span><b>${S.products.length}</b>products</span></div></div></section>
 <section class="sec"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Style references</div><h2>Shop by Style</h2></div><a class="ulink" href="shop.html">All products</a></div><div class="cats four">${STYLES.map(styleCard).join('')}</div></div></section>
 <section class="sec" style="background:var(--stone);border-top:1px solid var(--line);border-bottom:1px solid var(--line)"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Product types</div><h2>Shop by Category</h2></div></div>
 <div class="catcards">${CATS.map((c,i)=>{const rp=S.products.find(p=>p.cat===c);return `<a class="ccard" href="category.html?c=${c}" style="background:${BGS[i%5]}">${rp?thumb(rp,'tile'):''}<div class="lab"><div><small>${S.products.filter(p=>p.cat===c).length} products</small><h3>${c}</h3></div>${ICON.arrow}</div></a>`}).join('')}</div></div></section>
 <section class="sec"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Hand-picked</div><h2>Featured Picks</h2></div><a class="ulink" href="shop.html">View all</a></div>${gridOf(best)}
 <div class="helpband"><div><h3>Not sure what suits you?</h3><p>Tell us your style and budget on WhatsApp. We'll suggest a full outfit.</p></div><a class="btn wabtn" href="${waLink('Hello '+STORE_NAME+', can you help me put together an outfit?')}" target="_blank" rel="noopener">${ICON.wa} Get styling help</a></div></div></section>`;
}

/* ---------- ABOUT US PAGE ---------- */
function aboutPage(){
  return `<section class="shophead"><div class="gz">About</div><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / About Us</div><div class="eyebrow">Our story</div><h1>About Us</h1><p>${esc(BRAND)} is where style inspiration and everyday shopping meet.</p></div></section>
 <section class="sec"><div class="wrap about-grid"><div><div class="eyebrow">Who we are</div><h2>Fashion made for every day.</h2>
 <p>${esc(BRAND)} is a men's fashion marketplace built for young guys who care how they dress. We bring together modern minimalist, urban, and premium streetwear references, from Y2K and Korean style to old money and vintage, in one clean place.</p>
 <p>It's more than a catalog. Anyone can list an outfit to sell, and every order happens through a simple WhatsApp chat with the seller, so buying feels personal, quick, and easy.</p>
 <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px"><a class="btn" href="shop.html">Shop Now</a><a class="btn ghost" href="collection.html">View Collection</a></div></div>
 <div class="about-art about-photo"><img src="assets/images/about/about-us.jpg" alt="NOIRÉ essentials: denim track jacket, wide-leg jeans and retro digital watch" loading="lazy"></div></div></div></section>
 <section class="sec" style="padding-top:0"><div class="wrap"><div class="eyebrow">Our campaign</div><h2 style="margin-bottom:22px">The Art of Everyday Elegance</h2><div class="about-video"><video id="avid" autoplay muted loop playsinline preload="metadata" poster="assets/images/hero-poster.jpg"><source src="${esc(HERO_VIDEO_FILE)}" type="video/mp4"></video><button type="button" class="vbtn" data-act="avmute">Sound on</button></div></div></section>
 <section class="statband"><div class="wrap"><div><b>${S.products.length}</b><span>Products</span></div><div><b>${STYLES.length}</b><span>Style references</span></div><div><b>${CATS.length}</b><span>Categories</span></div><div><b>Rp100K–500K</b><span>Price range</span></div></div></section>
 <section class="sec" style="background:var(--stone);border-top:1px solid var(--line);border-bottom:1px solid var(--line)"><div class="wrap vision"><div><div class="eyebrow">Where we are going</div><h2>Our Vision</h2></div>
 <p class="vtext">To become a trusted men's fashion platform that offers high-quality, modern, and sophisticated clothing, empowering every man to express his individuality and confidence through personal style.</p></div></section>
 <section class="sec"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">How we get there</div><h2>Our Mission</h2></div></div>
 <div class="mission">
 <div class="ms"><b>01</b><h3>Curated Fashion Selection</h3><p>To provide a carefully curated selection of high-quality men's fashion that reflects modern styles and evolving trends.</p></div>
 <div class="ms"><b>02</b><h3>Style &amp; Individuality</h3><p>To inspire every man to discover and express his unique identity through fashion.</p></div>
 <div class="ms"><b>03</b><h3>Quality &amp; Accessibility</h3><p>To offer quality fashion products at competitive prices, making style accessible to everyone.</p></div>
 <div class="ms"><b>04</b><h3>Seamless Shopping Experience</h3><p>To deliver a convenient, secure, and seamless online shopping experience.</p></div>
 <div class="ms"><b>05</b><h3>Building a Fashion Community</h3><p>To create a fashion ecosystem that connects buyers, sellers, and fashion enthusiasts through one integrated platform.</p></div></div></div></section>
 <section class="philo"><div class="wrap"><div class="eyebrow" style="color:#8f8c84">Our Brand Philosophy</div><div class="pname">${esc(BRAND)}</div><h2>Style Beyond Appearance.</h2>
 <p>We believe fashion is more than what you wear. It is an expression of identity, confidence, and individuality.</p></div></section>
 <section class="sec"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">What we stand for</div><h2>Our Principles</h2></div></div>
 <div class="values"><div class="val"><b>01</b><h3>Modern Minimalist</h3><p>Clean pieces and quiet details. Nothing loud, nothing wasted.</p></div>
 <div class="val"><b>02</b><h3>Urban Fashion</h3><p>Looks built for the city: layered, relaxed, and made to be worn daily.</p></div>
 <div class="val"><b>03</b><h3>Premium Streetwear</h3><p>Street energy with a refined finish, at prices that stay within reach.</p></div>
 <div class="val"><b>04</b><h3>Community First</h3><p>Real sellers, direct chat, honest prices from Rp100.000 to Rp500.000.</p></div></div></div></section>
 <section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Styles we cover</div><h2>Find Your Style</h2></div></div>
 <div class="chips">${STYLES.map(x=>`<a class="chip" style="padding:14px 24px;font-size:13px" href="shop.html?style=${encodeURIComponent(x)}">${x}</a>`).join('')}</div></div></section>
 <section class="sec" style="background:var(--stone);border-top:1px solid var(--line)"><div class="wrap"><div class="duo">
 <div class="card-box"><div class="eyebrow">For buyers</div><h3>Find it. Chat it. Wear it.</h3><p style="color:var(--mute)">Browse by style or budget, then order with one tap on WhatsApp. Shipping and payment are agreed directly with the seller.</p><a class="btn" href="shop.html">Start Shopping</a></div>
 <div class="card-box"><div class="eyebrow">For sellers</div><h3>Give your outfits a new life.</h3><p style="color:var(--mute)">List your clothes and accessories in minutes. Buyers reach you directly on your own WhatsApp number.</p><a class="btn ghost" href="sell.html">Start Selling</a></div></div></div></section>`;
}

/* ---------- COMPLAINT FORM DATA ---------- */
const CPI={box:'<svg class="cpi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/></svg>',chat:'<svg class="cpi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>'};
const cpsvg=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const CP_PROD=[
 ['Damaged / Torn Product','Torn fabric, holes or visible damage',cpsvg('<path d="M4 6h16v12H4z" stroke-dasharray="0"/><path d="M4 12l3-3 3 3 3-3 3 3 4-3"/>')],
 ['Defective Stitching','Loose, uneven or broken stitching',cpsvg('<path d="M3 12h3M9 12h3M15 12h3M21 12h0"/><path d="M5 6v12M19 6v12" opacity=".35"/>')],
 ['Wrong Size','Size does not match what you ordered',cpsvg('<path d="M4 8v8M20 8v8M4 12h16M7 9l-3 3 3 3M17 9l3 3-3 3"/>')],
 ['Wrong Product','Received a different item than ordered',cpsvg('<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>')],
 ['Color Difference','Color differs from the product photo',cpsvg('<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>')],
 ['Product Quality Issue','Fabric, material or finishing problem',cpsvg('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>')],
 ['Other','Anything not listed above',cpsvg('<circle cx="6" cy="12" r=".8"/><circle cx="12" cy="12" r=".8"/><circle cx="18" cy="12" r=".8"/>')]];
const CP_SERV=[
 ['Refund Request','Ask for your money back',cpsvg('<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>')],
 ['Return','Send an item back to us',cpsvg('<path d="M9 14l-5-5 5-5M4 9h11a5 5 0 0 1 0 10h-3"/>')],
 ['Exchange','Swap for another size or item',cpsvg('<path d="M7 4l-4 4 4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>')],
 ['Delivery Delay','Late or missing shipment',cpsvg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')],
 ['Other Service Issue','Any other service-related concern',cpsvg('<path d="M4 5h16v11H9l-5 4z"/>')]];
const CP_PH={product:'Describe the issue with your product (e.g., torn fabric, damaged stitching, incorrect size, or other concerns).',service:'Please explain your service-related issue, such as refund, return, exchange, or delivery concerns.',other:'Please describe your issue in detail. Tell us what happened, when you noticed the problem, and any additional information that may help our team resolve your complaint.'};

/* ---------- CONTACT PAGE ---------- */
function contactPage(){
 const csWa=waLink('Hello '+STORE_NAME+' Customer Service, I need help.',CS_NUMBER),mapsLink='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(STORE_ADDRESS);
 const faq=[
  ['How do I place an order?','Open a product, choose your size and color, then tap “Order via WhatsApp”. Your message is filled in automatically with the product, size, color, quantity, and total. Send it to the seller and confirm the details in chat.'],
  ['How is shipping calculated?','Listed prices do not include shipping. The seller confirms the shipping cost for your destination in the WhatsApp chat before you pay.'],
  ['Which payment methods are available?','Payment is agreed directly with the seller in chat, for example bank transfer, e-wallet, or cash on delivery where the seller offers it.'],
  ['Can I return or exchange an item?','Yes. Requests are accepted within 15 days for unused items in original condition. See <a href="info.html?p=returns" style="text-decoration:underline">Returns &amp; Exchanges</a> for details.'],
  ['How do I find my size?','Check the size and material details in the product description. If you are unsure, message us on WhatsApp and we will help you choose.'],
  ['How do I sell on '+esc(BRAND)+'?','Create an account, open <a href="sell.html" style="text-decoration:underline">Sell Your Outfit</a>, add photos, price (Rp100.000–Rp500.000), sizes, and your WhatsApp number. Buyers will contact you directly.']];
 const ords=(S.orders||[]).map(o=>o.id);
 const SUBJ=['Refund request','Return / Exchange','Product consultation','Order issue','Complaint','Other'];
 return `<section class="shophead"><div class="gz">Help</div><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / Customer Service</div><div class="eyebrow">Customer Service</div><h1>How can we help?</h1><p>Need a refund, want to return or exchange an item, or have a complaint? Fill in the form and our team will follow up on WhatsApp.</p></div></section>
 <section class="sec"><div class="wrap contact-grid">
  <form class="form card-box cpf" id="cpForm" novalidate>
   <div><div class="eyebrow">Customer Complaint Form</div><h2 style="font-size:28px">Tell us what happened.</h2></div>
   <div class="field"><label>Type of complaint *</label>
    <div class="cptype" id="cpType">
     <label class="cpt on"><input type="radio" name="ctype" value="product" checked>${CPI.box}<span><b>Product Complaint</b><small>Torn, defective, wrong size, wrong color or wrong item received.</small></span></label>
     <label class="cpt"><input type="radio" name="ctype" value="service">${CPI.chat}<span><b>Service Complaint</b><small>Refund, return, exchange, delivery delay or other service issues.</small></span></label>
    </div></div>
   <div class="f2"><div class="field"><label>Full name *</label><input class="inp" name="name" autocomplete="name" placeholder="Your full name"></div>
   <div class="field"><label>Email address *</label><input class="inp" name="email" type="email" autocomplete="email" placeholder="you@email.com"></div></div>
   <div class="field"><label>Order ID <span id="cpReq" style="text-transform:none;letter-spacing:0;color:var(--mute)">*</span></label><input class="inp" name="orderid" list="csOrds" placeholder="e.g. WA-12345678" autocomplete="off"><datalist id="csOrds">${ords.map(o=>`<option value="${esc(o)}">`).join('')}</datalist><small>Find it in <a href="orders.html" style="text-decoration:underline">Order History</a>.</small></div>
   <div id="cpProd" class="cpsec">
    <div class="field"><label>Choose product *</label>
     <div class="cs" data-k="prod"><input type="hidden" name="product"><button type="button" class="cs-btn" data-act="csopen" data-k="prod"><span class="cs-v ph">Select the product you want to report</span><i class="cs-ch"></i></button>
      <div class="cs-list" hidden><input class="inp cs-q" type="search" placeholder="Search product or category" aria-label="Search product">
       <div class="cs-opts">${(S.products||[]).map(p=>`<button type="button" class="cs-opt prodopt" data-act="cspick" data-k="prod" data-v="${p.id}" data-s="${esc((p.name+' '+p.cat).toLowerCase())}"><span class="cs-th">${thumb(p)}</span><span class="cs-tx"><b>${esc(p.name)}</b><small>${esc(p.cat)} · ${fmt(p.price)}</small></span></button>`).join('')}<p class="cs-none" hidden>No product found.</p></div></div></div></div>
    <div class="field"><label>Complaint category *</label>
     <div class="cs" data-k="pcat"><input type="hidden" name="pcat"><button type="button" class="cs-btn" data-act="csopen" data-k="pcat"><span class="cs-v ph">Select a category</span><i class="cs-ch"></i></button>
      <div class="cs-list" hidden><div class="cs-opts">${CP_PROD.map(c=>`<button type="button" class="cs-opt" data-act="cspick" data-k="pcat" data-v="${c[0]}"><span class="cs-ic">${c[2]}</span><span class="cs-tx"><b>${c[0]}</b><small>${c[1]}</small></span></button>`).join('')}</div></div></div></div>
   </div>
   <div id="cpServ" class="cpsec" hidden>
    <div class="field"><label>Complaint category *</label>
     <div class="cs" data-k="scat"><input type="hidden" name="scat"><button type="button" class="cs-btn" data-act="csopen" data-k="scat"><span class="cs-v ph">Select a category</span><i class="cs-ch"></i></button>
      <div class="cs-list" hidden><div class="cs-opts">${CP_SERV.map(c=>`<button type="button" class="cs-opt" data-act="cspick" data-k="scat" data-v="${c[0]}"><span class="cs-ic">${c[2]}</span><span class="cs-tx"><b>${c[0]}</b><small>${c[1]}</small></span></button>`).join('')}</div></div></div></div>
   </div>
   <div class="field"><label>Message *</label><textarea class="inp" name="message" id="cpMsg" rows="6" placeholder="${esc(CP_PH.product)}"></textarea></div>
   <p class="err" id="cpErr" role="alert" style="color:#b3261e;font-size:13px;min-height:18px;margin:0"></p>
   <button class="btn wabtn" style="justify-self:start">${ICON.wa} Submit Complaint</button>
   <p class="count">Your complaint opens in WhatsApp (Customer Service, ${esc(CS_DISPLAY)}), ready to send. We reply Monday–Saturday, 09:00–18:00 WIB.</p></form>
  <div class="card-box cpok" id="cpOk" hidden><div class="okmark">✓</div><div class="eyebrow">Complaint submitted</div><h2 style="font-size:26px">Thank you. We have your complaint.</h2>
   <p style="color:var(--mute)">Reference <b id="cpRef"></b>. WhatsApp has opened with your complaint already written. <b>Press Send in WhatsApp</b> to deliver it to our Customer Service team (${esc(CS_DISPLAY)}).</p>
   <button type="button" class="btn ghost" data-act="cpagain">Submit another complaint</button></div>
  <div class="cinfo">
   <div class="cbox"><span class="k">Customer Service WhatsApp</span><a href="${csWa}" target="_blank" rel="noopener">${esc(CS_DISPLAY)}</a><br><small style="color:var(--mute)">For refunds, returns, complaints and help. To buy products, use the Order buttons.</small></div>
   <div class="cbox"><span class="k">Email</span><a href="mailto:${esc(STORE_EMAIL)}">${esc(STORE_EMAIL)}</a></div>
   <div class="cbox"><span class="k">Location</span>${esc(STORE_ADDRESS)}<br><a href="${mapsLink}" target="_blank" rel="noopener">Open in Google Maps</a></div>
   <div class="cbox"><span class="k">Service hours</span>Monday–Saturday, 09:00–18:00 WIB</div>
   <div class="cbox"><span class="k">Follow us</span><div class="soc" style="margin-top:6px">${socialLinks()}</div></div>
  </div></div></section>
 <section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><div><div class="eyebrow">Come say hello</div><h2>Visit Us</h2></div><a class="ulink" href="${mapsLink}" target="_blank" rel="noopener">Get directions</a></div>
  <div class="visit"><div class="visit-info"><div class="k">Address</div><p>${esc(STORE_ADDRESS)}</p><div class="k">Service hours</div><p>Monday–Saturday, 09:00–18:00 WIB</p><a class="btn" href="${mapsLink}" target="_blank" rel="noopener">Open in Google Maps</a></div>
  <div class="visit-map"><iframe title="${esc(BRAND)} location map" src="https://www.google.com/maps?q=${encodeURIComponent(STORE_ADDRESS)}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div></div></div></section>
 <section class="sec" style="padding-top:0"><div class="wrap" style="max-width:860px"><div class="sec-head"><div><div class="eyebrow">Quick answers</div><h2>FAQ</h2></div></div>
  ${faq.map(q=>`<details class="faq"><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div></section>`;
}

function footer(){
 const wa=waLink('Hello '+STORE_NAME+' Customer Service, I need help.',CS_NUMBER);
 const li=(h,t)=>`<li><a href="${h}">${t}</a></li>`;
 $('#foot').innerHTML=`<div class="wrap">
 <div class="fgrid">
  <div class="fbrand"><a class="logo" href="index.html"><em>${esc(BRAND)}</em><span>${esc(BRAND_TAG)}</span></a>
   <p>Men's fashion marketplace where style inspiration meets buying &amp; selling. From timeless classics to modern streetwear, find your everyday outfit here.</p>
   <div class="soc">${socialLinks()}</div></div>
  <div><h5>Quick Links</h5><ul>${li('index.html','Home')}${li('shop.html','Shop')}${li('collection.html','Collection')}${li('shop.html?sort=newest&new=1','New Arrivals')}${li('sell.html','Sell Your Outfit')}${li('wishlist.html','Wishlist')}${li('about.html','About Us')}</ul></div>
  <div><h5>Categories</h5><ul>${CATS.map(c=>li('category.html?c='+c,c)).join('')}</ul></div>
  <div><h5>Customer Service</h5><ul>${li('info.html?p=guide','Shopping Guide')}${li('info.html?p=returns','Returns &amp; Exchanges')}${li('orders.html','Order History')}${li('info.html?p=privacy','Privacy Policy')}${li('info.html?p=terms','Terms &amp; Conditions')}${li('contact.html','Contact Us')}</ul></div>
  <div class="fcontact"><h5>Get in Touch</h5><ul>
   <li><span class="fk">Customer Service</span><a href="${wa}" target="_blank" rel="noopener">${esc(CS_DISPLAY)}</a></li>
   <li><span class="fk">Email</span><a href="mailto:${esc(STORE_EMAIL)}">${esc(STORE_EMAIL)}</a></li>
   <li><span class="fk">Location</span>${esc(STORE_ADDRESS)}</li>
   <li><span class="fk">Service hours</span>Mon–Sat, 09:00–18:00 WIB</li></ul>
   <a class="btn wabtn sm" href="${wa}" target="_blank" rel="noopener">${ICON.wa} Chat with Customer Service</a></div>
 </div>
 <div class="copy"><span>© ${new Date().getFullYear()} ${esc(BRAND)}. All rights reserved.</span><span>All prices in Indonesian Rupiah (IDR)</span></div></div>`;
}

/* ============ PAGE RENDERING (one HTML file per page) ============ */
const TITLES={home:'',shop:'Shop',collection:'Collection',category:'Category',product:'Product',wishlist:'Wishlist',cart:'Shopping Cart',orders:'Order History',login:'Account',profile:'My Profile',sell:'Sell Your Outfit',info:'Information',about:'About Us',contact:'Contact Us'};
function route(){
 let html='',title=TITLES[PAGE];
 try{
  switch(PAGE){
   case 'home':html=home();break;
   case 'shop':html=shop(Q);break;
   case 'collection':html=collectionPage();break;
   case 'category':html=category(Q.c||'');if(CATS.includes(Q.c))title=Q.c;break;
   case 'product':{html=detail(+Q.id);const p=prod(+Q.id);if(p)title=p.name;break}
   case 'wishlist':html=wishlist();break;
   case 'cart':html=cart();break;
   case 'orders':html=orders();break;
   case 'login':html=login(Q);break;
   case 'profile':html=profile();break;
   case 'sell':html=sell(Q.id?+Q.id:null);break;
   case 'info':html=infoPage(Q.p);title=plain((PAGES[Q.p]||PAGES.guide)[0]);break;
   case 'about':html=aboutPage();break;
   case 'contact':html=contactPage();break;
   default:html=`<div class="wrap" style="padding:90px 28px"><div class="empty"><h3>Page not found</h3><a class="btn" href="index.html">Back to Home</a></div></div>`;
  }
 }catch(e){console.error(e);html=`<div class="wrap" style="padding:90px 28px"><div class="empty"><h3>Something went wrong</h3><p>${esc(e.message)}</p></div></div>`}
 $('#app').innerHTML=html;
 document.title=title?title+' — '+BRAND:BRAND+" — Men's Fashion Marketplace";
 if(PAGE==='shop')paintShop();
 if(PAGE==='category')paintCat();
 if(PAGE==='sell'&&$('#sCat')){paintSizes();paintPrev()}
 const key={home:'',shop:'shop',collection:'collection',category:'collection',about:'about',contact:'contact'}[PAGE];
 $$('.links a[data-nav]').forEach(l=>l.classList.toggle('on',key!==undefined&&l.dataset.nav===key));
 $('#nav').classList.remove('open','sopen');
 nav();
}
const repaint=()=>{if(PAGE==='category')return paintCat();const y=scrollY;
 const m={product:()=>detail(+Q.id),cart:cart,wishlist:wishlist,profile:profile}[PAGE];
 if(m){$('#app').innerHTML=m();scrollTo(0,y);nav()}};

/* ============ AKSI ============ */
const ACT={
 menu(){$('#nav').classList.toggle('open');$('#nav').classList.remove('sopen')},
 search(){const n=$('#nav');n.classList.toggle('sopen');n.classList.remove('open');if(n.classList.contains('sopen'))setTimeout(()=>$('#sin').focus(),60)},
 prange(t){const same=F.min==t.dataset.min&&F.max==t.dataset.max;F.min=same?'':t.dataset.min;F.max=same?'':t.dataset.max;F.n=PER;paintShop()},
 lookorder(){const {st,list,total}=lookInfo();openOrderForm({title:st+' look',sub:list.length+' pieces · '+fmt(total),msg:b=>'Hello '+STORE_NAME+', I would like to order the "'+st+'" look:\n'+list.map((p,i)=>(i+1)+'. '+p.name+' ('+p.slot+') - '+fmt(p.price)).join('\n')+'\n\nTotal: '+fmt(total)+' (excluding shipping)\n\nName: '+b.name+'\nAddress: '+b.addr+(b.note?'\nNote: '+b.note:'')+'\n\nPlease confirm size, color and availability.',rec:()=>({id:'WA-'+Date.now().toString().slice(-8),date:Date.now(),status:'Sent to WhatsApp',seller:STORE_NAME,total,items:list.map(p=>({name:p.name,price:p.price,size:'-',color:'-',qty:1}))})})},
 wacart(t){const g=waGroups()[+t.dataset.g];if(g)sendWA(g.num,g.items,g.seller)},
 wish(t){const id=+t.dataset.id,i=S.wish.indexOf(id);i>-1?S.wish.splice(i,1):S.wish.push(id);save('wish');
  toast(i>-1?'Removed from wishlist':'Saved to wishlist');
  const a=PAGE;if(a==='wishlist'||a==='product')repaint();else t.classList.toggle('on');nav()},
 quick(t){const p=prod(+t.dataset.id);addCart(p.id,p.sizes[0],p.colors[0],1)},
 f(t){const k=t.dataset.k,v=t.dataset.v;F[k]=F[k]===v?'':v;F.n=PER;paintShop()},
 freset(){F={...emptyF(),sort:F.sort};const i=$('#shopq');if(i)i.value='';const k=$('#stockOnly');if(k)k.checked=false;paintShop()},
 more(){F.n+=PER;paintGrid()},
 rm(t){const k=t.dataset.k;if(k==='price'){F.min='';F.max=''}else if(k==='stock'){F.stock=false;const c=$('#stockOnly');if(c)c.checked=false}else{F[k]='';if(k==='q'){const i=$('#shopq');if(i)i.value=''}}F.n=PER;paintShop()},
 cf(t){C.style=t.dataset.v;paintCat()},
 ftoggle(){$('#filter').classList.toggle('open')},
 size(t){D.size=t.dataset.v;repaint()},
 color(t){D.color=t.dataset.v;repaint()},
 img(t){D.img=+t.dataset.i;repaint()},
 dqty(t){const p=prod(D.id);D.qty=Math.max(1,Math.min(p.stock,D.qty+ +t.dataset.d));repaint()},
 dadd(){addCart(D.id,D.size,D.color,D.qty)},
 wanow(){const p=prod(D.id);if(S.me&&p.sellerId===S.me)return toast('You cannot order your own product');sendWA(WA_NUMBER,[{id:D.id,size:D.size,color:D.color,qty:D.qty}],p.sellerName)},
 cqty(t){const i=S.cart[+t.dataset.x],p=prod(i.id);i.qty=Math.max(1,Math.min(p.stock,i.qty+ +t.dataset.d));save('cart');repaint()},
 crm(t){S.cart.splice(+t.dataset.x,1);save('cart');repaint()},
 authmode(){A.mode=A.mode==='login'?'register':'login';route()},
 logout(){S.me=null;save('me');toast('You have logged out');go('index.html')},
 ptab(t){P.tab=t.dataset.v;repaint()},
 delp(t){const p=prod(+t.dataset.id);if(p&&confirm(`Delete “${p.name}”?`)){S.products=S.products.filter(x=>x.id!==p.id);S.cart=S.cart.filter(i=>i.id!==p.id);S.wish=S.wish.filter(i=>i!==p.id);['products','cart','wish'].forEach(save);toast('Product deleted');repaint()}},
 ssize(t){const v=t.dataset.v,i=SELL.sizes.indexOf(v);i>-1?SELL.sizes.splice(i,1):SELL.sizes.push(v);t.classList.toggle('on')},
 vplay(t){VM.playing=!VM.playing;const v=vEl();if(v){VM.playing?v.play():v.pause()}t.textContent=VM.playing?'Pause':'Play'},
 vmute(t){VM.muted=!VM.muted;const v=vEl();if(v){v.muted=VM.muted;if(!VM.muted){v.volume=.8;v.play();VM.playing=true;const b=$('[data-act="vplay"]');if(b)b.textContent='Pause'}}t.textContent=VM.muted?'Sound off':'Sound on'},
 avmute(t){const v=$('#avid');if(!v)return;v.muted=!v.muted;if(!v.muted){v.volume=.8;v.play()}t.textContent=v.muted?'Sound on':'Sound off'},
 tscroll(t){const r=$('#trend');if(r)r.scrollBy({left:(+t.dataset.d)*r.clientWidth*.8,behavior:'smooth'})},
 istyle(t){SI.style=t.dataset.v;$$('#inspoTabs .chip').forEach(c=>c.classList.toggle('on',c.dataset.v===SI.style));$('#inspoBody').innerHTML=inspoBody()},
 sstyle(t){const v=t.dataset.v,i=SELL.styles.indexOf(v);i>-1?SELL.styles.splice(i,1):SELL.styles.push(v);t.classList.toggle('on')},
 scolor(t){const v=t.dataset.v,i=SELL.colors.indexOf(v);i>-1?SELL.colors.splice(i,1):SELL.colors.push(v);t.classList.toggle('on')},
 idel(t){SELL.imgs.splice(+t.dataset.i,1);paintPrev()}
};

/* complaint form: custom dropdowns, conditional sections */
const csClose=()=>document.querySelectorAll('.cs.open').forEach(x=>{x.classList.remove('open');x.querySelector('.cs-list').hidden=true});
Object.assign(ACT,{
 csopen(t){const box=t.closest('.cs'),was=box.classList.contains('open');csClose();if(was)return;box.classList.add('open');box.querySelector('.cs-list').hidden=false;const q=box.querySelector('.cs-q');if(q){q.value='';csFilter(q);setTimeout(()=>q.focus({preventScroll:true}),30)}},
 cspick(t){const box=t.closest('.cs'),k=t.dataset.k;box.querySelector('input[type=hidden]').value=t.dataset.v;const v=box.querySelector('.cs-v');v.classList.remove('ph');v.innerHTML=t.innerHTML;box.querySelector('.cs-btn').classList.remove('bad');csClose();
  if(k==='pcat'||k==='scat'){const m=$('#cpMsg');if(m)m.placeholder=/^Other/.test(t.dataset.v)?CP_PH.other:CP_PH[k==='pcat'?'product':'service']}},
 cpagain(){const f=$('#cpForm');f.reset();f.querySelectorAll('.cs-v').forEach(v=>{v.classList.add('ph');v.textContent=v.closest('.cs').dataset.k==='prod'?'Select the product you want to report':'Select a category'});f.querySelectorAll('input[type=hidden]').forEach(i=>i.value='');cpType('product');f.hidden=false;$('#cpOk').hidden=true;f.scrollIntoView({block:'start',behavior:'smooth'})}
});
function csFilter(q){const x=q.value.trim().toLowerCase(),box=q.closest('.cs');let n=0;box.querySelectorAll('.prodopt').forEach(o=>{const m=!x||o.dataset.s.includes(x);o.hidden=!m;if(m)n++});const none=box.querySelector('.cs-none');if(none)none.hidden=n>0}
function cpType(t){const f=$('#cpForm');if(!f)return;f.querySelectorAll('input[name=ctype]').forEach(r=>{r.checked=r.value===t;r.closest('.cpt').classList.toggle('on',r.checked)});$('#cpProd').hidden=t!=='product';$('#cpServ').hidden=t!=='service';const m=$('#cpMsg');if(m)m.placeholder=CP_PH[t];csClose();$('#cpErr').textContent='';f.querySelectorAll('.bad').forEach(x=>x.classList.remove('bad'))}
document.addEventListener('change',e=>{if(e.target.name==='ctype')cpType(e.target.value)});
document.addEventListener('input',e=>{if(e.target.classList&&e.target.classList.contains('cs-q'))csFilter(e.target)});
document.addEventListener('click',e=>{if(!e.target.closest('.cs'))csClose()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')csClose()});
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t||t.tagName==='SELECT')return;const f=ACT[t.dataset.act];if(f){if(t.tagName==='BUTTON'&&t.type!=='button'&&t.form)e.preventDefault();f(t,e)}});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='sortsel'){F.sort=t.value;F.n=PER;paintShop()}
 else if(t.id==='stockOnly'){F.stock=t.checked;F.n=PER;paintShop()}
 else if(t.id==='csort'){C.sort=t.value;paintCat()}
 else if(t.dataset.f){F[t.dataset.f]=t.value;F.n=PER;paintShop()}
 else if(t.id==='sCat'){SELL.sizes=[];paintSizes()}
 else if(t.id==='imgIn'){
  const files=[...t.files].slice(0,4-SELL.imgs.length);
  Promise.all(files.map(resizeImg)).then(r=>{SELL.imgs.push(...r);paintPrev()}).catch(()=>toast('Could not read the image'));t.value='';
 }
});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='shopq'){F.q=t.value;paintShop2()}else if(t.dataset.b){const b=buyer();b[t.dataset.b]=t.value;store.set('buyer',b)}});
function paintShop2(){F.n=PER;paintGrid()}

document.addEventListener('submit',e=>{
 const f=e.target;
 if(f.classList.contains('sform')){e.preventDefault();const q=new FormData(f).get('q').trim();go('shop.html'+(q?'?q='+encodeURIComponent(q):''));f.reset();$('#nav').classList.remove('sopen');return}
 e.preventDefault();
 const fd=Object.fromEntries(new FormData(f));
 if(f.id==='cpForm'){
  const err=$('#cpErr'),v=k=>(fd[k]||'').trim(),type=v('ctype')||'product';
  f.querySelectorAll('.bad').forEach(x=>x.classList.remove('bad'));
  const fail=(m,sel)=>{err.textContent=m;const el=sel&&f.querySelector(sel);if(el){el.classList.add('bad');el.scrollIntoView({block:'center',behavior:'smooth'})}return false};
  err.textContent='';
  const cat=type==='product'?v('pcat'):v('scat');
  if(!v('name'))return fail('Please enter your full name.','[name=name]');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email')))return fail('Please enter a valid email address.','[name=email]');
  if(!v('orderid')&&!(type==='service'&&cat==='Other Service Issue'))return fail('Please enter your Order ID.','[name=orderid]');
  if(type==='product'&&!v('product'))return fail('Please choose the product you want to report.','[data-k=prod] .cs-btn');
  if(!cat)return fail('Please select a complaint category.',type==='product'?'[data-k=pcat] .cs-btn':'[data-k=scat] .cs-btn');
  if(v('message').length<15)return fail('Please describe your complaint (at least 15 characters).','[name=message]');
  const ref='CP-'+Date.now().toString().slice(-8),pr=type==='product'?prod(v('product')):null;
  const msg=`Hello ${STORE_NAME} Customer Service,\n\nCOMPLAINT ${ref}\nType: ${type==='product'?'Product Complaint':'Service Complaint'}\n`+(pr?`Product: ${pr.name} (${pr.slot||pr.cat}, ${pr.cat})\n`:'')+`Category: ${cat}\nOrder ID: ${v('orderid')||'-'}\nFull name: ${v('name')}\nEmail: ${v('email')}\n\nMessage:\n${v('message')}`;
  window.open(waLink(msg,CS_NUMBER),'_blank','noopener');
  $('#cpRef').textContent=ref;f.hidden=true;$('#cpOk').hidden=false;$('#cpOk').scrollIntoView({block:'center',behavior:'smooth'});toast('Complaint submitted. Press Send in WhatsApp.');
 }
 else if(f.id==='authForm'){
  const err=$('#autherr'),email=fd.email.trim().toLowerCase();
  if(A.mode==='register'){
   if(S.users.some(u=>u.email===email))return err.textContent='This email is already registered.';
   const u={id:'u'+Date.now(),name:fd.name.trim(),email,pass:hash(fd.pass),created:Date.now()};
   S.users.push(u);S.me=u.id;save('users');save('me');toast('Account created');
  }else{
   const u=S.users.find(x=>x.email===email&&x.pass===hash(fd.pass));
   if(!u)return err.textContent='Incorrect email or password.';
   S.me=u.id;save('me');toast('Welcome, '+u.name.split(' ')[0]);
  }
  const nx=f.dataset.next;go(/^[a-z-]+\.html(\?[^\s"'<>]*)?$/i.test(nx)?nx:'profile.html');
 }
 else if(f.id==='profForm'){Object.assign(user(),{name:fd.name.trim(),phone:fd.phone,city:fd.city,addr:fd.addr,bio:fd.bio});save('users');nav();toast('Profile saved')}
 else if(f.id==='rvForm'){
  const p=prod(D.id),u=user(),r={user:u.name,uid:u.id,rating:+fd.rating,text:fd.text.trim(),date:Date.now()},i=p.reviews.findIndex(x=>x.uid===u.id);
  i>-1?p.reviews[i]=r:p.reviews.push(r);save('products');toast('Thanks for your review');repaint();
 }
 else if(f.id==='sellForm'){
  const err=$('#sellerr'),u=user();
  if(+fd.price<100000||+fd.price>500000)return err.textContent='Price must be between Rp100.000 and Rp500.000.';
  if(normWA(fd.wa).length<10)return err.textContent='Invalid WhatsApp number.';
  if(!SELL.styles.length)return err.textContent='Select at least one style tag.';
  if(!SELL.sizes.length)return err.textContent='Select at least one size.';
  const cat=fd.cat,o={wa:normWA(fd.wa),name:fd.name.trim(),cat,styles:[...SELL.styles],desc:fd.desc.trim(),price:+fd.price,stock:+fd.stock,sizes:[...SELL.sizes],colors:SELL.colors.length?[...SELL.colors]:['Black'],imgs:[...SELL.imgs],type:TYPE_BY_CAT[cat]};
  const id=+f.dataset.id;
  if(id){const p=prod(id);Object.assign(p,o,{gfx:false});toast('Product updated')}
  else{S.products.unshift({id:nextId(),...o,gfx:false,sold:0,created:Date.now(),bg:BGS[Math.floor(Math.random()*5)],reviews:[],sellerId:u.id,sellerName:u.name,sellerCity:u.city||'Indonesia'});toast('Product published')}
  if(!save('products')){toast('Storage full: try fewer or smaller photos')}
  go('profile.html?tab=produk');
 }
});

$$('[data-brand]').forEach(e=>e.textContent=BRAND);$$('[data-tag]').forEach(e=>e.textContent=BRAND_TAG);
footer();
route();
