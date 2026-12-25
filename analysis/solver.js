// Exact round solver. Freeze / Flip Three are treated as "passed to someone else, draw again".
const PLUS=[2,4,6,8,10];
function makeSolver(d,goal){ // d:{hand:mask,mods:mask(bits0-4 plus, bit5 x2),sc:0/1,num[13],mod[6],scLeft} counts = cards still in deck
  const memo=new Map(), H0=d.hand, N0=d.num.reduce((a,b)=>a+b,0), g=goal||0;
  const pc=m=>{let c=0;while(m){m&=m-1;c++}return c};
  function score(h,m){let s=0;for(let n=1;n<13;n++)if(h>>n&1)s+=n;if(m&32)s*=2;for(let i=0;i<5;i++)if(m>>i&1)s+=PLUS[i];if(pc(h)>=7)s+=15;return s}
  const u=(h,m)=>{const s=score(h,m);return g?(s>=g?1:0):s};
  function hit(h,m,sc,r){
    const newN=pc(h&~H0); let modLeft=0;
    for(let i=0;i<6;i++)if(d.mod[i]&&!((m&~d.mods)>>i&1))modLeft++;
    const T=N0-newN+modLeft+r; if(T<=0)return {ev:0,bust:0,T:0};
    let ev=0,b=0,loop=0;
    for(let n=0;n<13;n++){
      const c=d.num[n]-((h&~H0)>>n&1); if(c<=0)continue;
      if(h>>n&1)b+=c; else ev+=c*val(h|1<<n,m,sc,r);
    }
    if(b&&sc)ev+=b*val(h,m,0,r);
    for(let i=0;i<6;i++)if(d.mod[i]&&!((m&~d.mods)>>i&1))ev+=val(h,m|1<<i,sc,r);
    if(r)ev+=r*val(h,m,1,r-1);
    return {ev:ev/T,bust:sc?0:b/T,dup:b,T};
  }
  function val(h,m,sc,r){
    if(pc(h)>=7)return u(h,m);
    const k=((h*64+m)*2+sc)*4+r; let v=memo.get(k); if(v!==undefined)return v;
    v=Math.max(h||m?u(h,m):0,hit(h,m,sc,r).ev); memo.set(k,v); return v;
  }
  return {score,hit,val,u,pc};
}
function deckFor(hand,mods,sc){const num=[1];for(let n=1;n<13;n++)num[n]=n;for(let n=0;n<13;n++)if(hand>>n&1)num[n]--;
  return {hand,mods,sc,num,mod:[0,1,2,3,4,5].map(i=>mods>>i&1?0:1),scLeft:3-sc}}
if(typeof module!=='undefined')module.exports={makeSolver,deckFor,PLUS};
