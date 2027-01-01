# How to update the Anshin website

You never need to touch code. All wording is in plain text files in the `content/` folder, and all photos are in `images/`.

## The rules for every text file
- Change only the text **after the first colon** on a line, for example: `hero_title: Write the new heading here`
- Lines starting with `#` are notes. The website ignores them.
- In list files (services, FAQ, reviews and so on), each item is a block. Blocks are separated by a line containing only `---`.
- Save the file, upload it to GitHub, and refresh the site.
- After each upload, GitHub checks the files automatically. If something is wrong, the **Actions** tab shows a red ✗ and says which file and line to fix.

## Which file controls what

| File | What it changes |
|---|---|
| `content/site.txt` | Clinic details, **opening hours**, headings, buttons, WhatsApp message, colour theme, small labels, and **which sections show and in what order** |
| `content/hero-hexagons.txt` | The 6 hexagon pictures, their labels and which "What we treat" group each one jumps to |
| `content/conditions.txt` | The "What we treat" groups |
| `content/journey.txt` | "Your recovery, step by step" |
| `content/services.txt` | The services list (phones show 6, with a "Show all" button) |
| `content/devices.txt` | Equipment at the clinic |
| `content/fees.txt` | **Charges**: the rate list in English, Marathi and Hindi, shown with three language tabs |
| `content/reviews.txt` | Patient reviews (copied from Google, Practo or Justdial) |
| `content/faq.txt` | Questions and answers (also shown in Google search) |
| `content/gallery.txt` | Clinic photos |

## TODO markers (during development)
Start any value with `TODO:` to mark it as a placeholder, for example `stat1_number: TODO: 12+`.
- On the site it appears with a yellow **TODO** label.
- Photos that haven't been uploaded yet show a striped box saying "TODO: add photo – …".
- A yellow **TODO · 17** button in the corner counts them all. Each click jumps to the next one.
- TODO markers never reach Google's search data.
- **Before going live:** replace every TODO, then set `show_todo_markers: no` and `show_theme_picker: no` in `site.txt`.

## Change something in one place only
Some words in `{curly brackets}` are filled in automatically:

| Write this | And the site shows |
|---|---|
| `{hours}` | 8:00 AM – 1:00 PM and 5:00 PM – 8:00 PM (from `open_hours`) |
| `{hours_short}` | 8 AM–1 PM & 5 PM–8 PM |
| `{days}` | Monday to Saturday (from `open_days_label`) |
| `{closed_days}` | Sunday |
| `{address}` | the full address |
| `{phone}` | the phone number |

So to **change your timings**, edit only `open_hours` (24-hour times, such as `08:00-13:00, 17:00-20:00`). The top bar, the Timings list, the FAQ and Google's data all update together.

## Changing charges
Open `content/fees.txt` and change the number after `price:`, using digits only:
- `price: 600` shows **₹600**.
- `price: 400-600` shows a range, **₹400 – ₹600**. The top of a range is the most you may charge.
- Then change `updated:` in the first block to today's date.

To add a service, copy a `type: item` block, paste it under the right group, and fill in all three languages (`en:`, `mr:`, `hi:`) and the price. The content checker reports any missing language or badly written price.

- Always type prices with ordinary digits (600, 1000-1500). The मराठी and हिंदी tabs show them as Devanagari digits (₹६००) automatically. To turn this off, set `native_digits: no` in `fees.txt`.

## Updating reviews (once a month, about 10 minutes)
1. Open the clinic's Google listing: https://share.google/NWxPF6ae3q9asOJ0t, then **Reviews**, sorted by **Newest**.
2. In `content/site.txt`, update the two numbers Google shows:
   `reviews_rating: 5.0` and `reviews_count: 226`.
3. To add a new review, open `content/reviews.txt`, copy a block, paste it **at the top**, and fill it in:
   ```
   name: First name and last initial, e.g. Priya S.
   source: Google
   stars: 5
   text: One or two sentences from the review. Use … where you cut.
   ---
   ```
4. Keep about **6 reviews** (two neat rows). Delete the oldest block when you add a new one.
5. Save and upload to GitHub. The automatic check confirms nothing is broken.

Tips:
- Pick reviews that mention different problems (back, knee, neck, sports, after surgery). Visitors look for their own problem.
- Copy the patient's words as they wrote them; only shorten, never change them.
- Use only reviews that are public on Google, Practo or Justdial. Never add a patient's phone number or medical details that aren't in their public review.

## Hide, show or reorder sections
In `site.txt`, edit the `sections:` line. Remove a name to hide that section, or move names to reorder them. The white and pale backgrounds alternate automatically.

## Change colours
In `site.txt`, set `theme:` to `glassdoor` (blue and hexagons, from the glass door print), `indigo`, `clinical` or `saffron`.

## Hexagon links
Each block in `hero-hexagons.txt` has a `goes_to:` line with a group name from `conditions.txt`, for example `goes_to: Joints`. Tapping that hexagon jumps to that group.

## Images table: what photo goes where

| Slot | File to upload | Best size | Notes |
|---|---|---|---|
| Hexagons (6) | `images/hex/*.jpg` | 640 × 572 | From the glass door print. Any photo is cut into a hexagon automatically |
| Single first-screen photo | `images/hero.jpg` | 1200 × 1500 | Used only if `hero-hexagons.txt` is empty |
| Doctor portrait | `images/doctor.jpg` | 1000 × 1250 (portrait) | Professional photo in a clinic coat |
| Gallery 1 (large) | `images/gallery/reception.jpg` | 1200 × 1200 | Reception or entrance with the logo |
| Gallery 2 | `images/gallery/treatment-room.jpg` | 800 × 600 | |
| Gallery 3 | `images/gallery/exercise-area.jpg` | 800 × 600 | |
| Gallery 4 | `images/gallery/devices.jpg` | 800 × 600 | |
| Gallery 5 | `images/gallery/session.jpg` | 800 × 600 | Get the patient's consent, or hide their face |
| Equipment photos (optional) | `images/devices/<name>.jpg` | 800 × 600 | Add the path to `devices.txt` as `image:` |

Each equipment card shows a symbol chosen with `icon:` in `devices.txt` (tens, ultrasound, traction, laser, muscle, iastm, cupping, hotpack, cryo, exercise, wheel). If you add a photo with `image:`, the photo replaces the symbol on that card.
| Logo | `images/brand/logo.svg` and `logo-white.svg` | — | Made from the CDR logo. Don't rename |
| Marathi wordmark | `images/brand/logo-marathi.svg` | — | Made from the Marathi CDR logo |

## Privacy and safety
- The website stores **no patient data**. The appointment form only opens WhatsApp with the message filled in.
- Never put patient phone numbers, reports or names into any file, other than names already public on review sites.
- Text from the files is always shown as plain text. The security policy also blocks any code that isn't part of the site.

## Check your changes on your computer
- **Preview:** double-clicking `index.html` won't load the text files, because browsers block that. In this folder, run `python -m http.server` and open http://localhost:8000.
- **Check for mistakes:** run `python tools/check_content.py`. This is the same check GitHub runs.

## Phones
The site is built mobile-first and tested at 360, 390, 414 and 768 px widths.
- A bar with Call, WhatsApp and Directions stays at the bottom of the screen.
- `topbar_text_mobile` in `site.txt` is the short timings line shown at the top.

## Visitors always see the latest version

- **Text files (`content/`)**: the site re-checks them on every visit, so edits show straight away. Nothing to do.
- **Style and script files (`css/`, `js/`)**: after changing any of them, run `python tools/stamp_version.py`. It gives each file a new stamp in `index.html` (like `style.css?v=3fa9c21b`), so every visitor's browser fetches the new file instead of an old saved copy. If you forget, the check on GitHub fails and tells you to run it.
- **Photos**: when replacing a photo, give the new file a new name (for example `reception-2.jpg`) and update the text file. Browsers may keep a photo with the same name for a while.

## For developers: how the code is organised

| File | Job |
|---|---|
| `js/icons.js` | The line icons |
| `js/content.js` | Reads the text files, fills `{placeholders}`, handles TODO values and opening hours |
| `js/dom.js` | Safe helpers to build page elements, links and images |
| `js/sections.js` | One function per page section |
| `js/layout.js` | Top bar, header and menu, footer, phone bar, theme picker, TODO counter |
| `js/seo.js` | Data for Google (clinic, hours, FAQ) |
| `js/app.js` | Starts everything |
| `css/style.css` | All styles, in numbered parts listed at the top of the file |
| `tools/check_content.py` | The content checker (run by `.github/workflows/check-content.yml`) |
