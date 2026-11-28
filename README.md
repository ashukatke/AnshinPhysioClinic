# Anshin Rehab & Physiotherapy Clinic — website

Website for Anshin Rehab & Physiotherapy Clinic, Balewadi, Pune.
Director: Dr. Mayuri A. Katke (PT). *Commitment Towards Better Joint Care.*

## How it works
- A static site (HTML, CSS, JavaScript): no server and no database, so no patient data is stored.
- **All wording is in plain text files** in `content/`. Photos are in `images/`.
- To change text, edit a `.txt` file and save. No code changes are needed.
- See **[HOW-TO-EDIT.md](HOW-TO-EDIT.md)** for every file, the image table and the colour themes.

## Publish with GitHub Pages
1. Open the repo **Settings → Pages**.
2. Under Source, choose **Deploy from a branch**, then branch `main` and folder `/ (root)`.
3. The site goes live at `https://ashukatke.github.io/AnshinPhysioClinic/`.

## Preview on your computer
Double-clicking `index.html` won't load the text files. Instead, run this in this folder:
```
python -m http.server
```
Then open http://localhost:8000.

## Check the text files
Run `python tools/check_content.py`. GitHub also runs this automatically after every change; see the **Actions** tab.

## Before going live
- Replace every `TODO:` placeholder. The checker lists them, and the site shows a yellow TODO counter.
- In `content/site.txt`, choose the `theme`, then set `show_theme_picker: no` and `show_todo_markers: no`.
- Add the real photos listed in HOW-TO-EDIT.md.
- If the site moves to its own domain, update `site_url` in `site.txt`, the four `https://` addresses in `index.html`, `robots.txt` and `sitemap.xml`.
