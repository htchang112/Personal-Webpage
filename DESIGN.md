# Website Design Guide

## Overall Direction

This site is an immersive personal archive built around the idea of an inner mountain system. The tone should feel quiet, nocturnal, alpine, and reflective. Visual decisions should support slow exploration rather than fast scanning.

The homepage uses an orbital model: the self sits at the center, while content areas move like celestial or geographic nodes. Reading pages shift into a calmer editorial layout while preserving the same atmosphere.

## Color Palette

Use the existing CSS variables as the source of truth:

- `--bg-1` and `--bg-2`: deep night blues for the page background.
- `--bg-deep`: purple-black depth for atmospheric variation.
- `--fg`: mist-white primary text.
- `--fg-2`: muted cloud-gray secondary text.
- `--moss`: trail, ground, and nature accents.
- `--teal`: orbit, sutra, library, and interface accents.
- `--ember`: center core, work accents, and moments of warmth.
- `--line`: low-contrast structural lines.

Avoid bright white, flat black, saturated primaries, or large blocks of a single accent color. Accents should appear as small signals, glows, borders, dots, and metadata.

## Typography

The site uses three type voices:

- `Noto Serif TC` for Traditional Chinese body text and section names.
- `Newsreader` for soft Latin labels and italic atmospheric text.
- `IBM Plex Mono` for metadata, coordinates, timestamps, tags, and controls.

Headings should be elegant and lightly spaced, not bold. Metadata should use small uppercase mono text with generous letter spacing. Body copy should keep generous line height, especially on reading pages.

## Layout & Composition

The homepage is spatial and centered. Keep the orbit as the primary composition, with fixed chrome in the corners and quiet instructional text near the bottom.

Panels slide in from the right and should feel like field notebooks: dense enough to browse, but still airy. Reading pages use a centered column with a large title header, metadata grid, and long-form text.

Prefer thin borders, dashed dividers, translucent overlays, and blurred scrims over heavy cards. Do not add marketing-style sections or decorative cards that compete with the orbit.

## Interaction Style

Motion should be slow, smooth, and subtle. Hovering or focusing a node pauses the orbit and highlights related labels, rings, and connector lines. Clicking opens a section drawer; articles open into the standalone reading view.

Use fade, slide, and glow transitions. Avoid sharp bounces, loud easing, or fast motion. Interactive controls should remain keyboard accessible, with visible focus states.

## Content Format

The content style is bilingual and poetic but structured. Section labels combine Chinese and English, for example `山徑 · Trail` or `閱讀 · READ`. Article data in `data/articles.js` should include:

- `title`, `subtitle`, `date`, and `section`
- compact `meta` entries with short tags
- body blocks such as `p`, `fig`, `verse`, and `pullquote`

Keep article text reflective and specific. Use concrete details like weather, altitude, location, books, verses, routes, and timestamps.

## Visual Motifs

Recurring motifs include orbit rings, mountain silhouettes, mist, stars, contour-like lines, small glowing dots, sigils, coordinates, altitude, and field-note metadata.

New visual elements should feel like part of this system: quiet, symbolic, natural, and slightly technical. Avoid stock-photo styling, glossy UI, cartoon decoration, or unrelated icon sets.
