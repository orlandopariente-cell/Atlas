# Reduz fotos baixadas do Wikimedia Commons para o app: python3 img_prep.py origem.jpg destino.jpg
import sys
from PIL import Image
im=Image.open(sys.argv[1]);im=im.convert('L' if im.mode in('L','LA') else 'RGB')
im.thumbnail((960,960),Image.LANCZOS)
im.save(sys.argv[2],'JPEG',quality=80,optimize=True,progressive=True)
print(sys.argv[2],im.size)
