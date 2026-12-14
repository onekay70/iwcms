// One pressure pulse drives the room and the wind sound. The CSS travel
// times are measured from the sill. Nothing here polls a frame or layout.
(() => {
 const room=document.getElementById('room-art');
 const opening=document.getElementById('window-opening');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const body=document.body;
 const range=(lo,hi)=>lo+(hi-lo)*Math.random();
 const running=()=>!document.hidden && !reduced.matches && body.dataset.valleyMotion==='moving';
 const profiles={
  clear:{force:1, delay:1, gap:9600},
  rain:{force:1.55, delay:.82, gap:3500},
  storm:{force:2.36, delay:.64, gap:1150}
 };
 const weather=()=>profiles[body.dataset.valleyWeather]||profiles.clear;
 let gustTimer, cloudTimer, direction=-1, pressure=.8, aperture=1;
 let lastOpening=-1;
 function strength() {
  const open=Math.max(0,Math.min(1,Number(opening.value)/100));
  const {force,delay}=weather();
  // A closed curtain catches the draft but shelters the far side of the desk.
  const push=direction*pressure*force*open;
  const inside=push*(.18+.82*aperture);
  const set=(key,value,unit='')=>room.style.setProperty('--'+key,value.toFixed(3)+unit);
  set('wind-speed',6.1-1.8*open-.68*(force-1),'s');
  set('leaf-rustle',open*force*(.12+.45*aperture),'deg');
  set('breeze-plant',inside*1.78,'deg');
  set('breeze-curtain-left',push*1.66,'deg');
  set('breeze-curtain-right',push*1.19,'deg');
  set('plume-lean',-inside*6.9,'deg');
  set('dust-carry',inside*47,'px');
  set('dust-lift',-Math.abs(inside)*9,'px');
  set('lift-hem',Math.abs(push));
  set('draft-time',delay);
  room.classList.toggle('window-ajar',open>0);
  lastOpening=open;
 }
 function schedule(first=false) {
  clearTimeout(gustTimer);
  room.classList.remove('room-breeze');
  if (!running()) return;
  const gap=first?range(480,1050):weather().gap*range(.66,1.43);
  gustTimer=setTimeout(()=>{
   if (!running()) return;
   direction=Math.random()<.79?-1:1;
   pressure=range(.68,1);
   strength();
   if (lastOpening>0 && body.dataset.motionLoad!=='high') room.classList.add('room-breeze');
   globalThis.roomAudio?.gust(pressure);
   gustTimer=setTimeout(()=>schedule(),5100);
  },gap);
 }
 function canShade() {
  return running() && !body.classList.contains('night') && body.dataset.valleyWeather==='clear';
 }
 // Move the shadow from the glass to the floor with a short delay.
 // Dimming is confined to daylight, so lamps and screen reflections survive.
 function scheduleCloud(first=false) {
  clearTimeout(cloudTimer);
  cloudTimer=null;
  body.classList.remove('passing-cloud');
  if (!canShade()) return;
  cloudTimer=setTimeout(()=>{
   if (!canShade()) return;
   if(body.dataset.motionLoad==='high') {scheduleCloud();return;}
   body.classList.add('passing-cloud');
   cloudTimer=setTimeout(()=>scheduleCloud(),range(5300,8700));
  },first?range(6500,9850):range(19000,37000));
 }
 opening.addEventListener('input',()=>{
  const wasClosed=lastOpening<=0;
  strength();
  if(wasClosed && lastOpening>0) schedule(true);
 });
 document.addEventListener('curtainchange',({detail})=>{
  // Avoid continuously invalidating the whole SVG during a drag.
  const next=Math.round(detail*16)/16;
  if(next!==aperture) {aperture=next;strength();}
 });
 document.addEventListener('valleychange',()=>{strength();schedule(true);scheduleCloud(true);});
 document.addEventListener('roomtimechange',()=>{
  if (!canShade() || cloudTimer===null) scheduleCloud(true);
 });
 strength();
 schedule(true);
 scheduleCloud(true);
})();
