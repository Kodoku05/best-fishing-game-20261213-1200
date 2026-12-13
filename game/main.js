import {createGame,updateGame,pressAction,releaseAction,moveSpot,buyGear,sellCatch,setupShot,nextDay} from './simulation.js';
import {TideAudio} from './audio.js';
import {drawGame,hitButtons} from './renderer.js';
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const params=new URLSearchParams(location.search),seed=Number(params.get('seed'))||91273;
const state=createGame(seed),audio=new TideAudio();
if(params.has('shot'))setupShot(state,params.get('shot'));
let prior=performance.now(),pointerHeld=false;const keys=new Set();
function activate(id){audio.start();if(id==='help'){state.help=!state.help;state.held=false;}else if(id==='pause'){state.paused=!state.paused;state.held=false;}else if(id==='mute')audio.toggle();else if(id==='sell')sellCatch(state,audio);else if(id.startsWith('gear'))buyGear(state,Number(id.slice(-1)),audio);else if(id.startsWith('spot'))moveSpot(state,Number(id.slice(-1)));else if(id==='next')nextDay(state);}
function coords(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*1280/r.width,y:(e.clientY-r.top)*800/r.height};}
canvas.addEventListener('pointerdown',e=>{e.preventDefault();canvas.focus();audio.start();const p=coords(e);if(state.help){state.help=false;return;}if(state.mode==='summary'){nextDay(state);return;}const b=hitButtons(p.x,p.y);if(b){activate(b);return;}if(state.paused||state.shot)return;pointerHeld=true;canvas.setPointerCapture(e.pointerId);state.aim=Math.max(0,Math.min(1,(p.x-350)/570));pressAction(state,audio);});
canvas.addEventListener('pointerup',()=>{if(pointerHeld){releaseAction(state,audio);pointerHeld=false;}});
canvas.addEventListener('pointercancel',()=>{pointerHeld=false;releaseAction(state,audio);});
canvas.addEventListener('pointermove',e=>{const p=coords(e);if(p.x<940){state.aim=Math.max(0,Math.min(1,(p.x-350)/570));state.pointerLean=p.x<560?-1:1;}});
window.addEventListener('keydown',e=>{if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();if(e.repeat)return;audio.start();keys.add(e.code);state.lean=keys.has('KeyA')||keys.has('ArrowLeft')?-1:keys.has('KeyD')||keys.has('ArrowRight')?1:0;if(e.code==='Space'&&!state.shot)pressAction(state,audio);if(e.code==='KeyH')activate('help');if(e.code==='KeyP')activate('pause');if(e.code==='KeyM')activate('mute');if(e.code==='KeyS')activate('sell');if(e.code==='KeyB'){const affordable=[0,1,2].filter(i=>state.gear[i]<3).sort((a,b)=>[90,70,80][a]-[90,70,80][b]);if(affordable.length)buyGear(state,affordable[0],audio);}if(/^Digit[1-4]$/.test(e.code))moveSpot(state,Number(e.code.slice(-1))-1);if(e.code==='Escape'){state.help=false;state.paused=false;}});
window.addEventListener('keyup',e=>{keys.delete(e.code);state.lean=keys.has('KeyA')||keys.has('ArrowLeft')?-1:keys.has('KeyD')||keys.has('ArrowRight')?1:0;if(e.code==='Space')releaseAction(state,audio);});
window.addEventListener('blur',()=>{if(!state.shot){state.paused=true;state.held=false;keys.clear();}});
function frame(t){const dt=Math.min(.04,(t-prior)/1000);prior=t;if(state.mode==='charge'||state.mode==='ready')state.aim=Math.max(0,Math.min(1,state.aim+state.lean*dt*.35));updateGame(state,dt,audio);drawGame(ctx,state,audio);requestAnimationFrame(frame);}requestAnimationFrame(frame);
// Small read-only inspection API used for browser verification and accessibility tooling.
window.tideledger={state,audio,activate,press:()=>pressAction(state,audio),release:()=>releaseAction(state,audio)};
