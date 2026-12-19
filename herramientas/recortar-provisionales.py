"""Recorta del menú original las fotos de producto (PROVISIONALES).
Uso, desde la carpeta del proyecto:  python herramientas/recortar-provisionales.py
Cuando Papillon envíe fotos nuevas, reemplaza los .webp de img/ y no vuelvas a ejecutar esto."""
from PIL import Image

O = "originales/WhatsApp Image 2026-12-17 at 15.49."
# archivo original, recorte (izq, arriba, der, abajo) dentro del marco verde
FOTOS = {
    "pan-de-jamon": ("46 (1)", (812, 1130, 1376, 1600)),
    "chocopan": ("46 (2)", (729, 1145, 1292, 1600)),
    "tarta": ("46 (3)", (781, 1077, 1344, 1600)),
    "lasana": ("46 (4)", (781, 1113, 1344, 1600)),
}
for nombre, (archivo, caja) in FOTOS.items():
    im = Image.open(f"{O}{archivo}.jpeg").convert("RGB").crop(caja)
    alto = round(im.width * 4 / 5)          # todas en proporción 5:4
    sobra = max(0, im.height - alto)
    im = im.crop((0, sobra, im.width, sobra + alto)) if sobra else im
    im.save(f"img/{nombre}.webp", quality=84, method=6)
    print(nombre, im.size)
