"""Cambia la dirección del sitio dentro de los PDF de los portafolios.

Las páginas web usan enlaces relativos y funcionan en cualquier dirección.
Los PDF necesitan la dirección completa. Al cambiar de dominio o regenerar
un PDF, ejecutar desde la raíz del repositorio (requiere pypdf):

    python3 herramientas/enlaces_pdf.py https://entornoycia.github.io/comunicaciones-entorno/
"""
import re
import sys
from pathlib import Path

from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, TextStringObject

PAGINAS = "portafolio|personas|salud-mental|biomecanico|solicitud-empresas|solicitud-personas"
ENLACE = re.compile(rf"^https?://.+?/(?=(?:{PAGINAS})/(?:[?#]|$))")


def actualizar(ruta, sitio):
    pdf = PdfWriter(clone_from=PdfReader(ruta))
    cambios = 0
    for pagina in pdf.pages:
        for ref in pagina.get("/Annots") or []:
            accion = ref.get_object().get("/A")
            accion = accion.get_object() if accion else {}
            uri = accion.get("/URI")
            if not uri:
                continue
            nuevo = ENLACE.sub(lambda _: sitio, str(uri))
            if nuevo != uri:
                accion[NameObject("/URI")] = TextStringObject(nuevo)
                cambios += 1
    if cambios:
        pdf.write(ruta)
    return cambios


if __name__ == "__main__":
    if len(sys.argv) != 2 or not sys.argv[1].startswith("https://"):
        sys.exit(__doc__)
    sitio = sys.argv[1].rstrip("/") + "/"
    for ruta in sorted(Path(".").glob("*/Portafolio-*.pdf")):
        print(f"{ruta}: {actualizar(ruta, sitio)} enlaces actualizados")
