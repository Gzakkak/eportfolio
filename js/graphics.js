/* Graphics helpers: small HTML/SVG builders used inside case studies. */
(function(){
const $=s=>document.querySelector(s);
// ---------- graphics helpers (HTML/SVG strings) ----------
const G={
 flow:(steps,hi)=>`<div class="gflow">${steps.map((s,i)=>`${i?'<span class="arr" aria-hidden="true">→</span>':''}<span class="st${i===steps.length-1&&hi!==false?' hi':''}">${s}</span>`).join('')}</div>`,
 stat:(v,l)=>`<div class="gstat"><b>${v}</b><span>${l}</span></div>`,
 bars:(rows,max,unit)=>`<div class="gbars">${rows.map(([l,b,a])=>`<div class="gb"><div class="gbl">${l}</div>
   <div class="gbt"><div class="gbb before" style="--w:${b/max*100}%"><span>${b} ${unit}</span></div><div class="gbb after" style="--w:${a/max*100}%"><span>${a} ${unit}</span></div></div>
   <div class="gbc">−${((b-a)/b*100).toFixed(1)}%</div></div>`).join('')}
   <div class="legend"><span><i class="lb"></i>Before</span><span><i class="la"></i>After</span></div></div>`,
 targets:rows=>`<div class="gtg">${rows.map(([l,v,dir,txt])=>`<div class="tg"><div class="tgl"><span>${l}</span><b>${txt}</b></div>
   <div class="tgt"><div class="tgz ${dir}" style="--p:${v}%"></div><i style="left:${v}%"></i></div></div>`).join('')}
   <div class="tgnote">Shaded area = goal zone</div></div>`,
 rings:rows=>`<div class="grings">${rows.map(([v,p,l])=>`<div class="ring" style="--p:${p}"><div><b>${v}</b><span>${l}</span></div></div>`).join('')}</div>`,
 tiles:rows=>`<div class="gtiles">${rows.map(([t,d])=>`<div class="tile"><b>${t}</b><span>${d}</span></div>`).join('')}</div>`,
 nn:()=>{const L=[4,6,6,2],W=340,H=200;let s='',n=[];L.forEach((c,i)=>{const x=30+i*(W-60)/(L.length-1);n[i]=[];for(let j=0;j<c;j++){n[i].push([x,H/2+(j-(c-1)/2)*30])}});
   for(let i=0;i<L.length-1;i++)n[i].forEach(a=>n[i+1].forEach(b=>s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="nl"/>`));
   n.forEach((col,i)=>col.forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="9" class="nc${i===0?' in':i===L.length-1?' out':''}"/>`));
   return `<div class="gnn"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${s}</svg><div class="nnlab"><span>Inputs</span><span>Hidden layers</span><span>Output</span></div></div>`},
 dots:n=>`<div class="gdots" aria-label="${n} simulated playoffs">${Array.from({length:n},(_,i)=>`<i style="animation-delay:${i*3}ms"></i>`).join('')}</div><div class="dotcap"><b>${n}</b> simulated playoff runs, each one a possible season</div>`,
 map:()=>{const X=lon=>(lon+125)/55*100,Y=lat=>(50-lat)/25*100;const pts=[['Warehouse 1',38.16,-84.03,'Central Kentucky','r'],['Warehouse 2',35.23,-117.50,'Mojave Desert, CA','l']];
   return `<div class="gmap"><div class="grid-bg"></div>${pts.map(([n,la,lo,pl,sd])=>`<div class="pin ${sd}" style="left:${X(lo)}%;top:${Y(la)}%"><i></i><div class="pl"><b>${n}</b>${la}°, ${lo}°<br><span>${pl}</span></div></div>`).join('')}
   <span class="ax ax1">125°W</span><span class="ax ax2">70°W</span></div><div class="dotcap">Optimized locations from the SciPy solve. Objective value ≈ 1,803.68</div>`},
 scen:()=>`<div class="gscen">${[['Low demand',45],['Base case',65],['High demand',90]].map(([l,h])=>`<div class="sc"><div class="scb" style="--h:${h}%"></div><span>${l}</span></div>`).join('')}</div><div class="dotcap">Illustration of the scenario comparison, not model output</div>`,
};

// ---------- project data ----------
Object.assign(G,{
 img:(src,cap)=>`<figure class="gimg"><a href="${src}" target="_blank" rel="noopener" title="Open full size"><img src="${src}" alt="${cap}" loading="lazy"></a><figcaption>${cap} · tap to enlarge</figcaption></figure>`,
 video:(src,poster,cap)=>`<figure class="gvid"><video src="${src}" poster="${poster}" controls playsinline preload="none"></video><figcaption>${cap}</figcaption></figure>`,
 probs:()=>`<div class="gprob"><div class="ptabs" role="group" aria-label="Bracket format">${['A','B','C'].map((k,i)=>`<button type="button" data-s="${k}" aria-pressed="${i===0}">Format ${k}</button>`).join('')}</div><div id="probBars"></div><div class="dotcap">Share of 500 simulated playoffs won by each team. Seed in brackets.</div></div>`,
 mcrun:()=>`<div class="gmc"><div class="mcstats"><div><b id="mcEP">$1.28</b><span>expected profit per unit</span></div><div><b id="mcPL">23.29%</b><span>chance of losing money</span></div></div><div class="mchist" id="mcHist" aria-label="Distribution of simulated profit"></div><div class="mcaxis"><span>−$8</span><span>$0 break-even</span><span>$8</span></div><div class="mcctl"><button type="button" id="mcRun">Run 100,000 trials again</button><span id="mcNote">Numbers above are from my notebook (seed 42). Press run to simulate live in your browser.</span></div></div>`,
 donut:rows=>{let a=0;const cols=['#1d5fd6','#8fc2ff','#ff6b4a','#f3b33d'];const segs=rows.map(([l,p],i)=>{const s=`${cols[i]} ${a}% ${a+p}%`;a+=p;return s}).join(',');
   return `<div class="gdonut"><div class="donut" style="background:conic-gradient(${segs})"><div><b>7.76%</b><span>expected return</span></div></div><div class="dleg">${rows.map(([l,p],i)=>`<div><i style="background:${cols[i]}"></i>${l}<b>${p.toFixed(1)}%</b></div>`).join('')}<div class="dotcap">Risk capped at 10% standard deviation. Corporate bonds and U.S. stocks got 0%.</div></div></div>`}
});
const PROBS={A:[['Orlando',4,21.2],['Dallas',2,18.0],['Las Vegas',1,17.4],['Boston',3,16.4],['Cleveland',5,13.8],['New York',6,7.6],['Minneapolis',7,3.6],['Boise',8,2.0]],
 B:[['Orlando',4,24.4],['Las Vegas',1,19.8],['Boston',3,18.8],['Dallas',2,18.4],['Cleveland',5,8.8],['New York',6,5.6],['Minneapolis',7,3.8],['Boise',8,0.4]],
 C:[['Boston',3,20.6],['Orlando',4,20.2],['Dallas',2,17.4],['Las Vegas',1,16.8],['Cleveland',5,10.0],['New York',6,9.6],['Minneapolis',7,4.2],['Boise',8,1.2]]};
const drawProbs=k=>{$('#probBars').innerHTML=PROBS[k].map(([t,s,p],i)=>`<div class="pr${i===0?' top':''}"><span class="pt">${t} <small>(${s})</small></span><div class="pb"><i style="--w:${p/25*100}%"></i></div><b>${p.toFixed(1)}%</b></div>`).join('')};
const initProbs=()=>{drawProbs('A');document.querySelectorAll('.ptabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.ptabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawProbs(b.dataset.s)})};
const histFrom=profit=>{const lo=-8,hi=8,nb=32,h=new Array(nb).fill(0);profit.forEach(p=>{const i=Math.floor((p-lo)/(hi-lo)*nb);if(i>=0&&i<nb)h[i]++});const m=Math.max(...h);
 $('#mcHist').innerHTML=h.map((c,i)=>`<i class="${lo+(i+.5)*(hi-lo)/nb<0?'neg':''}" style="height:${c/m*100}%"></i>`).join('')};
const simProfit=n=>{const out=new Float64Array(n);for(let k=0;k<n;k++){const u1=Math.random()||1e-12,u2=Math.random();
  const c1=5+.25*Math.sqrt(-2*Math.log(u1))*Math.cos(2*Math.PI*u2);const c2=-2*Math.log(Math.random()||1e-12);const c3=4+2*Math.random();
  const u=Math.random(),F=(4-3)/(6-3);const c4=u<F?3+Math.sqrt(u*3*1):6-Math.sqrt((1-u)*3*2);const c5=Math.random()<.7?5:3;out[k]=22-(c1+c2+c3+c4+c5)}return out};
const initMC=()=>{histFrom(simProfit(40000));$('#mcRun').onclick=()=>{const p=simProfit(100000);let s=0,l=0;p.forEach(x=>{s+=x;if(x<0)l++});
  $('#mcEP').textContent='$'+(s/p.length).toFixed(2);$('#mcPL').textContent=(l/p.length*100).toFixed(2)+'%';histFrom(p);
  $('#mcNote').textContent='Live run in your browser. Results move a little each time; my seeded notebook gave $1.28 and 23.29%.'}};


window.G=G;window.initProbs=initProbs;window.initMC=initMC;
})();
