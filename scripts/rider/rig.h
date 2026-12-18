// White Arc. Pose-space rig for the snowboard meshes. All dimensions in metres.
#include <cmath>
#include <vector>
#include <algorithm>
#include <iostream>
#include <cstdio>
#include <cstdlib>
#include <cstdint>
using namespace std;
// Both meshes use the same joints, shapes and contact points. Only sampling
// density and fine stitching change for the streamed preview.
bool quick=false;
constexpr float pi=3.14159265359f,T=2*pi;
float sat(float v){return max(0.f,min(1.f,v));}
float mix(float a,float b,float x){return a+(b-a)*x;}
float ease(float x){x=sat(x);return x*x*(3-2*x);}
float sm(float a,float b,float t){return ease((t-a)/(b-a));}
float band(float a,float b,float c,float d,float t){return sm(a,b,t)*sm(d,c,t);}
float sq(float x){return x*x;}
float bell(float x){return expf(-x*x);}
struct V {
 float x,y,z;
 V():x(0),y(0),z(0){}
 V(float a,float b,float c):x(a),y(b),z(c){}
 explicit V(float c):x(c),y(c),z(c){}
 V operator+(V b)const{return {x+b.x,y+b.y,z+b.z};}
 V operator-(V b)const{return {x-b.x,y-b.y,z-b.z};}
 V operator-()const{return {-x,-y,-z};}
 V operator*(float b)const{return {x*b,y*b,z*b};}
 V operator/(float b)const{return *this*(1/b);}
 V operator*(V b)const{return {x*b.x,y*b.y,z*b.z};}
 V &operator+=(V b){*this=*this+b;return *this;}
 V &operator-=(V b){*this=*this-b;return *this;}
 V &operator*=(float b){*this=*this*b;return *this;}
};
V operator*(float a,V b){return b*a;}
V mix(V a,V b,float x){return a+(b-a)*x;}
float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
V cross(V a,V b){return {a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
float len(V a){return sqrtf(dot(a,a));}
V unit(V a){return a/max(len(a),1e-8f);}
V slide(V a,V n){return a-n*dot(a,n);}
V rot(V v,V n,float r){return v*cosf(r)+cross(n,v)*sinf(r)+n*(dot(v,n)*(1-cosf(r)));}
const V X(1,0,0),Y(0,1,0),Z(0,0,1),snow(217,231,242),black(13,19,29),ink(25,35,47);
struct Pose{
 float t,edge,air,press,pop,yaw,pitch,ar,switching;
 V line,b,ex,ey,ez,flat,tn;
 V board(float a,float c,float h=0)const{return b+ex*a+ey*c+ez*(h+.062f*sq(max(0.f,(abs(a)-.585f)/.213f))+.008f*sq(a/.79f));}
};
struct Vertex{V p,c;};struct Tri{Vertex a,b,c;};
float _load=0,_fall=0,_grab=0,_open=0,_reach=0,_duck=0,_press=0;
struct Scene{
 float t;
 V cam,light,secondary;
 Pose p{};
 vector<Tri> mesh;
 void makeRider();
 V shade(V c,V n,V q,float gloss=0,float ao=1){
  V eye=unit(cam-q);float nd=sat(dot(n,light)),ns=sat(dot(n,secondary)),rim=1-sat(abs(dot(n,eye)));
  V ambient=V(.45,.525,.65)+V(.060,.060,.068)*n.z;
  V diff=V(.52,.525,.50)*nd+V(.164,.162,.16)*ns;
  V r=c*(ambient+diff)*ao+V(24,29,35)*(rim*rim*rim*(.22f+.78f*nd));
  if(gloss>0){V h=unit(eye+light);r+=V(242,249,255)*(gloss*(powf(sat(dot(h,n)),38)+.165f*powf(rim,4)));}
  return r;
 }
 void mtri(Vertex a,Vertex b,Vertex c){mesh.push_back({a,b,c});}
 void mq(Vertex a,Vertex b,Vertex c,Vertex d){mtri(a,b,c);mtri(a,c,d);}
 void solid(V a,V b,V c,V d,V color){mq({a,color},{b,color},{c,color},{d,color});}
 void tube(V a,V b,float r0,float r1,V c,int n=12,float gloss=0);
 void ball(V o,V x,V y,V z,V c,int m=24,int n=15,float gloss=0);
 void ell(V o,V size,V c,int m=18){ball(o,X*size.x,Y*size.y,Z*size.z,c,m,m*2/3);}
 template<class Func> void sheet(int n,int m,Func fn){vector<Vertex> old(n+1),cur(n+1);
 for(int j=0;j<=m;j++){for(int i=0;i<=n;i++){cur[i]=fn(float(i)/n,float(j)/m);if(i&&j)mq(old[i-1],old[i],cur[i],cur[i-1]);}old.swap(cur);}}
 void stitch(V a,V b,float w,V c){tube(a,b,w,w,c,4);}
};
void Scene::tube(V a,V b,float r0,float r1,V c,int n,float gloss){
 V z=unit(b-a),x=unit(cross(z,abs(z.z)>.87f?X:Z)),y=cross(z,x);
 sheet(quick?max(3,n/3):n,1,[&](float u,float v){V d=x*cosf(T*u)+y*sinf(T*u),q=mix(a,b,v)+d*mix(r0,r1,v);return Vertex{q,shade(c,d,q,gloss)};});
}
void Scene::ball(V o,V x,V y,V z,V c,int m,int n,float gloss){
 V nx=x/dot(x,x),ny=y/dot(y,y),nz=z/dot(z,z);
 sheet(quick?max(4,int(m*.31)):max(9,int(m*.63)),quick?max(3,int(n*.29)):max(6,int(n*.62)),[&](float u,float v){float a=cosf(T*u)*sinf(pi*v),b=sinf(T*u)*sinf(pi*v),d=-cosf(pi*v);V q=o+x*a+y*b+z*d;V N=unit(nx*a+ny*b+nz*d);return Vertex{q,shade(c,N,q,gloss)};});
}
V bend(V a,V b,V pole,float l0,float l1){
 V d=b-a;float h=max(.025f,len(d));d=d/h;
 float s=(h*h+l0*l0-l1*l1)/(2*h);
 return a+d*s+unit(slide(pole,d))*sqrtf(max(.00023f,l0*l0-s*s));
}
// Record per-vertex material regions once, independent of lighting and pose.
bool secondBody=false;
vector<pair<int,int>> gearMarks;
void Scene::makeRider(){
 auto region=[&](int tag){gearMarks.push_back({int(mesh.size()*3),tag});};
 region(3);
 V ex=p.ex,ey=p.ey,ez=p.ez;
 V dark(13,18,24),dark2(34,44,57),sole(30,37,43),g(14,112,79),deep(9,74,55),mint(82,224,197),cream(243,218,183),white(242,244,240),seam(158,177,185),coal(19,25,37);
 auto width=[](float x){return (.122f+.0165f*sq(min(abs(x)/.65f,1.f)))*sqrtf(max(.0001f,1-sq(max(0.f,(abs(x)-.675f)/.123f))));};
 // A single double-kick snowboard. Two beveled layers and a continuous polished edge.
 for(int k:{-1,1}){
  sheet(quick?26:64,quick?2:4,[&](float u,float v){
   float x=(u-.5f)*1.596f,y=(v*2-1)*width(x);V q=p.board(x,y,.008f*k);
   V n=unit(cross(p.board(x+.002f,0)-p.board(x-.002f,0),ey))*k;
   V c=k<0?V(21,35,51):V(18,25,32);
   if(k==-1 && abs(x)<.08f)c=V(31,141,140);
   if(k==1 && abs(x)<.147f)c=V(15,32,39);
   if(k==1&&abs(x)>.686f)c=V(32,41,48);
   return Vertex{q,shade(c,n,q,.48f)};
  });
  auto bound=[&](float u,float h){float x=(u-.5f)*1.596f;return p.board(x,width(x)*k,h);};
  int sides=quick?26:92;
  for(int i=0;i<sides;i++){
   float u=float(i)/sides,v=float(i+1)/sides;
   solid(bound(u,-.008f),bound(u,.008f),bound(v,.008f),bound(v,-.008f),V(79,98,110));
   if(!quick)stitch(bound(u,-.006),bound(v,-.006),.0027f,V(177,207,215));
  }
 }
 for(int s:{-1,1})for(int j:{-1,1}){ float x=j*.084f; float a=x-.065f,b=x+.065f; float h=s*.0098f; solid(p.board(a,-.122f,h),p.board(a+.066f,-.122f,h),p.board(b+.066f,.122f,h),p.board(b,.122f,h),s==1?V(21,153,136):V(23,175,154)); }
 for(float x:{-.617f,.57f})for(int j=0;j<3;j++){
  float a=x+j*.015f;stitch(p.board(a,-.075,.009),p.board(a+.055,.075,.009),.0023f,j?mint:white);
 }
  region(0);
 float e=abs(p.edge);
 float landing=0;
 float load=_load;
 float lift=0;
 float s=1-2*p.switching;
 float scale=sm(0,1,e);
 float heelDepth=sm(.53f,1.1f,-p.edge);
 float fit=secondBody?1.f:0.f;
 // Stand taller through linked turns. Compress over the binding on a
 // deep edge so the low glove can still meet the fixed snow plane.
 float extension=(1-sm(.24f,1.06f,e))*(1-.73f*sat(load))*(1-.87f*p.air)*(1-.66f*p.press);
 float dip=.738f+.151f*extension-fit*.033f-.110f*heelDepth-.103f*scale-.205f*load-.166f*p.air-.089f*_grab-.091f*abs(_fall);
 float move=.035f*s+.298f*_press-.054f*landing;
 V pelvis=p.b+ex*move+ez*dip-ey*(.117f+.057f*(load+p.air)+.024f*scale);
 if(_fall!=0)pelvis=p.b+ez*(_fall>0?.66f:.605f)+ex*(.027f*s)-ey*(_fall>0?.018f:.091f);
 float twist=(_fall!=0?.096f:.37f+.20f*heelDepth)*s-.24f*s*_open+.18f*_reach;
 V U=unit(mix(ez,Z,.074f+.144f*scale+.56f*p.press)+ey*(.23f-.098f*extension-.156f*heelDepth+.25f*load+.13f*p.air+.29f*_grab+.42f*_fall)+ex*(.032f*s+.031f*_press+.46f*s*_duck));
 if(_fall!=0)U=unit(ez+ey*(_fall>0?.105f:.012f)+ex*.043f*s);
 V R=unit(slide(ex*cosf(twist)-ey*sinf(twist),U)),A=cross(U,R);
 V chest=pelvis+U*(.508f-.025f*fit);
 // Tailored cloth, with asymmetric creasing around the knees and elbows.
 auto cloth=[&](V a,V b,V axis,float ru,float rv,float r0,float r1,V col,float seed,int style){
  const float width=.826f-.105f*fit;ru*=width;rv*=width;
  V l=unit(b-a);V m=unit(slide(axis,l)),n=cross(l,m);float L=len(b-a);
  auto pos=[&](float h,float k){
   float c=cosf(h),s=sinf(h),fold=sin(k*pi);
   float fan=sin(2*h+seed)*.46f+.28f*sinf(h*3-k*4.1f)+.12f*sinf(7*h+2.f*k);
   float r= mix(r0,r1,k)+.008f*fold;
   float a1=k*15+fan*4+seed+4*h,a2=k*29-fan*4+seed+2*h;
   float wrinkles= .0048f*sinf(a1)+.0036f*sinf(a2)+.0022f*sinf(h*7.f+seed+3*k)+.0019f*sinf(h*12+k*4.8f);
   if(style==2)wrinkles+=.003f*sinf(h*5-2*k)+.005f*sinf(2*h+21*k+fan)*sq(1-k);
   r+=wrinkles*(.44f+.34f*fold+.34f*sin(h*2.0f));
   return a+l*(k*L)+(m*(c*ru)+n*(s*rv))*r;
  };
  sheet(quick?11:22,quick?9:17,[&](float u,float k){
   float h=T*u;V q=pos(h,k);V normal=unit(cross(pos(h+.021f,k)-pos(h-.021f,k),pos(h,k+.004f)-pos(h,k-.004f)));
   V c=col;
   if(style==1&&k<.26f)c=V(27,38,43);
   if(style==1&&k<.34f)c=deep;
   float occ=.85f+.15f*sm(.0f,.24f,k);
   if(style==2)occ=.935f+.065f*sinf(k*pi);
   return Vertex{q,shade(c,normal,q,.018f,occ)};
  });
  if(!quick)for(int idx=0;idx<2;idx++){
   float h=idx*pi;V ca=mix(col,ink,.28f);
   for(int i=0;i<18;i++)stitch(pos(h,i/18.f),pos(h,(i+1)/18.f),.0016f,ca);
  }
 };
 V hips[2],knees[2];
 for(int side:{-1,1}){
  V foot=p.board(.275f*side,0,.013);
  V f=unit(ey+ex*(side*.27f+.085f)),r=cross(f,ez);
  V ank=foot+ez*.112f-f*.032f;
  V hip=pelvis+ex*(side*(.104f+fit*.006f))-ey*.006f;
  V knee=bend(ank,hip,f+ex*side*(.12f+load*.16f)+ex*.12f*s,.409f-fit*.014f,.425f-fit*.012f);
  hips[(side+1)/2]=hip;knees[(side+1)/2]=knee;
  V calf=unit(knee-ank),thigh=unit(hip-knee);
 region(0);
   // Molded binding plate, boot shell, instep straps and buckles.
  auto boot=[&](float dx,float dy,float dz){return foot+r*dx+f*dy+ez*dz;};
  ball(boot(0,.007,.026),r*.075f,f*.153f,ez*.026f,sole);
  ball(boot(0,.009,.054),r*.068f,f*.147f,ez*.047f,dark);
  ball(boot(0,.039,.070),r*.066f,f*.103f,ez*.035f,dark2);
  ball(ank+calf*.04f,r*.076f,f*.078f,calf*.118f,V(40,47,55));
  for(int j=0;j<4;j++){
   V o=ank+f*.066f+calf*(j*.021f);
   stitch(o-r*.046f,o+r*.045f+ez*.012f,.0042f,V(103,122,136));
  }
  V rear=foot-f*.112f+ez*.072f;
  tube(rear,rear+calf*.152f,.058,.061f,coal,16,.1f);
  for(int j=0;j<2;j++){
   V o=boot(0,j?.094f:.002f,.046f+j*.012f);
   int straps=quick?5:12;
   for(int k=0;k<straps;k++){
    auto arc=[&](int l){float a=pi*l/straps;return o+r*(.072f*cosf(a))+ez*((j?.035f:.086f)*sinf(a));};
    tube(arc(k),arc(k+1),.014f,.014f,dark,8);
   }
   for(int k:{1,-1})ball(o+r*(k*.071f)+ez*.009f,r*.011f,f*.019f,ez*.014f,V(157,173,178),10,6,.42f);
  }
   region(2);
 V lo=ank+calf*.063f;
  cloth(lo,knee+calf*.044f,ex*side,1,1.055,.103,.1,g,3*side+.28f,1);
  ball(lo,ex*(.089f-.009f*fit),ey*(.093f-.009f*fit),calf*.024f,dark);
  ball(knee,ex*(.087f-.010f*fit),ey*(.093f-.01f*fit),ez*.095f,g);
  cloth(knee-thigh*.032f,hip+thigh*.038f,ex*side,1,1.08,.106,.129,g,7*side,0);
  V se=unit(slide(ex*side,thigh)),pe=cross(thigh,se);
  auto patch=[&](float u,float v){float h=(u-.5f)*1.48f;V n=se*cosf(h)+pe*sinf(h);V q=mix(knee,hip,.124f+.365f*v)+n*(.105f+.009f*v-.012f*fit);return Vertex{q,shade(side==1?V(11,87,74):deep,n,q)};};
  sheet(quick?5:12,quick?3:8,patch);
  if(!quick)for(int k=0;k<12;k++)stitch(patch(k/12.f,.86f).p,patch((k+1)/12.f,.86f).p,.003f,side==1?deep:mint);
 }
 region(1);
  // White oversized anorak. Curved hem, shaped shoulder yoke, welt pockets, hood.
 auto jacket=[&](float h,float v){
  float c=cosf(h),d=sinf(h);float f=.006f*sinf(h*6+v*3)+.0033f*sinf(h*13-v*5+sin(h*3))+.0052f*sinf(h*3+23*v+1.6f*sinf(h*2))+.003f*sinf(41*v+2.9f*c+4*h)*sm(.9,.36,v);
  float waist=bell((v-.40f)/.23f);
  float radius=.233f-.026f*sinf(v*pi)-.012f*sm(.00,.50,v)-.070f*sm(.86,1,v)+.024f*sm(.42,.77,v)+.81f*f;
  radius-=fit*(.014f+.022f*sm(.25f,.66f,v)+.022f*waist);
  float hgt=-.116f+v*.717f+.052f*(1-v)*d+.008f*sinf(h*3+1.7f)*(1-v)+.012f*sm(.7,1,v)*c;
  hgt+=fit*(.029f-.054f*v);
  V rad=R*c+A*d;
  V q=pelvis+U*hgt+R*(radius*c)+A*((.858f*radius+.014f*sinf(v*pi))*d-.011f*(1-v));
  if(v<.62f){
   V push=unit(rad*.45f+U*.94f);
   float disp=0;
   for(int k=0;k<2;k++){
    for(int i=0;i<13;i++){
     V center=mix(hips[k],knees[k],i/15.f);
     V dif=q-center;
     float mid=-dot(push,dif);
     float r=.136f-.013f*fit-i*.0010f;
     float d2=dot(dif,dif)-mid*mid;
     float c=sm(r+.098f,r-.012f,sqrtf(max(0.f,d2)));
     float h0=mid+sqrtf(max(.00001f,r*r-d2));
     float target=c*max(0.f,h0);
     disp=max(disp,target);
    }
   }
   q+=push*(disp+.004f*sm(.41f,.00f,v));
  }
  // The lower hem gathers above the snow on a laid-out heel turn.
  if(q.z<.060f)q.z=.006f+.054f*expf((q.z-.060f)/.054f);
  return q;
 };
 sheet(quick?20:44,quick?15:31,[&](float u,float v){float h=u*T;V q=jacket(h,v);V n=unit(cross(jacket(h+.01f,v)-jacket(h-.01f,v),jacket(h,v+.005f)-jacket(h,v-.005f)));
  return Vertex{q,shade(white,n,q,.012f,(.76f+.24f*sm(.0,.28,v))*(1-.14f*sm(.79,1,v)))};});
 ball(pelvis-U*.019f,ex*(.196f-.011f*fit),ey*.142f,ez*.105f,deep);
 int hem=quick?20:90;
 for(int i=0;i<hem;i++){
  V a=jacket(T*i/hem,0),b=jacket(T*(i+1)/hem,0);
  mtri({a,V(80,105,119)},{b,V(80,105,119)},{pelvis+U*.07f,ink});
 }
 int seams=quick?5:18;
 auto seamline=[&](float h,float v,float h1,float v1,float w,V color){for(int i=0;i<seams;i++){
  auto a=[&](float t){float u=mix(h,h1,t);return jacket(u,mix(v,v1,t))+(A*sinf(u)+R*cosf(u))*.0019f;};stitch(a(float(i)/seams),a(float(i+1)/seams),w,color);
 }};
 seamline(pi/2,.03,pi/2,.99,.0048f,V(69,84,94));
 seamline(pi/2+.04f,.035,pi/2+.04f,.98f,.0035f,V(205,215,214));
 for(int s:{-1,1}){
  seamline(pi/2+s*.86f,.19f,pi/2+s*.47f,.454f,.004f,V(91,113,117));
  seamline(pi/2+s*.88f,.19f,pi/2+s*.49f,.454f,.0095f,V(211,221,222));
  seamline(pi/2+s*.11f,.76f,pi/2+s*1.14f,.79f,.0025f,V(202,215,219));
  seamline(1.5f*pi, .67f,1.5f*pi+s*1.43f,.76f,.0022f,seam);
 }
 for(int i=0;i<2;i++)seamline(i*pi,.022f,(i+1)*pi,.022f,.0039f,seam);
 // Hood gathered against upper back.
 V hood=chest-A*.122f+U*.013f;
 ball(hood,R*(.201f-.028f*fit),A*.117f,U*.121f,V(210,219,222));
 ball(hood-A*.028f-U*.026f,R*(.164f-.018f*fit),A*.11f,U*.103f,V(227,233,232));
 int rim=quick?10:32;
 for(int i=0;i<rim;i++){
  auto hoodEdge=[&](float k){float a=k*pi/rim;return chest+R*((.192f-.029f*fit)*cosf(a))-A*(.115f+.118f*sinf(a))+U*(.099f-.161f*sinf(a));};
  tube(hoodEdge(i),hoodEdge(i+1),.017,.017,V(236,240,237),10);
 }
 ball(chest+U*.076f,R*(.167f-.019f*fit),A*.134f,U*.084f,white);
 // On toeside the rear glove skims the snow, on heelside the leading glove.
 // Change shoulders with the leading foot. The free elbow stays balanced above the slope.
 for(int k:{-1,1}){
  float tail=k*s<0?1.f:0.f;
  float inside=p.edge>=0?tail:1.f-tail,open=_open;
  float deepTurn=sm(.59f,1.093f,e);
  float brush=inside*deepTurn;
  V shoulder=chest+R*((.201f-.038f*fit)*k)+U*(.002f+.048f*(1-2*inside)*deepTurn)-Z*(brush*.044f);
  V stretch=R*(k*(.232f-(.11f+.017f*fit)*extension+.106f*scale+.212f*open))+A*(.079f+.135f*(1-tail)+.092f*sinf(3*t+k)+.092f*open*k)+U*(-.485f-.040f*extension+.193f*scale+.293f*open+.046f*k*cosf(3*t));
  V wrist=shoulder+stretch*(1.f-.056f*fit)+Z*((1-inside)*deepTurn*.167f);
  V touch=shoulder+ex*(k*(p.edge>0?.208f:.185f))+p.tn*(p.edge>0?.226f:-.235f);
  touch.z=p.edge>0?.105f+fit*.0045f:.080f+fit*.0006f;
  wrist=mix(wrist,touch,brush);
  if(_grab>.1f&&tail>.5f)wrist=p.b+ex*(k*.21f)+ey*.132f+ez*.07f;
  if(_fall!=0)wrist=shoulder+ex*(k*(_fall>0?.366f:.411f))+ey*(_fall>0?.19f:-.06f)+ez*(_fall>0?.225f+.1f*k:-.21f*k);
  if(_duck!=0)wrist=shoulder-R*.22f*s+R*.12f*k-U*.39f;
  wrist.z=max(.065f,wrist.z);
  wrist=shoulder+unit(wrist-shoulder)*min(.605f,len(wrist-shoulder));
  V elbow=bend(shoulder,wrist,_fall!=0?(R*(k*.38f)-U*.77f+ey*.18f):-A*.74f+R*(k*.46f)-U*.50f,.309f-.016f*fit,.284f-.015f*fit);
  V arm=unit(elbow-shoulder),fore=unit(wrist-elbow);
  V rr=unit(slide(R,fore)),ff=cross(fore,rr);
 region(1);
   ball(shoulder,R*(.091f-.012f*fit),A*(.10f-.015f*fit),U*(.093f-.011f*fit),white);
  cloth(shoulder-arm*.049f,elbow+arm*.030f,A,1,1.02,.108f,.091f,white,1.2f*k,0);
  ball(elbow,R*(.079f-.011f*fit),A*(.079f-.011f*fit),U*(.08f-.01f*fit),white);
  cloth(elbow-fore*.041f,wrist-fore*.017f,A,1,1.035,.096f,.076f,white,2.2f*k,0);
  tube(wrist-fore*.035f,wrist-fore*.013f,.065f-.007f*fit,.062f-.007f*fit,V(207,216,218));
 region(0);
   tube(wrist-fore*.014f,wrist+fore*.014f,.062,.052,dark2);
  V glove=unit(mix(fore,unit(slide(fore,Z)-Z*.26f),brush));
  V hand=wrist+glove*.070f;
  if(brush>.97f)fprintf(stderr,"switch %.0f edge %+.3f arm %d shoulder %.3f wrist %.3f snow gap %.3f\n",p.switching,p.edge,k,shoulder.z,wrist.z,hand.z-.056f);
  rr=unit(slide(rr,glove));ff=cross(glove,rr);
  int handBegin=mesh.size();
  ball(hand,rr*.049f,ff*.042f,glove*.093f,cream,19,12);
  ball(hand+rr*(k*.022f)+glove*.03f,rr*.033f,ff*.043f,glove*.078f,dark,19,12);
  ball(hand+ff*.038f-glove*.006f,rr*.027f,ff*.029f,(glove+ff*.42f)*.052f,cream,15,9);
  tube(wrist+glove*.004f,wrist+glove*.023f,.056,.054,cream);
  if(brush>.97f){
   float z0=1.f;
   for(int j=handBegin;j<mesh.size();j++)z0=min(z0,min(mesh[j].a.p.z,min(mesh[j].b.p.z,mesh[j].c.p.z)));
   fprintf(stderr,"  actual glove lower edge %.4fm\n",z0);
  }
 }
 region(0);
  // Helmet, mirrored goggle lens, white band, mask and yellow vent.
 float look=.85f*s-.23f*s*_open+.22f*_reach;
 V hu=unit(mix(U,Z,.54f)-A*.045f);
 V hr=unit(slide(R*cosf(look)-A*sinf(look),hu)),hf=cross(hu,hr);
 hf=rot(hf,hr,-.092f-.16f*p.air-.092f*load);hu=cross(hr,hf);
 V head=chest+U*(.195f-.013f*fit)+hu*.052f+A*.036f;
 auto face=[&](float x,float y,float z){return head+(hr*x+hf*y+hu*z)*(.953f-.033f*fit);};
 tube(chest,head,.105,.097,dark);
 ball(face(0,.01,-.034),hr*.107f,hf*.117f,hu*.136f,dark2,32,22);
 region(4);
 ball(face(0,-.008,.033f),hr*(.129f-.004f*fit),hf*(.148f-.005f*fit),hu*(.133f-.005f*fit),V(21,30,43),40,26,.58f);
 for(int sign:{-1,1}){
  ball(face(sign*.116f,-.012f,-.044f),hr*.026f,hf*.074f,hu*.083f,dark,16,12);
  ball(face(sign*.137f,-.005f,-.055f),hr*.008f,hf*.044f,hu*.054f,ink,16,10);
  for(int k=0;k<3;k++){
   V a=face(sign*(.038f+k*.021f),-.045f,.158f-.008f*k);
   tube(a,a+hf*.065f,.005,.005,black,7);
  }
 }
 region(5);
 auto strap=[&](float h,float f){float a=.75f+h*(T-1.5f);return face(.138f*sinf(a),-.009f+.158f*cosf(a),.029f+.043f*(f-.5f));};
 sheet(quick?20:54,quick?2:4,[&](float u,float v){V q=strap(u,v);return Vertex{q,shade(white,unit(slide(q-head,hu)),q)};});
 region(0);
 for(float c:{.40f,.61f}){
  for(int i:{0,1})stitch(strap(c+.014f*i,0),strap(c+.014f*i,1),.0045f,ink);
 }
 ball(face(0,.093,-.075),hr*.104f,hf*.072f,hu*.094f,black,30,20);
 V vent=face(.046,.15,-.089);V va=unit(hf+hr*.47f);
 tube(vent,vent+va*.008f,.024,.024,V(173,178,176));
 ball(vent+va*.009f,hr*.020f,hf*.009f,hu*.021f,dark);
 V valve=face(0,.118f,-.148f);
 ball(valve,hr*.042f,hf*.031f,hu*.032f,V(230,154,27));
 tube(valve+hf*.021f,valve+hf*.029f,.021,.021,V(71,61,39));
 auto lens=[&](float u,float v,float f){
  float a=(u*2-1)*1.19f*f;
  float z=mix(-.044f+.027f*bell((u-.5f)*11.f),.064f-.012f*sq(2*u-1),v);
  float y=(.162f+.007f*sinf(v*pi))*cosf(a)+.01f-.009f*(f-1)*11;
  return face(.145f*sinf(a),y,.006f+f*z);
 };
 sheet(quick?14:28,quick?3:7,[&](float u,float v){V q=lens(u,v,1.10);return Vertex{q,shade(V(246,231,203),unit(q-head),q,.09)};});
 region(5);
 sheet(quick?16:30,quick?6:11,[&](float u,float v){
  V q=lens(u,v,1),n=unit(cross(lens(u,v+.004f,1)-lens(u,v-.004f,1),lens(u+.004f,v,1)-lens(u-.004f,v,1)));
  V e=unit(cam-q),r=n*(2*dot(e,n))-e;
  V c=mix(V(92,185,210),V(11,40,78),sm(-.31f,.22f,r.z));
  c+=V(79,121,142)*bell((r.z+.08f)/.1f);
  c+=V(159,208,222)*(bell((r.x-.47f)/.04f)+bell((r.x+.23f)/.025f))*sm(.0f,.32f,r.z);
  return Vertex{q,c};
 });
 region(0);
 int trim=quick?10:36;
 for(int j=0;j<2;j++)for(int i=0;i<trim;i++)stitch(lens(float(i)/trim,j,1),lens(float(i+1)/trim,j,1),.004f,V(239,227,210));
 for(int s:{-1,1}){
  V c=chest+R*s*.085f+A*.143f+U*.071f;
  V d=jacket(pi/2-s*.43f,.61)+A*.01f;
  stitch(c,d,.0042f,V(189,182,157));tube(d,d-U*.037f,.006f,.006f,ink);
 }
 // A front braid is visible in the fitting room, the second one trails
 // behind the hood. Keep hair at the end for switching without a new mesh.
 region(6);
 for(int side:{-1,1}){
  const V darkHair(67,37,30),lightHair(103,63,45);
  V base=face(.10f*side,-.055f,-.064f);
  V mid=chest+R*(side*.184f)+U*.145f+A*(side>0?.186f:-.26f);
  V end=chest+R*(side*(.125f+.04f*p.air))-U*(side>0?.225f:.28f)+A*(side>0?.189f:-.298f);
  auto braid=[&](float t){return base*sq(1-t)+mid*(2*t*(1-t))+end*sq(t);};
  int loops=quick?9:14;
  for(int i=0;i<loops;i++){
   float u=float(i)/loops,v=float(i+1)/loops;
   float width=.029f-u*.013f;
   V a=braid(u),b=braid(v),offset=R*((i%2?1.f:-1.f)*.007f);
   tube(a,b,width,width*.95f,darkHair,12);
   tube(a+offset,b-offset,width*.93f,width*.98f,lightHair,10);
  }
  V tangent=unit(end-braid(.92f));
  tube(end,end+tangent*.028f,.020f,.020f,mint,14);
  tube(end+tangent*.028f,end+tangent*.083f,.014f,.021f,darkHair,12);
 }
}
