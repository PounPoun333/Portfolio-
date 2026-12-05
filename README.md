# Portfolio

Static portfolio site in vanilla HTML/CSS/JS, no build step. Ready for GitHub Pages.

## Run locally

```bash
cd portfolio
python3 -m http.server 8000
```

Then open http://localhost:8000

## Edit the content

Everything lives in `assets/js/data.js`: profile, internship, projects.

### Add a project

Copy a block in `projects` and change the fields:

```js
{
  slug: "my-poster",              // unique id, no spaces
  title: "Poster — festival",     // displayed title
  category: "affiche",            // all, site, affiche, rs, video, stage
  year: "2026",
  status: "done",                 // "done" or "in-progress" (badge « In progress »)
  role: "Graphic design",
  summary: "One-line hook.",
  description: "Several lines possible\nwith line breaks.",
  tags: ["Poster", "Illustration"],
  cover: { type: "svg", art: "shinai" },   // generated visual: halo, hanko, web, shinai, barcode
  // link: "https://...",                  // optional: "See the project online" button
},
```

### Add your profile photo

1. Put your photo (square preferred) in `assets/img/` (e.g. `assets/img/photo.jpg`)
2. In `data.js`, replace `photo: null` with:

```js
photo: { src: "assets/img/photo.jpg", alt: "Portrait of Kaori Panzani" },
```

Without a photo, a framed placeholder is shown instead.

### Add a real image as a project cover

1. Put the image in `assets/img/` (e.g. `assets/img/poster-festival.jpg`)
2. Use this cover:

```js
cover: { type: "image", src: "assets/img/poster-festival.jpg", alt: "Festival poster", width: 1200, height: 1600 },
```

## Change the art direction

- Colors: the variables at the top of `assets/css/style.css` (`:root`): dark background `--bg`, `--white`, `--gray`, metal `--silver`, chrome effect `--chrome`, light section `--light`
- Fonts: the Google Fonts link in `index.html` + the `--font-*` variables in `style.css` (display `Syne`, script accents `Pinyon Script`, body `Space Grotesk`, meta `Space Mono`, Japanese `DotGothic16` for the visuals)
- Name, hero text, About section and contact all come from `data.js`

## Deploy on GitHub Pages

1. Push this folder to the root of a GitHub repo (e.g. `Portfolio-`)
2. In the repo: Settings → Pages → Source « Deploy from a branch » → branch `main`, folder `/ (root)` → Save
3. The site goes live at `https://<your-account>.github.io/<repo>/`
