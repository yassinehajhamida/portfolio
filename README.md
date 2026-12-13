# Portfolio — Yassine Haj Hamida

Static site for GitHub Pages: https://yassinehajhamida.github.io/portfolio

No build step, no framework. Open `index.html` in a browser to preview it locally.

## The editor (easiest way to change the site)

1. Double-click **`start-admin.bat`**. It opens http://127.0.0.1:8765/admin/ in your browser. It needs Python, and nothing else to install.
2. Pick something on the left: profile, a home section, a folder or an item. Change the text, upload photos, videos or PDFs, and reorder, hide or delete things.
3. Use the **Français** and **العربية** tabs to translate. An empty box shows the English text on the site, and untranslated items are marked `EN` in the list.
4. The right-hand pane previews your changes before you save. **Save** (or Ctrl+S) writes the three files in `content/`, and the previous version goes to `admin/backups/`.
5. **Check** lists missing files, broken internal links and untranslated items.
6. **Publish…** shows the list of changed files, then runs `git add`, `commit` and `push`. GitHub Pages updates about a minute later.

Good to know:
- New folders and items start **hidden**. Click "Show on the site" when they're ready.
- Uploaded images are resized to 1600 px. Files are never overwritten: a second `photo.jpg` becomes `photo-2.jpg`.
- Saving rewrites the content files in a regular format. The header comment stays, but the comments between sections are lost.
- The server listens only on this computer (127.0.0.1) and only accepts requests from the editor page.
- `admin/` is also online on GitHub Pages, but there it is read-only: without the local server it cannot save anything.

## Where things are

| Path | What it holds |
|---|---|
| `content/content.js` | **All the content in English**: profile, home sections, folders, items, links, media lists |
| `content/fr.js`, `content/ar.js` | French and Arabic text. Each field replaces the English one; a missing field stays in English |
| `media/<topic>/` | Photos, videos and video posters |
| `media/certificates/` | Preview images of the certificates |
| `docs/certificates/` | The certificate PDFs that the "Proof" cards open |
| `cv/` | The CV linked from the site |
| `assets/css/style.css` | Design |
| `assets/js/app.js` | Draws the folders and pages from `content.js` |
| `admin/`, `start-admin.bat` | The local editor (see above). `admin/backups/` is not committed |

## Common edits by hand

The editor does all of these. By hand, they are done in `content/content.js` only.

- **Add a project**: copy an item block inside the `projects` folder, give it a new `id`, change the text, and put its images in `media/<id>/`.
- **Hide something**: add `hidden: true` to the item or the folder. It stays in the file but is not shown.
- **Reorder**: move the block up or down. The page follows the order in the file.
- **Add a photo or video**: add a line to the item's `media` list:
  `{ type: "image", src: "media/haniny/new.jpg", caption: "..." }`
  `{ type: "video", src: "media/haniny/clip.mp4", poster: "media/haniny/clip.jpg", caption: "..." }`
- **Home page cards**: each folder in `content.js` is one card in the fanned row. Its picture is the folder's `cover` if set, otherwise the first item's cover. A folder with `tier: 2` goes to the smaller "Outside engineering" row instead, and `tier: 3` makes it smaller still (in the editor: "Importance on the home page"). Each timeline step can have a `link` (for example `#/studies/bac`) that opens when the step is clicked.
- **Timeline (Journey)**: each step in `home.journey.steps` has `tag` (the year), `h`, `p`, `word` (curved under the photo) and `img` (round photo, shown black and white). Without `img`, `icon` is shown instead. Photos and icons are taken from the English file for every language.
- **Add a certificate**: put the PDF in `docs/certificates/` and a JPG preview in `media/certificates/`, then add it to the item's `proofs` list.
- **Add a folder**: copy a whole folder block (`id`, `title`, `note`, `tags`, `items`).

## Languages

- The switch EN / FR / ع in the menu changes the language and remembers it.
- A link can force a language: `?lang=fr` or `?lang=ar`, for example
  `https://yassinehajhamida.github.io/portfolio/?lang=fr#/projects/air-quality`.
- Arabic switches the whole page to right-to-left.
- When you add an item in `content.js`, add its translation under `items` in `fr.js` and `ar.js` with the same `id`.
  `captions`, `links` and `proofs` are lists in the same order as in `content.js`.

## Links that point inside the site

Each folder and item has its own address, so a CV or a LinkedIn post can link straight to it:

- `#/projects` opens the Projects folder
- `#/projects/air-quality` opens the Smart Air Quality Monitor page

## Media guidelines

- Images: JPG, longest side 1600 px at most, about 80% quality.
- Videos: MP4 (H.264), 720p, a few MB. GitHub refuses files over 100 MB.
- Before publishing a certificate, check that it shows no ID card number, address or other private data.

## Content rules

Everything on the site must match the master profile used for the CV: no invented results, team work marked as team work, and certificates described as what they are.
