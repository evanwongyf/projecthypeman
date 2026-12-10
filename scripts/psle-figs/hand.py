"""Scenes written by hand for figures tracing cannot code well (cube stacks, solids).
Each entry lists the hand-made items; the labels (text items) are taken from the vectorised
scene of the same piece unless "texts" is given.   python hand.py [ids]  -> hand/<id>.json
"""
import json, os, sys

def arrow(a, b, w=1.4, head=4.2):
    it = {"type": "line", "from": a, "to": b, "arrow": "end", "width": w, "head": head}
    if w > 1: it["stroke"] = "#333333"
    return it

HAND = {
    # five cubes, drawn dimetric, with the three viewing arrows
    "2019-2-5-1": {
        "items": [
            {"type": "cubes", "at": [30.0, 50.0], "axes": {"x": [7.5, 3.4], "y": [7.5, -3.4], "z": [0, -9.8]}, "width": 0.45, "shade": False,
             "cubes": [[0, 0, 0], [0, 1, 0], [1, 1, 0], [0, 1, 1], [1, 1, 1]]},
            arrow([46.6, 10.0], [46.6, 22.6], 2.0, 6.2),
            arrow([22.0, 61.0], [31.2, 52.6], 2.0, 6.0),
            arrow([64.2, 61.8], [55.4, 53.8], 2.0, 6.0),
        ],
    },
    # eight cubes on an isometric dot grid (dots kept from the scan's vector)
    "2018-2-10-1": {
        "keep": ["dots", "text"],
        "items": [
            {"type": "cubes", "at": [31.0, 51.8], "axes": {"x": [5.83, 3.37], "y": [5.83, -3.37], "z": [0, -6.73]}, "width": 0.45, "shade": False,
             "cubes": [[0, 0, 0], [0, 0, 1], [1, 0, 0], [1, 1, 0], [1, 2, 0], [0, 2, 0], [0, 2, 1], [0, 2, 2]]},
            arrow([43.6, 8.0], [43.6, 18.6], 1.7, 5.0),
            arrow([20.0, 69.0], [28.6, 61.0], 1.7, 5.0),
            arrow([68.6, 70.0], [60.0, 62.0], 1.7, 5.0),
        ],
    },
    # fifteen 1-cm cubes: a 3 x 3 wall with a column three deep on the right
    "2022-1B-27-1": {
        "items": [
            {"type": "cubes", "at": [4.0, 34.0], "axes": {"x": [6.07, 0], "y": [2.75, -3.8], "z": [0, -6.0]}, "width": 0.45, "shade": False,
             "cubes": [[x, 0, z] for x in range(2) for z in range(3)] + [[2, y, z] for y in range(3) for z in range(3)]},
        ],
    },
    # eight unit cubes in stippled grey: an L with a tower at each end
    "2021-1B-27-1": {
        "items": [
            {"type": "cubes", "at": [13.5, 22.0], "axes": {"x": [5.7, 3.0], "y": [5.9, -3.0], "z": [0, -7.35]}, "width": 0.6, "fill": "#adadad", "shade": False,
             "cubes": [[0, 0, 0], [0, 0, 1], [1, 0, 0], [1, 0, 1], [2, 0, 0], [2, 1, 0], [2, 2, 0], [2, 2, 1]]},
            arrow([11.6, 32.0], [18.6, 27.4], 0.35, 2.4),
            arrow([49.6, 32.4], [43.2, 28.6], 0.35, 2.4),
        ],
    },
    # a glass box partly filled with unit cubes; the box's edges drawn over them
    "2012-1B-25-1": {
        "items": [
            {"type": "poly", "points": [[4.2, 38.3], [4.2, 14.3], [49.2, 14.3], [49.2, 38.3]], "closed": True, "width": 0.6},
            {"type": "cubes", "at": [4.4, 38.3], "axes": {"x": [7.65, 0], "y": [2.8, -2.75], "z": [0, -7.8]}, "width": 0.5,
             "fill": "#c6c6c6", "top": "#d2d2d2", "side": "#7a7a7a",
             "cubes": [[x, y, z] for x in range(2) for y in (2, 3) for z in range(3)] + [[0, 0, 0], [1, 0, 0]] + [[x, 3, 0] for x in range(2, 6)]},
            {"type": "line", "from": [4.2, 14.3], "to": [49.2, 14.3], "width": 0.6},
            {"type": "line", "from": [49.2, 14.3], "to": [49.2, 38.3], "width": 0.6},
            {"type": "line", "from": [4.2, 14.3], "to": [9.7, 9.3], "width": 0.6},
            {"type": "line", "from": [28.0, 4.3], "to": [60.8, 4.3], "width": 0.6},
            {"type": "line", "from": [49.2, 14.3], "to": [60.8, 4.3], "width": 0.6},
            {"type": "line", "from": [60.8, 4.3], "to": [60.8, 28.3], "width": 0.6},
            {"type": "line", "from": [49.2, 38.3], "to": [60.8, 28.3], "width": 0.6},
        ],
    },
    # a bold price table: the cent signs and bold type defeat OCR, so it is written out
    "2024-2-9-1": {
        "texts": [],
        "items": [
            {"type": "table", "at": [4.38, 4.38], "cols": [27.42, 30.22], "rows": [7.6, 6.6, 6.6, 6.6, 6.6], "size": 3.9, "width": 0.55,
             "cells": [{"row": 0, "col": 0, "text": "Type", "bold": True}, {"row": 0, "col": 1, "text": "Price per bun", "bold": True},
                       {"row": 1, "col": 0, "text": "Butter"}, {"row": 1, "col": 1, "text": "70¢"},
                       {"row": 2, "col": 0, "text": "Cream"}, {"row": 2, "col": 1, "text": "80¢"},
                       {"row": 3, "col": 0, "text": "Kaya"}, {"row": 3, "col": 1, "text": "90¢"},
                       {"row": 4, "col": 0, "text": "Raisin"}, {"row": 4, "col": 1, "text": "$1"}]},
        ],
    },
}

def build(id, h):
    vec = json.load(open(f"scenes/{id}.json", encoding="utf8"))
    texts = h.get("texts")
    if texts is None:
        keep = h.get("keep", ["text"])
        texts = [it for it in vec["items"] if it["type"] in keep]
    under = [it for it in texts if it["type"] != "text"]          # kept drawing (a dot grid) goes under the hand items
    over = [it for it in texts if it["type"] == "text"]
    spec = {"kind": "scene", "w": vec["w"], "h": vec["h"], "items": under + h["items"] + over}
    os.makedirs("hand", exist_ok=True)
    json.dump(spec, open(f"hand/{id}.json", "w", encoding="utf8"), ensure_ascii=False)

if __name__ == "__main__":
    for id in sys.argv[1:] or HAND:
        build(id, HAND[id])
        print("hand", id)
