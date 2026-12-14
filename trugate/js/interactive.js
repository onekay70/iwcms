(() => {
 const body = document.body;
 const id = key => document.getElementById(key);
 const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
 };
 function save(key,value) {
  try { localStorage.setItem(key,JSON.stringify(value)); } catch {}
 }
 function activate(node,fn) {
  node.addEventListener('click',event => { if (canMoveRoom() && !event.defaultPrevented) fn(); });
  node.addEventListener('keydown',event=>{
   if (!['Enter',' '].includes(event.key) || !canMoveRoom()) return;
   event.preventDefault();
   if (!event.repeat) fn();
  });
 }
 // Use a stable parent coordinate frame even as the object beneath the pointer moves.
 function drag(node, frame, begin, change, end) {
  let gesture, block = false, pending = 0, x = 0, y = 0;
  function commit() {
   pending=0;
   change(gesture.start,x,y);
  }
  node.addEventListener('pointerdown',e=>{
   if (!e.isPrimary || e.button || !canMoveRoom() || roomPointers.size) return;
   e.stopPropagation();
   stopWheelZoom();
   suppressRoomClick = block = false;
   gesture = {pointer:e.pointerId,touch:e.pointerType==='touch',x:e.clientX,y:e.clientY,scale:frame.getScreenCTM().a,
    start:begin(),at:e.timeStamp??performance.now(),lastX:0,lastY:0,vx:0,vy:0};
   node.setPointerCapture(e.pointerId);
  });
  node.addEventListener('pointermove',e=>{
   if (gesture?.pointer!==e.pointerId) return;
   const dx=e.clientX-gesture.x, dy=e.clientY-gesture.y;
   gesture.latest={x:e.clientX,y:e.clientY};
   if (!block && Math.hypot(dx,dy)<(gesture.touch?8:4)) return;
   if (!block) node.classList.add('grabbed');
   block=true;
   x=dx/gesture.scale; y=dy/gesture.scale;
   // Estimate local release speed independently of event frequency and zoom.
   const now=e.timeStamp??performance.now(), dt=now-gesture.at;
   if (dt>=7) {
    const mix=1-Math.exp(-dt/35);
    gesture.vx+=((x-gesture.lastX)/dt-gesture.vx)*mix;
    gesture.vy+=((y-gesture.lastY)/dt-gesture.vy)*mix;
    gesture.lastX=x; gesture.lastY=y; gesture.at=now;
   }
   if (!pending) pending=requestAnimationFrame(commit);
  });
  function release(e) {
   if (gesture?.pointer!==e.pointerId) return;
   if (pending) {cancelAnimationFrame(pending);commit();}
   const stale=Math.max(0,(e.timeStamp??performance.now())-gesture.at-16);
   const decay=e.type==='pointerup' ? Math.exp(-stale/38) : 0;
   const vx=gesture.vx*decay, vy=gesture.vy*decay;
   gesture=null;
   node.classList.remove('grabbed');
   if (block) end(vx,vy);
  }
  for (const key of ['pointerup','pointercancel','lostpointercapture']) node.addEventListener(key,release);
  // A second finger promotes an object drag to a room pinch. Transfer the
  // first pointer at its last position so the new gesture does not jump.
  document.addEventListener('pointerdown',e=>{
   if (!gesture?.touch || e.pointerType!=='touch' || e.pointerId===gesture.pointer ||
       !canMoveRoom() || !view.contains(e.target) || roomFraming.contains(e.target)) return;
   const {pointer,latest,x,y}=gesture;
   release({pointerId:pointer,type:'pointercancel',timeStamp:e.timeStamp});
   block=true;
   roomPointers.set(pointer,latest||{x,y});
  },true);
  function cancelDrag(){
   if(!gesture)return;
   release({pointerId:gesture.pointer,type:'pointercancel'});
   block=true;
  }
  addEventListener('blur',cancelDrag);
  addEventListener('resize',cancelDrag);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelDrag();});
  node.addEventListener('click',e=>{
   if (block && e.detail) {e.preventDefault();e.stopImmediatePropagation();}
   block=false;
  },true);
 }
 function travel(start,draw,finish) {
  let position=start, raf;
  let drawn;
  function paint(p,margin=0) {
   position=clamp(p,-margin,1+margin);
   if (position===drawn) return;
   if (drawn!==undefined) roomMotion.track('object');
   drawn=position;
   draw(position);
  }
  function stop() { cancelAnimationFrame(raf); return position; }
  function to(target,duration=710,curve=null) {
   const from=stop(), t0=performance.now();
   if (motionReduced() || Math.abs(target-from)<.003) {paint(target);finish(target);return;}
   function animate(t) {
    const u=motionReduced()?1:clamp((t-t0)/duration,0,1);
    const progress=curve ? curve(u) : u*u*(3-2*u);
    paint(u===1 ? target : from+(target-from)*progress,curve ? .022 : 0);
    if (u<1) raf=requestAnimationFrame(animate);
    else finish(target);
   }
   raf=requestAnimationFrame(animate);
  }
  paint(start);
  return {stop,paint,to,value:()=>position};
 }
 const chair=id('chair-model');
 const transform = (name,value) => id(name).setAttribute('transform',value);
 function roll(p) {
  // The column stays under the seat. The back and the cushion project on
  // opposite sides of it as the chair swivels towards the centre of the desk.
  const turn=clamp((p-.14)/.86,0,1.022);
  const angle=turn*.61, side=Math.sin(angle), width=Math.cos(angle);
  transform('chair-model','translate('+(1055-p*148)+' '+(556+p*23)+') scale('+(1.14+p*.046)+' '+(1.02+p*.035)+')');
  const project=(x,y,k,skew)=>'matrix('+k+' '+skew+' 0 1 '+x+' '+y+')';
  transform('seat-back',project(side*45,-3*side,width,.081*side));
  transform('seat-front',project(-28*side,5*side,1-.06*turn,.069*side));
  transform('seat-base',project(-12*side,2*side,1-.075*turn,-.06*side));
  transform('far-arm',project(11*side,-10*side,width,.05*side));
  transform('near-arm',project(-36*side,9*side,-width,-.05*side));
  transform('wing-edge','translate('+(side*31)+',0) scale(-1 1)');
  transform('arm-rest','translate('+(74-60*turn)+' 0) scale('+(turn*.85)+' 1)');
  for (const key of ['wing-edge','seat-gusset','arm-rest']) id(key).style.opacity=Math.min(1,turn*2.7);
 }
 let pulled=false;
 const seat=travel(0,roll,p=>{
  pulled=p>.5;
  chair.setAttribute('aria-pressed',String(pulled));
  chair.setAttribute('aria-label',pulled?'Kembalikan kerusi ke meja':'Tarik dan pusing kerusi');
 });
 // A damped swivel lets the chair roll a few pixels past its rest point.
 // Normalise at the last frame so both stops remain exact on every display.
 function spring(t) {
  return 1-Math.exp(-7.45*t)*(Math.cos(5.4*t)+(7.45/5.4)*Math.sin(5.4*t));
 }
 const springEnd=spring(1);
 function moveSeat(out,velocity=0) {
  pulled=out;
  const target=out?1:0, distance=target-seat.value();
  const duration=360+560*Math.sqrt(Math.abs(distance));
  const push=distance ? clamp(velocity*duration/distance,-1.1,3.5) : 0;
  seat.to(target,duration,t=>spring(t)/springEnd+push*t*(1-t)**6);
 }
 drag(chair,chair.parentNode,seat.stop,(p,x,y)=>seat.paint(p+(-x+.65*y)/148),(vx,vy)=>{
  const velocity=motionReduced()?0:clamp((-vx+.65*vy)/148,-.004,.004);
  moveSeat(seat.value()+velocity*52>.45,velocity);
 });
 activate(chair,()=>moveSeat(!pulled));

 // Keep the curtain rings on the fixed rail. Deep pleats flatten towards
 // the centre while the moving hems remain free to respond to wind.
 function svg(parent,tag,props) {
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for (const [k,v] of Object.entries(props)) el.setAttribute(k,v);
  parent.append(el);
  return el;
 }
 const panels=[id('drape-left'),id('drape-right')];
 for (const panel of panels) {
  const folds=panel.querySelector('.folds');
  svg(folds,'rect',{width:100,y:36,height:364,fill:'#35354e'});
  for (let i=0;i<5;i++) {
   const x=i*20;
   svg(folds,'path',{d:'M'+x+' 36h20q-4 84 0 180t0 184q-10 2-20 0q4-88 0-184t0-180Z',fill:'url(#silk-fold)'});
   svg(folds,'path',{d:'M'+(x+12)+' 42q-4 80 0 166t0 186',fill:'none',stroke:'#ddd0c9',opacity:.23,'stroke-width':.6});
   svg(folds,'ellipse',{cx:x+10,cy:35,rx:2.8,ry:6.3,stroke:'#bc9765',fill:'none','stroke-width':1.6});
   svg(folds,'rect',{x:x+6,y:36,width:8,height:7,rx:1,fill:'#403c56'});
  }
  svg(folds,'rect',{width:100,y:36,height:364,fill:'url(#silk-sheen)'});
  // Warp threads, a translucent leading edge and two rows of hem stitches.
  svg(folds,'rect',{width:100,y:43,height:356,fill:'url(#linen-fleck)',opacity:.54,class:'finish'});
  svg(folds,'path',{d:'M68 45Q72 126 67 224T68 394H99V45Z',fill:'url(#sun-satin)',class:'finish silk-light'});
  svg(folds,'path',{d:'M1 51H98M1 391H98M96 52V391',stroke:'#f6dab3','stroke-width':.65,'stroke-dasharray':'2 2.6',opacity:.66,fill:'none',class:'finish'});
  svg(folds,'path',{d:'M1 49H99M1 396H99M99 42V399',stroke:'#1b1627','stroke-width':1.3,opacity:.66,fill:'none',class:'finish'});
  svg(folds,'path',{d:'M0 48H100 M0 394H100 M98 37V399',stroke:'#ead3ab',opacity:.42,fill:'none','stroke-width':.9});
  svg(folds,'path',{d:'M95 40Q88 99 94 192v41',stroke:'#bca074',fill:'none','stroke-width':1.5});
  svg(folds,'path',{d:'M94 226l-4 18q4 3 8 0Z',fill:'#e4bb7d'});
  svg(folds,'circle',{cx:94,cy:224,r:3.4,fill:'#fae2ac',stroke:'#967243'});
 }
 const curtainKey='itrugate.curtain.v1';
 const stored=read(curtainKey,1);
 let goal=Number.isFinite(stored)?clamp(stored,0,1):1;
 const folds=panels.map(panel=>panel.querySelector('.folds'));
 const lit=document.querySelectorAll('#shade-room,#room-art .direct-light,#room-art .light-shaft,#sun-dust,#room-art .window-curtain,#room-art .sky-light,#room-art .period-wash,#room-art .glass-light,#room-art .cloud-veil,#room-art .strike-reflex');
 const edges=document.querySelectorAll('#vista .cur');
 let curtainPercent;
 const curtains=travel(goal,p=>{
  const width=124-76*p;
  panels.forEach((panel,i)=>{
   folds[i].setAttribute('transform','translate('+(i?1145:905)+' 0) scale('+(i?-1:1)*width/100+' 1)');
   if (curtainPercent===Math.round(p*100) && p!==0) return;
   panel.setAttribute('aria-valuenow',Math.round(p*100));
   panel.setAttribute('aria-valuetext',p===0?'Tertutup':Math.round(p*100)+'% terbuka');
  });
  curtainPercent = p===0 ? -1 : Math.round(p*100);
  // Limit inherited style changes to the surfaces that receive light.
  for (const node of lit) node.style.setProperty('--transmission',p);
  for (const node of edges) node.style.setProperty('--curtain-span',(9+42*(1-p))+'%');
  document.dispatchEvent(new CustomEvent('curtainchange',{detail:p}));
 },p=>save(curtainKey,p));
 // Wind acts on the outer panel. Release motion shears the inner cloth
 // about the rail without overwriting the fold scale or the opening value.
 const hems=panels.map(panel=>panel.querySelector('.curtain-hem'));
 let waves=[];
 function stopWaves() {
  for (const wave of waves) wave.cancel();
  waves=[];
 }
 roomMotionPreference.addEventListener('change',stopWaves);
 function waveHems(amount,delay) {
  stopWaves();
  if (motionReduced() || !hems[0].animate || Math.abs(amount)<.05) return;
  waves=hems.map((hem,i)=>{
   const angle=(i?1:-1)*clamp(amount,-1,1)*1.12;
   const keys=[0,1,-.44,.18,-.055,0].map((strength,j)=>({
    transform:'skewX('+(angle*strength)+'deg)',
    offset:[0,.17,.42,.66,.85,1][j],
    easing:'ease-in-out'
   }));
   return hem.animate(keys,{duration:970,delay:delay+i*36});
  });
 }
 function drawTo(p,release=0) {
  goal=clamp(p,0,1);
  const delta=goal-curtains.value();
  const duration=240+380*Math.sqrt(Math.abs(delta));
  curtains.to(goal,duration);
  waveHems(Math.abs(delta)>.07 ? delta*1.3 : release+delta*3,Math.abs(delta)>.07 ? duration*.7 : 0);
 }
 panels.forEach((panel,i)=>{
  drag(panel,id('window-model'),()=>{stopWaves();return curtains.stop();},(p,dx)=>curtains.paint(p+(i?1:-1)*dx/76),vx=>{
   const value=curtains.value();
   drawTo(value<.065?0:value>.935?1:value,(i?1:-1)*vx*2);
  });
  activate(panel,()=>drawTo(goal>.5?0:1));
  panel.addEventListener('keydown',e=>{
   const next={ArrowLeft:goal+(i?-.1:.1),ArrowRight:goal+(i?.1:-.1),ArrowUp:goal+.1,ArrowDown:goal-.1,Home:0,End:1}[e.key];
   if(next==null || !canMoveRoom())return;
   e.preventDefault();
   drawTo(next);
  });
 });

 const dimmer=id('dimmer'), panel=id('pomodoro');
 for (const modal of [dimmer,panel]) {
  modal.querySelector('.dismiss').onclick=()=>modal.close();
  modal.addEventListener('click',e=>{
   if(e.target!==modal)return;
   const r=modal.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
  });
 }
 const bright=id('brightness'), lightKey='itrugate.brightness.v1';
 const savedLevel=read(lightKey,100);
 let brightness=Number.isFinite(savedLevel)?clamp(savedLevel,1,100):100;
 function light(value) {
  if (value>0) {
   brightness=value;
   save(lightKey,value);
   body.style.setProperty('--bulb',value/100);
  }
  setLamp(value>0);
  bright.value=value;
  id('light-level').value=value+'%';
  for (const el of dimmer.querySelectorAll('[data-light]'))el.setAttribute('aria-pressed',+el.dataset.light===value);
 }
 body.style.setProperty('--bulb',brightness/100);
 activate(id('lamp-shade'),()=>{
  light(lampOn?brightness:0);
  dimmer.showModal();
  bright.focus({preventScroll:true});
 });
 bright.oninput=()=>light(+bright.value);
 for (const el of dimmer.querySelectorAll('[data-light]'))el.onclick=()=>light(+el.dataset.light);

 // The deadline is absolute so hidden tabs and reloads do not lengthen a session.
 const sessions={25:'Fokus',5:'Rehat',15:'Rehat lama'};
 const focusKey='itrugate.pomodoro.v1';
 const badge=id('focus-badge'), go=id('pomo-go'), dial=panel.querySelector('.progress');
 const options=panel.querySelectorAll('[data-session]');
 function fresh(minutes=25) {return {minutes,left:minutes*60000,end:0,phase:'idle'};}
 function restore() {
  const state=read(focusKey,null);
  if(!state || ![5,15,25].includes(state.minutes) || !['idle','run','pause','done'].includes(state.phase) ||
     !Number.isFinite(state.end) || !Number.isFinite(state.left) || state.left<0 || state.left>state.minutes*60000)return fresh();
  return state;
 }
 let timer=restore(), lastShown='', notice, nextUpdate;
 function remaining() {
  return timer.phase==='run'?Math.max(0,timer.end-Date.now()):timer.left;
 }
 function render() {
  const left=remaining();
  if(timer.phase==='run' && !left) {
   timer.phase='done';
   timer.left=0;
   save(focusKey,timer);
   const message=timer.minutes===25?'Sesi fokus selesai. Masa untuk berehat.':'Rehat selesai. Sedia untuk fokus?';
   id('focus-notice').textContent=message;
   clearTimeout(notice);
   notice=setTimeout(()=>id('focus-notice').textContent='',5400);
   globalThis.roomAudio?.finishSession();
  }
  // Use the next visible digit change, even if the last render was delayed.
  clearTimeout(nextUpdate);
  if (!document.hidden) {
   if (timer.phase==='run') nextUpdate=setTimeout(render,(left%1000 || 1000)+4);
   else if (panel.open) nextUpdate=setTimeout(render,60004-Date.now()%60000);
  }
  const secs=Math.ceil(left/1000);
  const stamp=[secs,timer.phase,timer.minutes,h12,Math.floor(Date.now()/60000)].join('-');
  if(stamp===lastShown)return;
  lastShown=stamp;
  const text=p2(Math.floor(secs/60))+':'+p2(secs%60);
  const live=timer.phase==='run', done=timer.phase==='done', paused=timer.phase==='pause';
  const status=done?'Selesai':paused?'Dijeda':sessions[timer.minutes];
  panel.dataset.kind=timer.minutes===25?'focus':'rest';
  id('pomo-digits').textContent=text;
  id('pomo-status').textContent=status;
  id('pomo-now').textContent=fmt(new Date()).replace(/:\d\d(?= |$)/,'')+' MYT';
  dial.style.strokeDashoffset=100-100*left/(timer.minutes*60000);
  go.textContent=live?'Jeda':paused?'Sambung':done?'Mula lagi':'Mula';
  id('pomo-reset').disabled=timer.phase==='idle';
  for(const el of options) {
   el.setAttribute('aria-pressed',+el.dataset.session===timer.minutes);
   el.disabled=(live||paused)&&+el.dataset.session!==timer.minutes;
  }
  id('twelve').setAttribute('aria-pressed',h12);
  id('twentyfour').setAttribute('aria-pressed',!h12);
  badge.hidden=timer.phase==='idle';
  badge.querySelector('span').textContent=done?'Sesi selesai':status+' · '+text;
  badge.setAttribute('aria-label','Pomodoro · '+status+' '+text);
 }
 function commit(state) {
  timer=state;
  save(focusKey,state);
  render();
 }
 go.onclick=()=>{
  render();
  if(timer.phase==='run')commit({...timer,phase:'pause',left:remaining(),end:0});
  else {
   const left=timer.left||timer.minutes*60000;
   commit({...timer,phase:'run',left,end:Date.now()+left});
  }
 };
 id('pomo-reset').onclick=()=>commit(fresh(timer.minutes));
 for(const el of options)el.onclick=()=>{if(!['run','pause'].includes(timer.phase))commit(fresh(+el.dataset.session));};
 for(const use12 of [true,false])id(use12?'twelve':'twentyfour').onclick=()=>{setFmt(use12);render();};
 globalThis.openPomodoro=()=>{
  if(!canMoveRoom())return;
  panel.showModal();
  render();
  go.focus({preventScroll:true});
 };
 badge.onclick=globalThis.openPomodoro;
 addEventListener('storage',e=>{if(e.key===focusKey){timer=restore();render();}});
 document.addEventListener('visibilitychange',render);
 panel.addEventListener('close',render);
 render();
})();
