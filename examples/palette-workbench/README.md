# CTD Palette Workbench — Harmonised One / Meet

A full-screen preview of the single final CTD palette. Meet is the chosen
warmth option: a neutral dark ground, warm body ink, and a cream chrome overlay.
Open `index.html` directly in a browser. No build step or server is required.

## Final values

| Role | Value |
| --- | --- |
| Text ink | `#e4d8c4` |
| Overlay | `#efe5d4` |
| Overlay raise 1 | `#e5dac7` |
| Overlay raise 2 | `#d9cbb5` |
| Ground | `#1b1b1b` |
| Paper | `#242424` |
| Raise 1 | `#2d2d2d` |
| Raise 2 | `#383838` |
| Line | `#4d4d4d` |
| Rule | `#666666` |
| Border | `#8c8c8c` |
| Chrome ink | `#332e28` |
| Chrome muted | `#675f53` |
| Chrome tertiary | `#6b6254` |
| Chrome border | `#8b7f6f` |
| Chrome hairline | `#c5b8a2` |

Body ink on paper measures **11.0:1**; the overlay measures **12.4:1** against
paper. APCA is roughly **Lc −81**. The body profile is **17px/400** using the
Words model and the High ramp; the specimen renders prose at **14.5px/400**.

## What the specimen shows

1. Ink ramp and body/type samples, with the measured body contrast.
2. Semantic role text and mark values, with the measured pair ratios.
3. Controls, board focus, element focus, selection, and inactive borders.
4. Callouts with role text plus left rule.
5. Data table with state words and state marks.
6. A flat bar figure using role marks.
7. A light overlay menu with the darker chrome role values.
8. A code block using readable role text.

The contrast labels are computed at runtime from the CSS custom properties using
WCAG 2.x relative luminance. `!` marks a value below its stated minimum: 4.5:1
for normal text, 3:1 for non-text marks and boundaries. Decorative hairlines are
not required to meet a minimum. The rail also reports APCA 0.1.9 Lc as a
diagnostic, not a normative criterion.

## Site mockup

[Catallactics mockup](site-mockup.html) renders the catallactics.xyz homepage
with the single Meet final: warm ink, cream overlay, and the same neutral ground.
The page keeps a static meta line (`TEXT #E4D8C4 · OVERLAY #EFE5D4 · BODY
11.0:1 · APCA −81 · 17PX/400`), a cream context-menu preview, and the language
switch. The theme tabs and hash variants have been removed, so it is one page
with no mockup JavaScript. `catallactics.css` and `mockup-assets/` are copied
from the live site for fidelity; the live site remains the source of truth.

## Reading modes

[Reading modes](reading-modes.html) documents the per-purpose type model with
Meet palette samples and a reference table:

| Purpose | Size | Weight |
| --- | --- | --- |
| Continuous prose | 17px | 400 |
| Dense UI | 16px | 400 |
| Labels | 10–12.5px | 400 |
| Titles | 14px | 700 |
| Code | 11–13px | 400 |
| Chrome | 10–12px | 400 |
| Status | 10–12px | 700 |
| Figure labels | 9–11px | 400 |

Color does not change between modes; the same Meet ink, role colors, and cream
overlay are reused at the size each purpose needs.

## Validation

[Validation](validation.html) is a static status page for the fully abled
average reader. WCAG 2.2 and APCA pass; grayscale, zoom 200%, text spacing,
reduced motion, focus-visible, standard sRGB display, and dim/bright room checks
are marked pass. Color-vision deficiency simulation and user testing are marked
deferred and are not claimed as passed.

## The palette

The palette is a custom warm-neutral direction rather than a direct gruvbox
copy: a neutral near-black substrate, a brown-black chrome role set, and a
parchment overlay. Accents are spaced by hue and lightness so roles remain
distinct without fully saturated colors. Values are defined in `app.js`.

The ground is **Neutral**. The body ink and overlay supply the warmth; the
content ground stays neutral.

## Attribution

The palette is **CTD Harmonised One**, a custom CTD derivative in the
warm-neutral direction. Gruvbox by Pavel Pertsev (morhetz), MIT/X11, remains the
historical reference and is credited in [ATTRIBUTION.md](../../ATTRIBUTION.md).
