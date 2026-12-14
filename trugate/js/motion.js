// Sample only during motion, or while the optional local frame meter is open.
// Frame intervals reflect rAF callback timing, not GPU presentation timestamps.
const roomMotion = (() => {
 const root = document.body;
 const {deviceMemory,hardwareConcurrency,connection}=globalThis.navigator||{};
 const limited=!!connection?.saveData || (deviceMemory>0 && deviceMemory<=4) ||
               (hardwareConcurrency>0 && hardwareConcurrency<=4);
 root.dataset.motionTier=limited?'light':'full';
 const stage = document.getElementById('stage');
 let activeUntil = 0, cameraUntil = 0, previous = null, frame = 0;
 let busy = false, promoted = false, strain = 0, baseline = 1000/60;
 let meter, count = 0, elapsed = 0, longest = 0;

 function camera(on) {
  if (promoted === on) return;
  promoted = on;
  stage.classList.toggle('moving-camera',on);
 }
 function easeBackground(on) {
  if (busy === on) return;
  busy = on;
  root.dataset.motionLoad = on ? 'high' : '';
 }
 function resetMeter() {
  count = elapsed = longest = 0;
 }
 function request() {
  if (!frame && !document.hidden) frame = requestAnimationFrame(sample);
 }
 function sample(now) {
  frame = 0;
  const dt = previous === null ? 0 : now-previous;
  previous = now;
  if (meter && dt>0) {
   count++;
   elapsed += dt;
   longest = Math.max(longest,dt);
   if (elapsed>=750) {
    meter.textContent = Math.round(count*1000/elapsed)+' FPS · maks '+longest.toFixed(1)+' ms'+(busy?' · ringan':'');
    resetMeter();
   }
  }
  if (now>=cameraUntil) camera(false);
  if (now<activeUntil) {
   // Allow a single hiccup. On repeated misses pause only background
   // ornaments until the gesture ends, avoiding quality oscillation.
   if (!busy && dt>0) {
    if (dt>=4 && dt<baseline) baseline=dt;
    strain = Math.max(0,strain+(dt>Math.max(12,baseline*1.55) ? 2 : -1));
    if (strain>=6) easeBackground(true);
   }
  } else {
   easeBackground(false);
   strain = 0;
   baseline = 1000/60;
  }
  if (meter || now<activeUntil) request();
  else previous = null;
 }
 function track(kind, duration=145) {
  if (document.hidden) return;
  const until = performance.now()+duration;
  activeUntil = Math.max(activeUntil,until);
  if (kind==='camera') {
   cameraUntil = Math.max(cameraUntil,until);
   camera(true);
   if (limited) easeBackground(true);
  }
  request();
 }
 function toggleMeter() {
  resetMeter();
  if (meter) {
   meter.remove();
   meter = null;
   return;
  }
  meter = document.createElement('div');
  meter.id = 'room-fps';
  meter.setAttribute('aria-hidden','true');
  meter.textContent = 'FPS …';
  root.append(meter);
  request();
 }
 // Observe groups, never individual particles. The panorama shares its
 // artwork with the small window, so leave it live during a window visit.
 if ('IntersectionObserver' in window) {
  const visibility = new IntersectionObserver(entries=>{
   for (const {target,isIntersecting} of entries) {
    if (target.id==='window-model') root.dataset.skyOutside = isIntersecting ? '' : 'yes';
    else target.classList.toggle('motion-outside',!isIntersecting);
   }
  },{root:document.getElementById('view'),rootMargin:'80px'});
  for (const id of ['window-model','floor-plant-foliage','cup-vapour','desk-clock']) {
   visibility.observe(document.getElementById(id));
  }
 }
 document.addEventListener('visibilitychange',()=>{
  if (frame) cancelAnimationFrame(frame);
  frame = activeUntil = cameraUntil = strain = 0;
  previous = null;
  baseline = 1000/60;
  camera(false);
  easeBackground(false);
  resetMeter();
  if (meter && !document.hidden) request();
 });
 addEventListener('keydown',e=>{
  if (e.code!=='KeyF' || !e.shiftKey || !e.altKey || e.ctrlKey || e.metaKey ||
      e.repeat || e.isComposing || e.target?.closest?.('input,textarea,select,[contenteditable]')) return;
  e.preventDefault();
  toggleMeter();
 });
 if (/(?:^|[?&])fps=1(?:&|$)/.test(location.search)) toggleMeter();
 return {track,limited};
})();
