# teawallmark.com

Personal website of Tea Wallmark. Plain HTML and CSS with a little JavaScript, and no build step: what's in this folder is exactly what's online. Any change pushed to the `main` branch goes live about a minute later.

## Where things are

| What | File |
|---|---|
| Home (About Me) | `index.html` |
| Art | `artist-statement.html`, `ceramics.html`, `printmaking.html`, `painting.html`, `sculpture.html`, `drawing.html`, `photography.html` |
| Sculpture project pages | `convexity-and-concavity.html`, `line-plane-and-mass.html`, `synergy-box.html`, `3-point-structure.html` |
| Academics | `college-coursework.html`, `honors-and-awards.html`, `senior-honors-thesis.html` |
| Colors, fonts, layout for every page | `css/style.css` |
| Menu button and dropdowns | `js/nav.js` |
| Full-screen photo viewer | `js/lightbox.js` |
| Photos | `images/` (one folder per art page) |
| Papers and thesis | `papers/` |
| Visual reference for the design | `styleguide.html` |

## Common edits

**Swap a photo.** Upload a new file with the same name into the same folder; it replaces the old one. Browsers may keep showing the old photo for up to 10 minutes; to make the change show immediately, add `?v=2` (then `?v=3`, …) to that photo's two links in the page, e.g. `images/ceramics/01.jpg?v=2`. Export photos at about 2000px on the long side, JPG at ~80% quality, so pages stay fast on phones.

**Change colors, fonts or layout** in `css/style.css`. Browsers keep the old stylesheet for up to 10 minutes; to make the change show immediately, bump the number in `css/style.css?v=5` at the top of every `.html` file (to `?v=6`, …).

**Edit text.** Open the page's `.html` file, find the sentence, change it. Text sits between tags like `<p>…</p>`; leave the tags alone.

**Add a caption to a photo** (shown in the full-screen viewer): add `data-caption="…"` to its link, e.g.
`<a href="images/ceramics/01.jpg" data-caption="Stoneware, celadon glaze, 2023">`

**Add a photo to a gallery.** Copy one line like the one below, paste it next to the others, and change the file name in both places:
`<a href="images/ceramics/06.jpg"><img src="images/ceramics/06.jpg" alt="" loading="lazy"></a>`

**Ceramics** is your text with a strip of photos under each paragraph (wood-fired, painted vase, sculptural, high school). To add a photo to a strip, paste a photo line inside that strip, like on the Photography page.

**Sculpture projects.** Each card on `sculpture.html` opens the project's own page: `convexity-and-concavity.html`, `line-plane-and-mass.html`, `synergy-box.html`, `3-point-structure.html`. Add photos to a project the same way as any gallery, on its page. The card shows the photo named in `sculpture.html`.

**The menu and footer** are repeated at the top and bottom of every page. If you change them, change every `.html` file.

## Ways to edit

- **github.com, in the browser:** open a file, click the pencil, edit, then "Commit changes". To add files, open a folder and use "Add file → Upload files" (up to 100 at a time).
- **GitHub Desktop** (free Mac app): edit the files in `~/Sites/teawallmark`, then "Commit" and "Push".
- **Claude Code:** open a session in this folder and describe the change.

## Preview before publishing

From this folder, run `python3 -m http.server 8417`, then open http://localhost:8417 in a browser.
