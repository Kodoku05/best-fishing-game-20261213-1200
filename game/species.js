// Species ecology, silhouettes, and equipment economy.
export const SPECIES = [
 {name:'Glass Minnow',rarity:0,min:.15,max:.7,price:30,color:'#a9ddd2',fin:'#5cabae',shape:'slim',pattern:'stripe',fight:'runner',spots:[0,1],phase:'dawn'},
 {name:'Copper Perch',rarity:0,min:.5,max:2.1,price:34,color:'#e8a15e',fin:'#b64e37',shape:'round',pattern:'bars',fight:'diver',spots:[0,1],phase:'noon'},
 {name:'Blueback Mackerel',rarity:0,min:.8,max:2.4,price:30,color:'#80b9c5',fin:'#367482',shape:'slim',pattern:'bars',fight:'runner',spots:[0,3],phase:'dawn'},
 {name:'Rose Bream',rarity:1,min:1.2,max:3.1,price:46,color:'#efb0a3',fin:'#b85f65',shape:'round',pattern:'stripe',fight:'tanker',spots:[0,1],phase:'dusk'},
 {name:'Kelp Eel',rarity:1,min:1.4,max:4.2,price:49,color:'#b4bd72',fin:'#667c48',shape:'eel',pattern:'spots',fight:'diver',spots:[1],phase:'dusk'},
 {name:'Jade Wrasse',rarity:1,min:.9,max:2.8,price:58,color:'#74c6a0',fin:'#d99363',shape:'round',pattern:'spots',fight:'runner',spots:[1],phase:'noon'},
 {name:'Lantern Cod',rarity:1,min:3,max:7.5,price:39,color:'#cfaa69',fin:'#6e7955',shape:'heavy',pattern:'spots',fight:'tanker',spots:[2],phase:'dusk'},
 {name:'Silver Halibut',rarity:1,min:3.2,max:8,price:37,color:'#b7c8c2',fin:'#738c88',shape:'flat',pattern:'spots',fight:'tanker',spots:[2,3],phase:'noon'},
 {name:'Ember Snapper',rarity:2,min:2.8,max:6.6,price:68,color:'#ee8056',fin:'#b64241',shape:'round',pattern:'stripe',fight:'diver',spots:[2,3],phase:'dusk'},
 {name:'Storm Marlin',rarity:2,min:5,max:11.8,price:61,color:'#75bdd0',fin:'#295b86',shape:'marlin',pattern:'stripe',fight:'runner',spots:[3],phase:'noon'},
 {name:'Crown Sturgeon',rarity:2,min:4.5,max:10.5,price:72,color:'#b7a99a',fin:'#6a777b',shape:'heavy',pattern:'armor',fight:'diver',spots:[2,3],phase:'dawn'},
 {name:'Moon Koi',rarity:3,min:4,max:9,price:125,color:'#f5dfac',fin:'#e88762',shape:'round',pattern:'koi',fight:'tanker',spots:[2],phase:'dusk'}
];
export const RARITY=['COMMON','UNCOMMON','RARE','LEGENDARY'];
export const SPOTS=[
 {name:'Dawn Pier',tag:'CALM WATER',note:'Small fish · quick bites',depth:'8 m',color:'#b7cbb7',rate:.9,risk:0},
 {name:'Kelp Shallows',tag:'READ THE REEDS',note:'Rich cover · watch for snags',depth:'14 m',color:'#83b99e',rate:1,risk:.04},
 {name:'Lantern Deep',tag:'AFTER THE LIGHT',note:'Heavy fish · dusk feeding',depth:'32 m',color:'#e2ae67',rate:1.2,risk:0},
 {name:'Storm Rocks',tag:'WIND & REWARD',note:'Rare fish · rough currents',depth:'24 m',color:'#a0b8d1',rate:1.15,risk:.07}
];
export const GEAR=[{name:'Rod',effect:'reach + sweet zone',prices:[90,220,420]},{name:'Lure',effect:'bites + rare fish',prices:[70,190,380]},{name:'Line',effect:'strain tolerance',prices:[80,200,400]}];
export function seededRandom(seed){let x=seed>>>0;return()=>{x+=0x6D2B79F5;let t=Math.imul(x^x>>>15,1|x);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296;};}
export function phaseAt(minutes){return minutes<600?'dawn':minutes<960?'noon':'dusk';}
export function selectSpecies(s){const pool=SPECIES.filter(f=>f.spots.includes(s.spot)&&(f.rarity!==3||s.phase==='dusk'));const weights=pool.map(f=>(f.phase===s.phase?2.7:1)*(f.rarity===0?5:f.rarity===1?2.7: f.rarity===2?.8:.22)*(f.rarity>0?1+s.gear[1]*.6:1)*(s.band===2&&f.rarity>0?1.8:1));let n=s.rng()*weights.reduce((a,b)=>a+b,0);return pool[weights.findIndex(w=>(n-=w)<0)]||pool[0];}
