// Full-rules multiplayer simulation. Cards 0-12 numbers, 13-17 plus, 18 x2, 19 freeze, 20 flip3, 21 second chance
#include <cstdio>
#include <vector>
#include <random>
#include <algorithm>
using namespace std; mt19937_64 rng(7);
struct P{int h,sum,k,plus,x2,sc;bool in,bust;int tot;int T;int mode;double rs;int busts;
 int sc_()const{return bust?0:sum*(x2?2:1)+plus+(k>=7?15:0);}};
struct G{vector<int>deck,disc,table;vector<P>p;bool over;int left[22];long rounds=0;
 void build(){deck.clear();for(int n=0;n<13;n++)for(int i=0;i<max(n,1);i++)deck.push_back(n);for(int c=13;c<19;c++)deck.push_back(c);for(int c=19;c<22;c++)for(int i=0;i<3;i++)deck.push_back(c);shuffle(deck.begin(),deck.end(),rng);disc.clear();table.clear();}
 int draw(){if(deck.empty()){if(disc.empty())return -1;deck.swap(disc);shuffle(deck.begin(),deck.end(),rng);}int c=deck.back();deck.pop_back();table.push_back(c);return c;}
 int pickFreeze(int me){int b=-1;double bv=-1e9;for(int i=0;i<(int)p.size();i++)if(i!=me&&p[i].in){double v=p[i].tot-p[i].sc_();if(v>bv)bv=v,b=i;}return b<0?me:b;}
 int pickF3(int me){int b=-1;double bv=-1e9;for(int i=0;i<(int)p.size();i++)if(i!=me&&p[i].in){double v=p[i].sum-p[i].k-(p[i].sc?100:0)+p[i].tot*.05;if(v>bv)bv=v,b=i;}return b<0?me:b;}
 void act(int c,int me){if(over)return;if(c==19){int t=pickFreeze(me);p[t].in=false;}else{int t=pickF3(me);vector<int>q;for(int i=0;i<3&&p[t].in&&!over;i++){int c2=draw();if(c2<0)break;if(c2==19||c2==20)q.push_back(c2);else give(c2,t);}
  if(!p[t].bust)for(int x:q)if(!over&&anyIn())act(x,p[t].in?t:first());}}
 int first(){for(int i=0;i<(int)p.size();i++)if(p[i].in)return i;return 0;} bool anyIn(){for(auto&x:p)if(x.in)return true;return false;}
 void give(int c,int t){P&q=p[t];if(c<13){if(q.h>>c&1){if(q.sc)q.sc=0;else{q.bust=true;q.in=false;q.busts++;}}else{q.h|=1<<c;q.sum+=c;q.k++;if(q.k>=7){over=true;q.in=false;}}}
  else if(c<18)q.plus+=2*(c-12);else if(c==18)q.x2=1;else if(c==21){if(!q.sc)q.sc=1;else for(auto&o:p)if(o.in&&!o.sc){o.sc=1;break;}}}
 void one(int i){int c=draw();if(c<0){p[i].in=false;return;}if(c==19||c==20)act(c,i);else give(c,i);}
 int need(int i){int m=0;for(int j=0;j<(int)p.size();j++)if(j!=i)m=max(m,p[j].tot+(p[j].in?0:p[j].sc_()));return m;}
 bool hit(int i){P&q=p[i];if(q.sc)return true;if(q.k==0)return true;int others=need(i);
  if(q.mode==1){int me=q.tot+q.sc_(); if(others>=200)return me<=others; if(me>=200&&me>others)return false;}
  return q.sum<q.T;}
 int game(int start){build();for(auto&x:p)x.tot=0;int d=start,n=p.size();while(1){rounds++;over=false;for(auto&x:p){x.h=x.sum=x.k=x.plus=x.x2=x.sc=0;x.in=true;x.bust=false;}
  for(int j=0;j<n&&!over;j++){int i=(d+1+j)%n;if(p[i].in)one(i);}
  while(!over&&anyIn())for(int j=0;j<n&&!over;j++){int i=(d+1+j)%n;if(!p[i].in)continue;if(hit(i))one(i);else p[i].in=false;}
  for(auto&x:p){x.tot+=x.sc_();x.rs+=x.sc_();}disc.insert(disc.end(),table.begin(),table.end());table.clear();d=(d+1)%n;
  int b=-1,bi=-1;bool tie=false;for(int i=0;i<n;i++){if(p[i].tot>b)b=p[i].tot,bi=i,tie=false;else if(p[i].tot==b)tie=true;}if(b>=200&&!tie)return bi;}}
};
int main(){const int N=400000;
 for(int n:{3,4,6})for(int mode:{0,1})for(int T=17;T<=35;T+=2){G g;g.p.resize(n);for(auto&x:g.p){x=P{};x.T=25;}g.p[0].T=T;g.p[0].mode=mode;int w=0;for(int i=0;i<N;i++)w+=g.game(i%n)==0;printf("n%d scoreaware%d T%d win %.4f rs %.2f vs %.2f bust %.3f rounds/game %.2f\n",n,mode,T,w/(double)N,g.p[0].rs/g.rounds,g.p[1].rs/g.rounds,g.p[0].busts/(double)g.rounds,g.rounds/(double)N);}
}
