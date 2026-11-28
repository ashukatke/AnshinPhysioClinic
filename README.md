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

## Before going live
- In `content/site.txt`, set `show_theme_picker: no` and choose the `theme`.
- Replace the placeholder figures and sample reviews. They are marked in the text files.
- Add real photos, listed in HOW-TO-EDIT.md.
- Confirm the degree, which is printed as COMT on the glass door.
