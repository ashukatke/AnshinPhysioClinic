#!/usr/bin/env python3
"""
Content checker for the Anshin website.

Checks the text files in content/ for the mistakes that most often break
the site, so whoever edits them gets a clear message instead of a broken
page. It runs automatically on GitHub after every change (see
.github/workflows/check-content.yml) and can be run by hand:

    python tools/check_content.py

Errors (the site will look wrong) make the check fail.
Warnings (worth a look) and the list of TODO placeholders are printed only.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"

SECTIONS = {"hero", "journey", "conditions", "doctor", "services", "devices", "fees",
            "reviews", "gallery", "internship", "faq", "visit"}
DEVICE_ICONS = {"tens", "ultrasound", "traction", "laser", "muscle", "iastm", "cupping",
                "hotpack", "cryo", "exercise", "wheel", "device"}
ICONS = {"spine", "knee", "hand", "run", "brain", "cup", "home", "woman", "senior", "heart"}
PLACEHOLDERS = {"hours", "hours_short", "days", "address", "phone", "n", "count",
                "rating", "source", "platform"}
REQUIRED_SITE_KEYS = [
    "theme", "sections", "clinic_name", "site_url", "tagline", "director", "phone",
    "phone_display", "whatsapp", "address_line1", "locality", "city", "pincode",
    "open_days", "open_days_label", "open_hours", "hero_title", "hero_text",
    "btn_book", "btn_call", "btn_whatsapp", "btn_directions", "whatsapp_message",
]
BLOCK_FILES = {
    "services.txt": ["title", "text", "icon"],
    "conditions.txt": ["group", "items"],
    "devices.txt": ["title", "text"],
    "journey.txt": ["title", "text"],
    "reviews.txt": ["name", "source", "stars", "text"],
    "faq.txt": ["q", "a"],
    "gallery.txt": ["image", "caption"],
    "hero-hexagons.txt": ["image", "label"],
}

errors, warnings, todos = [], [], []


def lines_of(path):
    """(line number, text) for every line that is not a note."""
    out = []
    for n, raw in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if raw.strip().startswith("#"):
            continue
        out.append((n, raw))
    return out


def parse_kv(numbered):
    data = {}
    for n, line in numbered:
        if not line.strip() or line.strip() == "---":
            continue
        if ":" not in line:
            errors.append(f"{current}:{n}: line has no ':' -> \"{line.strip()[:50]}\"")
            continue
        key, val = line.split(":", 1)
        key, val = key.strip(), val.strip()
        if key in data:
            warnings.append(f"{current}:{n}: '{key}' appears twice; the second one is used")
        data[key] = (val, n)
        if re.match(r"^\s*TODO:", val, re.I) and not key.startswith("label_"):
            todos.append(f"{current}:{n}: {key}: {val}")
    return data


def blocks_of(path):
    blocks, cur = [], []
    for n, line in lines_of(path):
        if line.strip() == "---":
            blocks.append(cur)
            cur = []
        else:
            cur.append((n, line))
    blocks.append(cur)
    return [b for b in blocks if any(l.strip() for _, l in b)]


def check_image(path_str, where):
    if path_str and not path_str.startswith("http") and not (ROOT / path_str).exists():
        todos.append(f"{where}: image file not uploaded yet -> {path_str}")


def check_placeholders(val, n, site_keys):
    for name in re.findall(r"\{([a-z0-9_]+)\}", val, re.I):
        if name not in PLACEHOLDERS and name not in site_keys:
            errors.append(f"{current}:{n}: unknown placeholder {{{name}}}")


# ---------- site.txt ----------
current = "site.txt"
site = parse_kv(lines_of(CONTENT / "site.txt"))
for key in REQUIRED_SITE_KEYS:
    if key not in site:
        errors.append(f"site.txt: required line missing -> {key}:")
for key, (val, n) in site.items():
    check_placeholders(val, n, site)
if "theme" in site and site["theme"][0] not in {"glassdoor", "indigo", "clinical", "saffron"}:
    errors.append(f"site.txt:{site['theme'][1]}: theme must be glassdoor, indigo, clinical or saffron")
if "sections" in site:
    for name in [s.strip() for s in site["sections"][0].split(",") if s.strip()]:
        if name not in SECTIONS:
            errors.append(f"site.txt:{site['sections'][1]}: unknown section name '{name}'")
if "open_hours" in site:
    for slot in [s.strip() for s in site["open_hours"][0].split(",") if s.strip()]:
        if not re.fullmatch(r"\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2}", slot):
            errors.append(f"site.txt:{site['open_hours'][1]}: open_hours '{slot}' should look like 08:00-13:00")
has_hexagons = any(blocks_of(CONTENT / "hero-hexagons.txt"))
for key in ("doctor_image", "marathi_logo", "hero_wordmark", "instagram_icon", "facebook_icon", "youtube_icon", "linkedin_icon", "x_icon", "whatsapp_icon") + (() if has_hexagons else ("hero_image",)):
    if key in site:
        check_image(site[key][0], f"site.txt:{site[key][1]}")
for key in ("show_theme_picker", "show_todo_markers"):
    if key in site and site[key][0].lower() == "yes":
        warnings.append(f"site.txt:{site[key][1]}: {key} is 'yes' (set to 'no' before going live)")

# ---------- block files ----------
groups = set()
for fname, required in BLOCK_FILES.items():
    current = fname
    path = CONTENT / fname
    if not path.exists():
        errors.append(f"{fname}: file is missing")
        continue
    for block in blocks_of(path):
        data = parse_kv(block)
        first = block[0][0]
        for key in required:
            if key not in data or not data[key][0]:
                if fname == "devices.txt" and key == "image":
                    continue
                errors.append(f"{fname}:{first}: block is missing '{key}:'")
        for key, (val, n) in data.items():
            check_placeholders(val, n, site)
            if key == "image":
                check_image(val, f"{fname}:{n}")
        if fname == "services.txt" and "icon" in data and data["icon"][0] not in ICONS:
            errors.append(f"{fname}:{data['icon'][1]}: unknown icon '{data['icon'][0]}' (use one of: {', '.join(sorted(ICONS))})")
        if fname == "devices.txt" and data.get("icon", ("", 0))[0] and data["icon"][0] not in DEVICE_ICONS:
            errors.append(f"{fname}:{data['icon'][1]}: unknown icon '{data['icon'][0]}' (use one of: {', '.join(sorted(DEVICE_ICONS))})")
        if fname == "reviews.txt" and "stars" in data and data["stars"][0] not in {"1", "2", "3", "4", "5"}:
            errors.append(f"{fname}:{data['stars'][1]}: stars must be a number from 1 to 5")
        if fname == "conditions.txt" and "group" in data:
            groups.add(data["group"][0].lower())

current = "hero-hexagons.txt"
for block in blocks_of(CONTENT / "hero-hexagons.txt"):
    data = parse_kv(block)
    if "goes_to" in data and data["goes_to"][0].lower() not in groups:
        errors.append(f"hero-hexagons.txt:{data['goes_to'][1]}: goes_to '{data['goes_to'][0]}' is not a group in conditions.txt")
# ---------- fees.txt (rate list in three languages) ----------
current = "fees.txt"
fees_path = CONTENT / "fees.txt"
if fees_path.exists():
    seen_group = False
    for block in blocks_of(fees_path):
        data = parse_kv(block)
        first = block[0][0]
        kind = data.get("type", ("", first))[0]
        if kind not in {"section", "group", "item"}:
            errors.append(f"fees.txt:{first}: 'type:' must be section, group or item")
            continue
        if kind == "group":
            seen_group = True
            for lang in ("en", "mr", "hi"):
                if not data.get("name_" + lang, ("",))[0]:
                    errors.append(f"fees.txt:{first}: group is missing 'name_{lang}:'")
        if kind == "item":
            if not seen_group:
                warnings.append(f"fees.txt:{first}: item comes before any group")
            for lang in ("en", "mr", "hi"):
                if not data.get(lang, ("",))[0]:
                    errors.append(f"fees.txt:{first}: item is missing '{lang}:' (all three languages are needed)")
            price, n = data.get("price", ("", first))
            if not re.fullmatch(r"\d+(\s*-\s*\d+)?", price):
                errors.append(f"fees.txt:{n}: price '{price}' should be digits only, like 600 or 400-600")
            else:
                parts = [int(x) for x in re.split(r"\s*-\s*", price)]
                if len(parts) == 2 and parts[0] > parts[1]:
                    errors.append(f"fees.txt:{n}: price range '{price}' is the wrong way round")

todos[:] = sorted(set(todos))

# ---------- version stamps on css/ and js/ (see tools/stamp_version.py) ----------
sys.path.insert(0, str(ROOT / "tools"))
try:
    import stamp_version
    _old, _new, _files = stamp_version.stamped_index()
    if _old != _new:
        errors.append("index.html: version stamps for css/ or js/ are out of date; "
                      "run: python tools/stamp_version.py (otherwise visitors may keep seeing the old look)")
except FileNotFoundError as e:
    errors.append(f"index.html: a file it loads is missing ({e.filename})")


# ---------- report ----------
print("Anshin content check")
print("=" * 40)
for title, items in (("ERRORS (fix these)", errors), ("Warnings", warnings), ("TODO placeholders still in the site", todos)):
    print(f"\n{title}: {len(items)}")
    for item in items:
        print("  - " + item)
print()
if errors:
    print("Result: FAILED. Fix the errors above.")
    sys.exit(1)
print("Result: OK")
