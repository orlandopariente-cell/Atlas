# Dados do modo Geopolítica (geo.json):
# - indicadores do Banco Mundial (World Development Indicators, CC BY 4.0), o valor mais recente de cada país
#   baixe antes: https://api.worldbank.org/v2/country/all/indicator/<IND>?format=json&mrnev=1&per_page=400  -> <pasta>/<IND>.json
# - contornos de áreas disputadas do Natural Earth (domínio público), ne_10m_admin_0_disputed_areas.geojson
# Uso: python build/geo_build.py <pasta_wb> <disputed.geojson>
import sys, json, math, os
sys.path.insert(0,os.path.dirname(__file__))
wbdir,disp=sys.argv[1],sys.argv[2]
IND=['SP.POP.TOTL','EN.POP.DNST','NY.GDP.PCAP.CD','SP.DYN.LE00.IN','SP.URB.TOTL.IN.ZS','SP.DYN.TFRT.IN']
ids={f['properties']['id'] for f in json.load(open('countries.json',encoding='utf-8'))}
ALIAS={'XKX':'UNK'}
out={'ind':{},'disp':{}}
for k in IND:
  meta,rows=json.load(open(os.path.join(wbdir,k+'.json'),encoding='utf-8'))
  v={}
  for r in rows:
    c=ALIAS.get(r['countryiso3code'],r['countryiso3code'])
    if c in ids and r['value'] is not None:v[c]=[round(r['value'],3 if abs(r['value'])<100 else 0),int(r['date'])]
  out['ind'][k]=v
  print(k,len(v),'de',len(ids))
def dp(p,eps):
  if len(p)<3:return p
  keep=[0]*len(p);keep[0]=keep[-1]=1;st=[(0,len(p)-1)]
  while st:
    a,b=st.pop();(x1,y1),(x2,y2)=p[a][:2],p[b][:2];dx,dy=x2-x1,y2-y1;L=math.hypot(dx,dy) or 1e-9;md,mi=0,-1
    for i in range(a+1,b):
      d=abs(dy*p[i][0]-dx*p[i][1]+x2*y1-y2*x1)/L
      if d>md:md,mi=d,i
    if md>eps:keep[mi]=1;st+=[(a,mi),(mi,b)]
  return [q for q,k in zip(p,keep) if k]
def ring(r,outer):
  m=max(range(len(r)),key=lambda i:math.hypot(r[i][0]-r[0][0],r[i][1]-r[0][1]))
  q=r if len(r)<12 else dp(r[:m+1],.01)+dp(r[m:],.01)[1:]
  q=[[round(x,3),round(y,3)] for x,y,*_ in q]
  a=sum(q[i][0]*q[i+1][1]-q[i+1][0]*q[i][1] for i in range(len(q)-1))
  if (a>0)==outer:q=q[::-1]   # d3: anel externo no sentido horário
  return q
# chave do conto -> nomes BRK_NAME do Natural Earth
PICK={'kash':['Jammu and Kashmir','Gilgit-Baltistan','Aksai Chin','Shaksam Valley','Siachen Glacier'],
 'crim':['Crimea'],'esse':['West of Essequibo River'],'gola':['Golan Heights'],'gibr':['Gibraltar'],
 'arti':['Corner of Artigas','Brazilian Island']}
feats=json.load(open(disp,encoding='utf-8-sig'))['features']
for k,names in PICK.items():
  parts=[]
  for n in names:
    fs=[f for f in feats if f['properties']['BRK_NAME']==n]
    assert fs,n
    for f in fs:
      g=f['geometry'];polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
      for P in polys:parts.append({'n':n,'g':[ring(r,i==0) for i,r in enumerate(P)]})
  out['disp'][k]=parts
json.dump(out,open('geo.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('geo.json',os.path.getsize('geo.json'))
