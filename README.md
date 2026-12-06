# Chaitanya Muvvala — Freelance Portfolio (Wild)

The wild, heavily animated version of Chaitanya Muvvala's one-page
freelance portfolio. Same content as the clean portfolio, nothing else changed —
only the motion is crazier.

This is the freelance version, for freelance and creative clients.
Its Download CV button serves the freelance resume
(Chaitanya Muvvala Resume Freelance, 3 pages, with the expanded
Spontstore section). Do not use this repo for normal job or part-time
applications — the clean portfolio repo is for those.

A one-page freelance portfolio website for Chaitanya Muvvala, Software Engineer
(React, Vue, TypeScript, Node.js, and AI).

It leads with FactSet production web work (Comparison Grid and Search
Intelligence — in words only; the code belongs to FactSet), then shows
seven projects in this order:

1. Returns-Policy Assistant — LoRA fine-tuning, Qwen3-8B
2. Basketo — crypto baskets, with a screen recording
3. Spontstore — real business, co-founded, sole developer
4. Exploiting Podcast — podcast site, team page
5. FitBox — freelance UI work
6. Movie Carousel — movie app
7. Aarogya ID — freelance healthcare interoperability (ABDM / FHIR)

Then Experience, Skills, Achievements, Education, and Contact, with a
Download CV button.

Wild features, on top of the clean version: a particle canvas and
moving grid in the hero, letter-by-letter name entrance, floating
stickers and drifting colour blobs, a cursor glow, a rainbow
scroll-progress bar, a tilted skills ticker, magnetic buttons with
confetti bursts, 3D-tilting project cards with a light that follows
the mouse, cards flying in from the left, right and zoom, popping
chips and growing score bars, and a floating back-to-top button. All
motion switches off for visitors who prefer reduced motion.

It also keeps the clean version's features: light/dark theme switch
in the top bar (defaults to the visitor's system setting), animated
counters, a rotating role line, scroll-in animations, and a Basketo
video that autoplays (muted, loop) when it scrolls into view and
pauses when it scrolls away.

## Run locally

No build step. No dependencies to install.

```bash
# Option 1 — just open it
open index.html          # macOS
# or double-click index.html in your file manager

# Option 2 — serve it (recommended, so the video and fonts load exactly
# as they will when deployed)
npx serve .
# then open the http://localhost:3000 address it prints
```

## Project structure

```
.
├── index.html                  # Page content, in order. Edit text/links here.
├── assets/
│   ├── css/
│   │   └── style.css           # All styles, light + dark theme, wild animations
│   ├── js/
│   │   └── main.js             # Theme switch, counters, typer, reveal
│   │                           # animations, particle canvas, cursor glow,
│   │                           # magnetic buttons, 3D tilt, Basketo video
│   │                           # autoplay
│   ├── images/
│   │   ├── basketo-detail.png  # Basketo video poster frame
│   │   ├── exploit-thumb.jpg   # Exploiting Podcast team page
│   │   ├── spontstore-thumb.jpg
│   │   ├── fitbox-thumb.jpg
│   │   └── movie-thumb.jpg
│   ├── videos/
│   │   └── basketo-walkthrough.mp4   # 14.7s clip, from 7s onwards
│   └── chaitanya-muvvala-cv.pdf      # CV linked from Contact
├── vercel.json                 # Vercel static config + cache headers
└── .gitignore
```

## How to update a project

1. Open `index.html` and find the project card by its `<h3>` title.
2. Change the text, tags, or link in that card only. Keep the same
   class names (`proj`, `preview`, `plink`) so the styling stays.
3. To replace a thumbnail, drop the new image into `assets/images/`
   and update the `src` and `alt` on that card's `<img>`.
4. To replace the Basketo video, drop the new file into
   `assets/videos/` as `basketo-walkthrough.mp4` (H.264, yuv420p —
   the format all browsers play) and update the poster in
   `assets/images/basketo-detail.png` if needed.
5. To update the CV, replace `assets/chaitanya-muvvala-cv.pdf`
   with the new file under the same name.
6. To change the order, move the whole `<article class="proj …">…</article>`
   block for that project. Do not change the order in the nav only.
7. To tone down the motion, edit the animation rules in
   `assets/css/style.css` and the effect code in `assets/js/main.js`
   (particles, cursor glow, tilt, confetti). The content in
   `index.html` stays the same.
