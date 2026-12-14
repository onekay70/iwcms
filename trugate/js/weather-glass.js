(() => {
 const body = document.body;
 const vista = document.getElementById('vista');
 const sky = document.getElementById('flash-origin');
 const bolt = document.getElementById('lightning-line');
 const forks = document.getElementById('lightning-forks');
 const random = (min, max) => min + (max - min) * Math.random();
 const svg = (tag, attributes) => {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
 };

 // Preserve the current storm density and pause the drying clock with the view.
 // Only three groups per pane fade. Do not allocate a timer for each droplet.
 const dryDuration=18000;
 let wetWeather='', dryLeft=0, dryStarted=null, dryTimer;
 function dryElapsed(){
  return dryDuration-dryLeft+(dryStarted===null?0:performance.now()-dryStarted);
 }
 function finishDrying(){
  clearTimeout(dryTimer);
  dryStarted=null;
  dryLeft=0;
  delete body.dataset.afterRain;
 }
 function updateDrying({weather,running,reduced}){
  if (weather!=='clear') {
   finishDrying();
   wetWeather=weather;
   return;
  }
  if (reduced) {
   wetWeather='';
   finishDrying();
   return;
  }
  if (wetWeather) {
   body.dataset.afterRain=wetWeather;
   wetWeather='';
   dryLeft=dryDuration;
   document.querySelectorAll('.wet-pane').forEach(p=>p.style.setProperty('--dry-offset','0ms'));
  }
  if (dryStarted!==null) {
   dryLeft=Math.max(0,dryDuration-dryElapsed());
   dryStarted=null;
   clearTimeout(dryTimer);
  }
  if (dryLeft<=0) {finishDrying();return;}
  if (running) {
   dryStarted=performance.now();
   dryTimer=setTimeout(finishDrying,dryLeft);
  }
 }

 // Keep each bead attached to its own pane, even when the lower sash slides up.
 function wetPane(pane) {
  const small = pane.classList.contains('room-pane');
  const width = pane.clientWidth || pane.width.baseVal.value;
  const height = pane.clientHeight || pane.height.baseVal.value;
  if (!width || !height) return;
  const size = width + '/' + height;
  if (pane.dataset.size === size) return;
  pane.dataset.size = size;
  const fragment = document.createDocumentFragment();
  const groups=['mist','beads','trails'].map(kind=>svg('g',{class:'water-layer '+kind}));
  const offset=dryLeft>0 ? -Math.min(dryElapsed(),dryDuration) : 0;
  pane.style.setProperty('--dry-offset',offset+'ms');
  fragment.append(...groups);
  const count = small ? 39 : Math.min(255, Math.ceil(width * height / 1930));
  for (let i = 0; i < count; i++) {
   const moving = i % 12 === 0;
   const x = random(3, width - 3);
   const y = random(2, height - 2);
   const radius = (small ? .43 : 1) * (moving ? random(.98,1.65) : random(.24,.99));
   const bead = svg('use', {href:'#rain-bead', transform:'scale(' + radius + ')'});
   const spot = svg('g', {
    transform:'translate(' + x + ' ' + y + ')',
    opacity:moving ? .93 : random(.38,.87),
    class:i % 3 === 2 ? 'storm-bead' : 'rain-bead'
   });
   if (moving) {
    const travel = random(.19,.64)*height;
    const start = Math.min(y,height - travel);
    const drip = svg('g', {class:'running-drop'});
    drip.style.setProperty('--fall', travel + 'px');
    drip.style.setProperty('--drift', random(-3,3) + 'px');
    drip.style.animationDuration = random(5,13) + 's';
    drip.style.animationDelay = -random(0,13) + 's';
    spot.setAttribute('transform','translate(' + x + ' ' + start + ')');
    const tail = svg('path', {
     d:'M0 0 Q-1 -10 0 -21 T0 -45 Q2 -25 1 -17 L1 0Z',
     transform:'scale(' + radius + ')', fill:'url(#drip-tail)', opacity:'.67'
    });
    drip.append(tail,bead);
    spot.append(drip);
   } else {
    spot.append(bead);
   }
   const sizeClass=radius/(small ? .43 : 1);
   groups[moving || sizeClass>.84 ? 2 : sizeClass>.54 ? 1 : 0].append(spot);
  }
  pane.replaceChildren(fragment);
 }

 function drawGlass() {
  if (document.hidden || (body.dataset.valleyWeather==='clear' && !dryLeft)) return;
  document.querySelectorAll('.room-pane').forEach(wetPane);
  if (vista.classList.contains('show')) vista.querySelectorAll('.wet-pane').forEach(wetPane);
 }
 new ResizeObserver(drawGlass).observe(vista);
 new MutationObserver(drawGlass).observe(vista,{attributes:true,attributeFilter:['class']});

 // The same discharge lights the landscape, the sill and the room.
 let flashTimer;
 let thunderTimer;
 let fadeTimer;
 function strike() {
  const x = 800 + (Math.random() < .5 ? -1 : 1) * random(52,136);
  let current = x;
  let line = 'M' + x + ' 42';
  let branches = '';
  const slope = random(-2.8,2.8);
  for (let y = 55; y < 510; y += random(8,18)) {
   current += random(-13,13) + slope;
   line += ' L' + current + ' ' + y;
   if (y > 320 || Math.random() > .18) continue;
   const direction = Math.random() < .5 ? -1 : 1;
   branches += ' M' + current + ' ' + y;
   for (let j = 0; j < 5; j++) branches += ' l' + direction * random(-4,19) + ' ' + random(4,16);
  }
  sky.setAttribute('cx',x);
  bolt.setAttribute('d',line);
  forks.setAttribute('d',branches);
  body.classList.add('lightning');
  fadeTimer = setTimeout(() => body.classList.remove('lightning'), 240);
  const lag = random(1.5,3.8);
  thunderTimer = setTimeout(() => globalThis.roomAudio?.thunder(lag), lag * 1000);
  flashTimer = setTimeout(strike,random(8500,16500));
 }

 document.addEventListener('valleychange', ({detail}) => {
  updateDrying(detail);
  drawGlass();
  clearTimeout(flashTimer);
  clearTimeout(thunderTimer);
  clearTimeout(fadeTimer);
  body.classList.remove('lightning');
  if (detail.running && detail.weather === 'storm' && !detail.reduced) {
   flashTimer = setTimeout(strike, random(2800,4900));
  }
 });
})();
