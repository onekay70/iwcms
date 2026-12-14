// A page is a chain of short sections of equal length. Integrating their
// tangent angles keeps the spine fixed without stretching the printed text.
let paperGeometry, lastSheet;
function paperKeys(width, count, forward) {
 if (paperGeometry?.width!==width) paperGeometry={width};
 const key=forward?'next':'prev';
 if (paperGeometry[key]) return paperGeometry[key];
 const step=width/count;
 const sections=Array.from({length:count},()=>({keys:[],shadows:[]}));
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
 return paperGeometry[key]=sections;
}

// Retain at most one detached spread. Guest entries can change asynchronously
// so they always receive fresh copies.
function paperBands(leaf,width,count) {
 if (lastSheet?.leaf===leaf && lastSheet.width===width) return lastSheet.bands;
 lastSheet=null;
 const step=width/count;
 const faces = Array.from(leaf.children, face => {
  const copy = face.cloneNode(true);
  // Keep one accessible copy of each guestbook control in the live document.
  copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  return copy;
 });
 const bands = [];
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
  bands.push(band);
 }
 if (!CB?.guest) lastSheet={leaf,width,bands};
 return bands;
}

function turnPaper(leaf, forward, skip) {
 const interrupted = !!leaf.stopBend;
 leaf.stopBend?.();
 if (skip || interrupted || !leaf.animate || document.body?.dataset?.motionLoad==='high') return;
 const width = parseFloat(document.querySelector('#bk').style.getPropertyValue('--pw'));
 if (!width) return;
 // Keep the bend on a single accelerated hinge for complex guest lists
 // or when several pages turn in quick succession.
 if (leaf.querySelectorAll('*').length>54 || document.querySelector('.leaf.bending')) return;
 const count = width < 260 || document.body?.dataset?.motionTier==='light' ? 6 : 9;
 const sections=paperKeys(width,count,forward);
 const bands=paperBands(leaf,width,count);
 leaf.append(...bands);
 leaf.classList.add('bending');
 const timing = {duration:680, easing:'cubic-bezier(.35,.04,.20,1)', fill:'both'};
 const animations = [];
 const rotation = [{transform:'rotateY(0deg)'},{transform:'rotateY(-180deg)'}];
 const hinge = leaf.animate(forward ? rotation : rotation.reverse(),timing);
 animations.push(hinge);
 for (const [i,band] of bands.entries()) {
  const {keys,shadows}=sections[i];
  animations.push(band.animate(keys,timing));
  for (const side of band.children) {
   animations.push(side.lastElementChild.animate(shadows,timing));
  }
 }
 function finish() {
  if (leaf.stopBend !== finish) return;
  delete leaf.stopBend;
  for (const band of bands) band.remove();
  for (const animation of animations) animation.cancel();
  leaf.classList.remove('bending');
 }
 leaf.stopBend = finish;
 hinge.onfinish = finish;
}
function settlePaper() {
 lastSheet=null;
 paperGeometry=null;
 document.querySelectorAll('.leaf.bending').forEach(leaf => leaf.stopBend?.());
}
addEventListener('resize', settlePaper);
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', settlePaper);
