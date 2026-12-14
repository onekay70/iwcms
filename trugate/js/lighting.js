(() => {
 // Scope each moving reflection to its frame, away from the rest of the SVG.
 const glass = document.querySelectorAll('.glass-light');
 const glare = document.getElementById('glare');
 let lastOffset;
 function reflect(value) {
  const next=Math.round(value*4)/4;
  if(next===lastOffset)return;
  lastOffset=next;
  glare.style.setProperty('--reflection-x',(-next*1.25)+'%');
  for(const el of glass)el.style.setProperty('--glass-offset',next+'px');
 }
 const floor = document.getElementById('sun-on-floor');
 const desktop = document.getElementById('sun-on-desk');
 const opening = document.getElementById('window-opening');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const limit = value => Math.max(0, Math.min(1, value));

 // Art-directed samples in Malaysia time. Interpolate across each boundary
 // so a new phase does not cause a step in the projected light or the sky.
 // Hour, RGB, night mix, exposure, hard sunlight, sky wash, shaft, shadow reach.
 const stops=[
  [ 5, 144,186,255,1,   .32,.13,.04,.035,.54],
  [ 6, 158,186,255,.71, .49,.19,.32,.06, .88],
  [ 7, 255,193,143,.18, .72,.65,.46,.14,1],
  [ 8.5,255,219,173,.03,.81,.77,.29,.15,.78],
  [10, 255,239,203,0,   .85,.82,.1, .12,.48],
  [13, 255,248,226,0,   .92,.91,.02,.09,.16],
  [16, 255,219,157,.035,.83,.78,.29,.15,.6],
  [17.8,255,157,77,.20, .78,.83,.76,.24,1],
  [19, 255,141,123,.54, .59,.41,.76,.15,1.08],
  [19.45,191,148,255,.8,.47,.21,.48,.09,.82],
  [20, 144,186,255,1,   .32,.13,.04,.035,.54]
 ];
 function daylight(h) {
  if(h<=5 || h>=20) return stops[0].slice(1);
  const i=stops.findIndex(row=>row[0]>=h);
  const a=stops[i-1], b=stops[i];
  const t=(h-a[0])/(b[0]-a[0]);
  return a.slice(1).map((v,j)=>v+(b[j+1]-v)*t);
 }
 const sky = document.getElementById('highland-valley');
 const floorShadow=document.getElementById('floor-cast');
 const deskShadow=document.getElementById('desk-cast');
 const shaft=document.getElementById('window-shaft');
 const root=document.body;
 let aperture=1, drift, length, deskDepth, lastScene;
 function projectWindow() {
  const h=sceneHour();
  const weather=root.dataset.valleyWeather;
  const scene=h+'/'+weather;
  if (scene===lastScene) return;
  lastScene=scene;
  const [red,green,blue,darkness,exposure,direct,wash,ray,reach]=daylight(h);
  const cloud=weather==='storm'?1:weather==='rain' ? .68 : 0;
  const tint=[red,green,blue].map((c,i)=>Math.round(c+([161,187,218][i]-c)*cloud));
  const set=(key,value)=>root.style.setProperty('--'+key,Number(value).toFixed(4));
  root.style.setProperty('--sun-color','rgb('+tint.join(',')+')');
  set('night-view',darkness);
  set('day-view',(1-darkness)*(1-cloud));
  set('cloud-alpha',.87-.7*darkness);
  set('exposure',exposure*(1-.56*cloud));
  set('direct-light',direct*(1-cloud)**2);
  set('sun-ray',ray*(1-cloud)**2);
  set('sky-reflection',(.31-.2*darkness)*(1-.4*cloud));
  set('screen-strength',.32+.52*darkness+.08*cloud);
  set('lamp-strength',.43+.52*darkness+.04*cloud);
  set('dusk-wash',wash*(1-.68*cloud));
  const sun=limit((h-6)/13.5);
  const dayWeight=limit((1-darkness)*1.65);
  const phase=.5+(sun-.5)*dayWeight;
  sky.style.setProperty('--sun-shift',Math.round(-275*phase)+'px');
  sky.style.setProperty('--sun-height',Math.round(97-184*Math.sin(Math.PI*sun))+'px');
  sky.style.setProperty('--horizon-strength',(wash*(1-cloud)).toFixed(3));
  drift=-160+(phase-.5)*390;
  length=148+149*reach;
  deskDepth=67+48*reach;
  // Keep the bases stationary while the cast shadows lengthen and rotate.
  function shadow(x,y,width,dx,dy) {
   const a=x-width/2,b=x+width/2;
   return 'M'+a+' '+y+'H'+b+'l'+dx+' '+dy+'h'+(-width)+'Z';
  }
  const dx=drift*(.12+.16*reach);
  const dy=6+15*reach;
  deskShadow.setAttribute('d',shadow(558,562,31,dx,dy)+shadow(922,561,27,dx*.32,dy*.33)+
   shadow(946,531,48,dx*.8,dy*.78)+shadow(736,523,83,dx*1.6,dy*1.2));
  floorShadow.setAttribute('d',shadow(1184,756,26,dx*3.5,dy*4)+shadow(327,756,26,dx*3.5,dy*4)+
   shadow(1269,685,71,dx*2.3,dy*3));
  shaft.setAttribute('d','M1101 55H1340L'+(1280+drift)+' 649H'+(510+drift)+'Z');
  reflect((phase-.5)*10);
  projectPanes();
 }
 function projectPanes() {
  const sash = Number(opening.value) / 100;
  // Geometry in room coordinates. The near edge spreads toward the viewer.
  function panes(target, x, y, width, depth, offset, spread) {
   function point(u, v) {
    return [x + width*u + (offset + (u-.5)*spread)*v, y + v*depth].join(',');
   }
   function pane(a,b,c,d) {
    a=.5+(a-.5)*aperture; c=.5+(c-.5)*aperture;
    return 'M' + [point(a,b),point(c,b),point(c,d),point(a,d)].join('L') + 'Z';
   }
   const bar = .49 + .46*sash;
   const lower = .47*sash;
   const sections = [[lower,bar-.018],[bar+.018,1]];
   const paths = sections.map(([top,bottom]) =>
    pane(0,top,.482,bottom) + pane(.518,top,1,bottom));
   if (lower > 0) paths.push(pane(0,0,1,lower));
   target.setAttribute('d',paths.join(''));
  }
  panes(floor, 977, 681, 300, length, drift, 135);
  panes(desktop, 979, 495, 185, deskDepth, drift*.44, 56);
 }
 document.addEventListener('curtainchange',e=>{
  if (aperture!==e.detail) {
   aperture=e.detail;
   glare.style.setProperty('--reflection-opening',aperture);
   projectPanes();
  }
 });
 opening.addEventListener('input',projectPanes);
 document.addEventListener('roomtimechange',projectWindow);
 document.addEventListener('valleychange',projectWindow);
 projectWindow();

 // Keep the five HTML targets stationary relative to the wall. Tilt
 // the picture within its frame group, never the hit area or camera layer.
 for (const hit of document.querySelectorAll('.fhit[data-g]')) {
  const frame = document.getElementById('wall-frame-'+hit.dataset.g);
  function rest() { frame.classList.remove('frame-near','from-left'); }
  function approach(left) {
   if (!canMoveRoom()) return;
   frame.classList.toggle('from-left',left);
   frame.classList.add('frame-near');
  }
  hit.addEventListener('pointerenter',event=>{
   if (event.pointerType==='mouse' && !event.buttons)
    approach(event.offsetX < hit.clientWidth/2);
  });
  hit.addEventListener('focus',()=>{if(hit.matches(':focus-visible')) approach(false);});
  hit.addEventListener('pointerleave',()=>{if(!hit.matches(':focus-visible')) rest();});
  hit.addEventListener('pointerdown',rest);
  hit.addEventListener('blur',rest);
  hit.addEventListener('click',rest);
 }
 // Reuse the glass update for the monitor instead of adding a second loop.
 let pending = 0;
 let offset = 0;
 document.addEventListener('pointermove', event => {
  if (reduced.matches || event.pointerType !== 'mouse' || event.buttons || !canMoveRoom()) return;
  offset = (limit(event.clientX / innerWidth) - .5) * 16;
  if (!pending) pending = requestAnimationFrame(() => {
   reflect(offset);
   pending = 0;
  });
 }, {passive:true});
})();
