// Generates src/409-xpdata.js from the live game (run once, before stripping the multipliers). Literal numbers only.
const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('http://localhost:8765/',{waitUntil:'domcontentloaded',timeout:180000});await p.waitForTimeout(16000);
const d=await p.evaluate(()=>{S.tut&&(S.tut.done=true);const keep=JSON.stringify({xp:S.xp,rank:S.rank||{}});S.rank=S.rank||{};
 const fix={};for(const a of Object.values(ACTIONS)){if(!a||a.retired)continue;const x=a.xp,h=a.hp;if(x>0||h>0)fix[a.id]=[+(+x||0).toPrecision(8),+(+h||0).toPrecision(8)]}
 const probe=(sk,L,rk)=>{S.rank[sk]=rk;S.xp[sk]=xpT(sk)[L]+1;refreshLevels();recalc();const b0=S.xp[sk],p0=S.xp.prayer;gainXP(sk,1e6);const dd=S.xp[sk]-b0;S.xp.prayer=p0;return dd/1e6};
 const CB=new Set(["attack","strength","defence","ranged","magic","health"]);const F={},BH=[];
 for(const sk of SKILL_ORDER){if(CB.has(sk)||sk==='bosshunter')continue;F[sk]=[];for(let rk=0;rk<=18;rk++)F[sk].push(+(1/probe(sk,46,rk)).toPrecision(6));S.rank[sk]=0}
 for(let rk=0;rk<=18;rk++){const row=[];for(let L=1;L<99;L++)row.push(+(1/probe('bosshunter',L,rk)).toPrecision(6));BH.push(row)}S.rank.bosshunter=0;
 const XPD={};for(const m of MONSTERS){if(!m||!m.id)continue;S.combat.mon=m.id;const w=S.combat.fighting;S.combat.fighting=true;CBX_HIT=true;S.xp.attack=xpT('attack')[30]+1;refreshLevels();const b0=S.xp.attack;try{gainXP('attack',1e6)}finally{CBX_HIT=false;S.combat.fighting=w}XPD[m.id]=+((S.xp.attack-b0)/1e6).toPrecision(6)}
 const st=JSON.parse(keep);Object.assign(S.xp,st.xp);S.rank=st.rank;refreshLevels();recalc();
 return {fix,F,BH,XPD,XPT:XP_TABLE.slice(),CXP:Object.fromEntries(Object.entries(CXP_T).map(([k,v])=>[k,v.slice()]))}});
const j=(o)=>JSON.stringify(o);
let s=`"use strict";\n// v14.68 · HARD-CODED XP DATA. Generated once by tools/gen_xpdata.js from the v14.67 game, then frozen.\n// Nothing in the game recalculates these. Change them only on purpose, and re-run the pace check.\n`;
s+=`// XP needed for each level (★0 base, before the star scale). Index = level.\nconst XPD_TABLE = ${j(d.XPT)};\n`;
s+=`// Combat skills' own level tables.\nconst XPD_CB_TABLES = ${j(d.CXP)};\n`;
s+=`// Star scale per skill: XP needed per level at star k = XPD_TABLE × XPD_STAR[skill][k]. (★0 includes today's pace.)\nconst XPD_STAR = ${j(d.F)};\n`;
s+=`// Boss Hunter: per star, a per-level scale (index 0 = level 1→2).\nconst XPD_BH = ${j(d.BH)};\n`;
s+=`// Combat: XP per point of damage dealt, per monster.\nconst XPD_MON = ${j(d.XPD)};\n`;
s+=`// Every recipe: [XP per action, work per action].\nconst XPD_ACT = ${j(d.fix)};\n//# sourceURL=xpdata.js\n`;
fs.writeFileSync('/home/claude/clickscape/src/409-xpdata.js',s);console.log('acts',Object.keys(d.fix).length,'mons',Object.keys(d.XPD).length,'bytes',s.length);
console.log('F mining',d.F.mining.slice(0,5),'smith',d.F.smithing.slice(0,5));console.log('BH r0',d.BH[0].slice(0,5),d.BH[0].slice(90));
await b.close()})();
