"""Restore the original PDF lab assets from the ZIPs into the instructor's folder layout.
This runs on GitHub Actions. It never removes CSS-CoBan or other prior assignments.
"""
from pathlib import Path
from zipfile import ZipFile
from io import BytesIO
import re

ROOT = Path(__file__).resolve().parents[1]
ARCHIVES = ROOT / "source-original"

for lab, number in (("08", 11), ("09", 8), ("10", 10)):
    if lab == "10":
        parts = sorted(ARCHIVES.glob("Lab10-original.zip.part*"))
        if len(parts) != 6:
            raise RuntimeError(f"Expected 6 Lab10 archive parts, got {len(parts)}")
        archive = BytesIO(b"".join(part.read_bytes() for part in parts))
    else:
        archive = ARCHIVES / f"Lab{lab}-original.zip"
    lab_dir = ROOT / f"Lab{lab}"
    with ZipFile(archive) as z:
        files = {i.filename: i for i in z.infolist() if not i.is_dir()}
        prefix = f"ch{lab}-lab-start-master/"
        originals = {}
        for filename, info in files.items():
            if not filename.startswith(prefix):
                continue
            relative = filename[len(prefix):]
            if not relative or "/." in relative or relative.startswith(".") or "Thumbs.db" in relative:
                continue
            parts = Path(relative).parts
            if ".." in parts or Path(relative).is_absolute():
                continue
            content = z.read(info)
            if parts[0] in ("css", "js", "images", "flags"):
                target = lab_dir / relative
                target.parent.mkdir(parents=True, exist_ok=True)
                # Preserve existing student-edited scripts; import walkthrough sources otherwise.
                if not target.exists():
                    target.write_bytes(content)
            if re.fullmatch(r"lab" + lab + r"-walkthrough\d\d\.html", relative):
                originals[int(relative[-7:-5])] = content.decode("utf-8-sig", errors="replace")
        # Keep the instructor's HTML untouched except for the base element
        # needed because each Exercise lives inside its own folder.
        for n in range(1, number + 1):
            exercise = lab_dir / f"Exercise{n:02d}"
            exercise.mkdir(parents=True, exist_ok=True)
            original = originals.get(n)
            if not original:
                continue
            if "<head>" in original:
                original = original.replace("<head>", '<head><base href="../">', 1)
            elif "<head " in original:
                original = re.sub(r"(<head[^>]*>)", r'\1<base href="../">', original, count=1)
            if lab == "10":
                original = re.sub(
                    r'<script\s+src="https?://code\.jquery\.com/jquery-3\.1\.0\.min\.js"\s*></script>',
                    '<script src="js/jquery-3.1.1.min.js"></script>', original, flags=re.I)
            (exercise / "walkthrough.html").write_text(original, encoding="utf-8")
            main = exercise / "index.html"
            if main.exists():
                contents = main.read_text(encoding="utf-8")
                marker = "<!-- Original walkthrough link -->"
                if marker not in contents:
                    nav = (
                        '<div style="position:fixed;right:12px;bottom:12px;z-index:10000;'
                        'background:#25234f;color:white;padding:10px 15px;border-radius:10px">'
                        '<a style="color:#fff;font-weight:bold;text-decoration:none" '
                        'href="./walkthrough.html">Xem file walkthrough gốc ↗</a></div>'
                    )
                    contents = contents.replace("</body>", marker + nav + "</body>")
                    main.write_text(contents, encoding="utf-8")
        print(f"Lab{lab}: extracted resources and {len(originals)} HTML walkthrough files")
print("Original images, CSS, and JavaScript sources are available under JavaScript-Labs/Lab*/")
