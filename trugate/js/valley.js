// Both windows look into the same SVG landscape and share its weather clock.
(() => {
 const body = document.body;
 const control = document.querySelector('#garden-play');
 const condition = document.querySelector('#valley-condition');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const connection = navigator.connection;
 const motionDefault = () => !reduced.matches && !connection?.saveData;
 let enabled = motionDefault();
 let weather = 'clear';
 let timer = 0;
 let started = 0;
 const interval = (min, max) => (min + Math.random() * (max - min)) * 1000;
 let remaining = interval(85, 180);

 function updateView() {
  const clock = new Date();
  const hour = roomHourMYT() + clock.getUTCMinutes() / 60;
  const mist = Math.max(0, 1 - Math.abs(hour - 8) / 2);
  body.style.setProperty('--morning-mist', mist.toFixed(3));
  body.dataset.valleyWeather = weather;
  condition.textContent = weather === 'storm' ? 'Ribut' : weather === 'rain' ? 'Hujan'
   : mist > .12 && !body.classList.contains('night') ? 'Kabus pagi' : 'Cerah';
 }

 function advanceWeather() {
  timer = 0;
  if (weather === 'clear') {
   weather = 'rain';
   remaining = interval(25, 55);
  } else if (weather === 'rain' && Math.random() < .32) {
   weather = 'storm';
   remaining = interval(18, 38);
  } else {
   weather = 'clear';
   remaining = interval(100, 260);
  }
  updateView();
  schedule();
 }

 function schedule() {
  if (timer) {
   clearTimeout(timer);
   remaining = Math.max(0, remaining - (performance.now() - started));
   timer = 0;
  }
  const running = enabled && !document.hidden;
  body.dataset.valleyMotion = running ? 'moving' : 'paused';
  control.textContent = enabled ? 'Jeda pemandangan' : 'Mainkan pemandangan';
  if (running) {
   started = performance.now();
   timer = setTimeout(advanceWeather, remaining);
  }
 }
 control.addEventListener('click', () => { enabled = !enabled; schedule(); });
 function syncPreference() { enabled = motionDefault(); schedule(); }
 reduced.addEventListener('change', syncPreference);
 connection?.addEventListener('change', syncPreference);
 document.addEventListener('visibilitychange', () => { updateView(); schedule(); });
 new MutationObserver(updateView).observe(body, {attributes:true, attributeFilter:['class']});
 setInterval(updateView, 60_000);
 updateView();
 schedule();
})();
