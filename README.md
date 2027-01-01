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
2. Under Source, choose **Deploy from a branch**, then branch **`live`** and folder `/ (root)`.
3. Under **Custom domain**, enter `anshinphysio.in` and click **Save** (the `CNAME` file in this repo holds the same name).
4. At GoDaddy, open **Domain → DNS** for anshinphysio.in and set:

   | Type | Name | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | ashukatke.github.io |

   Delete any other **A** record for `@` and any other `www` record (GoDaddy's "Parked" or Website Builder ones). Leave **MX**, **TXT** and email-related records alone, so email keeps working.
5. Wait until GitHub shows "DNS check successful" (usually minutes to a few hours, up to 24), then tick **Enforce HTTPS**.
6. The site is live at **https://anshinphysio.in** (www.anshinphysio.in redirects there).

If the domain ever changes, update `site_url` in `content/site.txt`, the three addresses at the top of `index.html`, `sitemap.xml`, `robots.txt` and `CNAME`.

## Branches and releases
- **`main`**: the latest work. The colour-theme button and TODO markers stay on here for reviewing.
- **`live`**: what visitors see. GitHub Pages publishes this branch. It is `main` plus go-live settings (`show_theme_picker: no`, `show_todo_markers: no`).
- **Tags** mark each published version: `live-v1.0`, `live-v1.1`, …

**To publish new changes from `main`:**
```
git checkout live
git pull
git merge main
python tools/check_content.py
git tag -a live-v1.1 -m "What changed"
git push origin live --tags
git checkout main
```
The live site updates a few minutes after the push. To go back to an earlier version: `git checkout live`, `git reset --hard live-v1.0`, `git push --force origin live` (ask before doing this).

## View the website on your computer
Double-clicking `index.html` does **not** work: the site reads its text from `content/*.txt`, and browsers block that for a page opened straight from a folder. Run a small local web server instead.

**You need:** Python 3 (from [python.org](https://www.python.org/downloads/), tick "Add Python to PATH" when installing) and Git.

**1. Get the latest version**
```
cd ~/OneDrive/Desktop/Mayuri-Clinic-Docs/Website-Details/src/AnshinPhysioClinic
git checkout main
git pull
```
(Use the path to your own copy of the `AnshinPhysioClinic` folder.)

**2. Start the server from that folder**
```
python -m http.server 8000
```
On Windows, if `python` is not recognised, use `py -m http.server 8000`.

**3. Open the site**

Go to **http://localhost:8000** in any browser. Keep the terminal window open while you look; press **Ctrl+C** in it to stop the server.

**Seeing an old version?**
- Reload with **Ctrl+Shift+R** (Mac: **Cmd+Shift+R**), or open the address in a private window (**Ctrl+Shift+N**).
- Make sure the server was started from the `AnshinPhysioClinic` folder itself. Started anywhere else, you see a file list or an older copy.
- Check you have the latest code: `git log --oneline -1` should match the newest commit on GitHub.

**Port 8000 busy?** Use another number, e.g. `python -m http.server 8080`, and open http://localhost:8080.

**View it on your phone** (phone and computer on the same Wi-Fi)
1. Start the server with `python -m http.server 8000 --bind 0.0.0.0`.
2. Find the computer's address: on Windows run `ipconfig` and note the **IPv4 Address** (for example `192.168.1.5`); on Mac, System Settings → Wi-Fi → Details.
3. On the phone, open `http://192.168.1.5:8000` (with your own address).
4. If Windows asks about the firewall, allow Python on **private networks** only.

## Check the text files
Run `python tools/check_content.py`. GitHub also runs this automatically after every change; see the **Actions** tab.

## Before going live
- Replace every `TODO:` placeholder. The checker lists them, and the site shows a yellow TODO counter.
- In `content/site.txt`, choose the `theme`, then set `show_theme_picker: no` and `show_todo_markers: no`.
- Add the real photos listed in HOW-TO-EDIT.md.
- If the site moves to its own domain, update `site_url` in `site.txt`, the four `https://` addresses in `index.html`, `robots.txt` and `sitemap.xml`.
