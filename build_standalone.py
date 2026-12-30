#!/usr/bin/env python3
"""Inline the split CSS and JS into the V20 review file; no dependencies."""
from pathlib import Path
import argparse
import sys

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "standalone" / "CV_Generator_V20.html"

def build():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "css/styles.css").read_text(encoding="utf-8")
    js = (ROOT / "js/app.js").read_text(encoding="utf-8")
    css_tag = '<link rel="stylesheet" href="css/styles.css">'
    js_tag = '<script src="js/app.js"></script>'
    if html.count(css_tag) != 1 or html.count(js_tag) != 1:
        raise SystemExit("Expected exactly one CSS link and JavaScript script tag.")
    if "</style" in css.lower() or "</script" in js.lower():
        raise SystemExit("Inline closing-tag sequence detected; escape it before building.")
    return html.replace(css_tag, "<style>" + css + "</style>", 1).replace(
        js_tag, "<script>" + js + "</script>", 1
    ).encode("utf-8")

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify generated file without overwriting.")
    args = parser.parse_args()
    content = build()
    if args.check:
        if not TARGET.exists() or TARGET.read_bytes() != content:
            print("Standalone file is out of sync. Run this script without --check.", file=sys.stderr)
            return 1
        print("Standalone matches separated source byte for byte.")
    else:
        TARGET.parent.mkdir(parents=True, exist_ok=True)
        TARGET.write_bytes(content)
        print(f"Updated {TARGET.relative_to(ROOT)}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
