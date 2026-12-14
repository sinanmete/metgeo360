// Harita ilk kullanımda yüklenir. Katalog ve önizlemeler bağımsız çalışır.
function initMap(){
  const token='pk.eyJ1IjoibWFwZ2VvMzYwIiwiYSI6ImNtbDVzcWw0azA0aWIza3NjMTZoZ21rOWwifQ.agrbCVkuqhdshT8Yy6HuSw';
  const cdn='https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl';
  const notice=$('mapNotice'),detail=$('mapDetail');
  let map,markers=[],items=[],chosen=null,loaded=false,layer='satellite-streets-v12';
  const duration=()=>reduce.matches?0:620;
  const coords=t=>[t.lng,t.lat];
  function message(str){notice.hidden=!str;notice.textContent=str}
  function unavailable(){
    message('Harita yüklenemedi. Listeden bir mekân seçip turu veya yol tarifini açabilirsiniz.');
    $('mapTools').hidden=true;
  }
  function hideLayers(){$('layerPanel').hidden=true;$('layers').setAttribute('aria-expanded','false')}
  function clear(){
    chosen=null;detail.hidden=true;
    document.querySelectorAll('#list .active,#map .active').forEach(el=>el.classList.remove('active'));
    hideLayers();
  }
  function select(t){
    clear();chosen=t;
    const item=[...$('list').children].find(el=>el.dataset.id===t.id);
    if(item){item.classList.add('active');item.scrollIntoView({block:'nearest',inline:'nearest'})}
    const close=button('close glass round','Kapat','x',clear);
    const row=make('div','cardButtons'),start=button('primary','Turu başlat','play',()=>startTour(t));
    start.append('Turu başlat');
    const route=make('a');route.innerHTML=icon('route');route.append('Yol tarifi');
    route.href=direction(t);route.target='_blank';route.rel='noopener';
    const open=make('a');open.href='#tur/'+t.id;open.title='Önizle';open.setAttribute('aria-label','Önizle');open.innerHTML=icon('compass');
    row.append(start,route,open);
    detail.replaceChildren(close,make('div','small',t.tip+' · '+t.sehir),make('h2','',t.isim),make('p','summary',t.aciklama),row);
    detail.hidden=false;
    if(map){
      map.stop();map.resize();
      map.easeTo({center:coords(t),zoom:16.2,pitch:$('buildings').checked?48:0,offset:[0,-Math.min(105,$('map').clientHeight*.19)],duration:duration()});
    }
  }
  function fit(list,animated=false){
    if(!map||!list.length)return;
    const b=new mapboxgl.LngLatBounds();list.forEach(t=>b.extend(coords(t)));
    const m=Math.min(78,Math.max(36,.17*Math.min($('map').clientWidth,$('map').clientHeight)));
    map.fitBounds(b,{maxZoom:list.length===1?15:17,padding:m,pitch:0,duration:animated?duration():0});
  }
  function drawMarkers(){
    if(!map||!$('map').clientWidth)return;
    markers.forEach(marker=>marker.remove());markers=[];
    const groups=[];
    for(const t of items){
      const p=map.project(coords(t));
      const found=groups.find(g=>Math.hypot(g.p.x-p.x,g.p.y-p.y)<51&&map.getZoom()<16);
      if(found)found.members.push(t);else groups.push({p,members:[t]});
    }
    for(const {members} of groups){
      const n=members.length,t=members[0],el=make('button',n>1?'group':'');
      el.title=n>1?n+' turu yakınlaştır':t.isim;
      el.setAttribute('aria-label',el.title);
      if(n>1)el.textContent=n;else el.append(cardPhoto(t));
      if(chosen&&members.includes(chosen))el.classList.add('active');
      el.onclick=e=>{e.stopPropagation();if(n>1){clear();fit(members,true)}else select(t)};
      const c=members.reduce((pair,a)=>[pair[0]+a.lng/n,pair[1]+a.lat/n],[0,0]);
      markers.push(new mapboxgl.Marker({element:el}).setLngLat(c).addTo(map));
    }
  }
  function update(data){
    clear();items=data;
    if(map){map.stop();map.resize();fit(items);drawMarkers()}
  }
  const style=()=>'mapbox://styles/mapbox/'+layer;
  function buildings(){
    if(!loaded||!map.getSource('composite'))return;
    const show=$('buildings').checked;
    if(!map.getLayer('binalar')&&show){
      const firstText=map.getStyle().layers.find(x=>x.type==='symbol'&&x.layout?.['text-field']);
      map.addLayer({id:'binalar',source:'composite','source-layer':'building',type:'fill-extrusion',minzoom:14,
        filter:['==','extrude','true'],paint:{'fill-extrusion-color':layer==='dark-v11'?'#6f7173':'#ded7c8','fill-extrusion-height':['get','height'],'fill-extrusion-base':['get','min_height'],'fill-extrusion-opacity':.7}},firstText?.id);
    }
    if(map.getLayer('binalar'))map.setLayoutProperty('binalar','visibility',show?'visible':'none');
  }
  function launch(){
    try{
      if(!window.mapboxgl||!mapboxgl.supported())return unavailable();
      mapboxgl.accessToken=token;
      map=new mapboxgl.Map({container:'map',style:style(),center:[32.4931,37.8746],zoom:11,antialias:true,attributionControl:false});
      map.addControl(new mapboxgl.AttributionControl({compact:true}));
      map.addControl(new mapboxgl.NavigationControl(),'bottom-right');
      map.on('style.load',()=>{
        loaded=true;message('');$('mapTools').hidden=false;buildings();drawMarkers();
      });
      map.on('error',e=>{if(!loaded&&(e.error?.status===401||e.error?.status===403||!e.sourceId))unavailable()});
      map.on('moveend',drawMarkers);
      map.on('click',clear);
      if(chosen)select(chosen);else fit(items);
      drawMarkers();
    }catch{unavailable()}
  }
  $('fit').onclick=()=>{clear();fit(items,true)};
  $('layers').onclick=()=>{
    $('layerPanel').hidden=!$('layerPanel').hidden;
    $('layers').setAttribute('aria-expanded',!$('layerPanel').hidden);
  };
  $('layerPanel').onchange=e=>{
    if(!map)return;
    if(e.target.name==='layer'){layer=e.target.value;loaded=false;map.setStyle(style(),{diff:false});hideLayers()}
    else{buildings();if(chosen)map.easeTo({pitch:$('buildings').checked?48:0,duration:duration()});else if($('buildings').checked)notify('3B binalar için bir tur seçin veya haritayı yakınlaştırın.')}
  };
  const css=make('link');css.rel='stylesheet';css.href=cdn+'.css';document.head.append(css);
  const js=make('script');js.src=cdn+'.js';js.onload=launch;js.onerror=unavailable;document.head.append(js);
  message('Harita yükleniyor…');setTimeout(()=>{if(!loaded)unavailable()},15000);
  return {select,update,clear};
}


