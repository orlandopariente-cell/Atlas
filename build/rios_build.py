# Rios e lagos (rivers.json) a partir do Natural Earth (domínio público).
# Uso: python build/rios_build.py ne_10m_rivers_lake_centerlines_scale_rank.geojson ne_50m_lakes.geojson
import sys, json, math
riv=json.load(open(sys.argv[1],encoding='utf-8'));lak=json.load(open(sys.argv[2],encoding='utf-8'))
def dp(p,eps):
  if len(p)<3:return p
  keep=[0]*len(p);keep[0]=keep[-1]=1;st=[(0,len(p)-1)]
  while st:
    a,b=st.pop();(x1,y1),(x2,y2)=p[a],p[b];dx,dy=x2-x1,y2-y1;L=math.hypot(dx,dy) or 1e-9;md,mi=0,-1
    for i in range(a+1,b):
      d=abs(dy*p[i][0]-dx*p[i][1]+x2*y1-y2*x1)/L
      if d>md:md,mi=d,i
    if md>eps:keep[mi]=1;st+= [(a,mi),(mi,b)]
  return [q for q,k in zip(p,keep) if k]
def dpr(r,eps):
  m=max(range(len(r)),key=lambda i:math.hypot(r[i][0]-r[0][0],r[i][1]-r[0][1]))
  return r if m==0 else dp(r[:m+1],eps)+dp(r[m:],eps)[1:]
BR=lambda x,y:-75<x<-34 and -34<y<6
groups={}
for f in riv['features']:
  q=f['properties'];r=q['scalerank'];g=f['geometry']
  if not g:continue
  lines=g['coordinates'] if g['type']=='MultiLineString' else [g['coordinates']]
  x,y=lines[0][0][:2]
  if r>7 and not (r<=8 and BR(x,y)):continue
  n=q.get('name_pt') or q.get('name') or ''
  n={'Uruguay':'Uruguai','Paraguay':'Paraguai','Amazonas':'Amazonas'}.get(n,n)
  eps=.02 if r<=4 else .03
  for l in lines:
    c=[[round(a,2),round(b,2)] for a,b in (pt[:2] for pt in dp(l,eps))]
    if len(c)<2:continue
    nn=n
    # o Natural Earth chama de Paraná o trecho que é o rio Paraguai (de Cáceres até a confluência perto de Corrientes)
    if n=='Paraná' and r==2 and sum(p[1] for p in c)/len(c)>-27.2 and sum(p[0] for p in c)/len(c)<-54.5:nn='Paraguai'
    k=(nn,r);groups.setdefault(k,[]).append(c)
out=[{'n':n,'r':r,'c':ls} for (n,r),ls in groups.items()]
lakes=[]
for f in lak['features']:
  q=f['properties'];g=f['geometry']
  if not g or q.get('scalerank',9)>4:continue
  polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
  P=[[[[round(a,2),round(b,2)] for a,b in (pt[:2] for pt in dpr(r,.02))] for r in poly] for poly in polys]
  P=[[r for r in poly if len(r)>=4] for poly in P];P=[p for p in P if p]
  if P:lakes.append({'n':q.get('name') or '','r':q.get('scalerank'),'p':P})
s=json.dumps({'rivers':out,'lakes':lakes},ensure_ascii=False,separators=(',',':'))
open(__file__.replace('build/rios_build.py','rivers.json').replace('build\\rios_build.py','rivers.json'),'w',encoding='utf-8').write(s)
print('rivers.json',len(s)//1024,'KB',len(out),'rios',len(lakes),'lagos')
