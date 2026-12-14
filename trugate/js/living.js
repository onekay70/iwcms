(() => {
 const byId = id => document.getElementById(id);
 function add(parent, tag, attributes) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key,value] of Object.entries(attributes)) node.setAttribute(key,value);
  parent.append(node);
  return node;
 }

 // The clock shares the desktop format switch and the existing one-second timer.
 const clock = byId('desk-clock');
 const segments = [
  'M1.2 0h6.2L8 .7 7 1.7H1.6L.6 .7Z',
  'M8.5 1v6L7.7 8 6.8 7V2Z',
  'M8.5 9.5v6.1l-1.7 -1V9.5l.85 -.85Z',
  'M1.2 16.6H7.4L8 15.9 7 14.9H1.6L.6 15.9Z',
  'M0 9.5v6.1l1.7 -1V9.5l-.85 -.85Z',
  'M0 1v6l.85 1 .85 -1V2Z',
  'M1.8 7.5h5l.85 .8-.85 .8h-5L.9 8.3Z'
 ];
 const digits = ['012345','12','01346','01236','1256','02356','023456','012','0123456','012356'];
 const displays = [0,10.7,24.1,34.8].map(x => {
  const position = add(byId('clock-time'),'g',{transform:'translate('+x+' 0)'});
  add(position,'path',{d:segments.join(''),opacity:'.068'});
  return add(position,'path',{});
 });
 let last;
 function update(now, twelve) {
  const hour = (now.getUTCHours()+8)%24;
  const pad = number => String(number).padStart(2,'0');
  const value = pad(twelve ? hour%12 || 12 : hour) + pad(now.getUTCMinutes());
  const label = twelve ? (hour<12 ? 'AM' : 'PM') : '24H';
  if (last === value + label) return;
  last = value + label;
  displays.forEach((display,i) => {
   display.setAttribute('d',Array.from(digits[value[i]],n=>segments[n]).join(''));
  });
  byId('clock-format').textContent = label;
  const time = value.slice(0,2)+':'+value.slice(2)+(twelve ? ' '+label : '');
  const description = time+' MYT · Pomodoro dan format jam';
  clock.querySelector('title').textContent = description;
  clock.setAttribute('aria-label','Jam meja '+description);
 }
 function toggleClock() {
  if (canMoveRoom()) globalThis.openPomodoro();
 }
 clock.addEventListener('click', toggleClock);
 clock.addEventListener('keydown',event=>{
  if (event.key!=='Enter' && event.key!==' ') return;
  event.preventDefault();
  if (!event.repeat) toggleClock();
 });
 globalThis.updateDeskClock = update;
 update(new Date(),h12);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)update(new Date(),h12)});

 // Static geometry with CSS motion. Keep scenery reproducible and independent
 // of the weather clock's random sequence.
 let seed = 12587;
 function between(low,high) {
  seed = (seed*16807)%2147483647;
  return +(low + (high-low)*seed/2147483647).toFixed(2);
 }
 const compact = matchMedia('(max-width: 600px)').matches || navigator.connection?.saveData;
 const still = matchMedia('(prefers-reduced-motion: reduce)');
 function addScenery() {
  if(still.matches || byId('valley-birds').childElementCount)return;
  const dust = byId('sun-dust');
  // Animate three depths inside the fixed beam clip, not 34 extra timelines.
  const lanes=[0,1,2].map(i=>add(dust,'g',{class:'drift-lane lane-'+i}));
  for (let i=0;i<(compact?16:34);i++) {
   const y = between(116,512);
   const depth = (y-55)/594;
   const x = between(1101-depth*1005,Math.min(1108,1340-depth*300));
   const size = between(.55,1.55);
   const particle = add(lanes[x>918 ? 0 : x>674 ? 1 : 2],'g',{transform:'translate('+x+' '+y+')'});
   const mote = add(particle,'g',{class:'mote',style:
    '--dx:'+between(-42,-10)+'px;--rise:'+between(-28,32)+'px;animation-duration:'+between(7,17)+'s;animation-delay:'+between(-18,0)+'s'});
   add(mote,'circle',{r:size*2.9,fill:'url(#mote-light)'});
   add(mote,'circle',{r:size*.69,fill:'#fff8d2'});
  }

  // Both window sizes use the same landscape. The wing joints are independent
  // of the body's glide so the silhouettes can coast between bursts of flight.
  const flock = add(byId('valley-birds'),'g',{class:'flock'});
  for (const [x,y,s,d] of [[0,0,.94,0],[60,-34,.69,-.18],[103,8,.78,-.32],[157,-18,.54,-.6]]) {
   const bird = add(flock,'g',{transform:'translate('+x+' '+y+') scale('+s+')'});
   const body = add(bird,'g',{class:'glider',style:'animation-delay:'+d*4+'s'});
   add(body,'path',{d:'M-9 1Q-5 -2 0 -1L9 1 6 2 9 4 1 2Q-3 3 -6 1Z'});
   const wings = add(body,'g',{class:'wings',style:'animation-delay:'+d+'s;animation-duration:'+between(1.78,2.46)+'s'});
   add(wings,'path',{d:'M-2 1Q-11 -8 -25 -10Q-14 -11 -6 -7L2 0Z M-2 0Q9 -10 23 -12Q14 -9 3 2Z'});
  }
  const bank = byId('valley-fireflies');
  for (let i=0;i<(compact?10:18);i++) {
   const x = i<10 ? between(626,982) : between(160,1440);
   const y = between(451,766);
   const stationary = add(bank,'g',{transform:'translate('+x+' '+y+') scale('+between(.49,1.15)+')'});
   const path = add(stationary,'g',{class:'firefly-drift',style:
    '--dx:'+between(-72,70)+'px;--rise:'+between(-71,-23)+'px;animation-duration:'+between(6,12)+'s;animation-delay:'+between(-12,0)+'s'});
   const light = add(path,'g',{class:'firefly-pulse',style:
    'animation-duration:'+between(2.8,6)+'s;animation-delay:'+between(-6,0)+'s'});
   add(light,'circle',{r:14,fill:'url(#firefly-glow)'});
   add(light,'circle',{r:1.85,fill:'#fffed1'});
  }
 }
 // Let the desk receive input before constructing decorative particles.
 if ('requestIdleCallback' in window) window.requestIdleCallback(addScenery,{timeout:800});
 else setTimeout(addScenery,120);
 still.addEventListener('change',addScenery);
})();
