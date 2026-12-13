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
   fragment.append(spot);
  }
  pane.replaceChildren(fragment);
 }

 function drawGlass() {
  if (body.dataset.valleyWeather === 'clear') return;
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
