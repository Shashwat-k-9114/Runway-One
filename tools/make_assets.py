"""Generate icons and the social share image into dist/assets.
Usage: python3 tools/make_assets.py <out_dir> <hero_photo.jpg>"""
import sys, math, cairocffi as cairo
from PIL import Image, ImageDraw, ImageFont, ImageFilter

OUT, HERO = sys.argv[1], sys.argv[2]
NIGHT, AMBER = (0x0B / 255, 0x14 / 255, 0x26 / 255), (0xF5 / 255, 0xB4 / 255, 0x3C / 255)

def rrect(c, x, y, w, h, r):
    c.new_sub_path(); c.arc(x + w - r, y + r, r, -math.pi / 2, 0); c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi); c.arc(x + r, y + r, r, math.pi, 3 * math.pi / 2); c.close_path()

def mark(size, path, bleed=False):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size); c = cairo.Context(s); c.scale(size / 40, size / 40)
    if bleed: c.set_source_rgb(*AMBER); c.paint()
    else: rrect(c, 0, 0, 40, 40, 10); c.set_source_rgb(*AMBER); c.fill()
    c.move_to(15, 6); c.line_to(25, 6); c.line_to(32, 34); c.line_to(8, 34); c.close_path(); c.set_source_rgb(*NIGHT); c.fill()
    c.set_source_rgb(*AMBER); c.set_line_width(2)
    for a, b in [(9, 13), (17, 21), (25, 30)]: c.move_to(20, a); c.line_to(20, b); c.stroke()
    s.write_to_png(path)

for n, b in [(32, False), (192, False), (512, False)]: mark(n, f"{OUT}/icon-{n}.png", b)
mark(180, f"{OUT}/apple-touch-icon.png", True)
mark(512, f"{OUT}/icon-maskable-512.png", True)
open(f"{OUT}/favicon.svg", "w").write("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><rect width='40' height='40' rx='10' fill='#F5B43C'/><path d='M15 6h10l7 28H8z' fill='#0B1426'/><path d='M20 9v4M20 17v4M20 25v5' stroke='#F5B43C' stroke-width='2'/></svg>")

# ---- social share image 1200x630 ----
W, H = 1200, 630
img = Image.open(HERO).convert("RGB").resize((W, H))
img = Image.blend(img, Image.new("RGB", (W, H), (11, 20, 38)), 0.35)
grad = Image.new("L", (W, 1))
for x in range(W): grad.putpixel((x, 0), int(235 * max(0, 1 - x / 820)))
img.paste(Image.new("RGB", (W, H), (11, 20, 38)), (0, 0), grad.resize((W, H)))
d = ImageDraw.Draw(img)
F = "/usr/share/fonts/opentype/inter/"
fb, fr, fm = ImageFont.truetype(F + "InterDisplay-Bold.otf", 66), ImageFont.truetype(F + "Inter-Medium.otf", 26), ImageFont.truetype(F + "Inter-SemiBold.otf", 20)
ic = Image.open(f"{OUT}/icon-192.png").resize((64, 64)); img.paste(ic, (72, 70), ic)
d.text((152, 76), "RUNWAY", font=ImageFont.truetype(F + "InterDisplay-Bold.otf", 30), fill=(244, 239, 230))
d.text((153, 110), "BUS RENTAL · DUBAI", font=fm, fill=(174, 184, 203))
d.text((72, 214), "Your group,", font=fb, fill=(244, 239, 230))
d.text((72, 290), "cleared for departure.", font=fb, fill=(245, 180, 60))
d.text((72, 384), "Chauffeured buses, coaches and vans across the UAE.", font=fr, fill=(214, 222, 234))
d.text((72, 420), "Instant quote · book online · live trip tracking · 24/7", font=fr, fill=(174, 184, 203))
# runway lights
for i in range(14):
    x = 72 + i * 34; d.ellipse((x - 4, 500 - 4, x + 4, 500 + 4), fill=(255, 210, 120))
cc = Image.open(sys.argv[3]).convert("RGB").resize((40, 40), Image.LANCZOS)
m = Image.new("L", (40, 40), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 39, 39), 9, fill=255)
img.paste(cc, (72, 540), m)
d.text((124, 549), "Built by Convo & Connect", font=fm, fill=(214, 222, 234))
img.save(f"{OUT}/og-image.png")
img.convert("RGB").save(f"{OUT}/og-image.jpg", quality=86)
print("assets ok")
