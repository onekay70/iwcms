(() => {
 const room = document.getElementById('room-art');
 const floor = document.getElementById('sun-on-floor');
 const desktop = document.getElementById('sun-on-desk');
 const opening = document.getElementById('window-opening');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const limit = value => Math.max(0, Math.min(1, value));

 // The lower window sash lifts through the projection, shortening its crossbar shadow.
 let aperture=1;
 function projectWindow() {
  const now = new Date();
  const hour = roomHourMYT() + now.getUTCMinutes() / 60;
  const night = document.body.classList.contains('night');
  const daylightHour = hour >= 7 && hour < 19 ? hour : 12;
  const phase = (daylightHour - 7) / 12;
  const height = Math.sin(Math.PI * phase);
  const evening = phase > .5;
  const color = evening ? [255,171,102] : [255,205,141];
  const highSun = [255,242,204];
  const tint = highSun.map((channel, i) => Math.round(color[i] + height * (channel - color[i])));
  if (night) document.body.style.removeProperty('--sun-color');
  else document.body.style.setProperty('--sun-color', 'rgb(' + tint.join(',') + ')');

  const sky = document.getElementById('highland-valley');
  sky.style.setProperty('--sun-shift', Math.round(-275 * phase) + 'px');
  sky.style.setProperty('--sun-height', Math.round(78 - height * 156) + 'px');
  sky.style.setProperty('--horizon-strength', night ? '0' : ((1 - height)*.77).toFixed(3));

  const drift = night ? -185 : -385 + 335 * phase;
  const length = night ? 200 : 292 - 93 * height;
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
  panes(desktop, 979, 495, 185, 107, drift*.44, 56);
  room.style.setProperty('--glass-offset', (night ? 1 : (phase-.5)*10) + 'px');
 }
 document.addEventListener('curtainchange',e=>{aperture=e.detail;projectWindow();});
 opening.addEventListener('input',projectWindow);
 new MutationObserver(projectWindow).observe(document.getElementById('theme'), {childList:true});
 document.addEventListener('visibilitychange', () => { if (!document.hidden) projectWindow(); });
 setInterval(projectWindow,60000);
 projectWindow();

 // Only the thin reflection on framed glass tracks the viewer.
 let pending = 0;
 let offset = 0;
 document.addEventListener('pointermove', event => {
  if (reduced.matches || event.pointerType !== 'mouse' || document.body.classList.contains('zm')) return;
  offset = (limit(event.clientX / innerWidth) - .5) * 16;
  if (!pending) pending = requestAnimationFrame(() => {
   room.style.setProperty('--glass-offset',offset.toFixed(1)+'px');
   pending = 0;
  });
 }, {passive:true});
})();
