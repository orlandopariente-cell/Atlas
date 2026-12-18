# Converte o GeoTIFF de Köppen (0,1 grau, Beck et al. 2023) numa grade bruta de 0,2 grau (1800x900 bytes).
# Uso: python build/clima_grid.py koppen_geiger_0p1.tif grade.u8
import sys, numpy as np
from PIL import Image
a=np.asarray(Image.open(sys.argv[1]))
a[1::2,1::2].astype(np.uint8).tofile(sys.argv[2]);print(a[1::2,1::2].shape)
