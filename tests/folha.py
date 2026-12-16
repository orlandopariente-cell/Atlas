# Junta várias capturas numa folha só: python tests/folha.py "tests/out/tordesilhas_D_3_*.png" folha.png 3
import sys,glob,re
from PIL import Image
pat,dst,cols=sys.argv[1],sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 2
fs=sorted(glob.glob(pat),key=lambda f:[int(x) for x in re.findall(r'_(\d+)',f)])
ims=[Image.open(f) for f in fs];w,h=ims[0].size;sc=.5 if w>600 else .55
tw,th=int(w*sc),int(h*sc);rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(tw*cols+(cols-1)*6,th*rows+(rows-1)*6),'white')
for k,im in enumerate(ims):S.paste(im.resize((tw,th)),((k%cols)*(tw+6),(k//cols)*(th+6)))
S.save(dst);print(dst,len(ims))
