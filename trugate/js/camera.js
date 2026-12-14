// Depth layers share the desk's coordinate system and the existing camera destinations.
(() => {
 let journey, followFrame=0;
 const travel = document.getElementById('camera-travel');
 const output = document.getElementById('camera-value');
 const focus = document.getElementById('camera-focus');
 const note = document.getElementById('camera-note');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const key = 'itrugate.camera.v1';
 const layers = [
  ['.depth-wall', 15], ['.depth-window', 15], ['.depth-shelf', 8],
  ['.depth-lamp', 5], ['.depth-plant', -10], ['.depth-chair', -34],
  ['.fhit[data-g]', 15], ['#shelfhit', 8], ['#lamphit', 5]
 ].flatMap(([selector, depth]) => Array.from(stage.querySelectorAll(selector),
  node => ({node, depth, html: node instanceof HTMLElement})));
 let flight, frame = 0, last = 0;
 let x = 0, y = 0, aimX = 0, aimY = 0;
 let unit = stage.clientWidth / roomWidth;

 function render() {
  for (const {node, depth, html} of layers) {
   // HTML hit areas use CSS pixels, SVG geometry uses viewBox units.
   const d = html ? depth * unit : depth;
   node.style.transform = x || y ? 'translate(' + x*d + 'px,' + y*d + 'px)' : '';
  }
 }

 function tick(now) {
  roomMotion.track('parallax');
  const follow = 1 - Math.exp(-Math.max(0,Math.min(64, now - last)) / 97);
  last = now;
  x += (aimX - x) * follow;
  y += (aimY - y) * follow;
  frame = 0;
  if (Math.hypot(aimX-x, aimY-y) < .003) {
   x = aimX;
   y = aimY;
  } else frame = requestAnimationFrame(tick);
  render();
 }

 function aim(horizontal, vertical) {
  aimX = horizontal;
  aimY = vertical;
  if (!frame && (x !== aimX || y !== aimY)) {
   last = performance.now();
   frame = requestAnimationFrame(tick);
  }
 }

 function center() { aim(0, 0); }

 function reset() {
  if(!frame && !x && !y && !aimX && !aimY)return;
  cancelAnimationFrame(frame);
  frame = x = y = aimX = aimY = 0;
  render();
 }

 function focalPlane(target) {
  document.body.dataset.lens = focus.checked && target && target!=='screen' ? target : '';
 }

 function preferences() {
  travel.disabled = glideToggle.disabled = reduced.matches;
  if (!glideToggle.checked || reduced.matches) stopGlide();
  output.textContent = reduced.matches || +travel.value === 0 ? 'Mati' : travel.value + '%';
  travel.setAttribute('aria-valuetext', output.textContent);
  note.textContent = reduced.matches ? 'Reduce Motion aktif. Kamera bertukar pandangan serta-merta.'
   : 'Laraskan kesan kedalaman semasa menggerakkan tetikus atau mendekati objek. Pilih 0% untuk mematikannya.';
  focalPlane(flight && !reduced.matches ? null : mode);
  reset();
  if (reduced.matches && journey) finish(journey);
 }

 try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (Number.isFinite(saved?.travel)) travel.value = saved.travel;
  if (typeof saved?.glide === 'boolean') glideToggle.checked=saved.glide;
  if (typeof saved?.focus === 'boolean') focus.checked = saved.focus;
 } catch { /* Use defaults without storage. */ }
 for (const field of [travel,focus,glideToggle]) {
  field.addEventListener('input', preferences);
  field.addEventListener('change', () => {
   try { localStorage.setItem(key, JSON.stringify({travel:+travel.value, focus:focus.checked,glide:glideToggle.checked})); }
   catch { /* Keep the current preference for this visit. */ }
  });
 }
 preferences();
 reduced.addEventListener('change', preferences);
 addEventListener('resize', () => { unit = stage.clientWidth / roomWidth; reset(); });
 addEventListener('blur', reset);
 document.addEventListener('visibilitychange', reset);
 document.addEventListener('keydown', center);
 document.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse') center();
 });
 view.addEventListener('pointerleave', center);
 view.addEventListener('pointermove', event => {
  if (glideFrame || event.pointerType !== 'mouse' || event.buttons || reduced.matches || !+travel.value ||
      mode || ov || wheelZoomFrame || flight?.playState === 'running' || !canMoveRoom() ||
      roomFraming.contains(event.target)) return;
  const amount = +travel.value / 100 / (roomCamera?.zoom || 1);
  aim((event.clientX / innerWidth * 2 - 1) * amount,
      (event.clientY / innerHeight * 2 - 1) * amount * .43);
 });
 document.addEventListener('click', () => { if (!canMoveRoom()) center(); });

 // The same curve is traversed in reverse on the way out. Use the visible
 // subject of the tighter frame as the pivot, even at extreme manual zoom.
 let subject=null;
 const movingLayers=layers.filter(({depth})=>depth<0);
 const smooth=t=>t*t*(3-2*t);

 function poseAt(j,t) {
  const i=Math.min(23,Math.floor(24*t)), a=j.samples[i], b=j.samples[i+1], u=t*24-i;
  return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,zoom:a.zoom+(b.zoom-a.zoom)*u};
 }
 function progress(j) {
  return clamp((Number(j.animation.currentTime)||0)/j.duration,0,1);
 }
 function followFlight() {
  followFrame=0;
  const j=journey;
  if (!j) return;
  const t=progress(j);
  if (!j.focused && t>=.64 && document.body.dataset.motionLoad!=='high') {
   focalPlane(j.target);
   j.focused=true;
  }
  // Web Audio smooths the gaps. No geometry reads during the flight.
  if (t-j.audioTime>=.04) {
   globalThis.roomAudio?.listenAt(poseAt(j,t));
   j.audioTime=t;
  }
  if (t<1) followFrame=requestAnimationFrame(followFlight);
 }
 function cancelFlight() {
  if (!journey) return;
  cancelAnimationFrame(followFrame);
  followFrame=0;
  flight.onfinish=null;
  flight.cancel();
  for (const part of journey.parts) part.cancel();
  journey=flight=null;
  stage.classList.remove('camera-flight');
 }
 function finish(j) {
  if (journey!==j) return;
  cancelFlight();
  focalPlane(j.target);
  globalThis.roomAudio?.listenAt(j.goal);
  j.arrived?.();
 }
 function move(target,instant,position,arrived) {
  // An instant reframe on resize still owes the same dialog its reveal.
  if (instant && journey?.target===target && !arrived) arrived=journey?.arrived;
  const destination=target||subject;
  subject=target;
  const animate=!instant && !reduced.matches && stage.animate && window.DOMMatrixReadOnly;
  const from=animate ? new DOMMatrixReadOnly(getComputedStyle(stage).transform) : null;
  const bounds=animate ? getRoomViewport() : null;
  const height=animate ? stage.clientHeight : 0;
  // Carry the current foreground offset across a quick reversal.
  let driftX=x, driftY=y;
  if (journey?.drift) {
   const step=24*progress(journey), i=Math.min(23,Math.floor(step));
   const start=journey.drift[i], end=journey.drift[i+1];
   driftX=start.x+(end.x-start.x)*(step-i);
   driftY=start.y+(end.y-start.y)*(step-i);
  }
  cancelFlight();
  if (animate) stage.classList.add('camera-flight');
  if (!animate) reset();
  else center();
  focalPlane(animate ? null : target);
  const goal=position();
  if (!animate) {
   globalThis.roomAudio?.listenAt(goal);
   arrived?.();
   return;
  }
  const to=new DOMMatrixReadOnly(stage.style.transform);
  const width=bounds.stageWidth;
  const pivot=to.a*to.d>=from.a*from.d ? to : from;
  const inward=pivot===to;
  const px=(width/2-pivot.e)/pivot.a;
  const py=(height/2-pivot.f)/pivot.d;
  const dx=(width/2-to.e)/to.a-(width/2-from.e)/from.a;
  const dy=(height/2-to.f)/to.d-(height/2-from.f)/from.d;
  // Screen-space travel and change of scale contribute independently.
  const distance=Math.hypot(dx*Math.min(from.a,to.a)/bounds.width,
                            dy*Math.min(from.d,to.d)/bounds.height);
  const stops=Math.abs(Math.log2(to.a/from.a))+Math.abs(Math.log2(to.d/from.d));
  // The guest book has a second opening animation after landing.
  const budget=destination==='guestbook' ? .64 : 1;
  const duration=Math.round(clamp((285+155*stops+385*Math.sqrt(distance))*budget,280,1090));
  const keys=[],samples=[];
  for (let i=0;i<=24;i++) {
   const t=i/24, p=smooth(t);
   const pan=p+(inward ? .48 : -.48)*p*(1-p);
   const a=from.a*(to.a/from.a)**p, d=from.d*(to.d/from.d)**p;
   const e=(from.e+px*from.a)*(1-pan)+(to.e+px*to.a)*pan-px*a;
   const f=(from.f+py*from.d)*(1-pan)+(to.f+py*to.d)*pan-py*d;
   keys.push({transform:'translate('+e+'px,'+f+'px) scale('+a+','+d+')'});
   samples.push({x:(width/2-e)/a*roomWidth/width,
    y:(height/2-f)/d*stageHeightUnits/height,zoom:a*width/(roomWidth*bounds.fit)});
  }
  samples[24]=goal;
  roomMotion.track('camera',duration+60);
  const active=stage.animate(keys,{duration});
  const parts=[];
  // Only free foreground layers travel. Leave desk controls and hit areas aligned.
  let drift;
  if (+travel.value && document.body.dataset.motionLoad!=='high') {
   const magnitude=+travel.value/100*(inward ? 1 : -1);
   const side=clamp(dx/(width*.31),-1,1), lift=clamp(dy/(height*.42),-1,1);
   drift=samples.map(({zoom},i)=>{
    const t=i/24, bump=16*t*t*(1-t)*(1-t)*magnitude/Math.max(1,zoom);
    const carry=(1-t)**5;
    return {x:carry*driftX+side*bump,y:carry*driftY+.48*lift*bump};
   });
   for(const {node,depth} of movingLayers) {
    if (!node.animate) continue;
    const frames=drift.map(p=>({transform:'translate('+depth*p.x+'px,'+depth*p.y+'px)'}));
    parts.push(node.animate(frames,{duration}));
   }
  }
  flight=active;
  const j=journey={animation:active,target,goal,arrived,duration,samples,parts,drift,audioTime:-1,focused:false};
  active.onfinish=()=>finish(j);
  followFrame=requestAnimationFrame(followFlight);
 }
 function takeOver() {
  if (!journey || journey.target) return;
  // A pan or wheel gesture during the return starts from what is visible.
  const pose=poseAt(journey,progress(journey));
  stop();
  roomCamera={...pose,zoom:clamp(pose.zoom,1,maxRoomZoom)};
 }
 function stop() {
  cancelFlight();
  reset();
 }
 globalThis.roomLens={move,stop,takeOver};
})();
