"""The area of the bezier-blob fixture's outline, in exact fractions: the integral of (x dy - y dx) / 2 along each curve,
its x and y multiplied out as polynomials in t. Nothing here is shared with src/solid. Run: python3 -I blob_area.py"""
from fractions import Fraction as F

CURVES = [
    [(50, 0), (80, 0), (100, 20), (100, 40)],
    [(100, 40), (100, 70), (70, 80), (50, 80)],
    [(50, 80), (20, 80), (0, 60), (0, 35)],
    [(0, 35), (0, 15), (20, 0), (50, 0)],
]

def powers(p):  # Bernstein to powers of t
    a, b, c, d = map(F, p)
    return [a, 3 * (b - a), 3 * (a - 2 * b + c), d - 3 * c + 3 * b - a]

def times(p, q):
    out = [F(0)] * (len(p) + len(q) - 1)
    for i, x in enumerate(p):
        for j, y in enumerate(q):
            out[i + j] += x * y
    return out

slope = lambda p: [i * c for i, c in enumerate(p)][1:]
area = F(0)
for curve in CURVES:
    x, y = powers([p[0] for p in curve]), powers([p[1] for p in curve])
    area += sum((a - b) / (i + 1) for i, (a, b) in enumerate(zip(times(x, slope(y)), times(y, slope(x))))) / 2
print(area, float(area))
