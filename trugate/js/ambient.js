// iTrugate • Suasana lembah. Short stereo beds, independent cycles and sparse calls.
// All assets are local. The audio pack also works when opened directly via file:.
(() => {
 const scenes = {
  dawn:     {leaves:.35, water:.33, insects:.16, calls:['lark','pip','dove','warble'], gap:[4,9]},
  morning:  {leaves:.42, water:.46, insects:0,   calls:['warble','lark','pip'], gap:[5,12]},
  daylight: {leaves:.58, water:.32, insects:.06, calls:['pip','dove'], gap:[13,25]},
  golden:   {leaves:.46, water:.29, insects:.23, calls:['dove','pip','cricket'], gap:[8,17]},
  twilight: {leaves:.33, water:.31, insects:.44, calls:['cricket','pond','dove'], gap:[6,13]},
  night:    {leaves:.26, water:.24, insects:.51, calls:['pond','cricket'], gap:[9,19]}
 };
 const levels={lark:.19,warble:.16,pip:.145,dove:.23,cricket:.125,pond:.18,drops:.25};
 const between=(a,b)=>a+Math.random()*(b-a);
 let request;
 function loadPack(){
  if (globalThis.itrugateValleyClips) return Promise.resolve(globalThis.itrugateValleyClips);
  if (!request) request=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src='assets/audio/valley-v63.js';
   script.onload=()=>{
    script.remove();
    if (globalThis.itrugateValleyClips) resolve(globalThis.itrugateValleyClips);
    else reject(new Error('Missing ambient clips'));
   };
   script.onerror=()=>{script.remove();reject(new Error('Ambient pack unavailable'));};
   document.head.append(script);
  }).catch(error=>{request=null;throw error;});
  return request;
 }

 // Blend a short overlap after decoding to avoid a click even with MP3 padding.
 function loopRegion(buffer){
  const edge=Math.floor(buffer.sampleRate*.065);
  const overlap=Math.floor(buffer.sampleRate*.14);
  const tail=buffer.length-edge-overlap;
  for(let channel=0;channel<buffer.numberOfChannels;channel++){
   const data=buffer.getChannelData(channel);
   for(let i=0;i<overlap;i++){
    const t=i/(overlap-1);
    const a=1-t;
    data[tail+i]=(data[tail+i]*a+data[edge+i]*t)/Math.sqrt(a*a+t*t);
   }
  }
  return [(edge+overlap)/buffer.sampleRate,(buffer.length-edge)/buffer.sampleRate];
 }

 globalThis.createValleySound=(context,outside,notify)=>{
  const cache=new Map(), beds=new Map();
  let current='', generation=0, timer, call, lastCall, failed=false;
  function getClip(name){
   if (!cache.has(name)) {
    const decoded=loadPack().then(pack=>{
     const bytes=atob(pack[name]);
     const data=new Uint8Array(bytes.length);
     for(let i=0;i<bytes.length;i++) data[i]=bytes.charCodeAt(i);
     return context.decodeAudioData(data.buffer);
    }).then(buffer=>({buffer,region:levels[name] ? null : loopRegion(buffer)}))
     .catch(error=>{cache.delete(name);throw error;});
    cache.set(name,decoded);
   }
   return cache.get(name);
  }
  function fade(param,value,seconds){
   const now=context.currentTime;
   if (param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(now);
   else {
    const held=param.value;
    param.cancelScheduledValues(now);
    param.setValueAtTime(held,now);
   }
   param.linearRampToValueAtTime(value,now+seconds);
  }
  function stop(voice,duration){
   if (!voice) return;
   fade(voice.volume.gain,0,duration);
   voice.source.stop(context.currentTime+duration+.015);
  }
  function play(clip,value){
   const source=context.createBufferSource(), volume=context.createGain();
   const panner=!clip.region && context.createStereoPanner ? context.createStereoPanner() : null;
   source.buffer=clip.buffer;
   volume.gain.value=0;
   if (panner) {
    panner.pan.value=between(-.42,.5);
    source.connect(panner).connect(volume);
   } else source.connect(volume);
   volume.connect(outside);
   const voice={source,volume};
   source.onended=()=>{
    source.disconnect();
    panner?.disconnect();
    volume.disconnect();
    if (call===voice) call=null;
   };
   if (clip.region){
    const [a,b]=clip.region;
    source.loop=true;
    source.loopStart=a;
    source.loopEnd=b;
    source.playbackRate.value=between(.97,1.03);
    source.start(0,between(a,b));
    fade(volume.gain,value,1.2);
   } else {
    source.playbackRate.value=between(.94,1.06);
    volume.gain.value=value;
    source.start();
   }
   return voice;
  }
  function schedule(token,scene,wet,initial){
   const delay=initial ? between(1,2.4) : wet ? between(4,10) : between(...scene.gap);
   timer=setTimeout(async()=>{
    if (generation!==token) return;
    const candidates=wet ? ['drops'] : scene.calls.filter(name=>name!==lastCall);
    const name=candidates[Math.floor(Math.random()*candidates.length)];
    try {
     const clip=await getClip(name);
     if (generation!==token) return;
     if (!document.hidden && context.state==='running') {
      call=play(clip,levels[name]*between(.72,1.08));
      lastCall=name;
     }
    } catch { /* A missed call should not interrupt the continuous mix. */ }
    if (generation===token) schedule(token,scene,wet,false);
   },delay*1000);
  }
  function clear(duration) {
   clearTimeout(timer);
   stop(call,Math.min(.2,duration));
   call=null;
   for (const voice of beds.values()) stop(voice,duration);
   beds.clear();
  }
  async function update(active,phase,weather){
   const key=active ? phase+'/'+weather : '';
   if (key===current) return;
   current=key;
   const token=++generation;
   clearTimeout(timer);
   if (!active) {clear(.09);return;}
   stop(call,.23);
   call=null;
   const scene=scenes[phase]||scenes.daylight;
   const wet=weather==='rain'||weather==='storm';
   const target=wet ? {leaves:.24,water:.15,rain:weather==='storm'?1.02:.79} :
    {leaves:scene.leaves,water:scene.water,insects:scene.insects};
   const names=Object.keys(target).filter(name=>target[name]>0);
   try {
    const clips=await Promise.all(names.map(getClip));
    if (generation!==token) return;
    for(const [name,voice] of beds) {
     if (!target[name]) {stop(voice,1.15);beds.delete(name);}
    }
    names.forEach((name,i)=>{
     const voice=beds.get(name);
     if (voice) fade(voice.volume.gain,target[name],1.1);
     else beds.set(name,play(clips[i],target[name]));
    });
    if (failed) {failed=false;notify(false);}
    schedule(token,scene,wet,true);
   } catch {
    if (generation!==token) return;
    clear(.32);
    failed=true;
    notify(true);
   }
  }
  return {update};
 };
})();
