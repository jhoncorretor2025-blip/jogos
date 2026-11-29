/* Casa dos Gatinhos — efeitos sonoros sintetizados com Web Audio.
   Não usa serviços externos nem reproduz áudio automaticamente. */
(()=>{
"use strict";
const AudioContextClass=window.AudioContext||window.webkitAudioContext;
let context=null,master=null,musicBus=null,effectsBus=null,musicTimer=null,musicStep=0,musicOn=false;
const melody=[262,330,392,330,294,349,440,392,262,330,392,523,440,392,330,294];
function ensure(){
 if(!AudioContextClass)return null;
 try{
  if(!context){
   context=new AudioContextClass();
   master=context.createGain();musicBus=context.createGain();effectsBus=context.createGain();
   master.gain.value=.7;musicBus.gain.value=.2;effectsBus.gain.value=.65;
   musicBus.connect(master);effectsBus.connect(master);master.connect(context.destination);
  }
  if(context.state==="suspended")context.resume().catch(()=>{});
  return context;
 }catch(error){console.warn("Áudio da Casa dos Gatinhos indisponível.",error);return null}
}
function note(freq,duration=.42){
 const ctx=ensure();if(!ctx)return;
 const now=ctx.currentTime,osc=ctx.createOscillator(),env=ctx.createGain(),filter=ctx.createBiquadFilter();
 osc.type="triangle";osc.frequency.setValueAtTime(freq,now);osc.frequency.exponentialRampToValueAtTime(Math.max(80,freq*.985),now+duration);
 filter.type="lowpass";filter.frequency.value=1300;
 env.gain.setValueAtTime(.0001,now);env.gain.exponentialRampToValueAtTime(.075,now+.04);env.gain.exponentialRampToValueAtTime(.0001,now+duration);
 osc.connect(filter);filter.connect(env);env.connect(musicBus);osc.start(now);osc.stop(now+duration+.03);
}
function musicBeat(){
 if(!musicOn||!ensure())return;
 const f=melody[musicStep%melody.length];note(f,.5);if(musicStep%4===0)note(f/2,.62);musicStep++;
}
function setMusicEnabled(enabled){
 musicOn=Boolean(enabled);
 if(musicTimer){clearInterval(musicTimer);musicTimer=null}
 if(!musicOn){if(musicBus&&context){const now=context.currentTime;musicBus.gain.cancelScheduledValues(now);musicBus.gain.setTargetAtTime(.2,now,.04)}return true}
 if(!ensure()){musicOn=false;return false}
 musicStep=0;musicBeat();musicTimer=setInterval(musicBeat,620);return true;
}
function meow(kind="normal"){
 const ctx=ensure();if(!ctx)return false;
 const now=ctx.currentTime,duration=kind==="happy"?.48:.58;
 const osc=ctx.createOscillator(),harmonic=ctx.createOscillator(),env=ctx.createGain(),filter=ctx.createBiquadFilter(),vibrato=ctx.createOscillator(),vibratoGain=ctx.createGain();
 osc.type="sawtooth";osc.frequency.setValueAtTime(kind==="happy"?660:560,now);
 osc.frequency.exponentialRampToValueAtTime(kind==="happy"?370:290,now+duration*.72);
 osc.frequency.exponentialRampToValueAtTime(kind==="happy"?470:360,now+duration);
 harmonic.type="sine";harmonic.frequency.setValueAtTime(kind==="happy"?1320:1120,now);
 harmonic.frequency.exponentialRampToValueAtTime(740,now+duration);
 filter.type="bandpass";filter.frequency.setValueAtTime(1100,now);filter.Q.value=.7;
 env.gain.setValueAtTime(.0001,now);env.gain.exponentialRampToValueAtTime(.075,now+.055);
 env.gain.setValueAtTime(.055,now+duration*.55);env.gain.exponentialRampToValueAtTime(.0001,now+duration);
 vibrato.frequency.value=7;vibratoGain.gain.value=13;vibrato.connect(vibratoGain);vibratoGain.connect(osc.frequency);
 osc.connect(filter);harmonic.connect(filter);filter.connect(env);env.connect(effectsBus);
 osc.start(now);harmonic.start(now);vibrato.start(now);
 osc.stop(now+duration+.04);harmonic.stop(now+duration+.04);vibrato.stop(now+duration+.04);
 return true;
}
window.CatGameAudio={setMusicEnabled,meow,isSupported:()=>Boolean(AudioContextClass)};
})();