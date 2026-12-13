// Depth layers share the desk's coordinate system and the existing camera destinations.
(() => {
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
  travel.disabled = reduced.matches;
  output.textContent = reduced.matches || +travel.value === 0 ? 'Mati' : travel.value + '%';
  travel.setAttribute('aria-valuetext', output.textContent);
  note.textContent = reduced.matches ? 'Reduce Motion aktif. Kamera bertukar pandangan serta-merta.'
   : 'Gerakkan tetikus dalam bilik untuk melihat kesan kedalaman. Pilih 0% untuk mematikannya.';
  focalPlane(flight && !reduced.matches ? null : mode);
  reset();
  if (reduced.matches) cancelFlight();
 }

 try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (Number.isFinite(saved?.travel)) travel.value = saved.travel;
  if (typeof saved?.focus === 'boolean') focus.checked = saved.focus;
 } catch { /* Use defaults without storage. */ }
 for (const field of [travel,focus]) {
  field.addEventListener('input', preferences);
  field.addEventListener('change', () => {
   try { localStorage.setItem(key, JSON.stringify({travel:+travel.value, focus:focus.checked})); }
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
  if (event.pointerType !== 'mouse' || event.buttons || reduced.matches || !+travel.value ||
      mode || ov || wheelZoomFrame || flight?.playState === 'running' || !canMoveRoom() ||
      roomFraming.contains(event.target)) return;
  const amount = +travel.value / 100 / (roomCamera?.zoom || 1);
  aim((event.clientX / innerWidth * 2 - 1) * amount,
      (event.clientY / innerHeight * 2 - 1) * amount * .43);
 });
 document.addEventListener('click', () => { if (!canMoveRoom()) center(); });

 // Interpolate magnification in log space. Let the subject move towards the
 // centre before the final zoom, tracing the same path backwards on return.
 function move(target, instant, position) {
  const animate = !instant && !reduced.matches && stage.animate && window.DOMMatrixReadOnly;
  const from = animate ? new DOMMatrixReadOnly(getComputedStyle(stage).transform) : null;
  cancelFlight();
  if (animate) stage.classList.add('camera-flight');
  if (instant) reset();
  else center();
  focalPlane(animate ? null : target);
  position();
  if (!animate) return;
  const to = new DOMMatrixReadOnly(stage.style.transform);
  const inward = to.a * to.d >= from.a * from.d;
  const pivot = inward ? to : from;
  const px = (stage.clientWidth / 2 - pivot.e) / pivot.a;
  const py = (stage.clientHeight / 2 - pivot.f) / pivot.d;
  const keys = [];
  for (let i=0; i<=24; i++) {
   const t = i/24;
   const progress = t*t*(3-2*t);
   const pan = progress + (inward ? .48 : -.48)*progress*(1-progress);
   const sx = from.a * (to.a/from.a) ** progress;
   const sy = from.d * (to.d/from.d) ** progress;
   const dx = (from.e + px*from.a)*(1-pan) + (to.e + px*to.a)*pan - px*sx;
   const dy = (from.f + py*from.d)*(1-pan) + (to.f + py*to.d)*pan - py*sy;
   keys.push({transform:'translate('+dx+'px,'+dy+'px) scale('+sx+','+sy+')'});
  }
  const duration = target === 'guestbook' ? 580 : target === 'window' ? 920 : target === 'screen' ? 1080 : 960;
  roomMotion.track('camera',duration+60);
  const active = stage.animate(keys, {duration});
  flight = active;
  active.onfinish = () => {
   if (flight!==active) return;
   flight=null;
   stage.classList.remove('camera-flight');
   // Focus once the camera has landed. The monitor mask already hides
   // the entire room behind the desktop.
   focalPlane(target);
  };
 }
 function cancelFlight() {
  if (!flight) return;
  flight.onfinish=null;
  flight.cancel();
  flight=null;
  stage.classList.remove('camera-flight');
 }
 function stop() {
  cancelFlight();
  reset();
 }
 globalThis.roomLens = {move,stop};
})();
