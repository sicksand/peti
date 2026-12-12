#!/usr/bin/env python3
"""3 cute bot-mascot marks for peti: big eyes with catchlights, blush, soft smile,
short antenna. Metaphor stays a box/crate."""
import os

OUT = "/root/peti/brand/icons/robot"
os.makedirs(OUT, exist_ok=True)
LIME, INK, PAPER = "#C8FA4B", "#0B0C0E", "#F4F5F3"


def plate(bg, glow=True):
    g = '<rect width="512" height="512" rx="112" fill="url(#g1)"/>' if glow else ""
    d = ('<defs><radialGradient id="g1" cx="50%" cy="30%" r="62%">'
         '<stop offset="0" stop-color="#ffffff" stop-opacity=".55"/>'
         '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs>' if glow else "")
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">'
            f'{d}<rect width="512" height="512" rx="112" fill="{bg}"/>{g}')


def antenna(cx, top, col, w=15, ball=20):
    return (f'<path d="M{cx} {top} V{top-40}" stroke="{col}" stroke-width="{w}" stroke-linecap="round" fill="none"/>'
            f'<circle cx="{cx}" cy="{top-54}" r="{ball}" fill="{col}"/>')


def tabs(col):
    return (f'<rect x="100" y="232" width="32" height="74" rx="15" fill="{col}"/>'
            f'<rect x="380" y="232" width="32" height="74" rx="15" fill="{col}"/>')


def eye(cx, cy, r=27):
    """Lime eye with a big ink pupil and a catchlight."""
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{LIME}"/>'
            f'<circle cx="{cx}" cy="{cy+3}" r="{r*0.42:.1f}" fill="{INK}"/>'
            f'<circle cx="{cx-r*0.32:.1f}" cy="{cy-r*0.34:.1f}" r="{r*0.19:.1f}" fill="{LIME}"/>')


def blush(col, y, dx=64, rx=23, ry=13):
    return (f'<ellipse cx="{256-dx}" cy="{y}" rx="{rx}" ry="{ry}" fill="{col}" opacity=".55"/>'
            f'<ellipse cx="{256+dx}" cy="{y}" rx="{rx}" ry="{ry}" fill="{col}" opacity=".55"/>')


# ------------------------------------------------ 1 flat bot-crate
def icon1():
    s = [plate(LIME), antenna(256, 150, INK), tabs(INK)]
    s.append(f'<rect x="118" y="146" width="276" height="58" rx="26" fill="{INK}"/>')
    s.append(f'<rect x="134" y="180" width="244" height="192" rx="46" fill="{INK}"/>')
    s.append(eye(206, 258))
    s.append(eye(306, 258))
    s.append(blush(LIME, 300, dx=76, rx=20, ry=12))
    s.append(f'<path d="M238 314 Q256 332 274 314" stroke="{LIME}" stroke-width="13" '
             f'stroke-linecap="round" fill="none"/>')
    s.append('</svg>')
    return "".join(s)


# ------------------------------------------------ 2 bot hugging a crate
def icon2():
    s = [plate(LIME), antenna(256, 166, INK, ball=18)]
    s.append(f'<rect x="146" y="148" width="34" height="60" rx="17" fill="{INK}"/>')
    s.append(f'<rect x="332" y="148" width="34" height="60" rx="17" fill="{INK}"/>')
    s.append(f'<rect x="160" y="124" width="192" height="140" rx="56" fill="{INK}"/>')
    s.append(eye(214, 190, r=25))
    s.append(eye(298, 190, r=25))
    s.append(blush(LIME, 224, dx=66, rx=18, ry=11))
    s.append(f'<path d="M242 228 Q256 242 270 228" stroke="{LIME}" stroke-width="12" '
             f'stroke-linecap="round" fill="none"/>')
    # chubby torso
    s.append(f'<path d="M190 258 L322 258 L338 388 L174 388 Z" fill="{INK}"/>')
    # stubby arms with round hands
    s.append(f'<path d="M172 288 Q146 292 146 316" stroke="{INK}" stroke-width="26" stroke-linecap="round" fill="none"/>')
    s.append(f'<path d="M340 288 Q366 292 366 316" stroke="{INK}" stroke-width="26" stroke-linecap="round" fill="none"/>')
    s.append(f'<circle cx="146" cy="322" r="14" fill="{INK}"/>')
    s.append(f'<circle cx="366" cy="322" r="14" fill="{INK}"/>')
    # crate in front, paper keyline keeps it separate
    s.append(f'<rect x="166" y="294" width="180" height="98" rx="22" fill="{INK}" stroke="{PAPER}" stroke-width="9"/>')
    s.append(f'<path d="M196 320 H316" stroke="{PAPER}" stroke-width="7" stroke-linecap="round"/>')
    s.append(f'<rect x="238" y="314" width="36" height="13" rx="6.5" fill="{LIME}"/>')
    s.append('</svg>')
    return "".join(s)


# ------------------------------------------------ 3 line-art bot carton
def icon3():
    c = INK
    s = [plate(LIME)]
    st = f'stroke="{c}" stroke-width="25" fill="none" stroke-linecap="round" stroke-linejoin="round"'
    # open carton: flaps splay up, face lives on the front panel
    s.append(f'<path d="M164 258 L156 184 L246 206 L246 258" {st}/>')
    s.append(f'<path d="M348 258 L356 184 L266 206 L266 258" {st}/>')
    s.append(f'<path d="M150 258 L150 384 Q150 404 170 404 L342 404 Q362 404 362 384 L362 258" {st}/>')
    s.append(f'<path d="M150 258 H362" {st}/>')
    s.append(antenna(256, 206, c, w=13, ball=13))
    s.append(f'<rect x="122" y="272" width="26" height="62" rx="13" fill="{c}"/>')
    s.append(f'<rect x="364" y="272" width="26" height="62" rx="13" fill="{c}"/>')
    # big cute eyes on the front panel, with catchlights knocked out
    for cx in (214, 298):
        s.append(f'<circle cx="{cx}" cy="316" r="23" fill="{c}"/>')
        s.append(f'<circle cx="{cx-7}" cy="308" r="7" fill="{LIME}"/>')
    s.append(blush(c, 352, dx=72, rx=19, ry=11))
    s.append(f'<path d="M240 358 Q256 372 272 358" stroke="{c}" stroke-width="14" '
             f'stroke-linecap="round" fill="none"/>')
    for (x, y), r, o in (((278, 136), 9, .9), ((296, 120), 6.5, .62), ((310, 104), 4.5, .35)):
        s.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" opacity="{o}"/>')
    s.append('</svg>')
    return "".join(s)


for n, fn in (("r1-bot-crate", icon1), ("r2-bot-hug", icon2), ("r3-line-bot", icon3)):
    p = os.path.join(OUT, n + ".svg")
    open(p, "w").write(fn())
    print(p, os.path.getsize(p))
