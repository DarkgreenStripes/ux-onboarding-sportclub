#!/usr/bin/env python3
# Genera los script.json de las tres iteraciones del storyboard de la historia 01.
# Coordenadas en pixeles del tablero (3240 x 1060). Los frames empiezan en y=140.
import json
import os

OUT = os.path.dirname(os.path.abspath(__file__))

BLACK = "#000000"
RED = "#B91C1C"
GREEN = "#15803D"
WHITE = "#FFFFFF"
GRAY = "#6B7280"
TAB_GRAY = "#9CA3AF"
BAR = "#111827"
LIGHT = "#E5E7EB"

FRAME_X = {"S1": 40, "E1": 440, "S2": 840, "E2": 1240,
           "S3": 1640, "S4": 2040, "E4": 2440, "S5": 2840}
ORDER = ["S1", "E1", "S2", "E2", "S3", "S4", "E4", "S5"]
TITLES = {
    "S1": "S1 · Request link",
    "E1": "E1 · Invalid request",
    "S2": "S2 · Enter password",
    "E2": "E2 · Password error",
    "S3": "S3 · Choose role",
    "S4": "S4 · Create club",
    "E4": "E4 · Missing club name",
    "S5": "S5 · Dashboard",
}
NOTES = {
    "S1": "invalid / ok", "E1": "ok", "S2": "short / ok", "E2": "ok",
    "S3": "ok", "S4": "no name / ok", "E4": "ok", "S5": "news / tabs",
}


def rect(x, y, w, h, name, color=BLACK, weight=1, fill="none"):
    return {"type": "rectangle", "x": x, "y": y, "width": w, "height": h,
            "name": name,
            "props": {"fill": fill, "strokes": [{"type": "solid", "color": color}],
                      "strokeWeight": weight}}


def line(x, y, points, name, color=BLACK, weight=1):
    return {"type": "vector", "x": x, "y": y, "points": points, "name": name,
            "props": {"fill": "none", "strokes": [{"type": "solid", "color": color}],
                      "strokeWeight": weight, "strokeCap": "round", "strokeJoin": "round"}}


def triangle(x, y, points, name, color):
    return {"type": "vector", "x": x, "y": y, "points": points, "closed": True,
            "name": name, "props": {"fill": color, "strokes": []}}


def path_line(x, y, svg, name, color=BLACK, weight=1.5):
    """Vector con varios subtrazos (los iconos de la barra de tabs)."""
    return {"type": "vector", "x": x, "y": y, "path": svg, "name": name,
            "props": {"fill": "none",
                      "strokes": [{"type": "solid", "color": color}],
                      "strokeWeight": weight}}


def text(x, y, w, size, value, name, color=BLACK, bold=False):
    return {"type": "text", "x": x, "y": y, "width": w, "text": value,
            "name": name,
            "props": {"fontFamily": "Inter", "fontSize": size,
                      "fontWeight": 700 if bold else 400, "fill": color}}


def box(x, y, w, h, value, name, color=BLACK, weight=1):
    """Caja de texto o boton: borde negro 1 px, sin relleno, texto corto dentro."""
    return [rect(x, y, w, h, "Caja " + name, color, weight),
            text(x + 10, round(y + (h - 15) / 2, 1), w - 20, 12,
                 value, "Texto " + name)]


def header():
    return [
        rect(20, 12, 40, 40, "Logo"),
        line(20, 12, [[0, 0], [40, 40]], "Logo X1"),
        line(20, 12, [[40, 0], [0, 40]], "Logo X2"),
        text(24, 26, 32, 10, "LOGO", "Logo texto"),
        text(70, 20, 200, 16, "SportClub", "SportClub", bold=True),
        text(20, 66, 320, 16, "", "Titulo"),  # se rellena por frame
        line(20, 94, [[0, 0], [320, 0]], "Separador"),
    ]


TABS = [
    ("Dashboard", "M 5 0 L 0 4 L 2 4 L 2 10 L 8 10 L 8 4 L 10 4 Z", 38, 10, 20),
    ("Notifications", "M 2 9 L 2 4 L 6 0 L 10 4 L 10 9 L 12 11 L 0 11 Z", 123, 9, 105),
    ("Profile", "M 6 0 L 3 3 L 6 6 L 9 3 Z M 0 11 L 6 6 L 12 11", 208, 9, 190),
    ("MyUsers", "M 3 0 L 0 3 L 3 6 L 6 3 Z M 9 1 L 6 4 L 9 7 L 12 4 Z", 293, 10, 275),
]


def tab_bar(active_s5=False):
    children = []
    for label, svg, ix, iy, tx in TABS:
        color = WHITE if (active_s5 and label == "Dashboard") else TAB_GRAY
        children.append(path_line(ix, iy, svg, "Icono " + label, color))
        children.append(text(tx, 42, 80, 10, label, "Tab " + label, color))
    return {"type": "frame", "x": 0, "y": 740, "width": 360, "height": 60,
            "name": "Barra de tabs", "props": {"fill": BAR, "strokes": []},
            "children": children}


def content(fid, err):
    """Contenido de cada ID. err es el color de borde/mensaje de error."""
    c = []
    if fid == "S1":
        c += [text(30, 118, 300, 12, "Introduce el correo:", "Titulo campo email")]
        c += box(30, 142, 300, 34, "email [________]", "S1-email")
        c += box(30, 215, 300, 34, "[ ] accept Terms", "S1-terms")
        c += box(30, 290, 225, 40, "Send link", "S1-send")
    elif fid == "E1":
        c += [text(30, 118, 300, 12, "Introduce el correo:", "Titulo campo email")]
        c += [rect(30, 142, 300, 34, "Caja E1-email", err, 2),
              text(40, 151.5, 280, 12, "email [____] !", "Texto E1-email"),
              text(30, 181, 300, 11, "Enter a valid email address.", "Error E1-email", err)]
        c += [rect(30, 225, 300, 34, "Caja E1-terms", err, 2),
              text(40, 234.5, 280, 12, "[ ] accept Terms !", "Texto E1-terms"),
              text(30, 264, 300, 11, "You must accept the Terms & Conditions.", "Error E1-terms", err)]
        c += box(30, 330, 225, 40, "Send link", "E1-send")
    elif fid == "S2":
        c += [text(30, 148, 300, 12, "Introduce la contraseña:", "Titulo campo password")]
        c += box(30, 172, 300, 34, "password [______]", "S2-pass")
        c += box(30, 300, 225, 40, "Continue", "S2-cont")
    elif fid == "E2":
        c += [text(30, 148, 300, 12, "Introduce la contraseña:", "Titulo campo password")]
        c += [rect(30, 172, 300, 34, "Caja E2-pass", err, 2),
              text(40, 181.5, 280, 12, "password [___] !", "Texto E2-pass"),
              text(30, 211, 300, 11, "Password must be at least 20 characters.", "Error E2-pass", err)]
        c += box(30, 310, 225, 40, "Continue", "E2-cont")
    elif fid == "S3":
        for i, (y, label) in enumerate([(120, "Regular user"), (155, "Athlete"),
                                        (190, "Staff"), (225, "Coach"),
                                        (260, "Owner (selected)")], 1):
            c += box(30, y, 300, 34, label, "S3-r%d" % i)
        c += box(30, 360, 225, 40, "Continue", "S3-cont")
    elif fid == "S4":
        c += [text(30, 128, 300, 12, "Introduce el nombre del club:", "Titulo campo name")]
        c += box(30, 152, 300, 34, "club name [_____]", "S4-name")
        c += [text(30, 213, 300, 12, "Introduce la descripción:", "Titulo campo desc")]
        c += box(30, 237, 300, 34, "description [____]", "S4-desc")
        c += box(30, 305, 300, 34, "[pick logo]", "S4-logo")
        c += box(30, 390, 225, 40, "Create club", "S4-create")
    elif fid == "E4":
        c += [text(30, 128, 300, 12, "Introduce el nombre del club:", "Titulo campo name")]
        c += [rect(30, 152, 300, 34, "Caja E4-name", err, 2),
              text(40, 161.5, 280, 12, "club name [__] !", "Texto E4-name"),
              text(30, 191, 300, 11, "Club name is required.", "Error E4-name", err)]
        c += [text(30, 238, 300, 12, "Introduce la descripción:", "Titulo campo desc")]
        c += box(30, 262, 300, 34, "description [____]", "E4-desc")
        c += box(30, 390, 225, 40, "Create club", "E4-create")
    elif fid == "S5":
        c += [text(20, 120, 300, 20, "Dashboard", "Titulo Dashboard"),
              text(20, 150, 300, 14, "What's new?", "Epigrafe", GRAY)]
        for i, y in enumerate((175, 340, 505), 1):
            c += [rect(20, y, 320, 140, "Tarjeta %d" % i),
                  rect(30, y + 12, 100, 116, "Imagen %d" % i),
                  line(30, y + 12, [[0, 0], [100, 116]], "Imagen %d X1" % i),
                  line(30, y + 12, [[100, 0], [0, 116]], "Imagen %d X2" % i),
                  text(145, y + 58, 180, 14, "Noticia del club", "Noticia %d" % i)]
        for i in range(5):
            fill = BLACK if i == 0 else LIGHT
            c.append({"type": "ellipse", "x": 150 + 18 * i, "y": 666,
                      "width": 12, "height": 12, "name": "Punto %d" % i,
                      "props": {"fill": fill,
                                "strokes": [{"type": "solid", "color": BLACK}],
                                "strokeWeight": 1}})
    return c


def frame(fid, variant):
    all_black = variant == "v1"
    err = BLACK if all_black else RED
    kids = header()
    kids[5] = text(20, 66, 320, 16, TITLES[fid], "Titulo " + fid)
    kids += content(fid, err)
    note = NOTES[fid]
    if variant == "v2":
        note = "tap: " + note
    if variant != "v1":
        kids.append(text(20, 710, 200, 10, note, "Nota " + fid))
    kids.append(tab_bar(active_s5=(fid == "S5")))
    return {"type": "frame", "x": FRAME_X[fid], "y": 140,
            "width": 360, "height": 800, "name": fid,
            "props": {"fill": WHITE,
                      "strokes": [{"type": "solid", "color": BLACK}],
                      "strokeWeight": 1},
            "children": kids}


RED_ARROWS = [
    ("S1-send->E1", 295, 444, "! invalid", "tap: ! invalid -> E1"),
    ("S2-cont->E2", 1095, 454, "! short", "tap: ! short -> E2"),
    ("S4-create->E4", 2295, 544, "! no name", "tap: ! no name -> E4"),
]
GREEN_ARROWS = [
    ("S1-send->S2", 220, 470, 650, 870, "ok", "tap: ok -> S2"),
    ("S2-cont->S3", 1020, 480, 650, 1670, "ok", "tap: ok -> S3"),
    ("S3-cont->S4", 1820, 540, 250, 2070, "ok", "tap: ok -> S4"),
    ("S4-create->S5", 2220, 570, 650, 2870, "ok", "tap: ok -> S5"),
]


def arrows(variant):
    all_black = variant == "v1"
    red = BLACK if all_black else RED
    green = BLACK if all_black else GREEN
    out = []
    for name, x, y, label, tap in RED_ARROWS:
        out.append(line(x, y, [[0, 6], [141, 6]], "Flecha " + name, red, 2))
        out.append(triangle(x + 133, y, [[8, 0], [8, 12], [0, 6]],
                            "Punta " + name, red))
        if variant != "v1":
            value = tap if variant == "v2" else label
            out.append(text(x + 10, y - 10, 110, 10, value,
                            "Etiqueta " + name, red))
    for name, x, y, dx, tipx, label, tap in GREEN_ARROWS:
        v = 960 - y
        t = 944 - y
        out.append(line(x, y, [[0, 0], [0, v], [dx, v], [dx, t]],
                        "Flecha " + name, green, 2))
        out.append(triangle(tipx - 6, 944, [[6, 0], [0, 10], [12, 10]],
                            "Punta " + name, green))
        if variant != "v1":
            value = tap if variant == "v2" else label
            out.append(text(x + 8, y + 6, 80, 10, value,
                            "Etiqueta " + name, green))
    return out


def script(variant):
    board = {"type": "frame", "x": 0, "y": 0, "width": 3240, "height": 1060,
             "name": "Storyboard 01 US1 " + variant,
             "props": {"fill": WHITE, "strokes": []},
             "children": [frame(fid, variant) for fid in ORDER] + arrows(variant)}
    return [{"command": "node.create", "params": board}]


for variant in ("v1", "v2", "v3"):
    path = os.path.join(OUT, variant + "_script.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(script(variant), f, ensure_ascii=False)
    print(path)
