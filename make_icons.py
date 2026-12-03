"""Genera todos los iconos a partir de icono.png (1024x1024, sin transparencia).
Uso: python3 make_icons.py icono.png"""
import sys
from PIL import Image
src=Image.open(sys.argv[1]).convert('RGB').resize((1024,1024),Image.LANCZOS)
for n,sz in [('apple-touch-icon.png',180),('icon-192.png',192),('icon-512.png',512),('icon-1024.png',1024)]:
    src.resize((sz,sz),Image.LANCZOS).save('icons/'+n,optimize=True)
# maskable: el dibujo al 80 % sobre el color del borde, para Android
bg=Image.new('RGB',(1024,1024),src.getpixel((4,4)));bg.paste(src.resize((820,820),Image.LANCZOS),(102,102))
bg.resize((512,512),Image.LANCZOS).save('icons/icon-maskable-512.png',optimize=True)
print('Iconos generados en icons/')
