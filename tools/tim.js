const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:400,height:860}});const p=await ctx.newPage();
await p.addInitScript(()=>{window.__I=[];const si=setInterval;window.setInterval=function(f,ms){const st=(new Error().stack.split('\n')[2]||'').trim();const rec={ms,st,n:0,t:0};__I.push(rec);const g=function(){const t=performance.now();rec.n++;try{return f.apply(this,arguments)}finally{rec.t+=performance.now()-t}};return si.call(this,g,ms)}});
await p.goto('http://localhost:8765/',{waitUntil:'domcontentloaded',timeout:180000});await p.waitForTimeout(12000);
await p.evaluate(()=>{S.tut&&(S.tut.done=true);try{closeModal()}catch(e){};go('home');UI.force=true;render();__I.forEach(r=>{r.n=0;r.t=0})});
await p.waitForTimeout(10000);
const r=await p.evaluate(()=>__I.map(x=>({ms:x.ms,st:x.st.replace(/^at /,'').slice(0,60),perSec:+(x.n/10).toFixed(1),msPerSec:+(x.t/10).toFixed(2)})).sort((a,b)=>b.msPerSec-a.msPerSec));
for(const x of r)console.log(String(x.msPerSec).padStart(6),'ms/s',String(x.perSec).padStart(5),'/s every',String(x.ms).padStart(6),x.st);await b.close()})();
