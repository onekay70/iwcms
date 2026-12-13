(() => {
 const dialog = document.querySelector('#audio-room');
 const headphones = document.querySelector('#headphonehit');
 const enabled = document.querySelector('#room-audio-enabled');
 const volume = document.querySelector('#room-audio-volume');
 const effectsVolume = document.querySelector('#interaction-volume');
 const samples = dialog.querySelectorAll('[data-sound]');
 const bootButton = document.querySelector('#room-audio-test');
 const windowOpening = document.querySelector('#window-opening');
 const status = document.querySelector('#room-audio-status');
 const storageKey = 'tg_room_audio_v1';
 const AudioContext = window.AudioContext || window.webkitAudioContext;
 const statusText = 'Bunyi hujan, angin dan guruh mengikut cuaca dan bukaan tingkap.';
 let sound, outdoorTimer;

 try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  enabled.checked = saved?.enabled === true;
  if (Number.isFinite(saved?.volume)) volume.value = saved.volume;
  if (Number.isFinite(saved?.effects)) effectsVolume.value = saved.effects;
  if (Number.isFinite(saved?.opening)) windowOpening.value = saved.opening;
 } catch {
  // The scene also works when browser storage is unavailable.
 }

 function save() {
  try {
   localStorage.setItem(storageKey, JSON.stringify({
    enabled: enabled.checked,
    volume: +volume.value,
    opening: +windowOpening.value,
    effects: +effectsVolume.value,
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
  const outsideGain = context.createGain();
  outside.connect(outsideGain).connect(master);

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
  fan.connect(fanTone).connect(fanGain).connect(master);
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
  return {context, master, outside, outsideGain, noise, fanTone, fanGain, rain, wind, effects};
 }

 function updateWeatherAudio() {
  if (!sound) return;
  const time = sound.context.currentTime;
  const playing = isPlaying() && document.body.dataset.valleyMotion === 'moving';
  const weather = playing ? document.body.dataset.valleyWeather : 'clear';
  const storm = weather === 'storm';
  const wet = storm || weather === 'rain';
  sound.rain.setTargetAtTime(storm ? .20 : wet ? .12 : 0, time, playing ? .48 : .08);
  sound.wind.cancelScheduledValues(time);
  sound.wind.setTargetAtTime(storm ? .45 : wet ? .19 : 0, time, playing ? .67 : .08);
  if (sound.rumble && (!storm || matchMedia('(prefers-reduced-motion: reduce)').matches)) {
   const {source, level} = sound.rumble;
   level.gain.cancelScheduledValues(time);
   level.gain.setTargetAtTime(0, time, .035);
   source.stop(time + .2);
   sound.rumble = null;
  }
 }

 function gust(intensity) {
  if (!isPlaying()) return;
  const weather = document.body.dataset.valleyWeather;
  if (weather === 'clear') return;
  const time = sound.context.currentTime;
  const base = weather === 'storm' ? .45 : .19;
  sound.wind.setTargetAtTime(base * (1 + intensity * .85), time, .52);
  sound.wind.setTargetAtTime(base, time + 1.45, .87);
 }

 function thunder(lag) {
  if (!isPlaying() || document.body.dataset.valleyWeather !== 'storm' ||
      document.body.dataset.valleyMotion !== 'moving') return;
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
  const peak = 2.6 / lag;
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
  else if (!amount) status.textContent = 'Bunyi interaksi dimatikan. Bunyi latar masih aktif.';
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
   sound.master.gain.setTargetAtTime(isPlaying() ? +volume.value / 100 : 0, sound.context.currentTime, .065);
  }
 }

 function updateWindow() {
  const percent = +windowOpening.value;
  const fraction = percent / 100;
  const label = percent === 0 ? 'Tutup' : percent === 100 ? 'Buka penuh' : `${percent}% terbuka`;
  document.querySelector('#window-opening-value').textContent = label;
  windowOpening.setAttribute('aria-valuetext', label);
  document.body.style.setProperty('--sash-travel', `${-169 * fraction}px`);
  document.body.style.setProperty('--vista-sash-travel', `${-100 * fraction}%`);
  if (sound) {
   const time = sound.context.currentTime;
   sound.outside.frequency.setTargetAtTime(520 + 7100 * fraction, time, .16);
   sound.outsideGain.gain.setTargetAtTime(.17 + .83 * fraction, time, .16);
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

 function outdoorNoise(start, water) {
  const {context, outside, noise} = sound;
  const source = context.createBufferSource();
  source.buffer = noise;
  const filter = context.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = water ? 640 : 310;
  filter.Q.value = water ? .67 : .45;
  const envelope = context.createGain();
  const duration = water ? 2.8 : 3.2;
  envelope.gain.setValueAtTime(.0001, start);
  envelope.gain.exponentialRampToValueAtTime(water ? .13 : .085, start + .65);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
  source.connect(filter).connect(envelope).connect(outside);
  source.onended = () => { source.disconnect(); filter.disconnect(); envelope.disconnect(); };
  source.start(start, Math.random() * (noise.duration - duration), duration);
 }

 function playOutdoorMoment() {
  if (document.body.dataset.valleyWeather !== 'clear' || document.body.dataset.valleyMotion === 'paused') return;
  const {context, outside} = sound;
  const start = context.currentTime + .04;
  const kind = Math.random();
  if (kind < .31) {
   outdoorNoise(start, kind < .18);
   return;
  }
  const night = document.body.classList.contains('night');
  const count = 2 + Math.floor(Math.random() * 4);
  const pitch = night ? 2650 + Math.random() * 550 : 1050 + Math.random() * 850;
  for (let i = 0; i < count; i++) {
   const time = start + i * (night ? .21 : .16) + Math.random() * .045;
   if (night) {
    tone(outside, time, .065, pitch, pitch * 1.035, .085, 'triangle');
    tone(outside, time + .071, .06, pitch, pitch * 1.045, .06, 'triangle');
   } else {
    tone(outside, time, .11, pitch, pitch * 1.58, .095);
    tone(outside, time + .068, .125, pitch * 1.58, pitch * .96, .064);
   }
  }
 }

 function scheduleOutdoor(initial = false) {
  clearTimeout(outdoorTimer);
  if (!isPlaying()) return;
  const delay = initial ? 1300 + Math.random() * 2800 : 6000 + Math.random() * 12500;
  outdoorTimer = setTimeout(() => {
   if (!isPlaying()) return;
   playOutdoorMoment();
   scheduleOutdoor();
  }, delay);
 }

 async function enableAudio() {
  if (!enabled.checked || !AudioContext || document.hidden) return false;
  const needsStart = !isPlaying();
  try {
   sound ??= createAudio();
   if (sound.context.state !== 'running') await sound.context.resume();
   updateVolume();
   updateFan();
   updateWindow();
   if (needsStart) scheduleOutdoor(true);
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
  else { updateVolume(); scheduleOutdoor(); }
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
 windowOpening.addEventListener('input', updateWindow);
 windowOpening.addEventListener('change', save);
 document.addEventListener('visibilitychange', () => {
  updateVolume();
  scheduleOutdoor(true);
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
  effectsVolume.disabled = true;
  volume.disabled = true;
  status.textContent = 'Pelayar ini tidak menyokong audio bilik.';
 }
 document.addEventListener('valleychange', updateWeatherAudio);
 globalThis.roomAudio = {updateFan, boot, gust, thunder, effect, finishSession};
 updateVolume();
 updateWindow();
})();
