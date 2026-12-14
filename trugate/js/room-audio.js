(() => {
 const dialog = document.querySelector('#audio-room');
 const headphones = document.querySelector('#headphonehit');
 const enabled = document.querySelector('#room-audio-enabled');
 const spatial = document.querySelector('#room-spatial');
 let listener=roomCamera||initialRoomCamera(getRoomViewport());
 const volume = document.querySelector('#room-audio-volume');
 const effectsVolume = document.querySelector('#interaction-volume');
 const samples = dialog.querySelectorAll('[data-sound]');
 const bootButton = document.querySelector('#room-audio-test');
 const windowOpening = document.querySelector('#window-opening');
 const status = document.querySelector('#room-audio-status');
 const storageKey = 'tg_room_audio_v1';
 const AudioContext = window.AudioContext || window.webkitAudioContext;
 const nature = document.querySelector('#nature-volume');
 const mirror = document.querySelector('#nature-window');
 const sceneLabel = document.querySelector('#nature-scene');
 const weatherLabel = document.querySelector('#nature-weather');
 const detail = document.querySelector('#nature-detail');
 const statusText = 'Tukar waktu melalui Kaca → Pratonton cahaya. Pilih cuaca di tingkap.';
 const descriptions = {
  dawn:'Burung mula bersahut di celah bunyi air.',
  morning:'Kicauan pagi dan aliran air di lembah.',
  daylight:'Angin pada dedaun dan burung di kejauhan.',
  golden:'Bunyi merbuk dan serangga petang.',
  twilight:'Katak di tepi air dan cengkerik senja.',
  night:'Cengkerik dan katak di lembah yang sunyi.'
 };
 let sound, packFailed=false, sleepTimer;

 try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  enabled.checked = saved?.enabled === true;
  if (typeof saved?.spatial==='boolean') spatial.checked=saved.spatial;
  if (Number.isFinite(saved?.volume)) volume.value = saved.volume;
  if (Number.isFinite(saved?.nature)) nature.value = saved.nature;
  if (Number.isFinite(saved?.effects)) effectsVolume.value = saved.effects;
  if (Number.isFinite(saved?.opening)) windowOpening.value = saved.opening;
 } catch {
  // The scene also works when browser storage is unavailable.
 }

 function save() {
  try {
   localStorage.setItem(storageKey, JSON.stringify({
    enabled: enabled.checked,
    spatial: spatial.checked,
    volume: +volume.value,
    opening: +windowOpening.value,
    effects: +effectsVolume.value,
    nature: +nature.value,
   }));
  } catch {
   // Keep the current settings for this visit.
  }
 }

 function createAudio() {
  const context = new AudioContext();
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);

  const outside = context.createBiquadFilter();
  outside.type = 'lowpass';
  outside.Q.value = -.5;
  const outsideGain = context.createGain();
  outsideGain.gain.value = 0;
  // Keep the object effects dry. Window filtering and RPM are independent
  // of the listener, so changes of position never restart a sound.
  function spatialBus(input) {
   const level=context.createGain();
   const pan=context.createStereoPanner?.();
   input.connect(level);
   if (pan) level.connect(pan).connect(master);
   else level.connect(master);
   return {level,pan};
  }
  const valleyBus=spatialBus(outside.connect(outsideGain));

  const noise = context.createBuffer(1, context.sampleRate * 4, context.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  const fan = context.createBufferSource();
  fan.buffer = noise;
  fan.loop = true;
  const fanTone = context.createBiquadFilter();
  fanTone.type = 'lowpass';
  const fanGain = context.createGain();
  fanGain.gain.value = 0;
  fan.connect(fanTone).connect(fanGain);
  const towerBus=spatialBus(fanGain);
  fan.start();

  // Separate filtered layers pass through the same opening as the birds and water.
  function layer(type, frequency, rate) {
   const source = context.createBufferSource();
   source.buffer = noise;
   source.loop = true;
   source.playbackRate.value = rate;
   const filter = context.createBiquadFilter();
   filter.type = type;
   filter.frequency.value = frequency;
   filter.Q.value = .58;
   const level = context.createGain();
   level.gain.value = 0;
   source.connect(filter).connect(level).connect(outside);
   source.start();
   return level.gain;
  }
  const rain = layer('bandpass', 2150, .93);
  const wind = layer('lowpass', 270, .72);
  const effects = globalThis.createInteractionAudio?.(context, master);
  const valley=globalThis.createValleySound?.(context,outside,failed=>{
   packFailed=failed;
   updateWeatherAudio();
  });
  packFailed=!valley;
  return {context, master, valleyBus, towerBus, outside, outsideGain, noise, fanTone, fanGain, rain, wind, effects, valley};
 }

 function outdoorActive() {
  return isPlaying() && +volume.value>0 && +nature.value>0 && document.body.dataset.valleyMotion==='moving';
 }
 function updateWeatherAudio() {
  const {phase='daylight',valleyWeather='clear',valleyMotion}=document.body.dataset;
  const paused=valleyMotion==='paused';
  const storm=valleyWeather==='storm', wet=storm || valleyWeather==='rain';
  sceneLabel.textContent=phaseNames[phase] || 'Suasana lembah';
  weatherLabel.textContent=paused ? 'Dijeda' : storm ? 'Ribut' : wet ? 'Hujan' : 'Cerah';
  detail.textContent=paused ? 'Pilih Mainkan pemandangan di tingkap untuk menyambung bunyi alam.' :
   packFailed ? 'Audio alam asas digunakan. Matikan dan hidupkan semula bunyi untuk mencuba lagi.' :
   storm ? 'Hujan lebat, angin dan guruh selepas kilat.' :
   wet ? 'Rintik hujan pada kaca dan desiran angin.' : descriptions[phase];
  document.querySelector('#nature-level').textContent=nature.value+'%';
  if (!sound) return;
  const time=sound.context.currentTime;
  const playing=outdoorActive();
  sound.valley?.update(playing,phase,valleyWeather);
  // Keep the wind tied to the visual gusts. If the bank is unavailable
  // the filtered rain and wind can still run independently.
  sound.rain.setTargetAtTime(playing && wet && packFailed ? (storm ? .20 : .12) : 0,time,playing ? .48 : .06);
  sound.wind.cancelScheduledValues(time);
  sound.wind.setTargetAtTime(playing ? (storm ? .41 : wet ? .16 : packFailed ? .14 : .048) : 0,time,playing ? .56 : .06);
  if (sound.rumble && (!playing || !storm || matchMedia('(prefers-reduced-motion: reduce)').matches)) {
   const {source, level} = sound.rumble;
   level.gain.cancelScheduledValues(time);
   level.gain.setTargetAtTime(0, time, .035);
   source.stop(time + .2);
   sound.rumble = null;
  }
 }

 function gust(intensity) {
  if (!outdoorActive()) return;
  const weather = document.body.dataset.valleyWeather;
  const time = sound.context.currentTime;
  const base = weather==='storm' ? .41 : weather==='rain' ? .16 : packFailed ? .14 : .048;
  sound.wind.setTargetAtTime(base * (1 + intensity * .85), time, .52);
  sound.wind.setTargetAtTime(base, time + 1.45, .87);
 }

 function thunder(lag) {
  if (!outdoorActive() || document.body.dataset.valleyWeather !== 'storm' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const {context, noise, outside} = sound;
  const start = context.currentTime;
  const source = context.createBufferSource();
  source.buffer = noise;
  const low = context.createBiquadFilter();
  low.type = 'lowpass';
  low.Q.value = 2.2;
  low.frequency.setValueAtTime(245 - 26 * lag, start);
  low.frequency.exponentialRampToValueAtTime(64, start + 3.7);
  const level = context.createGain();
  const peak = 2.15 / Math.max(1.5,lag);
  level.gain.setValueAtTime(.0001, start);
  for (const [time, strength] of [[.08,1],[.43,.39],[.73,.78],[1.42,.31],[1.84,.46],[2.8,.13],[3.86,.0001]]) {
   level.gain.linearRampToValueAtTime(peak * strength, start + time);
  }
  source.connect(low).connect(level).connect(outside);
  sound.rumble = {source, level};
  source.onended = () => {
   if (sound.rumble?.source === source) sound.rumble = null;
   source.disconnect();
   low.disconnect();
   level.disconnect();
  };
  source.start(start, 0, 3.9);
 }

 function isPlaying() {
  return sound?.context.state === 'running' && enabled.checked && !document.hidden;
 }

 function listenAt(pose) {
  listener=pose;
  if (!sound || !isPlaying() || !spatial.checked) return;
  mixPosition();
 }
 function mixPosition() {
  if (!sound) return;
  const time=sound.context.currentTime;
  const {x,y,zoom}=listener;
  const detail=clamp(Math.log2(Math.max(1,zoom))/1.65,0,1);
  function locate(bus,sourceX,sourceY,range,boost) {
   const dx=sourceX-x, dy=sourceY-y;
   const near=1/(1+(dx*dx+dy*dy)/(range*range));
   const gain=spatial.checked ? 1+detail*((boost+.52)*near-.52) : 1;
   const pan=spatial.checked ? .48*Math.tanh(dx*(.8+detail)/440) : 0;
   bus.level.gain.setTargetAtTime(gain,time,.065);
   bus.pan?.pan.setTargetAtTime(pan,time,.072);
  }
  locate(sound.valleyBus,1228,234,300,.47);
  locate(sound.towerBus,488,430,205,.56);
 }
 spatial.addEventListener('change',()=>{mixPosition();save();});

 function updateFan() {
  if (!sound) return;
  const rpm = +document.querySelector('#pc-rpm').value;
  const time = sound.context.currentTime;
  sound.fanTone.frequency.setTargetAtTime(100 + rpm / 7, time, .12);
  sound.fanGain.gain.setTargetAtTime(
   document.body.classList.contains('room-powered') ? .016 + rpm / 100000 : 0, time, .14
  );
 }

 function updateEffects() {
  const amount = +effectsVolume.value;
  const audible = enabled.checked && +volume.value > 0;
  document.querySelector('#interaction-level').textContent = amount + '%';
  for (const button of samples) button.disabled = !audible || !amount;
  bootButton.disabled = !audible;
  sound?.effects?.level(isPlaying() && audible ? amount / 100 : 0, +volume.value / 100);
  if (!AudioContext) return;
  if (!enabled.checked) status.textContent = 'Pilih “Hidupkan bunyi” untuk mencuba audio bilik.';
  else if (!+volume.value) status.textContent = 'Naikkan kelantangan utama untuk mendengar bunyi.';
  else if (!amount) status.textContent = 'Bunyi interaksi dimatikan.';
  else status.textContent = statusText;
 }

 function effect(name, delay = 0) {
  if (!enabled.checked || !+volume.value || !+effectsVolume.value || document.hidden) return;
  if (isPlaying()) sound.effects?.play(name,delay);
 }

 function updateVolume() {
  updateEffects();
  document.querySelector('#room-audio-level').textContent = `${volume.value}%`;
  if (sound) {
   updateWeatherAudio();
   sound.master.gain.setTargetAtTime(isPlaying() ? +volume.value / 100 : 0, sound.context.currentTime, .045);
   clearTimeout(sleepTimer);
   if (!enabled.checked || document.hidden) {
    sleepTimer=setTimeout(()=>{
     if ((!enabled.checked || document.hidden) && sound.context.state==='running')
      sound.context.suspend().catch(()=>{});
    },290);
   }
  }
 }

 function updateWindow() {
  const percent = +windowOpening.value;
  const fraction = percent / 100;
  const label = percent === 0 ? 'Tutup' : percent === 100 ? 'Buka penuh' : `${percent}% terbuka`;
  mirror.value=windowOpening.value;
  mirror.setAttribute('aria-valuetext',label);
  document.querySelector('#nature-opening').textContent=label;
  document.querySelector('#window-opening-value').textContent = label;
  windowOpening.setAttribute('aria-valuetext', label);
  document.body.style.setProperty('--sash-travel', `${-169 * fraction}px`);
  document.body.style.setProperty('--vista-sash-travel', `${-100 * fraction}%`);
  if (sound) {
   const time = sound.context.currentTime;
   sound.outside.frequency.setTargetAtTime(1120 + 9300 * fraction,time,.14);
   sound.outsideGain.gain.setTargetAtTime((.38 + .62*fraction)*Number(nature.value)/100,time,.07);
  }
 }

 function tone(destination, start, length, pitch, endPitch, gain, type = 'sine') {
  const {context} = sound;
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(pitch, start);
  oscillator.frequency.exponentialRampToValueAtTime(endPitch, start + length);
  envelope.gain.setValueAtTime(.0001, start);
  envelope.gain.exponentialRampToValueAtTime(gain, start + .02);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + length);
  oscillator.connect(envelope).connect(destination);
  oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
  oscillator.start(start);
  oscillator.stop(start + length);
 }

 function finishSession() {
  if (!isPlaying() || !enabled.checked || document.hidden || !+effectsVolume.value) return;
  for (const [i,pitch] of [659.25,987.77,1318.51].entries())
   tone(sound.master,sound.context.currentTime+.04+i*.19,1.15,pitch,pitch,.09*effectsVolume.value/100);
 }
 function boot() {
  if (!isPlaying()) return;
  const {context, master} = sound;
  const start = context.currentTime + .025;
  for (const [index, pitch] of [392, 523.25, 659.25, 783.99].entries()) {
   tone(master, start + index * .095, .62, pitch, pitch, .12);
  }
  tone(master, start, .8, 261.63, 261.63, .045, 'triangle');
 }

 async function enableAudio() {
  if (!enabled.checked || !AudioContext || document.hidden) return false;
  clearTimeout(sleepTimer);
  try {
   sound ??= createAudio();
   if (sound.context.state !== 'running') await sound.context.resume();
   updateVolume();
   updateFan();
   mixPosition();
   updateWindow();
   if (!enabled.checked || document.hidden) return false;
   return isPlaying();
  } catch {
   status.textContent = 'Bunyi belum dapat dimainkan dalam pelayar ini.';
   return false;
  }
 }

 function openSettings() {
  if (mode || ov || dialog.open) return;
  dialog.showModal();
 }

 headphones.addEventListener('click', openSettings);
 headphones.addEventListener('keydown', event => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  if (!event.repeat) openSettings();
 });
 dialog.addEventListener('close', () => headphones.focus({preventScroll: true}));
 enabled.addEventListener('change', () => {
  if (enabled.checked) enableAudio();
  else updateVolume();
  save();
 });
 bootButton.addEventListener('click', async () => {
  if (await enableAudio()) boot();
 });
 for (const button of samples) {
  button.addEventListener('click', async () => {
   if (!await enableAudio()) return;
   effect(button.dataset.sound);
   if (button.dataset.sound === 'key') effect('release', .093);
  });
 }
 effectsVolume.addEventListener('input', updateEffects);
 effectsVolume.addEventListener('change', save);
 volume.addEventListener('input', updateVolume);
 volume.addEventListener('change', save);
 nature.addEventListener('input',()=>{
  updateWeatherAudio();
  updateWindow();
 });
 nature.addEventListener('change',save);
 mirror.addEventListener('input',()=>{
  windowOpening.value=mirror.value;
  windowOpening.dispatchEvent(new Event('input',{bubbles:true}));
 });
 mirror.addEventListener('change',save);
 windowOpening.addEventListener('input', updateWindow);
 windowOpening.addEventListener('change', save);
 document.addEventListener('visibilitychange', () => {
  if (!document.hidden && sound && enabled.checked) enableAudio();
  else updateVolume();
 });

 // Browsers require a gesture, including after reloading saved audio settings.
 for (const event of ['pointerdown', 'keydown']) {
  document.addEventListener(event, () => {
   if (enabled.checked && !isPlaying()) enableAudio();
  }, {capture: true});
 }

 if (!AudioContext) {
  enabled.checked = false;
  enabled.disabled = true;
  spatial.disabled = true;
  nature.disabled = true;
  effectsVolume.disabled = true;
  volume.disabled = true;
  status.textContent = 'Pelayar ini tidak menyokong audio bilik.';
 }
 document.addEventListener('valleychange', updateWeatherAudio);
 document.addEventListener('roomtimechange',updateWeatherAudio);
 globalThis.roomAudio = {listenAt, updateFan, boot, gust, thunder, effect, finishSession};
 updateVolume();
 updateWindow();
 updateWeatherAudio();
})();
