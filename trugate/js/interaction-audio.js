// One local WAV and a bank of synthesised effects per audio context.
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

  // Band-limited texture, with irregular pressure changes instead of
  // a constant hiss. Normalise the excitation across centre frequencies.
  function fibre(start, seconds, hz, q, level, peak) {
   const from = Math.round(start*rate);
   const count = Math.min(data.length-from,Math.round(seconds*rate));
   const omega = 2*Math.PI*hz/rate;
   const alpha = Math.sin(omega)/(2*q);
   const b = alpha/(1+alpha);
   const a1 = 2*Math.cos(omega)/(1+alpha), a2 = (1-alpha)/(1+alpha);
   const scale = level/Math.sqrt(b);
   let x1=0,x2=0,y1=0,y2=0,pressure=.8,target=.8;
   for(let i=0;i<count;i++) {
    if(i%137===0) target=random(.42,1);
    pressure += (target-pressure)*.036;
    const x=random(-1,1);
    const y=b*(x-x2)+a1*y1-a2*y2;
    x2=x1; x1=x; y2=y1; y1=y;
    const t=i/count;
    const u=t<peak?t/peak:(1-t)/(1-peak);
    data[from+i]+=scale*y*pressure*u*u*(3-2*u);
   }
   end=Math.max(end,from+count);
  }
  function flex(at,hz,level) {
   // A buckling sheet produces several closely spaced, dull transients.
   for(let j=0;j<3;j++) {
    const t=at+j*random(.007,.013);
    fibre(t,random(.027,.052),hz*random(.77,1.23),1.12,level/(1+j*.48),.14);
    fibre(t,.022,hz*2.8,.92,level*.43,.16);
   }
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
   case 'cover':
   case 'close': {
    const shut = name==='close';
    const hit = shut ? .49 : .456;
    // Spine flex and a short fan of paper. The padded board damps the impact.
    fibre(.009,.145,890,.67,.037,.34);
    fibre(.068,.235,320,.72,.046,.45);
    for (let i=0;i<5;i++) {
     const t=.14+i*.045+random(-.012,.012);
     fibre(t,.084,random(940,2100),.8,.026,.25);
     flex(t,random(320,510),.031);
    }
    fibre(hit-.153,.196,665,.65,.057,.63);
    fibre(hit-.016,.141,265,.63,shut ? .137 : .094,.14);
    fibre(hit,.087,1060,.71,shut ? .067 : .048,.13);
    strike(hit,[[87,.089,.029],[146,.068,.022],[247,.035,.015],[436,.015,.011]],shut?1:.68);
    fibre(hit+.051,.105,510,.78,.029,.21);
    break;
   }
   case 'shelf':
   case 'return': {
    const back = name==='return';
    fibre(.009,.395,340,.6,.063,.37);
    fibre(.048,.305,990,.73,.039,.41);
    for (let j=0;j<7;j++) fibre(.04+j*.037,.063,random(350,900),.75,.024,.39);
    const edge = back ? .359 : .021;
    strike(edge,wood,back ? .47 : .23);
    fibre(edge,.088,510,.69,.054,.12);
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

 // Old Book Page Turning 66, SFX Mint (CC0). Keep the original stereo
 // waveform and playback rate. The first 70 ms of the file are silent.
 const pagePath='assets/audio/old-book-66.wav';
 const pageLevel=.62;
 const offline=location.protocol==='file:';
 let pageBuffer=null, pageRequest=null, filePlayer=null, turn=0;
 function preparePage() {
  if (offline) {
   // Browsers can play local media even when they disallow fetch(file:).
   if (!filePlayer) {
    filePlayer=new Audio(pagePath);
    filePlayer.preload='auto';
   }
   return;
  }
  if (!pageBuffer && !pageRequest) {
   pageRequest=fetch(pagePath)
    .then(response=>{
     if (!response.ok) throw new Error('WAV '+response.status);
     return response.arrayBuffer();
    })
    .then(bytes=>context.decodeAudioData(bytes))
    .then(buffer=>{pageBuffer=buffer;})
    .catch(error=>console.warn('Bunyi selakan belum dapat dimuatkan.',error))
    .finally(()=>{pageRequest=null;});
  }
  return pageRequest;
 }

 const variations = {cover:2,close:2,shelf:2,return:2};
 const lastTake = new Map();
 let lastPaper;
 function fadePrevious() {
  if (filePlayer) filePlayer.pause();
  if (!lastPaper) return;
  const now=context.currentTime;
  lastPaper.gain.gain.setTargetAtTime(0,now,.012);
  lastPaper.source.stop(now+.065);
  lastPaper=null;
 }

 function play(name, delay=0) {
  const isPage=name==='page';
  const isBook=isPage || name==='cover' || name==='close';
  if (isBook) {
   turn++;
   fadePrevious();
  }
  if (voices.size>=16) return;
  if (isPage) {
   if (offline) {
    preparePage();
    filePlayer.currentTime=0;
    filePlayer.play().catch(error=>console.warn('Audio selakan tidak tersedia.',error));
    return;
   }
   if (pageBuffer) return startVoice(name,pageBuffer,delay);
   const token=turn, requested=context.currentTime;
   // Loading a sound must never hold up the page animation. Discard
   // obsolete turns if the reader reverses, closes the book or mutes.
   preparePage().then(()=>{
    if (!pageBuffer || turn!==token || document.hidden || context.state!=='running') return;
    if (context.currentTime-requested<.35) startVoice(name,pageBuffer,delay);
   });
   return;
  }
  const count = variations[name] || 1;
  const take = ((lastTake.get(name) ?? -1)+1)%count;
  lastTake.set(name,take);
  const key = name+take;
  if (!bank.has(key)) bank.set(key,render(name));
  const buffer = bank.get(key);
  if (buffer) startVoice(name,buffer,delay);
 }

 function startVoice(name, buffer, delay) {
  const source = context.createBufferSource();
  const gain = context.createGain();
  source.buffer = buffer;
  if (name==='page') {
   gain.gain.value=pageLevel;
  } else {
   const pitch = {switchOff:.83, switchOn:1.06, space:.88, release:1.2};
   source.playbackRate.value = (pitch[name] || 1) * random(.962,1.038);
   const strength = {shelf:1.2, cover:1.18, lift:1.15, key:.94};
   gain.gain.value = random(.85,1) * (strength[name] || 1);
  }
  source.connect(gain).connect(bus);
  voices.add(source);
  if (name==='page' || name==='cover' || name==='close') lastPaper={source,gain};
  source.onended = () => {
   if (lastPaper?.source===source) lastPaper=null;
   voices.delete(source);
   source.disconnect();
   gain.disconnect();
  };
  source.start(context.currentTime+delay);
 }

 function level(value, masterLevel=1) {
  const now = context.currentTime;
  bus.gain.setTargetAtTime(value,now,.009);
  if (value) preparePage();
  if (filePlayer) filePlayer.volume=pageLevel*value*masterLevel;
  if (!value) {
   turn++;
   filePlayer?.pause();
   lastPaper=null;
   for (const voice of voices) voice.stop(now+.025);
  }
 }
 return {play,level};
}
