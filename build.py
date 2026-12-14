#!/usr/bin/env python3
"""Build Runway One into one self-contained index.html (zero setup: open it in a browser).
Usage:  python3 build.py
Sources stay modular in src/ and styles/; this script inlines them in order."""
import json, re, sys, pathlib, base64

ROOT = pathlib.Path(__file__).resolve().parent
S = ROOT / "src"
ORDER = [
    "config.js",
    "@data",
    "vendor/qrcode.js",
    "ui/util.js", "ui/map.js", "images.js",
    "adapters/adapters.js",
    "pricing/engine.js",
    "store/local.js", "store/supabase.js", "store/domain.js",
    "pages/site.js", "pages/booking.js", "pages/customer.js", "pages/corporate.js", "pages/ops.js", "pages/assist.js",
    "main.js",
]

def data_js():
    pricing = json.loads((S / "pricing.config.json").read_text(encoding="utf-8"))
    fleet = json.loads((S / "fleet.json").read_text(encoding="utf-8"))
    i18n = {lang: json.loads((S / "i18n" / f"{lang}.json").read_text(encoding="utf-8")) for lang in ("en", "ar")}
    return ("/* generated from src/pricing.config.json, src/fleet.json, src/i18n/*.json */\n"
            f"window.RW_PRICING={json.dumps(pricing, ensure_ascii=False)};\n"
            f"window.RW_FLEET={json.dumps(fleet, ensure_ascii=False)};\n"
            f"window.RW_I18N={json.dumps(i18n, ensure_ascii=False)};\n"
            f"window.RW_CC_LOGO='data:image/jpeg;base64,{base64.b64encode((S / 'assets' / 'cc-logo.jpg').read_bytes()).decode()}';\n")

def main():
    parts = []
    for f in ORDER:
        code = data_js() if f == "@data" else (S / f).read_text(encoding="utf-8")
        parts.append(f"/* ==== {f} ==== */\n{code}")
    js = "\n".join(parts).replace("</script", "<\\/script")
    css = (ROOT / "styles" / "app.css").read_text(encoding="utf-8")
    html = (ROOT / "index.template.html").read_text(encoding="utf-8")
    html = html.replace("/*__CSS__*/", css).replace("/*__JS__*/", js)
    (ROOT / "index.html").write_text(html, encoding="utf-8")
    # thin entry pages so each product area has its own URL
    for name, route in [("my-trips.html", "my-trips"), ("track.html", "track"), ("corporate.html", "corporate"), ("ops/index.html", "ops")]:
        p = ROOT / name; p.parent.mkdir(exist_ok=True)
        rel = "../index.html" if "/" in name else "index.html"
        p.write_text(f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Runway One</title><meta http-equiv="refresh" content="0; url={rel}#{route}"></head><body><a href="{rel}#{route}">Open Runway One</a></body></html>', encoding="utf-8")
    print(f"index.html {len(html)/1024:.0f} KB")

ROUTES = ["fleet", "services", "corporate", "my-trips", "track", "book", "ops", "before-after", "credits", "how", "faq", "contact"]

def dist(site):
    """Production build for static hosting: hashed CSS/JS, icons, share image, SEO files, Vercel config."""
    import hashlib, shutil, subprocess
    out = ROOT / "dist"; shutil.rmtree(out, ignore_errors=True); (out / "assets").mkdir(parents=True)
    parts = [(S / f).read_text(encoding="utf-8") if f != "@data" else data_js() for f in ORDER]
    pre = ("/* Runway One · built by Convo & Connect (convoandconnect.com) for Runway Bus Rental */\n"
           "(function(){var p=location.pathname.replace(/\\/+$/,'').slice(1);if(p&&p!=='index.html'&&!location.hash){history.replaceState(null,'','/#'+p);}})();\n")
    js = pre + "\n".join(parts)
    js += "\ndocument.addEventListener('click',function(e){if(e.target&&e.target.id==='skip'){var m=document.getElementById('main')||document.getElementById('omain');m&&m.focus();}});\n"
    css = (ROOT / "styles" / "app.css").read_text(encoding="utf-8") + "\n#boot{min-height:60vh;display:grid;place-items:center;color:#AEB8CB;font:16px system-ui;background:#0B1426}\n"
    h = lambda b: hashlib.sha256(b.encode()).hexdigest()[:10]
    jsn, cssn = f"app.{h(js)}.js", f"app.{h(css)}.css"
    (out / "assets" / jsn).write_text(js, encoding="utf-8"); (out / "assets" / cssn).write_text(css, encoding="utf-8")
    html = (ROOT / "index.template.html").read_text(encoding="utf-8")
    html = re.sub(r"<style>.*?</style>", f'<link rel="stylesheet" href="/assets/{cssn}">', html, flags=re.S)
    html = re.sub(r"<script>\s*/\*__JS__\*/\s*</script>", f'<script src="/assets/{jsn}" defer></script>', html)
    html = re.sub(r'<link rel="icon"[^>]*>', '<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/icon-32.png" sizes="32x32"><link rel="manifest" href="/site.webmanifest">', html)
    html = html.replace('href="assets/apple-touch-icon.png"', 'href="/assets/apple-touch-icon.png"')
    html = html.replace("https://www.runwaybusrental.com/assets/og-image.png", site + "/assets/og-image.jpg").replace('content="https://www.runwaybusrental.com/"', f'content="{site}/"')
    html = html.replace('<button class="sr" type="button" onclick="var m=document.getElementById(\'main\')||document.getElementById(\'omain\');m&&m.focus()">', '<button class="sr" id="skip" type="button">')
    html = html.replace('<meta name="theme-color"', f'<link rel="canonical" href="{site}/"><meta name="author" content="Convo &amp; Connect"><meta name="generator" content="Runway One by Convo &amp; Connect"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><link rel="preconnect" href="https://images.unsplash.com"><meta name="theme-color"')
    assert "onclick=" not in html
    (out / "index.html").write_text(html, encoding="utf-8")
    shutil.copy(S / "assets" / "cc-logo.jpg", out / "assets" / "cc-logo.jpg")
    hero = ROOT.parent / "img" / "og-src.jpg"
    subprocess.run(["python3", str(ROOT / "tools" / "make_assets.py"), str(out / "assets"), str(hero), str(S / "assets" / "cc-logo.jpg")], check=True)
    (out / "robots.txt").write_text(f"User-agent: *\nAllow: /\nDisallow: /ops\nSitemap: {site}/sitemap.xml\n")
    urls = ["", "fleet", "services", "corporate", "book", "my-trips", "before-after", "credits"]
    (out / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"  <url><loc>{site}/{u}</loc></url>\n" for u in urls) + "</urlset>\n")
    (out / "site.webmanifest").write_text(json.dumps({"name": "Runway Bus Rental", "short_name": "Runway", "start_url": "/", "display": "standalone", "background_color": "#0B1426", "theme_color": "#0B1426",
        "icons": [{"src": "/assets/icon-192.png", "sizes": "192x192", "type": "image/png"}, {"src": "/assets/icon-512.png", "sizes": "512x512", "type": "image/png"}, {"src": "/assets/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}, indent=1))
    (out / "404.html").write_text(f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Off the runway · Runway Bus Rental</title><link rel="icon" href="/assets/favicon.svg"><link rel="stylesheet" href="/assets/{cssn}"></head>
<body style="min-height:100svh;display:grid;place-items:center;text-align:center;padding:24px"><main><p class="mono" style="color:var(--amber);letter-spacing:.2em">GATE 404</p><h1>This stand is empty.</h1><p class="muted">The page you asked for isn't on our board.</p><p style="margin-top:22px"><a class="btn" href="/">Back to departures</a> <a class="btn ghost" href="/#book">Get a quote</a></p><p class="tiny dim" style="margin-top:40px;display:flex;gap:8px;align-items:center;justify-content:center"><img src="/assets/cc-logo.jpg" width="22" height="22" alt="" style="border-radius:6px">Runway One · built by <a href="https://convoandconnect.com">Convo &amp; Connect</a></p></main></body></html>''')
    csp = ("default-src 'self'; script-src 'self' https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
           "font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://images.unsplash.com; connect-src 'self' https://*.supabase.co; "
           "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests")
    cfg = {"cleanUrls": True, "trailingSlash": False,
        "rewrites": [{"source": f"/:route({'|'.join(ROUTES)})", "destination": "/"}, {"source": "/fleet-:slug", "destination": "/"}, {"source": "/service-:slug", "destination": "/"}],
        "headers": [
            {"source": "/(.*)", "headers": [{"key": "Content-Security-Policy", "value": csp}, {"key": "X-Content-Type-Options", "value": "nosniff"}, {"key": "Referrer-Policy", "value": "strict-origin-when-cross-origin"},
                {"key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=(self), payment=(self)"}, {"key": "Strict-Transport-Security", "value": "max-age=63072000; includeSubDomains; preload"}, {"key": "X-Frame-Options", "value": "DENY"}]},
            {"source": "/assets/app.(.*)", "headers": [{"key": "Cache-Control", "value": "public, max-age=31536000, immutable"}]},
            {"source": "/ops", "headers": [{"key": "X-Robots-Tag", "value": "noindex"}]}]}
    (out / "vercel.json").write_text(json.dumps(cfg, indent=1))
    print("dist ok:", sorted(str(p.relative_to(out)) for p in out.rglob("*") if p.is_file()))

if __name__ == "__main__":
    main()
    if len(sys.argv) > 2 and sys.argv[1] == "--dist": dist(sys.argv[2].rstrip("/"))
