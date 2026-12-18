"""Stage only public files for Cloudflare Pages."""
from pathlib import Path
import shutil
root = Path(__file__).resolve().parent.parent
out = root / "dist"
if out.exists():
    shutil.rmtree(out)
out.mkdir()
for name in ["assets", "brand", "docs"]:
    shutil.copytree(root / name, out / name)
for path in root.iterdir():
    if path.suffix == ".html" or path.name in {"_headers", "_redirects", "robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt", "site.webmanifest", "speculation.json"}:
        shutil.copy2(path, out / path.name)
print("Public site staged in dist/")
