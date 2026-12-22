"""Make the smaller copies the site serves. Run after adding a picture to public/works.

    pip install pillow && python3 scripts/resize-images.py
"""
from pathlib import Path
from PIL import Image

WIDTHS = [128, 480, 960]  # keep in step with src/image-loader.ts
works = Path(__file__).parent.parent / "public/works"
for src in works.glob("*.webp"):
    im = Image.open(src)
    for w in WIDTHS:
        out = works / str(w) / src.name
        out.parent.mkdir(exist_ok=True)
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(out, quality=82, method=6)
