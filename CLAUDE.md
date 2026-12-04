# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static personal/business website for Claes Svensson IT AB. There is no build step, no package manager, and no test suite — the site is plain HTML/CSS served as-is.

## Working with this repo

- Everything the web server serves is in `public/`; nothing outside it is served (`.git`, `cv.odg`, this file). Keep it that way: only files meant to be public go in `public/`.
- The site is one page in two languages: `public/index.html` (English, served at `/`) and `public/sv/index.html` (Swedish, at `/sv/`). They have the same structure, so a change to one usually belongs in the other too. Each links to the other through the language switch in the hero and `hreflang` links in `<head>`.
- Both pages share `public/assets/css/site.css` (hand-written, no framework; light and dark mode through CSS variables) and `public/assets/js/email.js`. Asset paths are absolute (`/assets/...`) so they work from `/sv/` too.
- The silhouette in the hero is an inline SVG path, traced from `public/assets/img/header.jpg` (which is still used as the `og:image`). `favicon.svg`, `favicon.ico` and `apple-touch-icon.png` are made from the same path.
- `public/assets/img` holds site images.
- `public/cv.pdf` is linked directly from the page (`/cv.pdf`) and served at the site root; `cv.odg` is its source.
- There is no bundler or preprocessor. To preview changes, serve the directory with any static file server (e.g. `python3 -m http.server -d public`); opening the file directly breaks the absolute asset paths.

## Hosting

Served by the elsetest.com VPS (Hetzner): a clone of this repo in `/home/claessvensson/site` (user `claessvensson`), with Caddy serving `public/`. To deploy, push, then run `ssh claessvensson@elsetest.com git -C site pull`. The domain's mail was hosted by FS Data (cPanel). GitHub Pages is not used.

## Notable implementation detail

The email address is not in the HTML, to deter scraping: `email.js` builds it from parts and sets it on every `[data-email]` link and in `#contact-line`, whose `data-before` and `data-after` attributes hold the surrounding text in each page's language. If editing contact info, change it in `email.js` rather than hardcoding it in the HTML.
