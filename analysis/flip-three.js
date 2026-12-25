const {makeSolver,deckFor}=require('./solver.js');const M=(...a)=>a.reduce((m,n)=>m|1<<n,0);const S=makeSolver(deckFor(0,0,0));
function f3(h,m,sc,r,left){if(S.pc(h)>=7)return[S.score(h,m),0];if(!left)return[S.val(h,m,sc,r),0];let v=0,b=0,T=0;const add=(c,x)=>{T+=c;v+=c*x[0];b+=c*x[1]};
for(let n=0;n<13;n++){const has=h>>n&1,c=(n||1)-has;if(c>0)add(c,!has?f3(h|1<<n,m,sc,r,left-1):sc?f3(h,m,0,r,left-1):[0,1])}
for(let i=0;i<6;i++)if(!(m>>i&1))add(1,f3(h,m|1<<i,sc,r,left-1));if(r)add(r,f3(h,m,1,r-1,left-1));return[v/T,b/T]}
for(const a of[[],[3],[7],[12],[5,8],[9,12],[4,7,10],[8,10,11],[3,6,8,9],[2,5,7,9,10],[1,2,3,4,5,6]]){const h=M(...a);console.log(a.join(',')||'empty','sum',a.reduce((x,y)=>x+y,0),'keepplaying',S.val(h,0,0,3).toFixed(1),'takeF3',f3(h,0,0,3,3)[0].toFixed(1),'bust%',(100*f3(h,0,0,3,3)[1]).toFixed(0),'withSC bust%',(100*f3(h,0,1,2,3)[1]).toFixed(0))}
