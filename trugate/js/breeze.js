(() => {
 const room = document.querySelector('#room-art');
 const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
 let timer;

 function scheduleBreeze(initial = false) {
  clearTimeout(timer);
  room.classList.remove('room-breeze');
  if (document.hidden || reducedMotion.matches) return;

  // Leave the room still between gusts, with a shorter wait after opening it.
  const delay = initial ? 2800 + Math.random() * 3600 : 7900 + Math.random() * 11900;
  timer = setTimeout(() => {
   const direction = Math.random() < .5 ? -1 : 1;
   const strength = .55 + Math.random() * .45;
   room.style.setProperty('--breeze-plant', `${direction * strength * 1.1}deg`);
   room.style.setProperty('--breeze-curtain-left', `${direction * strength * .61}deg`);
   room.style.setProperty('--breeze-curtain-right', `${direction * strength * .43}deg`);
   room.classList.add('room-breeze');
   // Wait for the longest animation (4.2 seconds plus its 320 ms delay).
   timer = setTimeout(scheduleBreeze, 4600);
  }, delay);
 }

 document.addEventListener('visibilitychange', () => scheduleBreeze(true));
 reducedMotion.addEventListener('change', () => scheduleBreeze(true));
 scheduleBreeze(true);
})();
