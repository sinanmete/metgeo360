'use strict';
const $=id=>document.getElementById(id);
const drawings={
  compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16.7 7.3-3.1 6.3-6.3 3.1 3.1-6.3z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  map:'<path d="M2.5 6 9 3l6 3 6.5-3v15L15 21l-6-3-6.5 3ZM9 3v15M15 6v15"/>',
  heart:'<path d="M20.5 5.1a5.5 5.5 0 0 0-7.8 0l-.7.8-.7-.8a5.5 5.5 0 0 0-7.8 7.8l8.5 8 8.5-8a5.5 5.5 0 0 0 0-7.8Z"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  search:'<circle cx="10.8" cy="10.8" r="7.8"/><path d="m17 17 4.5 4.5"/>',
  arrowUpRight:'<path d="M5 19 19 5M6 5h13v13"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><circle cx="5" cy="12" r="3"/><path d="m7.7 10.5 7.6-4.1M7.7 13.5l7.6 4.1"/>',
  play:'<path d="M5 4.5a1.5 1.5 0 0 1 2.28-1.3l13.1 7.5a1.5 1.5 0 0 1 0 2.6l-13.1 7.5A1.5 1.5 0 0 1 5 19.5Z" fill="currentColor"/>',
  expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  shrink:'<path d="M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"/>',
  plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
  rotate:'<path d="M19 8A8 8 0 0 0 5 6m14-3v5h-5M5 16a8 8 0 0 0 14 2M5 21v-5h5"/><path fill="currentColor" d="M10 9v6l5-3z"/>',
  left:'<path d="m14.5 5-7 7 7 7"/>',right:'<path d="m9.5 5 7 7-7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',
  x:'<path d="M5 5l14 14M19 5 5 19"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7zm10 10-10 5-10-5m20 5-10 5-10-5"/>',
  locate:'<circle cx="12" cy="12" r="7"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/><circle cx="12" cy="12" r="1"/>',
  coffee:'<path d="M3 8h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zm14 1h2a3 3 0 0 1 0 6h-2M6 2v2m4-2v2m4-2v2M2 22h17"/>',
  home:'<path d="M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9"/>',
  shop:'<path d="m2 9 2-6h16l2 6a3.33 3.33 0 0 1-6.66 0 3.34 3.34 0 0 1-6.68 0A3.33 3.33 0 0 1 2 9ZM4 13v8h16v-8M10 21v-6h4v6"/>',
  office:'<path d="M4 21V3h11v18M15 9h5v12M2 21h20M8 7h3M8 11h3M8 15h3"/>',
  school:'<path d="M2 9l10-5 10 5-10 5ZM6 12v5q6 5 12 0v-5m4-3v8"/>',
  food:'<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18m12 0V3q-5 3-5 10h5"/>',
  route:'<path d="m11 2-9 9q-1 1 0 2l9 9q1 1 2 0l9-9q1-1 0-2l-9-9q-1-1-2 0ZM8 15v-4h8m-3-3 3 3-3 3"/>',
  phone:'<path d="M6 3H4q-2 0-1 5 3 10 13 13 5 1 5-1v-3l-5-3-3 2-5-5 2-3-2-5Z"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16q-1 0-1-2V5q0-2 2-2h9q2 0 2 1"/>'
};
function icon(key){return '<svg class="ui" viewBox="0 0 24 24" aria-hidden="true">'+drawings[key]+'</svg>'}
document.querySelectorAll('[data-ico]').forEach(el=>el.outerHTML=icon(el.dataset.ico));
const cats={egitim:'Eğitim',saglik:'Sağlık',isletme:'İşletme',emlak:'Emlak',kultur:'Kültür',otel:'Otel',magaza:'Mağaza',kurumsal:'Kurumsal',diger:'Diğer'};
const label=t=>cats[t.kategori]||t.kategori;
const norm=s=>String(s).toLocaleLowerCase('tr').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i').trim();
const direction=t=>'https://www.google.com/maps/dir/?api=1&destination='+t.lat+','+t.lng;
const make=(tag,cls='',str='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=str;return el};
const button=(cls,title,ico,call)=>{const b=make('button',cls);b.title=title;b.setAttribute('aria-label',title);b.innerHTML=icon(ico);b.onclick=call;return b};

const local=location.protocol==='file:';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const preview=previewController();
let tours=[],selected,page,filter='',records=[],favoriteIds=new Set(),mapView,toastTimer,backTo='';
try{favoriteIds=new Set(JSON.parse(localStorage.getItem('metgeo:favoriler')||'[]'))}catch{}
function notify(str){
  const el=$('toast');el.textContent=str;el.hidden=false;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,2500);
}
function webAddress(value){
  try{const u=new URL(value);if(u.protocol==='https:'&&!u.username&&!u.password)return u.href}catch{}
  return '';
}
function asset(value){
  if(typeof value!=='string')return '';
  if(/^assets\/[a-z0-9/_-]+(?:\.(?:jpg|png|webp|jpeg|avif))?$/i.test(value))return value;
  return webAddress(value);
}
function parse(data){
  if(!Array.isArray(data))throw Error();
  const used=new Set();
  return data.flatMap(row=>{
    if(!row?.isim||!webAddress(row.url)||!String(row.lat??'').trim()||!String(row.lng??'').trim())return [];
    const lat=Number(row.lat),lng=Number(row.lng);
    if(!(Math.abs(lat)<=90&&Math.abs(lng)<=180))return [];
    const id=String(row.id||new URL(row.url).pathname.split('/').filter(Boolean)[0]||norm(row.isim));
    if(!/^[a-z0-9_-]+$/i.test(id)||used.has(id))return [];
    used.add(id);
    const p=row.panorama,kategori=String(row.kategori||'diger');
    const t={id,isim:String(row.isim),kisa:String(row.kisa||row.isim),kategori,tip:String(row.tip||cats[kategori]||kategori),sehir:String(row.sehir||'Konya'),aciklama:String(row.aciklama||''),url:webAddress(row.url),resim:asset(row.resim),kart:asset(row.kart),lat,lng};
    if(p&&asset(p.klasor)&&[p.aci,p.egim,p.yon].every(Number.isFinite))t.panorama=p;
    t.index=norm([t.isim,t.kisa,t.tip,t.kategori,label(t),t.sehir].join(' '));
    return [t];
  });
}
function cardPhoto(t){
  const img=new Image();img.alt='';img.className='photo';img.draggable=false;
  const options=[t.kart,t.resim,'assets/simge.svg'].filter(Boolean);
  img.onerror=()=>{if(options.length)img.src=options.shift()};img.src=options.shift();return img;
}
function counts(){
  const n=tours.filter(t=>favoriteIds.has(t.id)).length;
  $('favNum').hidden=!n;$('favNum').textContent=n;
  document.querySelectorAll('[data-fav]').forEach(b=>{
    const saved=favoriteIds.has(b.dataset.fav);
    b.classList.toggle('faved',saved);b.setAttribute('aria-pressed',saved);
    b.title=saved?'Favorilerden kaldır':'Favorilere ekle';b.setAttribute('aria-label',b.title);
  });
}
function toggleFav(t){
  const remove=favoriteIds.has(t.id);
  if(remove)favoriteIds.delete(t.id);else favoriteIds.add(t.id);
  try{localStorage.setItem('metgeo:favoriler',JSON.stringify([...favoriteIds]));notify(remove?'Favorilerden kaldırıldı':'Favorilere eklendi')}
  catch{notify('Favoriler yalnızca bu oturumda tutulacak.')}
  if(page==='favoriler')renderList();
  else counts();
}
function startTour(t){
  preview.stop();$('playerTitle').textContent=t.isim;$('external').href=t.url;$('route').href=direction(t);
  const frame=make('iframe');frame.title=t.isim+' sanal turu';frame.allow='fullscreen; gyroscope; accelerometer; xr-spatial-tracking';frame.allowFullscreen=true;
  const wait=make('p','loading','Tur yükleniyor…');
  frame.onload=()=>wait.remove();frame.src=t.url;
  $('frame').replaceChildren(wait,frame);$('player').showModal();
  if(window.gtag)window.gtag('event','tur_baslat',{tur:t.id});
}
$('player').onclose=()=>$('frame').replaceChildren();
function selectTour(t){
  selected=t;
  const title=$('heading');title.replaceChildren();
  if(t.isim.length>18&&t.isim.includes(' & ')){const pos=t.isim.indexOf(' & '),begin=t.isim.slice(0,pos),end=t.isim.slice(pos+3);const space=begin.lastIndexOf(' ');if(space>0)title.append(begin.slice(0,space),make('br'),begin.slice(space+1)+' & '+end);else title.textContent=t.isim;}
  else title.textContent=t.isim;
  title.classList.toggle('long',t.isim.length>24);
  const sym={Kafe:'coffee',Mağaza:'shop',Restoran:'food',Kurumsal:'office',Eğitim:'school',Emlak:'home'}[t.tip]||'compass';
  $('kind').innerHTML=icon(sym);$('kind').append(t.tip);
  $('place').textContent=t.sehir+', Türkiye';
  $('favorite').dataset.fav=t.id;counts();
  const idx=tours.indexOf(t),tiles=[...$('strip').children];
  $('num').textContent=String(idx+1).padStart(2,'0');$('total').textContent=String(tours.length).padStart(2,'0');
  $('meter').style.width=((idx+1)*100/tours.length)+'%';
  tiles.forEach(b=>b.removeAttribute('aria-current'));tiles[idx].setAttribute('aria-current','true');
  if(!$('home').classList.contains('short'))scrollToCard(tiles[idx]);
  preview.show(t);
}
function scrollToCard(b){b?.scrollIntoView({inline:'center',block:'nearest',behavior:reduce.matches?'instant':'smooth'})}
function buildStrip(){
  for(const t of tours){
    const btn=make('button','thumb');btn.title=t.isim;btn.setAttribute('aria-label',t.isim);
    btn.append(cardPhoto(t),make('b','',t.kisa));btn.onclick=()=>change(t);$('strip').append(btn);
  }
}
function change(t){
  const next='#tur/'+t.id;
  if(location.hash!==next)history.replaceState(null,'',next);
  selectTour(t);document.title=t.isim+' | MetGeo360°';
}
function step(n){if(tours.length)change(tours[(tours.indexOf(selected)+n+tours.length)%tours.length])}
$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);
$('railToggle').onclick=()=>{
  const hide=$('home').classList.toggle('short');
  $('railToggle').setAttribute('aria-expanded',!hide);
  if(!hide)scrollToCard($('strip').querySelector('[aria-current]'));
};
$('where').onclick=()=>{if(selected)location.hash='harita/'+selected.id};
$('start').onclick=()=>{if(selected)startTour(selected)};
$('favorite').onclick=()=>{if(selected)toggleFav(selected)};
$('share').onclick=()=>{
  if(!selected)return;
  preview.stop();
  const link=local?selected.url:location.origin+location.pathname+'#tur/'+selected.id;
  $('shareName').textContent=selected.isim;$('url').value=link;
  $('shareBox').showModal();$('url').select();
};
$('copy').onclick=async()=>{
  const input=$('url');input.select();
  try{await navigator.clipboard.writeText(input.value)}
  catch{if(!document.execCommand('copy')){$('shareName').textContent='Bağlantıyı seçip kopyalayın.';return}}
  $('shareBox').close();notify('Bağlantı kopyalandı');
};
$('contactBtn').onclick=()=>{menu(false);preview.stop();$('contact').showModal()};
document.querySelectorAll('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target===d && d.id!=='player'){
    const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
  }});
});
function menu(on){
  $('top').classList.toggle('open',on);$('menuBtn').setAttribute('aria-expanded',on);$('menuBtn').innerHTML=icon(on?'x':'menu');
}
$('menuBtn').onclick=()=>menu(!$('top').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes($('menuBtn'))&&$('top').classList.contains('open'))menu(false)});
$('openSearch').onclick=()=>{
  if(page==='kesfet'||page==='favoriler'){location.hash='turlar';backTo='search'}
  else $('query').focus();
};
function card(t){
  const map=page==='harita',item=make('article','card'),body=make('div','cardBody');
  const hero=make('button','cardImage');hero.setAttribute('aria-label',t.isim+(map?' haritada göster':' önizle'));
  hero.onclick=()=>{if(map)mapView.select(t);else location.hash='tur/'+t.id};
  hero.append(cardPhoto(t));
  const fav=button('glass round save','Favorilere ekle','heart',()=>toggleFav(t));fav.dataset.fav=t.id;
  const name=make('button','name',t.isim);name.onclick=hero.onclick;
  body.append(make('div','small',t.tip+' · '+t.sehir),name);
  if(!map){
    if(t.panorama)hero.append(make('span','mini','360°'));
    const buttons=make('div','cardButtons'),start=button('go','Turu başlat','play',()=>startTour(t));start.append('Turu başlat');
    const locate=button('action','Haritada göster','map',()=>location.hash='harita/'+t.id);
    buttons.append(start,locate);body.append(make('p','summary',t.aciklama),buttons);
  }
  item.append(hero,body,fav);item.dataset.id=t.id;return item;
}
function filters(){
  const all=[...new Set(tours.filter(t=>page!=='favoriler'||favoriteIds.has(t.id)).map(t=>t.kategori))];
  if(!all.includes(filter))filter='';
  $('filters').replaceChildren();
  for(const k of ['',...all]){
    const b=make('button','chip',k?cats[k]||k:'Tümü');
    b.setAttribute('aria-pressed',k===filter);
    b.onclick=()=>{filter=k;renderList();b.scrollIntoView({block:'nearest',inline:'nearest'})};
    b.dataset.cat=k;$('filters').append(b);
  }
  $('filters').hidden=all.length<2;
}
function renderList(){
  const words=norm($('query').value).split(/\s+/);
  if(page==='favoriler')filters();
  records=tours.filter(t=>(page!=='favoriler'||favoriteIds.has(t.id))&&(!filter||filter===t.kategori)&&words.every(word=>t.index.includes(word)));
  for(const b of $('filters').children)b.setAttribute('aria-pressed',b.dataset.cat===filter);
  $('count').textContent=records.length+' tur';
  $('list').replaceChildren(...records.map(card));$('list').scrollTop=0;
  if(!records.length){
    const empty=make('div','empty');
    const noFav=page==='favoriler'&&!tours.some(t=>favoriteIds.has(t.id));
    empty.innerHTML=icon(noFav?'heart':'search');
    empty.append(make('h2','',noFav?'Henüz favoriniz yok':'Tur bulunamadı'),make('p','',noFav?'Tekrar gezmek istediğiniz turları kalp simgesine dokunarak kaydedin.':'Farklı bir mekân veya kategori deneyin.'));
    const reset=make('button','primary',noFav?'Tüm turları gör':'Filtreleri temizle');
    reset.onclick=()=>{if(noFav)location.hash='turlar';else{filter='';$('query').value='';renderList()}};
    empty.append(reset);$('list').append(empty);
  }
  counts();
  if(page==='harita')mapView.update(records);
}
$('query').oninput=renderList;
function navigate(){
  if(!tours.length)return;
  const [dest,slug]=location.hash.slice(1).split('/');
  const t=tours.find(x=>x.id===slug);
  const old=page;page=['turlar','harita','favoriler'].includes(dest)?dest:'kesfet';
  const home=page==='kesfet',map=page==='harita';
  menu(false);document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  document.querySelectorAll('#nav a').forEach(a=>{if(a.dataset.page===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.body.classList.toggle('home',home);$('home').hidden=!home;$('directory').hidden=home;
  $('directory').classList.toggle('withMap',map);$('mapArea').hidden=!map;$('layerPanel').hidden=true;
  if(home){
    const item=t||selected||tours[0];
    if(dest==='tur'&&!t)notify('Bu tur bulunamadı. Diğer turları keşfedebilirsiniz.');
    document.title=dest==='tur'?item.isim+' | MetGeo360°':'MetGeo360° | Konya Sanal Turları';
    selectTour(item);
  }else{
    preview.stop();preview.exit();
    const name={harita:'Harita',turlar:'Tüm turlar',favoriler:'Favoriler'}[page];
    document.title=name+' | MetGeo360°';$('dirTitle').textContent=name;
    if((old!=='harita'&&old!=='turlar')||page==='favoriler'||t){filter='';$('query').value=''}
    $('panel').scrollTop=0;filters();
    if(map&&!mapView)mapView=initMap();
    renderList();
    if(map&&t)mapView.select(t);
    if(backTo==='search'){$('query').focus();backTo=''}
  }
}
window.addEventListener('hashchange',navigate);
window.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')||e.target.matches('input')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Escape'){
    if(document.body.classList.contains('focused'))preview.exit();
    else if($('top').classList.contains('open'))menu(false);
    else if(!$('layerPanel').hidden)$('layers').click();
    else if(page==='harita'&&!$('mapDetail').hidden)mapView.clear();
    else if(page!=='kesfet')location.hash='kesfet';
  }
  if(e.key==='/'&&page){e.preventDefault();$('openSearch').click()}
  if(page==='kesfet'&&e.target!==$('scene')&&!document.body.classList.contains('focused')){
    if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);
  }
});
async function boot(){
  try{
    let data=window.ornekTurlar;
    if(!local){
      const r=await fetch('tours.json',{cache:'no-cache',signal:AbortSignal.timeout(8000)});
      if(!r.ok)throw Error();data=await r.json();
    }
    tours=parse(data);
    if(!tours.length)throw Error();
    if(tours.length!==data.length){$('warning').hidden=false;$('warning').textContent='Bazı kayıtlar eksik veya yineleniyor.'}
  }catch{
    tours=parse(window.ornekTurlar);$('warning').hidden=false;
    $('warning').textContent='Güncel liste alınamadı. Yedek tur listesi gösteriliyor.';notify($('warning').textContent);
  }
  buildStrip();navigate();$('boot').remove();
  if(['metgeo360.com','www.metgeo360.com'].includes(location.hostname)){
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    gtag('js',new Date());gtag('config','G-2BCTTB5Z22');
    const s=make('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-2BCTTB5Z22';document.head.append(s);
  }
}
boot();
