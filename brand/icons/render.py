#!/usr/bin/env python3
import subprocess, os, glob
CHROME = "/root/.hermes/tools/chromium-1208/chrome-linux64/chrome"
D = "/root/peti/brand/icons"

def shot(url, out, w, h):
    subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--disable-gpu",
                    "--hide-scrollbars", "--force-device-scale-factor=2",
                    f"--window-size={w},{h}", f"--screenshot={out}", url],
                   check=True, capture_output=True, timeout=120)

svgs = sorted(glob.glob(D + "/*.svg"))
for p in svgs:
    shot("file://" + p, p.replace(".svg", ".png"), 512, 512)

cards = "".join(
    f'<figure><img src="{os.path.basename(p)}"><figcaption>{os.path.basename(p)[:-4]}</figcaption></figure>'
    for p in svgs)
html = f"""<html><body style="margin:0;background:#2b3034;font-family:system-ui;display:grid;grid-template-columns:1fr 1fr;gap:24px;padding:24px">
<style>figure{{margin:0}}img{{width:100%;border-radius:22px;display:block}}figcaption{{color:#8b9299;font-size:15px;letter-spacing:.04em;padding-top:8px}}</style>
{cards}</body></html>"""
open(D + "/sheet.html", "w").write(html)
shot("file://" + D + "/sheet.html", D + "/sheet.png", 1120, 1240)

small = "".join(f'<img src="{os.path.basename(p)}">' for p in svgs)
open(D + "/small.html", "w").write(
    f'<html><body style="margin:0;background:#2b3034;display:flex;gap:18px;padding:18px">'
    f'<style>img{{width:92px;border-radius:20px}}</style>{small}</body></html>')
shot("file://" + D + "/small.html", D + "/small.png", 460, 130)
for f in sorted(glob.glob(D + "/*.png")):
    print(f, os.path.getsize(f))
