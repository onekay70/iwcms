(() => {
 const room = document.querySelector('#room-art');
 const opening = document.querySelector('#window-opening');
 const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
 const body = document.body;
 let timer;
 let direction = 1;
 let intensity = .7;

 function updateStrength() {
  const open = Number(opening.value) / 100;
  const weather = body.dataset.valleyWeather;
  const wind = {clear:1, rain:1.65, storm:2.7}[weather];
  const degrees = direction * intensity * wind * (.16 + 1.22 * open);
  room.style.setProperty('--breeze-plant', degrees * .98 + 'deg');
  room.style.setProperty('--breeze-curtain-left', degrees * 1.23 + 'deg');
  room.style.setProperty('--breeze-curtain-right', degrees * .86 + 'deg');
 }

 function scheduleBreeze(first = false) {
  clearTimeout(timer);
  room.classList.remove('room-breeze');
  if (document.hidden || reducedMotion.matches || body.dataset.valleyMotion !== 'moving') return;
  const gap = {clear:9700, rain:3500, storm:950}[body.dataset.valleyWeather];
  const delay = first ? 450 + Math.random() * 800 : gap * (.6 + Math.random());
  timer = setTimeout(() => {
   direction = Math.random() < .65 ? -1 : 1;
   intensity = .65 + Math.random() * .35;
   updateStrength();
   room.classList.add('room-breeze');
   globalThis.roomAudio?.gust(intensity);
   timer = setTimeout(scheduleBreeze, 4600);
  }, delay);
 }

 opening.addEventListener('input', updateStrength);
 document.addEventListener('valleychange', () => scheduleBreeze(true));
 scheduleBreeze(true);
})();
