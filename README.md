# joemichalowski.com

Joe Michalowski's homepage: a single page in plain HTML, CSS and JavaScript. No framework, no build step.

**This repo is the one true copy of the site.** Pushing to `main` deploys it to Cloudflare. Make every change here, not in a local copy.

## What's where

| File | What it holds |
|---|---|
| `index.html` | All the copy and page structure. Each section starts with a comment like `<!-- ============ 5 · HOW IT WORKS ============ -->`. |
| `site.css` | Page layout and section styles. Later rules override earlier ones, so new tweaks go at the end. |
| `site.js` | Small extras: mobile menu, logo strip scroll, testimonial carousel, the pencil arrows, footer year. The page still works without it. |
| `tokens.css`, `bundle.css` | The design system's colours, type and `.jm-*` components, copied from `design-system/`. |
| `fonts/` | Fraunces, Instrument Sans, Reenie Beanie. |
| `assets/` | Emblem, intro video (`joe-intro.mp4`, captions in `joe-intro.vtt`, off until a visitor turns them on, thumbnail `joe-intro-poster.jpg`), Joe's cutout for the about card (`joe-cutout.webp`), client logos (`logos/`), testimonial headshots (`people/`). |
| `design-system/` | The full design system and brand book (`design-system/README.md`). Reference only: the live page doesn't load anything from here. |
| `_redirects` | Keeps `design-system/` and this README off the live site. |

## Sections in `index.html`, top to bottom

1. Nav
2. Hero: headline, lead line, Book a call, intro video
3. Logo strip: "Some brands I've written content for"
4. All killer, no filler
5. How it works (three steps and the "repeat monthly" loop)
6. A few things I've written (writing samples)
7. Working with me: bio card, "How we'll work", testimonials carousel
8. Pricing (Baseline and Momentum)
9. FAQ
10. Closing invitation, then the footer

## Common changes

- **Copy:** edit the text in `index.html` and leave the surrounding tags alone. Highlighted phrases sit inside `<span class="jm-mark">…</span>`.
- **Booking link:** `https://calendar.app.google/Rqb1tvWJ6m6D2eED8`, used in the nav, hero, pricing, closing and footer. Search for it to change them all.
- **Client logos:** each logo is a single-colour PNG mask in `assets/logos/`, tinted in CSS. Each `<li class="logo">` sets a height and `aspect-ratio`. Keep the two rows roughly equal (nine each) so a row never shows the same logo twice at once.
- **Testimonials:** each one is an `<li class="quote">` in section 7. Headshots are 160×160 WebP files in `assets/people/`. The carousel loops on its own: just add or remove items.
- **Writing samples:** each `<li class="piece">` in section 6 has a client tag, a format label, the title (which is the link) and a one-line note.
- **Pricing:** the two `<li class="plan">` cards in section 8.
- **Intro video:** a 720×720 H.264 MP4 under 25 MB (Cloudflare's per-file limit), plus a WebVTT captions file and a square poster image. The source was 1080×1080; it was scaled down with `ffmpeg -vf scale=720:720 -c:v libx264 -crf 23 -c:a aac -b:a 96k -movflags +faststart`.

## House rules

These come from the brand book in `design-system/README.md`:

- First person singular ("I"), sentence case everywhere, no exclamation marks, no emoji.
- One highlighted phrase per heading. The highlighter is a hand-drawn marker stroke (three variants in `site.css`), not a flat half-height bar. `design-system/` still describes the old version.
- Handwritten notes are rare: three on the page plus the closing sign-off.
- Patterns mark meaning: dots for the work (how it works, writing), the grin for the people (about, testimonials), Dusk for pricing.

## Checking a change

Open `index.html` through a local server (for example `python3 -m http.server`) rather than double-clicking it, so the fonts load. Check desktop, tablet and phone widths before pushing.
