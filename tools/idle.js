// node idle.js — idle cost per view: CPU busy %, frames painted, timers, script vs style vs layout vs paint
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--enable-gpu-rasterization']});const ctx=await b.newContext({viewport:{width:400,height:860}});const p=await ctx.newPage();
await p.addInitScript(()=>{window.__T={si:0,st:0,raf:0};const si=setInterval;window.setInterval=function(f,ms){__T.si++;(__T.siL||(__T.siL=[])).push(ms);return si.apply(this,arguments)};const st=setTimeout;window.setTimeout=function(){__T.st++;return st.apply(this,arguments)};const r=requestAnimationFrame;window.requestAnimationFrame=function(){__T.raf++;return r.apply(this,arguments)}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/',{waitUntil:'domcontentloaded',timeout:180000});await p.waitForTimeout(12000);
await p.evaluate(()=>{S.tut&&(S.tut.done=true);try{closeModal()}catch(e){}});
const c=await ctx.newCDPSession(p);await c.send('Performance.enable');
const views=process.argv.slice(2).length?process.argv.slice(2):["home","skill:mining","skill:woodcutting","bank","combat"];
console.log('intervals',await p.evaluate(()=>JSON.stringify(__T.siL)));
for(const v of views){await p.evaluate((v)=>{try{closeModal()}catch(e){};const [a,b]=v.split(':');b?go(a,{skill:b}):go(a);UI.force=true;render()},v);await p.waitForTimeout(1500);
const m0=Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));const t0=await p.evaluate(()=>({...__T,siL:0}));
const fr0=await p.evaluate(()=>new Promise(r=>{let n=0;const t=performance.now();const f=()=>{n++;performance.now()-t<5000?requestAnimationFrame(f):r(n)};requestAnimationFrame(f)}));
const m1=Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));const t1=await p.evaluate(()=>({...__T,siL:0}));
const d=k=>((m1[k]-m0[k])*1000/5).toFixed(0);
console.log(v.padEnd(18),'busy',((m1.TaskDuration-m0.TaskDuration)/5*100).toFixed(1)+'%','script',d('ScriptDuration')+'ms/s','style',d('RecalcStyleDuration')+'ms/s','layout',d('LayoutDuration')+'ms/s','layouts/s',((m1.LayoutCount-m0.LayoutCount)/5).toFixed(1),'styles/s',((m1.RecalcStyleCount-m0.RecalcStyleCount)/5).toFixed(1),'timeouts/s',((t1.st-t0.st)/5).toFixed(1),'raf/s',((t1.raf-t0.raf)/5-fr0/5).toFixed(1),'nodes',m1.Nodes)}
await b.close()})();
