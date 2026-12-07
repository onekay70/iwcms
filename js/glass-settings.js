(() => {
 const trigger = document.querySelector('#glass-settings-open');
 const dialog = document.querySelector('#glass-settings');
 const slider = document.querySelector('#glass-frost');
 const output = document.querySelector('#glass-frost-value');
 const storageKey = 'tg_glass_frost';

 function applyFrost() {
  const amount = Number(slider.value);
  const fraction = amount / 100;
  document.documentElement.style.setProperty('--glass-blur', `${fraction * 29}px`);
  document.documentElement.style.setProperty('--glass-opacity', String(.66 + fraction * .25));
  output.textContent = `${amount}%`;
  slider.setAttribute('aria-valuetext', amount === 0 ? 'Jernih, 0%' : output.textContent);
 }

 try {
  const saved = localStorage.getItem(storageKey);
  if (saved !== null && /^\d{1,3}$/.test(saved) && +saved <= 100) slider.value = saved;
 } catch {
  // Keep the default when local storage is unavailable.
 }

 trigger.addEventListener('click', () => {
  if (!dialog.open && !mode && !ov) dialog.showModal();
 });
 slider.addEventListener('input', applyFrost);
 slider.addEventListener('change', () => {
  try { localStorage.setItem(storageKey, slider.value); } catch {
   // The selected effect remains active for the current visit.
  }
 });
 applyFrost();
})();
