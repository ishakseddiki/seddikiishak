# Ishak Seddiki — Chemistry edition of the portfolio

A redesigned copy of the portfolio in `../port`. The original folder is not changed.

## What is new
- **Opening film (WebGL):** two scroll-driven scenes. 01 Noise: methane molecules drift in a gas.
  02 Core: a 79-atom fcc nickel catalyst splits methane; hydrogen leaves as H₂ and carbon stays.
  Rendered as ball-and-stick with shaded cylinder bonds and true sphere depth, with a scientific
  caption for each scene (bond length, reaction, ΔH°). The cursor moves the light.
- **Glass folders in Work:** each of the 14 projects is a frosted-glass folder (ported to plain
  JS/CSS from the "Glass Folder Cards" React component, `folders.css`). The back panel holds the
  project picture; opening the folder fans out three files: the demo or visual, the key results
  and the case study. The ··· key opens a menu (case study, demo, copy link).
- **Rewritten sections:** a new Experience introduction ("From the plant floor to the model")
  and four capability groups in one row.
- **Professional palette:** navy ink, teal accent and warm off-white paper; the portrait is in colour.
- **Content from the 2026 CV:** summary, competencies, experience, education, certifications
  and languages; the CV PDF is the new version.
- **14 case studies, 12 with demo videos.** New: methane decomposition for H₂ with
  multi-objective Bayesian optimization, and hydrocracking with AI optimization. Corrosion,
  VCM and methane–CO₂ now include their Bayesian-optimization work.
- **Editorial layout:** numbered sections (§), projects as plates (Pl. 01–14) with figure captions,
  an index of plates with domain filters, and a full-screen index menu.
- **Shareable links:** `#p1`…`#p14` jump to a plate; `#case-<id>` opens a full case study.
- Demo videos were re-encoded for the web (H.264, about 5–8 MB each); the originals stay in Downloads.

## Files
- `index.html`: page structure and texts
- `styles.css`: all styling
- `film.js`: the WebGL chemistry film (no libraries)
- `data.js`: the 12 case studies (same content as the original site)
- `app.js`: glass folders, filters, menu, case-study window
- `folders.css`: glass-folder styles
- `assets/`: images, videos, CV (copied from the original)

## View it
Double-click `index.html`, or run a local server in this folder:

```bash
python -m http.server 8000
```

then open http://localhost:8000. Fonts load from Google Fonts; without internet the page
falls back to system fonts.
