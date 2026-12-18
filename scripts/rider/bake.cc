#include "rig.h"
#include <unordered_map>
#include <cstring>
struct Key{int32_t x,y,z,r,g,b;bool operator==(Key const& other)const{return memcmp(this,&other,sizeof(Key))==0;}};
struct Hasher{size_t operator()(Key const &k)const{return (uint32_t(k.x)*112939u ^ uint32_t(k.y)*31337u ^ uint32_t(k.z)*331u ^ uint32_t(k.g)*43u ^ k.b);}};
template<class H> void put(H z){fwrite(&z,sizeof(H),1,stdout);}
int main(int argc,char** argv){
 if(argc!=2 || (strcmp(argv[1],"quick") && strcmp(argv[1],"hd")))return 1;
 quick=!strcmp(argv[1],"quick");
 bool anyOverflow=false;
 FILE* diff=fopen("shape.bin","wb");
 if(!diff)return 1;
 vector<unsigned> map0,source;int count=0; const int nk=18;
 for(int sw=0;sw<2;sw++)for(int i=0;i<nk;i++){
  Scene sc;sc.t=3.51f;auto &p=sc.p;
  float e=i<=8?(i-4)*.276f:0;
  _load=(i==9?.87f:i==10?1.15f:i==13||i==14?.63f:i==15?.44f:i>=16?.85f:0);
  _duck=i==9;_grab=i==12;_fall=i==16?-1:i==17?1:0;_open=i==11?.84f:i==12?.6f:i==13||i==14?.93f:i==15?1:0;
  _reach=i==15?.85f:0;_press=i==13?1:i==14?-1:0;
  float pitch=.292f*_press;
  p.switching=sw;p.press=abs(_press);p.air=i==11||i==12?1:0;p.edge=e;
  p.yaw=p.pop=0;p.line=V();p.tn=-X;p.flat=Y;
  p.ex=Y*cosf(pitch)-Z*sinf(pitch);V n=cross(p.ex,p.tn);
  p.ey=p.tn*cosf(e)-n*sinf(e);p.ez=cross(p.ex,p.ey);
  p.b=Z*(.012f+.132f*abs(sinf(e))+.6f*abs(sinf(pitch)));
  sc.cam=V(.68f,-3.32f,1.64f);sc.light=unit(V(-.65f,.38f,.84f));sc.secondary=unit(V(.52f,-.62f,.67f));
  secondBody=false;gearMarks.clear();sc.makeRider();
  vector<Vertex> points;for(auto &tr:sc.mesh){points.push_back(tr.a);points.push_back(tr.b);points.push_back(tr.c);}
  if(source.empty()){
   unordered_map<Key,unsigned,Hasher> cache;count=points.size();
   for(unsigned j=0;j<points.size();j++){
    auto a=points[j];V u=a.p,v=a.c;Key k={int(u.x*120000),int(u.y*120000),int(u.z*120000),int(v.x*4),int(v.y*4),int(v.z*4)};
    auto q=cache.emplace(k,source.size());if(q.second)source.push_back(j);
    map0.push_back(q.first->second);
   }
   FILE *fp=fopen("gear.bin","wb");unsigned zone=0;
   if(!fp)return 1;
   for(unsigned vi:source){while(zone+1<gearMarks.size()&&gearMarks[zone+1].first<=int(vi))zone++;fputc(gearMarks[zone].second,fp);}
   fclose(fp);
   if(source.size()>65535)return 2;
   put((uint32_t)source.size());put((uint32_t)map0.size());put((uint32_t)nk);
   for(auto p:map0)put(uint16_t(p));fprintf(stderr,"%zu vertices / %zu triangles\n",source.size(),sc.mesh.size());
  }else if(count!=points.size())return 3;
  for(auto j:source){auto p=points[j];for(float x:{p.p.x,p.p.z,-p.p.y})put(int16_t(roundf(x*14000)));}
  for(auto j:source){auto p=points[j];for(float x:{p.c.x,p.c.y,p.c.z})put(uint8_t(min(255.f,max(0.f,x))));}
  if(source.size()%2)put(uint8_t(0));
  secondBody=true;sc.mesh.clear();gearMarks.clear();sc.makeRider();
  vector<V> second;for(auto &tr:sc.mesh){second.push_back(tr.a.p);second.push_back(tr.b.p);second.push_back(tr.c.p);}
  if(second.size()!=points.size())return 5;
  int peak=0;unsigned index=0;for(auto j:source){V delta=second[j]-points[j].p;
   for(float x:{delta.x,delta.z,-delta.y}){int q=roundf(x*900);if(abs(q)>peak){peak=abs(q);index=j;}fputc((uint8_t)(int8_t)q,diff);}
  }
  if(peak>115)fprintf(stderr,"pose %d delta: %d source %u position %.2f %.2f %.2f\n",i,peak,index,points[index].p.x,points[index].p.y,points[index].p.z);
  if(peak>127)anyOverflow=true;
 }
 if(anyOverflow)return 6;
}
