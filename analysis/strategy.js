const {makeSolver,deckFor}=require('./solver.js');const M=(...a)=>a.reduce((m,n)=>m|1<<n,0);
const S0=makeSolver(deckFor(0,0,0)),pc=S0.pc;
console.log('optimal',S0.val(0,0,0,3));
// Full-table solver gives every reachable hand from the same fresh deck
const S=S0;const num=h=>{let s=0;for(let n=1;n<13;n++)if(h>>n&1)s+=n;return s};
for(const [lab,m,sc,r] of [['none',0,0,3],['+10',16,0,3],['+4',2,0,3],['x2',32,0,3],['SC',0,1,2]]){let gain=0,tot=0;for(let k=1;k<=6;k++){const by={};for(let h=1;h<8192;h++)if(pc(h)==k){const s=num(h);const e=S.hit(h,m,sc,r).ev;(by[s]=by[s]||[0,0])[e>S.score(h,m)?0:1]++}
 const ks=Object.keys(by).map(Number);const mixed=ks.filter(s=>by[s][0]&&by[s][1]);console.log(lab,'cards',k,'highest hit',Math.max(-1,...ks.filter(s=>by[s][0])),'lowest stay',Math.min(99,...ks.filter(s=>by[s][1])),'mixed',mixed.length)}}
for(const a of [[12],[12,11],[12,10],[12,11,10],[12,9,5],[10,9,8],[7,6,5,4],[1,2,3,4,5,6],[0,1,2,3,4,12],[12,11,9,8,7,6],[3,5,8,9]]){const h=M(...a),e=S.hit(h,0,0,3);console.log(a.join(','),S.score(h,0),e.ev.toFixed(2),(e.bust*100).toFixed(1),'dup',e.dup,'of94:',(100*e.dup/(94-a.length)).toFixed(1))}
// Flip 7 max probability
const mx=new Map();function f7(h,m,sc,r){if(pc(h)>=7)return 1;const k=((h*64+m)*2+sc)*4+r;if(mx.has(k))return mx.get(k);let v=0,T=0;for(let n=0;n<13;n++){const has=h>>n&1,c=(n||1)-has;if(c<=0)continue;T+=c;v+=c*(!has?f7(h|1<<n,m,sc,r):sc?f7(h,m,0,r):0)}
 for(let i=0;i<6;i++)if(!(m>>i&1)){T++;v+=f7(h,m|1<<i,sc,r)}if(r){T+=r;v+=r*f7(h,m,1,r-1)}v/=T;mx.set(k,v);return v}
console.log('flip7 if never stop',f7(0,0,0,3));
for(const g of [20,25,30,35,40,45,50,60,70,80])console.log('goal',g,(100*makeSolver(deckFor(0,0,0),g).val(0,0,0,3)).toFixed(1));
