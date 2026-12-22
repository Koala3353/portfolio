"""
Draws public/email/header.gif, the animated top of the emails: messy sheets snap into one clean table.
Needs Pillow, fonttools, brotli and ffmpeg, plus a finished build (it takes the site's own fonts from out/).
Run from the repo root: python3 scripts/email-header.py
Frame 1 is the finished table, because Outlook on Windows only shows the first frame.
"""
import glob, io, math, os, subprocess, tempfile
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

W, H, SS = 1200, 440, 2  # shown at 600x220
BG, SURF, LINE, FG, MUTED = "#111110", "#1A1A18", "#34332F", "#EDEAE3", "#A9A59C"
AMBER, INK, RED = "#F2C46B", "#161616", "#F0857A"

def font(name, need="Keen0"):
    for f in glob.glob("out/_next/static/media/*.woff2"):
        t = TTFont(f)
        if t["name"].getDebugName(4).startswith(name) and all(ord(c) in t.getBestCmap() for c in need):
            t.flavor = None
            b = io.BytesIO(); t.save(b)
            return lambda size: ImageFont.truetype(io.BytesIO(b.getvalue()), size * SS)
    raise SystemExit("Font not found in out/: " + name)

serif, italic, mono = font("Instrument Serif Regular"), font("Instrument Serif Italic"), font("Geist Mono")
ROWS = [("orders", "in sync"), ("stock", "in sync"), ("payments", "in sync"), ("customers", "in sync")]
TW, TH, HEAD, ROW = 500, 300, 52, 62

def sheet(clean, seed=0):
    im = Image.new("RGBA", (TW * SS, TH * SS)); d = ImageDraw.Draw(im)
    s = lambda *a: [v * SS for v in a]
    d.rounded_rectangle(s(1, 1, TW - 2, TH - 2), 18 * SS, fill=SURF, outline=LINE, width=2 * SS)
    f = mono(22); split = 250 if clean else [250, 190, 310][seed]
    for i, t in enumerate(("A", "B")):
        d.text(s([24, split + 24][i], HEAD / 2), t, font=mono(18), fill=MUTED, anchor="lm")
    d.line(s(0, HEAD, TW, HEAD), fill=LINE, width=2 * SS); d.line(s(split, 0, split, TH), fill=LINE, width=2 * SS)
    bad = ["#REF!", "#N/A", "???", "#VALUE!"]
    for r, (a, b) in enumerate(ROWS):
        y = HEAD + r * ROW + ROW / 2
        if r: d.line(s(0, HEAD + r * ROW, TW, HEAD + r * ROW), fill=LINE, width=2 * SS)
        d.text(s(24, y), a if clean or (r + seed) % 3 else a[:3] + "_v" + str(seed + 2), font=f, fill=FG, anchor="lm")
        if clean:
            w = d.textlength(b, font=f) / SS
            d.rounded_rectangle(s(split + 14, y - 19, split + 34 + w, y + 19), 7 * SS, fill=AMBER)
            d.text(s(split + 24, y), b, font=f, fill=INK, anchor="lm")
        else:
            err = (r + seed) % 2 == 0
            d.text(s(split + 24, y), bad[(r + seed) % 4] if err else str(137 * (r + 2) + seed * 41), font=f, fill=RED if err else MUTED, anchor="lm")
    return im

messy, clean = [sheet(False, i) for i in range(3)], sheet(True)
START = [(-46, 26, -11), (38, -22, 8), (4, 40, 3)]

def frame(p):
    """p: 0 is messy, 1 is one clean table"""
    im = Image.new("RGBA", (W * SS, H * SS), BG); d = ImageDraw.Draw(im)
    for x in range(0, W + 1, 100): d.line([x * SS, 0, x * SS, H * SS], fill="#1B1B19", width=2)
    for y in range(20, H + 1, 80): d.line([0, y * SS, W * SS, y * SS], fill="#1B1B19", width=2)
    d.text((72 * SS, 170 * SS), "Keene", font=serif(104), fill=FG, anchor="ls")
    d.text((72 * SS, 264 * SS), "Brigado", font=italic(104), fill=FG, anchor="ls")
    d.text((76 * SS, 322 * SS), "I fix the systems businesses run on.", font=mono(20), fill=MUTED, anchor="ls")
    cx, cy = 880, 220
    for i, (dx, dy, a) in enumerate(START):
        k = 1 - p
        if p >= 1: break
        t = messy[i].rotate(a * k, expand=True, resample=Image.BICUBIC)
        im.alpha_composite(t, (int((cx + dx * k) * SS - t.width / 2), int((cy + dy * k) * SS - t.height / 2)))
    fade = max(0, min(1, (p - .72) / .28))
    if fade:
        t = clean.copy(); t.putalpha(t.getchannel("A").point(lambda v: int(v * fade)))
        im.alpha_composite(t, (int(cx * SS - t.width / 2), int(cy * SS - t.height / 2)))
    return im.convert("RGB").resize((W, H), Image.LANCZOS)

ease = lambda t: 1 - (1 - t) ** 4
N = 22
seq = [(1, 1)] + [(0, 18)] + [(ease(i / N), 1) for i in range(1, N)] + [(1, 1)]
with tempfile.TemporaryDirectory() as tmp:
    n = 0
    for p, hold in seq:
        f = frame(p)
        for _ in range(hold): f.save(f"{tmp}/{n:03d}.png"); n += 1
    os.makedirs("public/email", exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "20", "-i", f"{tmp}/%03d.png", "-filter_complex",
        "split[a][b];[a]palettegen=max_colors=64:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle", "-loop", "-1", "public/email/header.gif"], check=True)
print("public/email/header.gif", os.path.getsize("public/email/header.gif") // 1024, "KB,", n, "frames")
