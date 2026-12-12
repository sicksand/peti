#!/usr/bin/env python3
"""Theme-switch GIF: light <-> dark with the peti mark, like the site toggle."""
import subprocess, os, shutil, math

CHROME = "/root/.hermes/tools/chromium-1208/chrome-linux64/chrome"
FF = "/root/.hermes/tools/ffmpeg-9.0.1-linux-x64/bin/ffmpeg"
D = "/root/peti/brand/icons/deliver"
FR = D + "/frames"
W, H, FPS = 600, 340, 16

shutil.rmtree(FR, ignore_errors=True)
os.makedirs(FR, exist_ok=True)

LIGHT = dict(bg="#F4F5F3", plate="#C8FA4B", mark="#0B0C0E", text="#0B0C0E",
             track="#DCDEDA", thumb="#0B0C0E", skel="#E4E6E2", card="#FFFFFF")
DARK = dict(bg="#0B0C0E", plate="#161B0C", mark="#C8FA4B", text="#C8FA4B",
            track="#2A2E22", thumb="#C8FA4B", skel="#1E2318", card="#121511")


def mix(a, b, t):
    a = a.lstrip("#"); b = b.lstrip("#")
    return "#" + "".join(f"{round(int(a[i:i+2],16)+(int(b[i:i+2],16)-int(a[i:i+2],16))*t):02x}" for i in (0, 2, 4))


def ease(t):
    return t * t * (3 - 2 * t)


def state(t):
    """t=0 light, t=1 dark."""
    return {k: mix(LIGHT[k], DARK[k], t) for k in LIGHT}


def mark_svg(fg, plate):
    """Open carton, 64px box. Same geometry as the delivered master, scaled."""
    return f'''<svg width="72" height="72" viewBox="0 0 512 512">
<rect width="512" height="512" rx="112" fill="{plate}"/>
<rect x="152" y="286" width="208" height="112" rx="16" fill="{fg}"/>
<rect x="140" y="254" width="232" height="34" rx="12" fill="{fg}"/>
<path d="M140 260 L140 208 L251 226 L251 254 Z" fill="{fg}"/>
<path d="M372 260 L372 208 L261 226 L261 254 Z" fill="{fg}"/>
<circle cx="294" cy="202" r="8.6" fill="{fg}" opacity=".95"/>
<circle cx="322" cy="176" r="6.4" fill="{fg}" opacity=".7"/>
<circle cx="346" cy="150" r="4.8" fill="{fg}" opacity=".45"/>
</svg>'''


def frame(t, thumb_t):
    s = state(t)
    tx = 6 + 32 * thumb_t   # thumb travel inside the track
    return f'''<html><body style="margin:0;background:{s['bg']}">
<div style="position:fixed;left:0;top:0;width:{W}px;height:{H}px;background:{s['bg']};font-family:Inter,Helvetica,Arial,sans-serif;
            display:flex;align-items:center;justify-content:center">
  <div style="width:520px;height:230px;background:{s['card']};border-radius:28px;padding:28px 32px;
              box-shadow:0 18px 40px rgba(0,0,0,.18);display:flex;flex-direction:column;justify-content:space-between">
    <div style="display:flex;align-items:center;gap:14px">
      {mark_svg(s['mark'], s['plate'])}
      <span style="font-size:34px;font-weight:600;letter-spacing:-1.5px;color:{s['text']}">peti</span>
      <div style="margin-left:auto;width:68px;height:38px;border-radius:19px;background:{s['track']};
                  position:relative;display:flex;align-items:center">
        <div style="position:absolute;left:{tx}px;width:30px;height:30px;border-radius:50%;
                    background:{s['thumb']};box-shadow:0 2px 6px rgba(0,0,0,.25)"></div>
      </div>
    </div>
    <div>
      <div style="height:12px;width:70%;border-radius:6px;background:{s['skel']};margin-bottom:12px"></div>
      <div style="height:12px;width:46%;border-radius:6px;background:{s['skel']}"></div>
    </div>
  </div>
</div></body></html>'''


# timeline: (frames, from_t, to_t, thumb_from, thumb_to)
PLAN = [(11, 0, 0, 0, 0), (11, 0, 1, 0, 1), (20, 1, 1, 1, 1),
        (11, 1, 0, 1, 0), (9, 0, 0, 0, 0)]

n = 0
for count, t0, t1, th0, th1 in PLAN:
    for i in range(count):
        k = i / max(1, count - 1)
        f = os.path.join(FR, f"{n:03d}.png")
        open(os.path.join(FR, "_f.html"), "w").write(
            frame(ease(t0 + (t1 - t0) * k), ease(th0 + (th1 - th0) * k)))
        subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                        f"--window-size={W},{H + 24}", f"--screenshot={f}",
                        "file://" + FR + "/_f.html"], check=True, capture_output=True, timeout=120)
        from PIL import Image
        im = Image.open(f).convert("RGB")
        im.crop((0, 0, W, H)).save(f)
        n += 1

print("frames", n)
out = D + "/peti-theme-switch.gif"
subprocess.run([FF, "-y", "-framerate", str(FPS), "-i", FR + "/%03d.png",
                "-vf", "split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer",
                "-loop", "0", out], check=True, capture_output=True, timeout=300)
print(out, os.path.getsize(out))
