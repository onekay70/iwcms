(() => {
 const trigger = document.querySelector('#towerhit');
 const dialog = document.querySelector('#pc-settings');
 const speed = dialog.querySelector('#pc-rpm');
 const color = dialog.querySelector('#pc-rgb');
 const value = dialog.querySelector('#pc-rpm-value');
 const powerStatus = dialog.querySelector('#pc-power-status');
 const presets = dialog.querySelectorAll('[data-pc-rpm]');
 const storageKey = 'tg_pc_fans_v1';
 const rpmFormat = new Intl.NumberFormat('ms-MY');

 try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Number.isInteger(saved?.rpm) && saved.rpm >= +speed.min && saved.rpm <= +speed.max) {
   speed.value = saved.rpm;
  }
  if (/^#[0-9a-f]{6}$/i.test(saved?.color)) color.value = saved.color;
 } catch {
  // The controls also work in browsers without local storage access.
 }

 function updateFans() {
  const rpm = +speed.value;
  const style = document.body.style;
  globalThis.roomAudio?.updateFan();
  value.textContent = `${rpmFormat.format(rpm)} RPM`;
  speed.setAttribute('aria-valuetext', value.textContent);
  // Keep rotations readable on screen while preserving the relative speed.
  style.setProperty('--pc-spin-duration', `${920 * 1800 / rpm}ms`);
  style.setProperty('--pc-rgb', color.value);
  style.setProperty('--pc-rgb-highlight', `color-mix(in srgb, ${color.value}, white 46%)`);
  style.setProperty('--pc-rgb-shadow', `color-mix(in srgb, ${color.value}, #090d17 48%)`);
  for (const preset of presets) {
   preset.setAttribute('aria-pressed', String(+preset.dataset.pcRpm === rpm));
  }
 }

 function saveFans() {
  try {
   localStorage.setItem(storageKey, JSON.stringify({rpm: +speed.value, color: color.value}));
  } catch {
   // Leave the live settings active for this page.
  }
 }

 function openFanSettings() {
  if (mode || ov || dialog.open) return;
  powerStatus.textContent = document.body.classList.contains('room-powered')
   ? 'Simulasi aktif'
   : 'PC dimatikan. Tetapan digunakan bila PC dihidupkan.';
  dialog.showModal();
 }

 trigger.addEventListener('click', openFanSettings);
 trigger.addEventListener('keydown', event => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  if (!event.repeat) openFanSettings();
 });
 dialog.addEventListener('close', () => trigger.focus({preventScroll: true}));
 dialog.addEventListener('input', updateFans);
 dialog.addEventListener('change', saveFans);
 for (const preset of presets) {
  preset.addEventListener('click', () => {
   speed.value = preset.dataset.pcRpm;
   updateFans();
   saveFans();
  });
 }
 updateFans();
})();
