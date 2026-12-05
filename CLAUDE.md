# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static personal/business website for Claes Svensson IT AB. There is no build step, no package manager, and no test suite — the site is plain HTML/CSS served as-is.

## Working with this repo

- Everything the web server serves is in `public/`; nothing outside it is served (`.git`, `cv.odg`, this file). Keep it that way: only files meant to be public go in `public/`.
- The site is one page in two languages: `public/index.html` (English, served at `/`) and `public/sv/index.html` (Swedish, at `/sv/`). They have the same structure, so a change to one usually belongs in the other too. Each links to the other through the language switch in the hero and `hreflang` links in `<head>`.
- Both pages share `public/assets/css/site.css` (hand-written, no framework; light and dark mode through CSS variables) and `public/assets/js/email.js`. Asset paths are absolute (`/assets/...`) so they work from `/sv/` too. Both pages link them with a version tag (`site.css?v=2026-12-05`): the server sends no `Cache-Control`, so browsers may keep an old copy, and after changing either file, set the tag in both pages to the current date (add `.2`, `.3`, … for a second change the same day) so no browser mixes a stale file with a new page.
- The hero shows `public/assets/img/portrait.webp`: the black-and-white portrait from `art/wwwclaes-portrait-bw.png`, cut to a true circle with a transparent background and scaled to 880 px (twice its display size). Until December 2026 the hero showed the illustrated figure from `art/wwwclaes-figure.svg` instead, cropped so the shirt stood on the hero's bottom edge.
- `favicon.svg`, `favicon.ico` (48, 32 and 16 px) and `apple-touch-icon.png` (180 px, square corners) show `art/wwwclaes-portrait-silhouette.svg`, the outline of the black-and-white portrait, on the hero's blue gradient. The silhouette was cut out of the portrait (GrabCut), smoothed, and its shoulders extended past the portrait's circle along their slope. The icon links carry a version tag too, since browsers cache favicons hard: change it when the icons change. The earlier favicon used `art/wwwclaes-silhouette.svg`, traced from `art/header.jpg` (the old site's header image).
- The link previews (`og:image`) are `public/assets/img/og-en.jpg` and `og-sv.jpg`, 1200×630: the round portrait beside the name and title in each language. They are screenshots of `art/og/card-en.html` / `card-sv.html` (put `portrait.webp` next to them, then render with headless Chrome at a 1200×630 window). Remake them if the portrait or title changes.
- `public/assets/img` holds site images.
- `art/` (not served) holds the illustrated portrait, converted from the vector layers of the original Photoshop file: `wwwclaes-figure-original.svg` (the figure as drawn), `wwwclaes-figure.svg` (the same with the sleeve seams toned down to the shirt's shadow colour and the left shoulder smoothed; the website portrait until December 2026), and `wwwclaes-circle.svg` / `.png` (the round avatar on the yellow circle, also used in the CV). It also holds `wwwclaes-photo.jpg` (the original photo the illustration was traced from, 2021), `wwwclaes-photo-cutout.png` (that photo cut out along the illustration's outline and cropped like the former website portrait; an unused alternative) and `wwwclaes-silhouette.svg` (the outline traced from `header.jpg`, also in `art/`, the hero image of the first new design), with `wwwclaes-silhouette-photo.jpg`, the 2014 photo that silhouette comes from. `wwwclaes-portrait-bw.png` is a black-and-white round portrait at the sea, AI-generated (by the user's wife, from a 2026 holiday photo) and approved by the user as a likeness; its drawn circle is not perfectly round and is clipped at the top, so cut a slightly smaller true circle (centre 627,622, radius 604) before using it. `wwwclaes-linkedin.jpg` is that circle as a square for LinkedIn, with the corners filled in neutral grey. The PSD itself is not in the repo; its photo layer is an AI-enhanced (Remini) copy of `wwwclaes-photo.jpg`.
- `public/cv.pdf` is linked directly from the page (`/cv.pdf`) and served at the site root; `cv.odg` is its source.
- There is no bundler or preprocessor. To preview changes, serve the directory with any static file server (e.g. `python3 -m http.server -d public`); opening the file directly breaks the absolute asset paths.

## Hosting

Served by the elsetest.com VPS (Hetzner): a clone of this repo in `/home/claessvensson/site` (user `claessvensson`), with Caddy serving `public/`. To deploy, push, then run `ssh claessvensson@elsetest.com git -C site pull`. The domain's mail was hosted by FS Data (cPanel). GitHub Pages is not used.

## Notable implementation detail

The email address is not in the HTML, to deter scraping: `email.js` builds it from parts and sets it on every `[data-email]` link and in `#contact-line`, whose `data-before` and `data-after` attributes hold the surrounding text in each page's language. If editing contact info, change it in `email.js` rather than hardcoding it in the HTML.
