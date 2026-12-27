# Renders the 3D objects in lib/objects.ts to transparent stills in public/obj
import base64, subprocess, sys
from playwright.sync_api import sync_playwright
subprocess.run("npx esbuild tools/render-entry.ts --bundle --outfile=/tmp/render.js --log-level=error", shell=True, check=True)
only = sys.argv[1:]
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
    pg = b.new_page(); pg.on("console", lambda m: print(m.text) if m.type == "error" else None)
    pg.set_content("<body></body>"); pg.add_script_tag(path="/tmp/render.js")
    for n in pg.evaluate("names"):
        if only and n not in only: continue
        for _ in [0]:
            u = pg.evaluate("([n])=>{const c=document.querySelector('canvas');const d=c.cloneNode();return shot(n,1400)}", [n])
        open(f"/tmp/{n}.png", "wb").write(base64.b64decode(u.split(",")[1]))
        subprocess.run(f"convert /tmp/{n}.png -trim +repage -resize 1000x1000\\> -quality 86 public/obj/{n}.webp", shell=True, check=True)
    b.close()
