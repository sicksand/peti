#!/usr/bin/env python3
import subprocess, os, glob
from PIL import Image

CHROME = "/root/.hermes/tools/chromium-1208/chrome-linux64/chrome"
D = "/root/peti/brand/icons/robot"
S, WRAP = 2, "/tmp/_robot_wrap.html"


def shot(svg, out, w, h):
    open(WRAP, "w").write(
        f'<html style="background:transparent"><body style="margin:0;overflow:hidden;background:transparent">'
        f'<img src="file://{svg}" style="position:fixed;left:0;top:0;width:{w*S}px;height:{h*S}px">'
        '</body></html>')
    subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                    f"--window-size={w*S},{h*S + 24}", f"--screenshot={out}", "file://" + WRAP],
                   check=True, capture_output=True, timeout=120)
    Image.open(out).crop((0, 0, w * S, h * S)).save(out)


svgs = sorted(glob.glob(D + "/*.svg"))
for p in svgs:
    shot(p, p.replace(".svg", ".png"), 512, 512)

cards = "".join(f'<figure><img src="{os.path.basename(p)[:-4]}.png"><figcaption>{os.path.basename(p)[:-4]}</figcaption></figure>' for p in svgs)
open(D + "/sheet.html", "w").write(
    f'<html><body style="margin:0;background:#2b3034;font-family:system-ui;display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;padding:22px">'
    f'<style>figure{{margin:0}}img{{width:100%;border-radius:20px;display:block}}figcaption{{color:#9aa1a6;font-size:13px;padding-top:6px}}</style>{cards}</body></html>')
subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                "--window-size=1180,520", f"--screenshot={D}/sheet.png", "file://" + D + "/sheet.html"],
               check=True, capture_output=True, timeout=120)
Image.open(D + "/sheet.png").crop((0, 0, 1180, 496)).save(D + "/sheet.png")

small = "".join(f'<img src="{os.path.basename(p)[:-4]}.png">' for p in svgs)
open(D + "/small.html", "w").write(
    f'<html><body style="margin:0;background:#2b3034;display:flex;gap:20px;padding:20px">'
    f'<style>img{{width:92px;border-radius:18px}}</style>{small}</body></html>')
subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                "--window-size=360,132", f"--screenshot={D}/small.png", "file://" + D + "/small.html"],
               check=True, capture_output=True, timeout=120)

for f in sorted(glob.glob(D + "/*.png")):
    print(f, Image.open(f).size, os.path.getsize(f))
