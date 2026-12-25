const {makeSolver,deckFor}=require('./solver.js');const S=makeSolver(deckFor(0,0,0)),pc=S.pc;S.val(0,0,0,3);
// survival, number cards only: k! e_k / falling(79,k)
let e=[1,0,0,0,0,0,0,0];for(let n=0;n<13;n++)for(let k=7;k>0;k--)e[k]+=e[k-1]*(n||1);
let f=1,ff=1;console.log('e',e.join(' '));for(let k=1;k<=7;k++){f*=k;ff*=80-k;console.log(k,(f*e[k]/ff).toFixed(4))}
// one-step rule vs full solution, no mods/no SC, weighted and unweighted
let agree=0,tot=0,worst=0;const one=(h)=>{let s=0,q=0,k=0,u=0;for(let n=1;n<13;n++)if(h>>n&1){s+=n;q+=n*n;k++}for(let n=0;n<13;n++)if(!(h>>n&1))u+=n||1;return 650-q+30+s+(pc(h)==6?15*u:0)>s*(s-k)};
let miss={};for(let h=1;h<8192;h++)if(pc(h)<=6){tot++;const ev=S.hit(h,0,0,3).ev,sc=S.score(h,0);if(one(h)===(ev>sc))agree++;else{miss[pc(h)]=(miss[pc(h)]||0)+1;worst=Math.max(worst,Math.abs(ev-sc))}}
console.log('one-step agree',agree,tot,miss,worst);
// score distribution, stay at 25 & hit with SC
const memo=new Map();const num=h=>{let s=0;for(let n=1;n<13;n++)if(h>>n&1)s+=n;return s};
function D(h,m,sc,r){const k=((h*64+m)*2+sc)*4+r;if(memo.has(k))return memo.get(k);let v=new Float64Array(200);if(pc(h)>=7||(h&&!sc&&num(h)>=25))v[S.score(h,m)]=1;else{let T=0;const add=(c,x)=>{T+=c;if(!x){v[199]+=c;return}for(let i=0;i<200;i++)v[i]+=c*x[i]};
for(let n=0;n<13;n++){const has=h>>n&1,c=(n||1)-has;if(c>0)add(c,!has?D(h|1<<n,m,sc,r):sc?D(h,m,0,r):null)}
for(let i=0;i<6;i++)if(!(m>>i&1))add(1,D(h,m|1<<i,sc,r));if(r)add(r,D(h,m,1,r-1));for(let i=0;i<200;i++)v[i]/=T}memo.set(k,v);return v}
const d=D(0,0,0,3);let mu=0,q=0;for(let i=0;i<199;i++){mu+=i*d[i];q+=i*i*d[i]}console.log('bust',d[199],'mean',mu,'sd',Math.sqrt(q-mu*mu),'mean|nobust',mu/(1-d[199]));
for(const[a,b]of[[0,24],[25,29],[30,34],[35,39],[40,49],[50,198]]){let s=0;for(let i=a;i<=b;i++)s+=d[i];console.log(a,b,(100*s).toFixed(1))}
