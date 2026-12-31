#!/usr/bin/env python3
"""
Version stamps for the site's style and script files.

Browsers keep copies of css/ and js/ files so pages open faster. When those
files change, a visitor's browser could keep showing the old look. To stop
that, index.html loads each file with a short stamp, for example

    css/style.css?v=3fa9c21b

The stamp is worked out from the file's own content, so it changes only when
that file changes. A changed stamp is a new address, so every browser fetches
the new file at once, while unchanged files stay cached and load fast.

Run this after changing anything in css/ or js/:

    python tools/stamp_version.py

The content check (tools/check_content.py) fails on GitHub if a stamp is out
of date, so a forgotten run is caught. Editing the text files in content/
never needs this: the site always re-checks those.
"""
import hashlib
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INDEX = ROOT / "index.html"
# href="css/x.css" or src="js/x.js", with or without an existing ?v= stamp
REF = re.compile(r'((?:href|src)=")((?:css|js)/[\w.-]+\.(?:css|js))(?:\?v=[0-9a-f]*)?(")')


def stamp(rel):
    """Short hash of a file's content. Line endings are ignored, so a copy
    checked out on Windows gets the same stamp as one on GitHub."""
    data = (ROOT / rel).read_bytes().replace(b"\r\n", b"\n")
    return hashlib.sha256(data).hexdigest()[:8]


def stamped_index():
    """index.html as it should be, and the list of files it references."""
    text = INDEX.read_text(encoding="utf-8")
    seen = []

    def fix(m):
        seen.append(m.group(2))
        return f"{m.group(1)}{m.group(2)}?v={stamp(m.group(2))}{m.group(3)}"

    return text, REF.sub(fix, text), seen


def main():
    old, new, seen = stamped_index()
    if old == new:
        print(f"Version stamps are up to date ({len(seen)} files).")
        return
    INDEX.write_text(new, encoding="utf-8", newline="")
    print(f"Updated version stamps in index.html ({len(seen)} files).")


if __name__ == "__main__":
    sys.exit(main())
