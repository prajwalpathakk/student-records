/** @param {{from:string,to:string,weight:number}[]} edges @param {string} start @param {string} end */
export function shortestPath(edges,start,end){
 const nodes=[...new Set([start,end,...edges.flatMap(e=>[e.from,e.to])])];
 if(edges.some(e=>!Number.isFinite(e.weight)||e.weight<0)) throw Error("Weights must be non-negative.");
 const dist=Object.fromEntries(nodes.map(n=>[n,Infinity])),prev=Object.create(null),left=new Set(nodes);
 dist[start]=0;
 while(left.size){const u=[...left].reduce((a,b)=>dist[a]<=dist[b]?a:b);left.delete(u);if(!Number.isFinite(dist[u])||u===end)break;for(const e of edges){const v=e.from===u?e.to:e.to===u?e.from:null;if(v!==null&&left.has(v)&&dist[u]+e.weight<dist[v]){dist[v]=dist[u]+e.weight;prev[v]=u}}}
 const path=[];if(Number.isFinite(dist[end])){for(let n=end;n!==undefined;n=prev[n]){path.unshift(n);if(n===start)break}}
 return {path,cost:dist[end],dist};
}
/** @param {{id:string,burst:number}[]} jobs @param {string} method @param {number} quantum */
export function schedule(jobs,method,quantum=2){
 if(!jobs.length||jobs.some(j=>!Number.isInteger(j.burst)||j.burst<=0)||!Number.isInteger(quantum)||quantum<=0)throw Error("Enter positive integer bursts and quantum.");
 const queue=jobs.map(j=>({...j,remaining:j.burst}));if(method==="SJF")queue.sort((a,b)=>a.burst-b.burst);
 let time=0;const segments=[],results=[];
 while(queue.length){const j=queue.shift();if(!j)break;const run=method==="RR"?Math.min(quantum,j.remaining):j.remaining;segments.push({id:j.id,start:time,end:time+run});time+=run;j.remaining-=run;if(j.remaining)queue.push(j);else results.push({id:j.id,burst:j.burst,waiting:time-j.burst,turnaround:time})}
 return {segments,results,avgWaiting:results.reduce((s,j)=>s+j.waiting,0)/jobs.length,avgTurnaround:results.reduce((s,j)=>s+j.turnaround,0)/jobs.length,total:time};
}
/** @param {number[]} input @param {string} method */
export function sortFrames(input,method){
 const a=[...input],frames=[{values:[...a],active:[],comparisons:0,moves:0}],n=a.length;let comparisons=0,moves=0;
 /** @param {number[]} active */ const snap=(active)=>frames.push({values:[...a],active,comparisons,moves});
 /** @param {number} i @param {number} j */ const cmp=(i,j)=>{comparisons++;snap([i,j])};/** @param {number} i @param {number} j */ const swap=(i,j)=>{[a[i],a[j]]=[a[j],a[i]];moves++;snap([i,j])};
 if(method==="Insertion"){for(let i=1;i<n;i++)for(let j=i;j>0;j--){cmp(j-1,j);if(a[j-1]<=a[j])break;swap(j-1,j)}}
 else if(method==="Selection"){for(let i=0;i<n-1;i++){let m=i;for(let j=i+1;j<n;j++){cmp(m,j);if(a[j]<a[m])m=j}if(m!==i)swap(i,m)}}
 else{for(let i=0;i<n-1;i++){let changed=false;for(let j=0;j<n-i-1;j++){cmp(j,j+1);if(a[j]>a[j+1]){swap(j,j+1);changed=true}}if(!changed)break}}
 snap([]);return frames;
}
/** @param {string[]} keys @param {number} size */
export function hashBuckets(keys,size){if(!Number.isInteger(size)||size<2||size>24)throw Error("Choose 2–24 buckets.");const buckets=Array.from({length:size},()=>[]);for(const k of [...new Set(keys)]){let h=0;for(const c of k)h=(h*31+c.codePointAt(0))%size;buckets[h].push(k)}return {buckets,collisions:buckets.reduce((s,b)=>s+Math.max(0,b.length-1),0)}}
/** @param {Record<string,string>[]} rows @param {string[]} headers */
export function csv(rows,headers){const esc=v=>'"'+String(v??"").replace(/"/g,'""').replace(/^[=+@-]/,"'$&")+'"';return [headers.map(esc).join(","),...rows.map(row=>headers.map(h=>esc(row[h])).join(","))].join("\n")}
