// Idle performance governor (v68).
// The room is a large SVG with many decorative CSS animations. On slow phones or
// PCs each animated frame can repaint a big area, so the page stays "busy" even
// when nobody touches it. This watches the real frame rate while idle and, only
// if it is poor, pauses decorative layers in steps (data-perf = 1, 2, 3).
// It never touches interaction, camera, clock text or audio. Tier is remembered
// for the session. Add ?perf=0 to disable or ?perf=1|2|3 to force a tier.
(() => {
 const body = document.body;
 // Colon blink without a CSS animation (see css/perf.css). Runs regardless of ?perf.
 setInterval(() => { if (!document.hidden) body.classList.toggle('colon-dim'); }, 1000);
 const q = /[?&]perf=(\d)/.exec(location.search);
 if (q && q[1] === '0') return;
 const MAX = 3;
 let tier = 0, bad = 0, good = 0, timer = 0, running = false;
 try { tier = Math.min(MAX, +sessionStorage.getItem('itg-perf') || 0); } catch (e) {}
 const nav = navigator, conn = nav.connection;
 if (!tier && (conn?.saveData || (nav.deviceMemory > 0 && nav.deviceMemory <= 2))) tier = 1;
 if (q) tier = Math.min(MAX, +q[1]);
 // Rules are injected (not in a stylesheet) so they can reach the valley artwork
 // that is cloned through <use>. !important beats the original animation shorthands.
 const PARTICLES = '.mote,.steam,.plant-blade,.flock,.glider,.wings,.ripple,.fine-fall,.firefly-drift,.firefly-pulse,.rain-current';
 const ALL = PARTICLES + ',.valley-drift,.fog-current,.lantern-flame,.fan-spin,.window-curtain,.curtain-draft,.running-drop,#hdd,' +
  ':is(#room-art,#window-model,#highland-valley) *';
 const sheet = document.createElement('style');
 sheet.id = 'perf-anim';
 document.head.append(sheet);
 let hold = false;
 const css = sel => sel + '{animation:none!important}';
 const refresh = () => {
  sheet.textContent = tier >= 2 || hold ? css(ALL) : tier === 1 ? css(PARTICLES) : '';
 };
 // While a full-screen panel covers the room (book, gallery, archive, command
 // centre, vista) or the monitor has settled, nothing behind it needs to animate.
 const covered = () => body.classList.contains('monitor-settled') ||
  !!document.querySelector('#bv.show,#gal.show,#arch.show,#cc.show,#vista.show');
 const watch = () => { const h = covered(); if (h !== hold) { hold = h; refresh(); } };
 const mo = new MutationObserver(watch);
 mo.observe(body, { attributes: true, attributeFilter: ['class'] });
 for (const id of ['bv','gal','arch','cc','vista']) {
  const el = document.getElementById(id);
  if (el) mo.observe(el, { attributes: true, attributeFilter: ['class'] });
 }
 const apply = () => {
  refresh();
  body.dataset.perf = tier ? String(tier) : '';
  try { sessionStorage.setItem('itg-perf', String(tier)); } catch (e) {}
 };
 apply();
 if (q) return;

 // Average frame rate over `ms`, ignoring windows where the user is interacting
 // or the tab is hidden (returns null).
 let lastInput = 0;
 for (const ev of ['pointerdown','wheel','keydown','touchstart'])
  addEventListener(ev, () => { lastInput = performance.now(); }, { passive: true, capture: true });
 const measure = ms => new Promise(res => {
  let n = 0, t0 = 0, worst = 0, prev = 0;
  const f = now => {
   if (document.hidden || now - lastInput < 1500 || body.classList.contains('moving-camera')) return res(null);
   if (!t0) t0 = now;
   if (prev) worst = Math.max(worst, now - prev);
   prev = now; n++;
   if (now - t0 >= ms) return res({ fps: n * 1000 / (now - t0), worst });
   requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
 });
 async function cycle() {
  if (running || document.hidden) return schedule(4000);
  running = true;
  const r = await measure(2000);
  running = false;
  if (r) {
   // A display may be capped below 60Hz, so judge relative to what we see at best.
   const poor = r.fps < 38 || r.worst > 120;
   const fine = r.fps >= 52 && r.worst < 60;
   if (poor) { bad++; good = 0; } else if (fine) { good++; bad = 0; } else { bad = good = 0; }
   if (bad >= 2 && tier < MAX) { tier++; bad = 0; apply(); }
  }
  // Check quickly after a change, then relax; stop polling once stable at top
  // quality for a while so a healthy device pays nothing.
  if (tier === MAX) return;
  if (!tier && good >= 3) return;
  schedule(r ? (bad ? 1200 : 6000) : 3000);
 }
 function schedule(ms) { clearTimeout(timer); timer = setTimeout(cycle, ms); }
 addEventListener('load', () => schedule(2500));
 document.addEventListener('visibilitychange', () => { if (!document.hidden) { bad = 0; schedule(2500); } });
})();

// Hover/focus mirrors. These used to be :has() rules on big ancestors such as
// #stage, which made the browser re-check ~300 SVG nodes whenever anything inside
// them changed (traced: ~2,200 elements restyled per frame while zooming).
(() => {
 const pairs = [['lamphit','lampsw'],['winhit','window-frame-highlight'],
  ['toolhit','keyboard-deck'],['guestbookhit','desk-notebook-art']];
 for (const [hit, target] of pairs) {
  const h = document.getElementById(hit), t = document.getElementById(target);
  if (!h || !t) continue;
  const on = () => t.classList.add('hit-on');
  const off = () => { if (!h.matches(':hover,:focus-visible')) t.classList.remove('hit-on'); };
  h.addEventListener('pointerenter', on); h.addEventListener('pointerleave', off);
  h.addEventListener('focus', () => { if (h.matches(':focus-visible')) { on(); t.classList.toggle('hit-focus', hit === 'guestbookhit'); } });
  h.addEventListener('blur', () => { t.classList.remove('hit-focus'); off(); });
  if (hit === 'guestbookhit')
   new MutationObserver(() => t.classList.toggle('hit-out', h.classList.contains('out')))
    .observe(h, { attributes: true, attributeFilter: ['class'] });
  if (hit === 'guestbookhit') t.classList.toggle('hit-out', h.classList.contains('out'));
 }
})();
