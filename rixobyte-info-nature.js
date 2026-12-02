/* Real landscape footage from Pexels. See NATURE-CREDITS.md. */
(() => {
 'use strict';
 if(document.querySelector('.real-wallpaper'))return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const saveData=!!navigator.connection?.saveData;
 const sections=[['home','.hero','forest'],['home','.projects','lake'],['home','.services','hills'],['home','.process','stream'],['home','.agreements','coast'],['home','.maker','forest'],['home','.faq','river'],['home','.contact','lake'],['home','.site-footer','hills'],['info','.info-hero','hills'],['info','.about-grid','lake'],['info','.info-vision','forest'],['info','.info-details','stream'],['info','.privacy-section','river']];
 const P='https://videos.pexels.com/video-files/';
 // [sharp 1440p/1080p, light 720p fallback]
 const footage={
  coast:['38935884/16560608_2560_1440_30fps.mp4','11330076/11330076-hd_1280_720_30fps.mp4'],
  stream:['8702925/8702925-uhd_2560_1440_30fps.mp4','40458254/17287992_1280_720_60fps.mp4'],
  river:['36174118/15340535_2560_1440_30fps.mp4','38758839/16467651_1280_720_25fps.mp4'],
  lake:['29300113/12635716_1920_1080_24fps.mp4','40892375/17481817_1280_720_30fps.mp4'],
  forest:['32720280/13949218_2560_1440_30fps.mp4','11534489/11534489-hd_1280_720_60fps.mp4'],
  hills:['34199051/14495263_2560_1440_30fps.mp4','14386844/14386844-hd_1280_720_30fps.mp4']
 };
 // Sharp files only on big screens with enough memory; phones get the light ones.
 const sharp=Math.max(screen.width,innerWidth)>=1100&&(navigator.deviceMemory||8)>=4&&!/Mobi|Android/i.test(navigator.userAgent);
 let paused=false;
 const records=[];
 for(const [page,selector,scene]of sections){
  if(document.body.dataset.page!==page)continue;
  const section=document.querySelector(selector);if(!section)continue;
  section.classList.add('real-wallpaper');
  if(['.services','.site-footer','.info-hero','.info-vision'].includes(selector))section.classList.add('real-wallpaper-dark');
  const layer=document.createElement('div');layer.className='real-wallpaper-media';layer.setAttribute('aria-hidden','true');
  layer.style.backgroundImage='url("nature-'+scene+'.webp")';
  const video=document.createElement('video');video.muted=true;video.defaultMuted=true;video.loop=true;video.playsInline=true;video.preload='none';video.tabIndex=-1;video.setAttribute('aria-hidden','true');video.setAttribute('disablepictureinpicture','');video.setAttribute('muted','');video.poster='nature-'+scene+'.webp';
  layer.append(video);section.prepend(layer);
  records.push({section,video,srcs:(sharp?footage[scene]:[footage[scene][1]]).map(f=>P+f),tried:0,ratio:0,failed:false});
 }
 // Only the single most visible section plays at a time: several decoding
 // videos at once is the main cause of scroll stutter.
 let activeRecord=null,pending=0;
 function stop(r){r.video.pause();r.video.classList.remove('is-playing');}
 function start(r){
  if(!r.video.getAttribute('src')){
   r.video.addEventListener('playing',()=>r.video.classList.add('is-playing'));
   r.video.addEventListener('error',()=>{
    r.video.classList.remove('is-playing');
    if(r.tried+1<r.srcs.length){r.tried++;r.video.src=r.srcs[r.tried];r.video.play().catch(()=>{});}else r.failed=true;
   });
   r.video.src=r.srcs[0];
  }
  r.video.play().catch(()=>{});
 }
 function update(){
  pending=0;
  const off=paused||reduced.matches||saveData||document.hidden;
  let best=null;
  if(!off)for(const r of records){if(!r.failed&&r.ratio>0.05&&(!best||r.ratio>best.ratio))best=r;}
  if(best===activeRecord&&best&&!best.video.paused)return;
  for(const r of records)if(r!==best)stop(r);
  activeRecord=best;
  if(best)start(best);
 }
 const schedule=()=>{if(!pending)pending=requestAnimationFrame(update);};
 if('IntersectionObserver'in window){
  const obs=new IntersectionObserver(entries=>{for(const entry of entries){const r=records.find(r=>r.section===entry.target);if(r)r.ratio=entry.intersectionRatio;}schedule();},{threshold:[0,0.05,0.15,0.3,0.5,0.75,1]});
  records.forEach(r=>obs.observe(r.section));
 }
 // Older browsers keep the real photographic poster instead of loading every video.
 if(records.length&&!reduced.matches&&!saveData){
  const toggle=document.createElement('button');toggle.type='button';toggle.className='wallpaper-toggle';toggle.setAttribute('aria-pressed','false');
  const label=()=>{const en=document.documentElement.lang.startsWith('en');toggle.textContent=paused?(en?'Play background':'Achtergrond afspelen'):(en?'Pause background':'Achtergrond pauzeren');};
  toggle.addEventListener('click',()=>{paused=!paused;toggle.setAttribute('aria-pressed',String(paused));label();schedule();});
  label();document.body.append(toggle);
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 }
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener?.('change',schedule);
})();
