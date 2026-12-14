// Pano2VR ve 3DVista küp yüzlerini CSS 3B ile gösterir. Yerel dosya olarak da çalışır.
function previewController() {
  const find = id => document.getElementById(id);
  const scene=find('scene'), host=find('cubeRoot'), tools=find('tools'), hint=find('hint');
  const spin=find('spin'), focus=find('focus'), plus=find('plus'), minus=find('minus');
  const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
  let yaw=0,pitch=0,scale=1,fov=94,version=0,cube,raf,last,dist=0;
  const fingers=new Map();
  const transforms=['rotateY(0deg)','rotateY(-90deg)','rotateY(180deg)','rotateY(90deg)','rotateX(-90deg)','rotateX(90deg)'];
  function draw(){
    if(!cube || !host.clientWidth) return;
    const w=host.clientWidth,h=host.clientHeight;
    dist=Math.max(w,1.08*h)*scale/2/Math.tan(fov*Math.PI/360);
    host.style.perspective=dist+'px';
    cube.style.transform='translateZ('+dist+'px) rotateX('+pitch+'deg) rotateY('+yaw+'deg)';
    plus.disabled=scale>=2.3; minus.disabled=scale<=.81;
  }
  function stop(){
    cancelAnimationFrame(raf);raf=0;last=null;spin.setAttribute('aria-pressed','false');
  }
  function move(){
    hint.hidden=true;stop();
  }
  function tick(now){
    if(last) yaw+=Math.min(now-last,60)*.0045;
    last=now; draw(); raf=requestAnimationFrame(tick);
  }
  function zoom(factor){move();scale=clamp(scale*factor,.81,2.3);draw()}
  function pointGap(){const [a,b]=fingers.values();return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
  scene.addEventListener('pointerdown',e=>{
    if(!cube||e.button!==0)return;
    move();scene.setPointerCapture(e.pointerId);fingers.set(e.pointerId,e);scene.classList.add('grabbing');
  });
  scene.addEventListener('pointermove',e=>{
    const prev=fingers.get(e.pointerId);
    if(!prev||!cube)return;
    if(fingers.size===2){
      const gap=pointGap();fingers.set(e.pointerId,e);zoom(pointGap()/gap);return;
    }
    fingers.set(e.pointerId,e);
    yaw-=(e.x-prev.x)*56/dist;pitch=clamp(pitch+(e.y-prev.y)*56/dist,-89,89);draw();
  });
  scene.addEventListener('lostpointercapture',e=>{fingers.delete(e.pointerId);if(!fingers.size)scene.classList.remove('grabbing')});
  scene.addEventListener('wheel',e=>{
    if(!cube||e.ctrlKey||e.metaKey)return;
    e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-130,130)*.0015));
  },{passive:false});
  scene.onkeydown=e=>{
    if(!cube)return;
    const keys={ArrowLeft:[-7,0],ArrowRight:[7,0],ArrowUp:[0,7],ArrowDown:[0,-7]};
    if(e.key==='+'||e.key==='-')return zoom(e.key==='+'?1.15:1/1.15);
    if(!keys[e.key])return;
    e.preventDefault();move();yaw+=keys[e.key][0];pitch=clamp(pitch+keys[e.key][1],-89,89);draw();
  };
  plus.onclick=()=>zoom(1.16); minus.onclick=()=>zoom(1/1.16);
  spin.onclick=()=>{if(raf)return stop();hint.hidden=true;spin.setAttribute('aria-pressed','true');raf=requestAnimationFrame(tick)};
  function focusUI(on){
    document.body.classList.toggle('focused',on);
    focus.title=on?'Tam ekrandan çık':'Tam ekran'; focus.setAttribute('aria-label',focus.title);
    focus.innerHTML=icon(on?'shrink':'expand');draw();
  }
  async function exit(){
    focusUI(false);
    if(document.fullscreenElement===find('home'))try{await document.exitFullscreen()}catch{}
  }
  focus.onclick=async()=>{
    if(document.body.classList.contains('focused'))return exit();
    hint.hidden=true;focusUI(true);
    try{await find('home').requestFullscreen()}catch{/* Mobil tarayıcıda sayfa içi odak görünümü. */}
  };
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)focusUI(false)});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('resize',draw);
  async function show(t){
    const key=++version;
    move();scale=1;cube=null;fingers.clear();
    scene.classList.remove('available','grabbing');host.replaceChildren();tools.hidden=true;
    const cover=scene.querySelector('.backdrop');
    cover.style.backgroundImage='none';
    const poster=cardPhoto(t);
    poster.onload=()=>{if(key===version)cover.style.backgroundImage='url('+JSON.stringify(poster.src)+')'};
    const p=t.panorama;
    if(!p)return;
    yaw=p.yon;pitch=p.egim;fov=clamp(p.aci,75,108);
    const node=document.createElement('div');node.className='cube';
    try{
      const parts=transforms.map((turn,i)=>{
        const img=new Image();img.alt='';img.draggable=false;
        img.style.transform=turn+' translateZ(-512px) scale(1.0019)';
        img.src=p.klasor+'/'+i+'.webp';node.append(img);return img.decode();
      });
      await Promise.all(parts);
      if(key!==version)return;
      cube=node;host.append(cube);scene.classList.add('available');draw();tools.hidden=hint.hidden=false;
    }catch{ /* Eksik yüz varsa kapak görseli kalır. */ }
  }
  return {show,stop,exit,draw};
}

