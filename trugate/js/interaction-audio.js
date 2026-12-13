// Short, locally synthesised sounds. One bank per room audio context.
// Distinct resonances give ceramic, wood, metal and plastic their own timbre.
function createInteractionAudio(context, master) {
 const rate = 32000;
 const bank = new Map();
 const voices = new Set();
 const bus = context.createGain();
 bus.gain.value = 0;
 bus.connect(master);
 const random = (a,b) => a + Math.random()*(b-a);

 function render(name) {
  const data = new Float32Array(rate);
  let end = 0;
  // Damped resonators with an attack short enough to preserve the impact.
  function strike(start, modes, strength=1) {
   const first = Math.round(rate*start);
   for (const [hz,level,decay] of modes) {
    const count = Math.min(data.length-first, Math.ceil(rate*decay*6));
    const phase = 2*Math.PI*hz/rate;
    const damping = Math.exp(-1/(rate*decay));
    let gain = strength*level;
    for (let i=0; i<count; i++) {
     data[first+i] += Math.sin(phase*i)*gain*Math.min(1,i/9);
     gain *= damping;
    }
    end = Math.max(end, first+count);
   }
  }

  // Friction: a moving band of noise, with a short attack and a softer tail.
  function brush(start, seconds, low, high, level, attack=.23) {
   const first = Math.round(rate*start);
   const count = Math.min(data.length-first, Math.round(rate*seconds));
   let fast = 0, slow = 0;
   const a = 1-Math.exp(-2*Math.PI*low/rate);
   const b = 1-Math.exp(-2*Math.PI*high/rate);
   for (let i=0; i<count; i++) {
    const u = i/count;
    const noise = random(-1,1);
    slow += a*(noise-slow);
    fast += b*(1-.32*u)*(noise-fast);
    const env = u < attack ? u/attack : ((1-u)/(1-attack))**2;
    data[first+i] += (fast-slow)*level*env;
   }
   end = Math.max(end,first+count);
  }

  const wood = [[124,.21,.046],[212,.13,.033],[393,.082,.017],[724,.032,.012]];
  const latch = [[604,.16,.009],[1320,.12,.006],[3205,.116,.012],[4690,.057,.007]];
  const china = [[893,.07,.038],[1705,.139,.076],[2758,.095,.104],[3981,.074,.056],[6043,.032,.027]];
  switch (name) {
   case 'key':
   case 'space':
   case 'release': {
    const release = name==='release';
    const weight = release ? .47 : 1;
    brush(0,.017,900,9800,.31*weight,.04);
    strike(0,[[1880,.075,.008],[3650,.055,.009],[6720,.035,.005]],weight);
    brush(.007,.034,220,3800,.32*weight,.035);
    strike(.007,[[390,.155,.015],[668,.09,.011],[1137,.07,.01],[2246,.046,.008]], weight);
    if (name==='space') {
     strike(.011,[[208,.11,.023],[479,.095,.017],[3167,.04,.013]]);
     brush(.018,.023,1200,7200,.18);
    }
    break;
   }
   case 'switchOn':
   case 'switchOff':
    strike(0,latch,.42);
    brush(0,.026,700,6800,.25,.08);
    strike(.037,latch);
    strike(.039,wood,.55);
    brush(.036,.047,480,9500,.43,.025);
    strike(.049,latch,.29);
    break;
   case 'lift':
    brush(0,.084,510,5100,.16);
    strike(.012,china,.42);
    break;
   case 'cup':
    strike(0,wood,.53);
    brush(0,.034,610,6700,.26,.035);
    strike(.001,china);
    strike(.026,china,.39);
    brush(.024,.026,1300,7500,.12,.04);
    break;
   case 'page':
    // Fingertip, flexing paper, then the free edge settling on the stack.
    brush(0,.114,1500,8800,.115);
    brush(.072,.315,520,4400,.21,.46);
    brush(.185,.294,2200,10600,.154,.33);
    for (let j=0;j<22;j++) {
     brush(random(.085,.41),random(.007,.032),1700,9200,random(.04,.165),.09);
    }
    brush(.375,.21,230,3100,.19,.32);
    brush(.49,.109,710,7200,.14,.08);
    strike(.5,wood,.13);
    break;
   case 'cover':
   case 'close':
    brush(0,.35,250,2700,.15,.39);
    brush(.12,.31,850,6250,.084,.38);
    brush(.465,.133,330,4270,.24,.08);
    strike(.482,wood,name==='close' ? .94 : .54);
    break;
   case 'shelf':
   case 'return': {
    const back = name==='return';
    brush(0,.405,105,1460,.34,.36);
    brush(.053,.331,520,3800,.134,.43);
    for (let j=0;j<34;j++) {
     brush(random(.025,.314),random(.008,.041),135,2250,random(.08,.235),.11);
    }
    strike(back ? .358 : .016,wood,back ? .85 : .36);
    brush(back ? .36 : .014,.069,230,2950,.21,.06);
    break;
   }
   case 'notebook':
    brush(0,.16,310,3460,.17);
    strike(.018,wood,.26);
    break;
   case 'desk':
    brush(0,.081,210,4900,.19,.055);
    strike(0,wood,.87);
    strike(.029,wood,.19);
    break;
   default: return null;
  }
  // A few quiet, short reflections put the close sounds in the same room.
  const buffer = context.createBuffer(1,end+1280,rate);
  const pcm = buffer.getChannelData(0);
  for (let i=0; i<end; i++) {
   const sample = data[i];
   pcm[i] += sample;
   pcm[i+317] += sample*.094;
   pcm[i+613] -= sample*.069;
   pcm[i+1109] += sample*.043;
  }
  return buffer;
 }

 function play(name, delay=0) {
  if (voices.size>=16) return;
  if (!bank.has(name)) bank.set(name,render(name));
  const buffer = bank.get(name);
  if (!buffer) return;
  const source = context.createBufferSource();
  const gain = context.createGain();
  source.buffer = buffer;
  const pitch = {switchOff:.83, switchOn:1.06, space:.88, release:1.2, close:.88};
  source.playbackRate.value = (pitch[name] || 1) * random(.962,1.038);
  const strength = {page:1.32, cover:1.14, lift:1.15, key:.94};
  gain.gain.value = random(.85,1) * (strength[name] || 1);
  source.connect(gain).connect(bus);
  voices.add(source);
  source.onended = () => {
   voices.delete(source);
   source.disconnect();
   gain.disconnect();
  };
  source.start(context.currentTime+delay);
 }

 function level(value) {
  const now = context.currentTime;
  bus.gain.setTargetAtTime(value,now,.009);
  if (!value) {
   for (const voice of voices) voice.stop(now+.025);
  }
 }
 return {play,level};
}
