#!/usr/bin/env python3
"""Animated peti mark: flaps breathe, dots float up, gentle bob. Seamless loop."""
import subprocess, os, shutil, math

CHROME = "/root/.hermes/tools/chromium-1208/chrome-linux64/chrome"
FF = "/root/.hermes/tools/ffmpeg-9.0.1-linux-x64/bin/ffmpeg"
D = "/root/peti/brand/icons/deliver"
FR = D + "/aframes"
S, FPS, N = 512, 16, 32

shutil.rmtree(FR, ignore_errors=True)
os.makedirs(FR, exist_ok=True)

LIME, INK = "#C8FA4B", "#0B0C0E"


def frame(t):
    """t in [0,1) — one full cycle."""
    a = math.radians(3.4 * math.sin(2 * math.pi * t))     # flap breathing
    bob = 4.0 * math.sin(2 * math.pi * t + math.pi / 2)   # whole-mark bob
    lift = math.radians(2.0 * math.sin(2 * math.pi * t))  # tilt
    dots = []
    for i in range(3):
        p = (t + i / 3) % 1.0
        y = 214 - 96 * p
        x = 294 + i * 26 + 10 * math.sin(2 * math.pi * (p + 0.2))
        r = (8.0, 6.0, 4.6)[i]
        o = max(0.0, math.sin(math.pi * p)) ** 0.75
        dots.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{INK}" opacity="{o:.2f}"/>')
    return f'''<html><body style="margin:0">
<svg width="{S}" height="{S}" viewBox="0 0 512 512" style="position:fixed;left:0;top:0">
 <rect width="512" height="512" rx="112" fill="{LIME}"/>
 <g transform="translate(0,{bob:.2f}) rotate({math.degrees(lift):.2f} 256 330)">
   <rect x="152" y="286" width="208" height="112" rx="16" fill="{INK}"/>
   <rect x="140" y="254" width="232" height="34" rx="12" fill="{INK}"/>
   <g transform="rotate({-math.degrees(a):.2f} 140 288)">
     <path d="M140 260 L140 208 L251 226 L251 254 Z" fill="{INK}"/>
   </g>
   <g transform="rotate({math.degrees(a):.2f} 372 288)">
     <path d="M372 260 L372 208 L261 226 L261 254 Z" fill="{INK}"/>
   </g>
 </g>
 {"".join(dots)}
</svg></body></html>'''


for i in range(N):
    open(FR + "/_f.html", "w").write(frame(i / N))
    f = FR + f"/{i:03d}.png"
    subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                    f"--window-size={S},{S + 24}", f"--screenshot={f}",
                    "file://" + FR + "/_f.html"], check=True, capture_output=True, timeout=120)
    from PIL import Image
    Image.open(f).crop((0, 0, S, S)).save(f)

print("frames", N)
gif = D + "/peti-mark-loop.gif"
subprocess.run([FF, "-y", "-framerate", str(FPS), "-i", FR + "/%03d.png",
                "-vf", "split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=bayer",
                "-loop", "0", gif], check=True, capture_output=True, timeout=300)
mp4 = D + "/peti-mark-loop.mp4"
subprocess.run([FF, "-y", "-framerate", str(FPS), "-i", FR + "/%03d.png",
                "-vf", "scale=1024:1024:flags=lanczos", "-c:v", "libx264", "-pix_fmt", "yuv420p",
                "-crf", "18", "-movflags", "+faststart", mp4], check=True, capture_output=True, timeout=300)
print(gif, os.path.getsize(gif), mp4, os.path.getsize(mp4))
