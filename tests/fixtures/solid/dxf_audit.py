"""Reads every .dxf in a folder with ezdxf (1.4) and prints, as JSON: what its audit found and fixed, and the size, the
sum of the areas inside the outlines, the unit and the name that it read. python -I dxf_audit.py <folder>"""
import json
import math
import pathlib
import sys

import ezdxf
from ezdxf.bbox import extents
from ezdxf.lldxf.encoding import decode_dxf_unicode
from ezdxf.math import bulge_to_arc



def inside(entity):
    """The area an outline holds. Arcs as ezdxf reads them from their bulges, not its Bezier curves for them."""
    if entity.dxftype() == "CIRCLE":
        return math.pi * entity.dxf.radius**2
    if not entity.closed:
        raise SystemExit("an open outline")
    corners = [(x, y, bulge) for x, y, _, _, bulge in entity.get_points()]
    points = [(x, y) for x, y, _ in corners]
    signed = sum(a[0] * b[1] - a[1] * b[0] for a, b in zip(points, points[1:] + points[:1])) / 2
    for (x, y, bulge), end in zip(corners, points[1:] + points[:1]):
        if bulge:
            _, start_angle, end_angle, radius = bulge_to_arc((x, y), end, bulge)
            turn = (end_angle - start_angle) % math.tau
            signed += math.copysign(radius**2 * (turn - math.sin(turn)) / 2, bulge)
    return abs(signed)


out = {}
for file in sorted(pathlib.Path(sys.argv[1]).glob("*.dxf")):
    doc = ezdxf.readfile(file)
    audit = doc.audit()
    space = doc.modelspace()
    box = extents(space, fast=False)
    total = sum(inside(entity) for entity in space)
    out[file.stem] = {
        "errors": [e.message for e in audit.errors],
        "fixes": [e.message for e in audit.fixes],
        "version": doc.dxfversion,
        "units": doc.header["$INSUNITS"],
        # An emoji is two \\U+ halves in a DXF file: put together here.
        "name": decode_dxf_unicode(doc.header.get("$PROJECTNAME", "")).encode("utf-16", "surrogatepass").decode("utf-16"),
        "min": list(box.extmin)[:2],
        "max": list(box.extmax)[:2],
        "area": total,
    }
print(json.dumps(out))
