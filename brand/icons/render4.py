#!/usr/bin/env python3
"""Render mark variants + sheet. dsf stays 1 and the CSS box is doubled: with
--force-device-scale-factor=2 Chrome keeps the viewport in CSS px, so a 512px
document gets clipped — doubling the box and the window gives real 2x output."""
import subprocess, os, glob
from PIL import Image

CHROME = "/root/.hermes/tools/chromium-1208/chrome-linux64/chrome"
D = "/root/peti/brand/icons/deliver"
S = 2  # output scale
WRAP = D + "/_wrap.html"


def chrome(url, out, w, h):
    subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                    f"--window-size={w},{h}", "--default-background-color=00000000", f"--screenshot={out}", url],
                   check=True, capture_output=True, timeout=120)


def shot(svg, out, w, h):
    open(WRAP, "w").write(
        '<html style="background:transparent"><body style="margin:0;overflow:hidden;background:transparent">'
        f'<img src="{os.path.basename(svg)}" style="position:fixed;left:0;top:0;'
        f'width:{w*S}px;height:{h*S}px"></body></html>')
    chrome("file://" + WRAP, out, w * S, h * S)


for p in sorted(glob.glob(D + "/*.svg")):
    shot(p, p.replace(".svg", ".png"), 900 if "lockup" in p else 512, 320 if "lockup" in p else 512)

sizes = [16, 24, 32, 48, 64, 128]
base = Image.open(D + "/peti-favicon.png").convert("RGBA")
for s in sizes:
    base.resize((s, s), Image.LANCZOS).save(f"{D}/fav-{s}.png")

strip = "".join(f'<img src="fav-{s}.png">' for s in sizes)
open(D + "/fav-strip.html", "w").write(
    f'<html><body style="margin:0;background:#F4F5F3;display:flex;align-items:flex-end;gap:22px;padding:22px">'
    f'<style>img{{display:block}}</style>{strip}</body></html>')
chrome("file://" + D + "/fav-strip.html", D + "/fav-strip.png", 430, 190)

sheet = """<html><body style="margin:0;background:#2b3034;font-family:system-ui;padding:26px;display:grid;grid-template-columns:1fr 1fr;gap:22px">
<style>figure{margin:0}img{width:100%;border-radius:20px;display:block}figcaption{color:#9aa1a6;font-size:14px;padding-top:7px}</style>
<figure><img src="peti-icon.png"><figcaption>master · lime plate</figcaption></figure>
<figure><img src="peti-icon-dark.png"><figcaption>dark · OG / night UI</figcaption></figure>
<figure><img src="peti-icon-mono.png" style="background:#fff"><figcaption>mono 1-warna (SVG lutsinar)</figcaption></figure>
<figure><img src="peti-favicon.png"><figcaption>favicon (simplified, square)</figcaption></figure>
</body></html>"""
open(D + "/sheet.html", "w").write(sheet)
chrome("file://" + D + "/sheet.html", D + "/sheet.png", 1100, 1240)

for f in sorted(glob.glob(D + "/*.png")):
    im = Image.open(f)
    print(f, im.size, os.path.getsize(f))
