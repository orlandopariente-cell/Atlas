# Junta os 64 blocos "terrarium" do nível 3 (Terrain Tiles, AWS Open Data) numa grade de 0,5 grau.
# Uso: python build/relevo_grid.py pasta_dos_blocos grade.f32
# Baixe antes: https://s3.amazonaws.com/elevation-tiles-prod/terrarium/3/{x}/{y}.png  (x,y de 0 a 7), salvos como t_x_y.png
import sys, math, numpy as np
from PIL import Image
src,out=sys.argv[1],sys.argv[2]
M=np.zeros((2048,2048),dtype=np.float32)
for x in range(8):
  for y in range(8):
    a=np.asarray(Image.open(f'{src}/t_{x}_{y}.png').convert('RGB')).astype(np.float32)
    M[y*256:(y+1)*256,x*256:(x+1)*256]=a[:,:,0]*256+a[:,:,1]+a[:,:,2]/256-32768
res=0.5;W=int(360/res);H=int(180/res)
lon=-180+res/2+np.arange(W)*res;lat=90-res/2-np.arange(H)*res
la=np.clip(lat,-85.0,85.0)  # o Mercator dos blocos vai até 85 graus; acima disso, repete a última linha
yy=(1-np.log(np.tan(math.pi/4+np.radians(la)/2))/math.pi)/2*2048
xx=(lon+180)/360*2048
G=M[np.clip(yy.astype(int),0,2047)[:,None],np.clip(xx.astype(int),0,2047)[None,:]]
G.astype('<f4').tofile(out);print(W,H,float(G.min()),float(G.max()))
