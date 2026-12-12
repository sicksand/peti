#!/usr/bin/env python3
"""peti mark #4 (open box) — master + mono + dark + favicon + lockup."""
import math, os

OUT = "/root/peti/brand/icons/deliver"
os.makedirs(OUT, exist_ok=True)
LIME = "#C8FA4B"
INK = "#0B0C0E"
PAPER = "#F4F5F3"


def dots(x0, x1, y, step, r, op=1.0, color=LIME):
    n = max(1, int(abs(x1 - x0) // step))
    return [f'<circle cx="{x0 + (x1-x0)*(i/n):.1f}" cy="{y}" r="{r}" fill="{color}" opacity="{op}"/>'
            for i in range(n + 1)]


def plate(color, glow=True):
    g = ('<rect width="512" height="512" rx="112" fill="url(#g1)"/>' if glow else '')
    d = ('<defs><radialGradient id="g1" cx="50%" cy="36%" r="60%">'
         '<stop offset="0" stop-color="#ffffff" stop-opacity=".5"/>'
         '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs>' if glow else '')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">'
            f'{d}<rect width="512" height="512" rx="112" fill="{color}"/>{g}')


def mark(fg, accent, dots_on_lid=True, swarm=True, bold=0):
    """Open carton: flat lid + two flaps leaning out + seam dots + graded swarm."""
    bx0, bx1, by0, by1 = 152, 360, 286, 398
    lx0, lx1, ly0, ly1 = 140, 372, 254, 288
    fw = 24 + bold          # flap thickness comes from geometry, not stroke
    top = 208 + bold * 3
    s = []
    # body
    s.append(f'<rect x="{bx0}" y="{by0}" width="{bx1-bx0}" height="{by1-by0}" rx="16" fill="{fg}"/>')
    # lid band, wider than body = carton lip
    s.append(f'<rect x="{lx0}" y="{ly0}" width="{lx1-lx0}" height="{ly1-ly0}" rx="12" fill="{fg}"/>')
    # flaps leaning outward with flat-cut tops (a pointed apex reads as an envelope)
    s.append(f'<path d="M{lx0} {ly0+6} L{lx0} {top} L251 {top+18} L251 {ly0} Z" fill="{fg}"/>')
    s.append(f'<path d="M{lx1} {ly0+6} L{lx1} {top} L261 {top+18} L261 {ly0} Z" fill="{fg}"/>')
    # seam dots across the lid front
    if dots_on_lid:
        s += dots(162, 350, 270, 46 if bold else 38, 5.6 + bold * 0.6, 1.0, accent)
    # graded swarm rising from the opening
    if swarm:
        for (x, y), r, o in (((294, 202), 8.6, .95), ((322, 176), 6.4, .7), ((346, 150), 4.8, .45)):
            s.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fg}" opacity="{o}"/>')
    s.append('</svg>')
    return "".join(s)


def favicon(fg=LIME, bg=INK):
    """Simplified for <=32px: no glow, no swarm, thick flaps, one dot row."""
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">',
         f'<rect width="512" height="512" fill="{bg}"/>']
    s.append(f'<rect x="132" y="300" width="248" height="120" rx="20" fill="{fg}"/>')
    s.append(f'<rect x="116" y="262" width="280" height="52" rx="14" fill="{fg}"/>')
    s.append(f'<path d="M116 262 L116 168 L236 194 L236 262 Z" fill="{fg}"/>')
    s.append(f'<path d="M396 262 L396 168 L276 194 L276 262 Z" fill="{fg}"/>')
    s.append(f'<rect x="236" y="256" width="40" height="62" rx="8" fill="{bg}"/>')
    s.append('</svg>')
    return "".join(s)


def lockup():
    """Horizontal lockup: mark + wordmark, ink on paper. Mark bottom sits on the text baseline."""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="900" height="320" viewBox="0 0 900 320">'
            f'<rect width="900" height="320" fill="{PAPER}"/>'
            f'<g transform="translate(56,46) scale(.3)"><rect width="512" height="512" rx="112" fill="{LIME}"/>'
            + mark(INK, PAPER).split(">", 1)[1].replace("</svg>", "") +
            '</g>'
            f'<text x="252" y="200" font-family="Inter, Helvetica Neue, Arial" font-size="148" '
            f'font-weight="600" letter-spacing="-5" fill="{INK}">peti</text>'
            '</svg>')


files = {
    "peti-icon.svg": plate(LIME),
    "peti-icon-dark.svg": plate(INK, glow=False),
    "peti-icon-mono.svg": '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">',
    "peti-favicon.svg": favicon(),
    "peti-lockup.svg": lockup(),
}
# master/dark keep the full mark; mono is 1-colour; favicon is simplified
for name, shell in files.items():
    if name == "peti-icon.svg":
        body = shell + mark(INK, PAPER)
    elif name == "peti-icon-dark.svg":
        body = shell + mark(LIME, INK)
    elif name == "peti-icon-mono.svg":
        body = shell + mark(INK, PAPER, dots_on_lid=True, swarm=True)
    elif name == "peti-lockup.svg":
        body = shell
    else:
        body = shell
    open(os.path.join(OUT, name), "w").write(body)
    print(os.path.join(OUT, name), len(body))
