#!/usr/bin/env python3
"""4 icon concepts for peti (box) — dotted / agentic-AI mark language. v3: lime plate, ink mark."""
import math, os

OUT = "/root/peti/brand/icons"
os.makedirs(OUT, exist_ok=True)

LIME = "#C8FA4B"
INK = "#0B0C0E"


def dots_along(p0, p1, step=15, r=2.6, op=0.9, color=INK):
    x0, y0 = p0
    x1, y1 = p1
    d = math.hypot(x1 - x0, y1 - y0)
    n = max(1, int(d // step))
    return [f'<circle cx="{x0 + (x1-x0)*(i/n):.1f}" cy="{y0 + (y1-y0)*(i/n):.1f}" r="{r}" '
            f'fill="{color}" opacity="{op}"/>' for i in range(n + 1)]


def shead():
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">'
            '<defs><radialGradient id="g1" cx="50%" cy="38%" r="62%">'
            '<stop offset="0" stop-color="#ffffff" stop-opacity=".55"/>'
            '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs>'
            f'<rect width="512" height="512" rx="112" fill="{LIME}"/>')


# ---------------------------------------------------------------- 1 dot crate
def icon1():
    s = [shead(), '<rect width="512" height="512" rx="112" fill="url(#g1)"/>']
    C, U, V = (256, 116), (152, 76), (-152, 76)
    L, R = (104, 192), (256, 268)
    s.append(f'<path d="M256 116 L{R[0]} {R[1]} L256 418 L{L[0]} {L[1]} Z" fill="none" stroke="{INK}" '
             'stroke-width="4" opacity=".55" stroke-linejoin="round"/>')
    s.append(f'<path d="M{L[0]} {L[1]} L256 268 L{R[0]} {R[1]}" fill="none" stroke="{INK}" stroke-width="4" opacity=".40"/>')
    dots, N = [], 11
    for i in range(N + 1):
        for j in range(N + 1 - i):
            u, v = i / N, j / N
            x, y = C[0] + u * U[0] + v * V[0], C[1] + u * U[1] + v * V[1]
            edge = min(u, v, 1 - u - v)
            e = max(0.0, edge) ** 0.35
            dots.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{2.2 + 3.4*e:.2f}" fill="{INK}" opacity="{0.45 + 0.50*e:.2f}"/>')
            for base, bu, bv in ((L, (152, 76), (0, 150)), (R, (152, -76), (0, 150))):
                if i >= 3:
                    for k in (0.3, 0.68):
                        dots.append(f'<circle cx="{base[0]+(i/N)*bu[0]+k*bv[0]:.1f}" '
                                    f'cy="{base[1]+(i/N)*bu[1]+k*bv[1]:.1f}" r="2.6" fill="{INK}" opacity=".40"/>')
    s += dots
    s.append('<path d="M 172 240 L 340 240" stroke="#ffffff" stroke-width="26" stroke-linecap="round" opacity=".45"/>')
    s.append(f'<path d="M 176 240 L 336 240" stroke="{INK}" stroke-width="9" stroke-linecap="round"/>')
    s.append('</svg>')
    return "".join(s)


# ------------------------------------------------------------- 2 crate seal
def icon2():
    s = [shead()]
    s.append(f'<rect x="146" y="212" width="220" height="154" rx="24" fill="{INK}"/>')
    s.append(f'<rect x="124" y="164" width="264" height="64" rx="20" fill="{INK}"/>')
    for x in (204, 256, 308):
        s.append(f'<rect x="{x-7}" y="232" width="14" height="114" rx="7" fill="{LIME}"/>')
    s += dots_along((156, 196), (356, 196), step=34, r=5.2, op=1.0, color=LIME)
    for (x, y), r, o in (((396, 130), 7.0, 1.0), ((416, 100), 5.4, .85), ((386, 92), 4.2, .62)):
        s.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{INK}" opacity="{o}"/>')
    s.append('</svg>')
    return "".join(s)


# ------------------------------------------------------------- 3 taped cube
def icon3():
    s = [shead(), '<rect width="512" height="512" rx="112" fill="url(#g1)"/>']
    x0, y0, x1, y1 = 178, 214, 334, 370
    dx, dy = 60, -52
    bx0, by0, bx1, by1 = x0 + dx, y0 + dy, x1 + dx, y1 + dy
    for a, b in (((x0, y0), (x1, y0)), ((x1, y0), (x1, y1)), ((x1, y1), (x0, y1)), ((x0, y1), (x0, y0))):
        s += dots_along(a, b, step=16, r=3.4, op=1)
    for a, b in (((bx0, by0), (bx1, by0)), ((bx1, by0), (bx1, by1)), ((bx1, by1), (bx0, by1)),
                 ((bx0, by1), (bx0, by0)), ((x0, y0), (bx0, by0)), ((x1, y0), (bx1, by0)),
                 ((x1, y1), (bx1, by1)), ((x0, y1), (bx0, by1))):
        s += dots_along(a, b, step=16, r=2.4, op=.55)
    s.append(f'<rect x="242" y="{y0+10}" width="28" height="{y1-y0-10}" fill="{INK}" opacity=".95"/>')
    s.append(f'<rect x="{x0+8}" y="280" width="{x1-x0-16}" height="30" fill="{INK}" opacity=".95"/>')
    s.append('</svg>')
    return "".join(s)


# ---------------------------------------------------------- 4 swarm stack
def icon4():
    s = [shead()]
    s.append(f'<rect x="148" y="272" width="216" height="116" rx="18" fill="{INK}"/>')
    s.append(f'<path d="M148 274 L148 204 L256 256 L256 274 Z" fill="{INK}"/>')
    s.append(f'<path d="M364 274 L364 204 L256 256 L256 274 Z" fill="{INK}"/>')
    s += dots_along((178, 322), (334, 322), step=30, r=5.0, op=1.0, color=LIME)
    for (x, y), r, o in (((300, 196), 8.0, .95), ((330, 160), 6.4, .72), ((352, 128), 5.0, .5)):
        s.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{INK}" opacity="{o}"/>')
    s.append('</svg>')
    return "".join(s)


for name, fn in (("01-crate-dots", icon1), ("02-crate-seal", icon2),
                 ("03-taped-cube", icon3), ("04-open-box", icon4)):
    p = os.path.join(OUT, name + ".svg")
    open(p, "w").write(fn())
    print(p, os.path.getsize(p))
