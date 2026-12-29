# CineGlam Media, website prototype

A multi-page website prototype for CineGlam Media. Static HTML, CSS and JavaScript. No build step, no framework, no tracking.

## Deploy (GitHub Pages)

This repository is ready for GitHub Pages (both via GitHub Actions and direct branch deployment) and uses relative paths throughout so it works under a repository subpath (such as `/cineglam-web/`) as well as a custom domain.

### Option A — GitHub Actions (Recommended)

1. Push your changes to `main`.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The [`.github/workflows/pages.yml`](.github/workflows/pages.yml) workflow will assemble the static files and publish the site automatically on every push to `main` (or manually via **Actions → Deploy to GitHub Pages → Run workflow**).

### Option B — Deploy from a branch

1. Push your changes to `main`.
2. Open **Settings → Pages** and set **Source** to **Deploy from a branch** (`main` / `/ (root)`).
3. `.nojekyll` is already included at the root so GitHub Pages skips Jekyll processing and serves all files directly.

## Deploy (Netlify drop-in)

1. Go to https://app.netlify.com/drop
2. Drag this whole folder onto the page.
3. Netlify gives you a URL. That is the whole deploy.

`netlify.toml` is included with caching and security headers already set. To deploy from a Git repo instead, point Netlify at this folder as the publish directory and leave the build command empty.

**Note on the brief form:** The contact form uses Netlify Forms (`data-netlify="true"`, name `brief`) when deployed on Netlify. On GitHub Pages or other static hosting, submitting the form gracefully offers the same filled-in brief as a pre-filled `mailto:` email instead.

## Files

```
index.html                  home
work.html                   all 13 projects, with filters
services.html               the six services
studio.html                 the studio
about.html                  about
process.html                the seven-step process
contact.html                brief form
thanks.html                 what the visitor sees after sending
project/*.html              13 project pages, one per project
styles.css                  design system (cream / ink / gold) and layout
main.js                     motion, lazy images, accordion, filters, menu, form
netlify.toml                Netlify headers and caching
.nojekyll                   disable Jekyll processing on GitHub Pages
.github/workflows/pages.yml GitHub Actions workflow for GitHub Pages
assets/                     72 images, all CineGlam's own work, plus the favicon
fonts/                      Instrument Serif and Inter, self-hosted (SIL Open Font License)
```

## Lazy loading

Only the first screen is fetched on load: the hero photo is marked `fetchpriority="high"` and preloaded in the page head. Every image below it carries `class="cg-lazy"`, and `main.js` holds its URL in `data-cg-src` until an `IntersectionObserver` says the frame is within about 320px of the viewport. Until then the frame shows a tinted block in the same box, so nothing shifts as the photos arrive.

The deferral is done in script rather than with `loading="lazy"` alone because some hosting previews rewrite the attribute back to `eager`; the script keeps the behaviour wherever the site is served. `loading="lazy"` is still on the tags as the no-JS fallback. Accordion photos load when a panel is opened, and the marquee loads its whole strip when the band reaches the screen.

## What to edit

- **Contact details.** Search for `TO BE ADDED` in the pages. There are two dashed slots, phone and city, next to the Gmail address. Replace the slot text and the dashed style once the details exist.
- **Copy.** Each page is plain HTML, so text edits need no tooling. Project copy lives in the matching `project/*.html` file.
- **Images.** Each `assets/` file is a still from CineGlam's own portfolio, cropped to fit its box. Swap in higher-resolution originals of the same aspect ratio and nothing else needs to change.

## Notes

- No testimonials. The three client quotes on the current site could not be traced to a listed project, so they are left out by design.
- No stock photography. Every image is CineGlam's own work, taken from their own project pages.
- Motion respects `prefers-reduced-motion`, and the page falls back to a static layout when it is shown in a frame that cannot scroll.

Content, images and brand marks belong to CineGlam Media.
