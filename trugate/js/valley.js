// Both windows share the weather clock. A manual choice freezes the automatic cycle.
(() => {
 const body = document.body;
 const control = document.querySelector('#garden-play');
 const selector = document.querySelector('#weather-mode');
 const condition = document.querySelector('#valley-condition');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const connection = navigator.connection;
 const motionDefault = () => !reduced.matches && !connection?.saveData;
 let enabled = motionDefault();
 let automaticWeather = 'clear';
 let timer = 0;
 let started = 0;
 const interval = (min, max) => (min + Math.random() * (max - min)) * 1000;
 let remaining = interval(85, 180);
 let lastState = '';

 function updateView() {
  const clock = new Date();
  const hour = roomHourMYT() + clock.getUTCMinutes() / 60;
  const mist = Math.max(0, 1 - Math.abs(hour - 8) / 2);
  body.style.setProperty('--morning-mist', mist.toFixed(3));
  const morning = mist > .12 && !body.classList.contains('night');
  body.classList.toggle('mist-visible', mist>0 && !body.classList.contains('night'));
  const labels = {storm:'Ribut', rain:'Hujan', clear:morning ? 'Kabus pagi' : 'Cerah'};
  condition.textContent = 'Auto · ' + labels[automaticWeather];
 }

 function advanceWeather() {
  timer = 0;
  if (automaticWeather === 'clear') {
   automaticWeather = 'rain';
   remaining = interval(25, 55);
  } else if (automaticWeather === 'rain' && Math.random() < .32) {
   automaticWeather = 'storm';
   remaining = interval(18, 38);
  } else {
   automaticWeather = 'clear';
   remaining = interval(100, 260);
  }
  schedule();
 }

 function schedule() {
  if (timer) {
   clearTimeout(timer);
   remaining = Math.max(0, remaining - (performance.now() - started));
   timer = 0;
  }
  const running = enabled && !document.hidden;
  const auto = selector.value === 'auto';
  const weather = auto ? automaticWeather : selector.value;
  body.dataset.valleyMotion = running ? 'moving' : 'paused';
  body.dataset.valleyWeather = weather;
  control.textContent = enabled ? 'Jeda pemandangan' : 'Mainkan pemandangan';
  updateView();
  if (running && auto) {
   started = performance.now();
   timer = setTimeout(advanceWeather, remaining);
  }
  const key = [weather,running,reduced.matches].join('/');
  if (lastState !== key) {
   lastState = key;
   document.dispatchEvent(new CustomEvent('valleychange', {
    detail: {weather, running, reduced:reduced.matches}
   }));
  }
 }
 selector.addEventListener('change', schedule);
 control.addEventListener('click', () => { enabled = !enabled; schedule(); });
 function syncPreference() { enabled = motionDefault(); schedule(); }
 reduced.addEventListener('change', syncPreference);
 let wasSaving = connection?.saveData;
 connection?.addEventListener('change', () => {
  if (wasSaving === connection.saveData) return;
  wasSaving = connection.saveData;
  syncPreference();
 });
 document.addEventListener('visibilitychange', schedule);
 new MutationObserver(updateView).observe(body, {attributes:true, attributeFilter:['class']});
 setInterval(updateView, 60_000);
 schedule();
})();
