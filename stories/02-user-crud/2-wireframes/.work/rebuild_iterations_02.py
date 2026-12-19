# Reconstruye las tres iteraciones a partir del storyboard aceptado (final/storyboard.figcraft).
# v1: todo en negro, sin notas ni etiquetas.  v2: etiquetas "tap: ..." y notas "tap: ...".
# v3: copia exacta del dibujo aceptado (etiquetas ok / ! invalid + rutas Sx→Sy).
import copy
import json
import shutil
import zipfile
from pathlib import Path

WORK = Path(__file__).resolve().parent
STORY = WORK.parent
SOURCE = STORY / "final" / "storyboard.figcraft"
BLACK = {"r": 0.0, "g": 0.0, "b": 0.0, "a": 1.0}
DROP = ("Nota ", "Etiqueta ", "Ruta ")


def load_doc():
    with zipfile.ZipFile(SOURCE) as z:
        return json.loads(z.read("document.json")), z.read("thumbnail.png")


def save_doc(doc, thumb, path):
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("document.json", json.dumps(doc, ensure_ascii=False))
        z.writestr("thumbnail.png", thumb)


def drop_nodes(doc, prefixes):
    doomed = [int(k) for k, n in doc["nodes"].items()
              if n.get("name", "").startswith(prefixes)]
    for n in doc["nodes"].values():
        kids = n.get("children")
        if kids:
            n["children"] = [k for k in kids if k not in doomed]
    for k in doomed:
        del doc["nodes"][str(k)]


def blacken(doc):
    # Solo se tiñen de negro trazos y textos: los rellenos de frames (hoja,
    # pantallas y franja de tabs) se conservan para que la imagen sea legible.
    for n in doc["nodes"].values():
        for stroke in n.get("strokes") or []:
            if stroke.get("color") is not None:
                stroke["color"] = dict(BLACK)
        style = n.get("style") or {}
        for fill in style.get("fills") or []:
            if fill.get("color") is not None:
                fill["color"] = dict(BLACK)
        if n.get("type") == "text":
            for fill in n.get("fills") or []:
                if fill.get("color") is not None:
                    fill["color"] = dict(BLACK)


def polish(doc):
    # La anotación del pie y el rótulo de fecha del buscador se recortaban en el
    # dibujo anterior: se ensancha la caja de texto y se ajusta el cuerpo.
    for n in doc["nodes"].values():
        name = n.get("name", "")
        if name.startswith("Nota ") and n.get("type") == "text":
            n["width"] = 320.0
        if name == "Titulo Select Date" and n.get("type") == "text":
            n["width"] = 132.0
            n["height"] = 15.0
            n["style"]["font_size"] = 9.0


def tap_labels(doc):
    for n in doc["nodes"].values():
        name = n.get("name", "")
        if name.startswith("Etiqueta ") and n.get("type") == "text":
            dst = name.split("->")[-1]
            n["characters"] = "tap: ! invalid" if dst == "E1" else "tap: ok -> " + dst
        elif name.startswith("Nota ") and n.get("type") == "text":
            old = n.get("characters", "")
            if not old.startswith("tap: "):
                n["characters"] = "tap: " + old


doc0, thumb = load_doc()
polish(doc0)

v1 = copy.deepcopy(doc0)
drop_nodes(v1, DROP)
blacken(v1)
save_doc(v1, thumb, WORK / "sb-02-rebuild-v1.figcraft")

v2 = copy.deepcopy(doc0)
drop_nodes(v2, ("Ruta ",))
tap_labels(v2)
save_doc(v2, thumb, WORK / "sb-02-rebuild-v2.figcraft")

save_doc(doc0, thumb, WORK / "sb-02-rebuild-v3.figcraft")
print("OK · v1/v2/v3 figcraft generados desde", SOURCE)
