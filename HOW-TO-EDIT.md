# How to update the Anshin website

You never need to touch code. All wording lives in plain text files inside the `content/` folder, and all photos live in `images/`.

## The rules for every text file
- Change only the text **after the first colon** on a line: `hero_title: Write the new heading here`
- Lines starting with `#` are notes. The website ignores them.
- In list files (services, FAQ, reviews…), each item is a block. Blocks are separated by a line with just `---`.
- Save, upload to GitHub, refresh the site. Done.

## Which file controls what

| File | What it changes |
|---|---|
| `content/hero-hexagons.txt` | The 6 hexagon pictures + labels on the first screen |
| `content/site.txt` | Clinic details, timings, headings, buttons, WhatsApp message, colour theme, **which sections show and in what order** |
| `content/services.txt` | Services list |
| `content/conditions.txt` | "What we treat" groups |
| `content/devices.txt` | Equipment at the clinic |
| `content/journey.txt` | "Your recovery, step by step" |
| `content/reviews.txt` | Patient reviews (copied from Google / Practo / Justdial) |
| `content/faq.txt` | Questions & answers (also shown in Google search) |
| `content/gallery.txt` | Clinic photos |

## Hide, show or reorder sections
In `site.txt`, edit the `sections:` line. Remove a name to hide that section; move names to reorder.

## Change colours
In `site.txt`, set `theme:` to `glassdoor` (blue + hexagons, from the glass door print), `indigo`, `clinical` or `saffron`. Set `show_theme_picker: no` before going live.

## Images table — what photo goes where

| Slot | File to upload | Best size | Notes |
|---|---|---|---|
| Hero hexagons (6) | `images/hex/*.jpg` | 640 × 572 | From the glass door print; listed in `hero-hexagons.txt`. Any photo is cut into a hexagon automatically |
| Hero single photo (fallback) | `images/hero.jpg` | 1200 × 1500 | Used only if `hero-hexagons.txt` is empty |
| Doctor portrait | `images/doctor.jpg` | 1000 × 1250 (portrait) | Professional photo in clinic coat |
| Gallery 1 (large) | `images/gallery/reception.jpg` | 1200 × 1200 | Reception / entrance with logo |
| Gallery 2 | `images/gallery/treatment-room.jpg` | 800 × 600 | |
| Gallery 3 | `images/gallery/exercise-area.jpg` | 800 × 600 | |
| Gallery 4 | `images/gallery/devices.jpg` | 800 × 600 | |
| Gallery 5 | `images/gallery/session.jpg` | 800 × 600 | Get the patient's consent, or hide their face |
| Device photos (optional) | `images/devices/<name>.jpg` | 800 × 600 | Add path in `devices.txt` → `image:` |
| Logo | `images/brand/logo.svg` (+ `logo-white.svg`) | — | Made from the CDR logo; don't rename |
| Marathi wordmark | `images/brand/logo-marathi.svg` | — | Made from the Marathi CDR logo |

Until a photo is uploaded, the site shows a labelled grey placeholder, so nothing ever looks broken.

## Privacy and safety
- The website stores **no patient data**. The appointment form only opens WhatsApp with the message filled in.
- Never put patient phone numbers, reports or names (other than names already public on review sites) into any file.
- Text from the files is always shown as plain text, so pasting odd characters can't break or hijack the site.

## Previewing on your own computer
Double-clicking `index.html` won't load the text files (browsers block it). Either view it on the live GitHub Pages link, or in this folder run `python -m http.server` and open http://localhost:8000.

## Phones
The site is built mobile-first and tested at 360, 390, 414 and 768 px widths. On phones a bar with Call, WhatsApp and Directions stays at the bottom of the screen, and `topbar_text_mobile` in `site.txt` is the short timings line shown at the top.
