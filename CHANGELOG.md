# Changelog

This changelog records portfolio changes that are externally visible, structurally meaningful, or important to repository continuity.

## 2026-12-04 — Made Anew release

- Updated the Creative Practice entry for the completed short film and embedded the official Swinging Lamp Studios upload with a direct YouTube link.
- Added a direct portfolio link to the film entry and retained the on-set ceramics credit and production photographs in an expandable gallery.

## 2026-12-04 — Workshop image delivery

- Added smaller JPEG copies of the five workshop photographs, with a retry to the original files if those copies fail. The four gallery photos start loading when the workshop opens.
- Updated the Studio & Fabrication slideshow’s initial markup to use existing photograph paths.

## 2026-12-04 — Homepage headline image fallback

- Gave the headline artwork a fresh URL. If the WebP cannot load, the page tries the original PNG and then displays a text heading.

## 2026-12-04 — Compact ceramics gallery

- Brought the commissioned lidded vessel, raku teapot, Stone Container, and a coral-and-yellow mug into one compact gallery in Selected Work.
- Kept the Stone Container link, its six views, and the artist’s note. Each work opens in the page, with four views of the mug, including an overhead view of the interior glaze.
- The mug photographs are AI-retouched versions of the artist’s originals and are labeled accordingly.

## 2026-11-06 — Luminous Threads unframed presentation (PR #39)

- Removed only the website's additional black border and offset shadow around the `Luminous Threads` photograph.
- Preserved the original full-aspect image and its existing description as a shallow mixed-media relief.
- Gave the artwork more room in the About section, including a modestly wider, responsive mobile presentation, without affecting the frame styles of other works.

## 2026-11-06 — Stone Container additional photographic views (PR #38)

- Replaced the opening *Stone Container* gallery view with the artist's newly supplied angled exterior-and-interior photograph, lightly cropped and adjusted as documentary photography.
- Added an intimate spoon-in-use photograph as the closing sixth slide, maintaining all other works and the manual navigation experience.
- All adjustments are non-generative; the authentic vessel form, glaze, and markings remain unchanged.

## 2026-11-06 — Luminous Threads framing and medium correction (PR #37)

- Removed the fixed 4:5 crop from `Luminous Threads` in the About archive, so the original photograph renders at its natural proportions across desktop and mobile.
- Corrected the artwork description and image alternative text from a flat painting to a shallow mixed-media relief with applied string and textured medium.
- Left all other artwork frames, captions, and the overall site layout unchanged.

## 2026-11-06 — Stone Container artwork study (PR #36)

- Added the artist-confirmed *Stone Container: A White Surface Without Sunlight, Dark Blue, and a Little Yellowish Red* in the Ceramics & Material Studies area without replacing the commissioned vessel or teapot.
- Published five restrained documentary photograph edits through a manual, touch-friendly, keyboard-accessible gallery with a short expandable artist note and shareable artwork anchor.
- Preserved the existing aesthetic and slideshow implementations; the gallery uses isolated CSS/JS and does not auto-advance.
- Registered the artist-provided title, approximate date, surface description, image provenance, and unknown dimensions in artwork metadata.

## 2026-09-20 — Search indexing reconciliation

- Confirmed the production homepage and artist profile are explicitly indexable and self-canonical.
- Added a discoverable homepage-to-profile author link and aligned the homepage Person graph with the canonical profile page.
- Refreshed the homepage sitemap modification date.
- Expanded IndexNow notifications to the homepage, artist profile, public CV, and sitemap.
- Reconciled repository documentation with the site’s PUBLIC / DISCOVERABLE state.

## 2026-09-04 — Foundation before formal PR governance

These changes were made directly on `main` before the portfolio adopted the branch/PR operating protocol. They are preserved here so the early build remains legible rather than disappearing into undocumented history.

### Domain and deployment foundation

- Established the standalone repository `ethereoninitiative/spencer-tracy-brown`.
- Configured GitHub Pages for the production domain `spencertracybrown.com`.
- Added `CNAME`, `.nojekyll`, branded `404.html`, production metadata, and staging `noindex, nofollow` behavior.

### Initial portfolio structure

- Established the artist-first information architecture and visual system.
- Positioned Spencer Tracy Brown as Artist · Sculptor · Creative Fabricator · Educator.
- Added artist statement, about, practice/leadership, education, and contact sections.

### First visual canon deployment

- Added six polished portfolio assets under `assets/portfolio-canon-r1/`.
- Replaced placeholder artwork blocks with real portfolio imagery.
- Deployed the hanging assemblage as hero/social-preview artwork.
- Added sculpture, ceramics, mixed-media, object/fabrication, and figurative-study imagery.
- Preserved `noindex, nofollow` while the site remains in staging/application-ready development.
- `main` commit after first canon deployment: `2a42c1c5f3a3ade42793877115ef042360aec449`.

## Governance adoption

Beginning with the governance PR that introduces `docs/PORTFOLIO_PROTOCOL.md` and `.github/pull_request_template.md`, meaningful changes should flow through purpose-named branches and documented pull requests rather than direct commits to `main`.

Future entries should reference the merged PR number and summarize the externally visible or structurally meaningful consequence of the merge.
