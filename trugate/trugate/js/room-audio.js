(() => {
 const dialog = document.querySelector('#audio-room');
 const headphones = document.querySelector('#headphonehit');
 const enabled = document.querySelector('#room-audio-enabled');
 const volume = document.querySelector('#room-audio-volume');
 const windowOpening = document.querySelector('#window-opening');
 const status = document.querySelector('#room-audio-status');
 const storageKey = 'tg_room_audio_v1';
 const AudioContext = window.AudioContext || window.webkitAudioContext;
 const statusText = 'Bunyi luar ikut suasana siang atau malam dan bukaan tingkap.';
 let sound, outdoorTimer;

 try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  enabled.checked = saved?.enabled === true;
  if (Number.isFinite(saved?.volume)) volume.value = saved.volume;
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
  return {context, master, outside, outsideGain, noise, fanTone, fanGain};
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

 function updateVolume() {
  document.querySelector('#room-audio-level').textContent = `${volume.value}%`;
  if (sound) {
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
   status.textContent = statusText;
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
 document.querySelector('#room-audio-test').addEventListener('click', async () => {
  enabled.checked = true;
  save();
  if (await enableAudio()) boot();
 });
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
  document.querySelector('#room-audio-test').disabled = true;
  status.textContent = 'Pelayar ini tidak menyokong audio bilik.';
 }
 globalThis.roomAudio = {updateFan, boot};
 updateVolume();
 updateWindow();
})();
