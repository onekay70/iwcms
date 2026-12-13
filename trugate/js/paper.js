// A page is a chain of short sections of equal length. Integrating their
// tangent angles keeps the spine fixed without stretching the printed text.
function turnPaper(leaf, forward, skip) {
 const interrupted = !!leaf.stopBend;
 leaf.stopBend?.();
 if (skip || interrupted || !leaf.animate) return;
 const width = parseFloat(document.querySelector('#bk').style.getPropertyValue('--pw'));
 if (!width) return;
 const count = width < 260 ? 8 : 12;
 const step = width / count;
 const faces = Array.from(leaf.children, face => {
  const copy = face.cloneNode(true);
  // Keep one accessible copy of each guestbook control in the live document.
  copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  return copy;
 });
 const sections = [];
 const fragment = document.createDocumentFragment();
 for (let i=0; i<count; i++) {
  const band = document.createElement('div');
  band.className = 'paper-slice';
  band.inert = true;
  band.setAttribute('aria-hidden','true');
  band.style.width = (step + .65) + 'px';
  for (const [side,face] of faces.entries()) {
   const panel = document.createElement('div');
   panel.className = side ? 'paper-side reverse' : 'paper-side';
   const print = face.cloneNode(true);
   print.style.left = (side ? (i+1)*step-width+.65 : -i*step) + 'px';
   const shade = document.createElement('div');
   shade.className = 'paper-shade';
   panel.append(print,shade);
   band.append(panel);
  }
  fragment.append(band);
  sections.push({band, keys:[], shadows:[]});
 }
 leaf.append(fragment);
 leaf.classList.add('bending');
 const timing = {duration:680, easing:'cubic-bezier(.35,.04,.20,1)', fill:'both'};
 const animations = [];
 for (let k=0; k<=16; k++) {
  const phase = k / 16;
  const bend = Math.sin(phase * Math.PI) * (forward ? 1 : -1);
  let x=0, z=0;
  for (const [i, section] of sections.entries()) {
   const u = (i+.5)/count;
   const angle = (u-.5) * 1.36 * bend;
   section.keys.push({transform:`translate3d(${x}px,0,${z}px) rotateY(${angle}rad)`});
   section.shadows.push({opacity:Math.abs(bend)*(.05+.21*(1-u)**2)});
   x += step * Math.cos(angle);
   z -= step * Math.sin(angle);
  }
 }
 const rotation = [{transform:'rotateY(0deg)'},{transform:'rotateY(-180deg)'}];
 const hinge = leaf.animate(forward ? rotation : rotation.reverse(),timing);
 animations.push(hinge);
 for (const {band,keys,shadows} of sections) {
  animations.push(band.animate(keys,timing));
  for (const side of band.children) {
   animations.push(side.lastElementChild.animate(shadows,timing));
  }
 }
 function finish() {
  if (leaf.stopBend !== finish) return;
  delete leaf.stopBend;
  for (const {band} of sections) band.remove();
  for (const animation of animations) animation.cancel();
  leaf.classList.remove('bending');
 }
 leaf.stopBend = finish;
 hinge.onfinish = finish;
}
function settlePaper() {
 document.querySelectorAll('.leaf.bending').forEach(leaf => leaf.stopBend?.());
}
addEventListener('resize', settlePaper);
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', settlePaper);
