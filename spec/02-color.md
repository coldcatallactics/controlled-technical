# CTD: Color Specification

**Status:** v0.4.1, settled
**Version:** 0.4.1
**Scope:** palette, semantic roles, controlled color contract, two-layer focus

The color system is a closed vocabulary: one neutral dark ramp, one chromatic
accent set with paired text and mark values, and one light-soft chrome
surface. Colors are never decorative. A surface is composed almost entirely
from paper, ink, muted, and line, with accents held in reserve for defined
signals.

---

## 1. Source and credit

The active palette is **CTD Harmonised One**, finalized as the **Meet**
warmth option: a custom CTD palette in the warm-neutral direction. It is a
standalone theme, not a recoloring of another scheme and not a Material
theme.

**gruvbox** by Pavel Pertsev (morhetz), licensed under the MIT/X11 license,
Copyright (c) 2017 Pavel Pertsev, remains the historical reference. No
gruvbox color value is active in this specification. The credit and the full
MIT notice are retained in [ATTRIBUTION.md](../ATTRIBUTION.md).

Two materials are used:

- **Dark substrate**: content surfaces, window interiors, terminal buffers,
  and window edges. A neutral dark ground with warm content ink.
- **Light-soft chrome**: overlays and chrome (desktop bar, menus, tooltips,
  popups, launcher). A warm cream paper with dark ink.
- **Content surfaces**: content with its own semantic role tokens (§5); they
  use the dark substrate ramp.

The two-material relationship, light overlays over dark substrates, is a
paper-like legend laid over dark content: "printed legend on a dark board."
This is the Overlay and Substrate principle defined in
[00-philosophy.md](00-philosophy.md).

---

## 2. Dark substrate ramp

The dark substrate ramp is the structural material for content surfaces. The
ground is neutral; the ink ramp is warm by design. The lower ink steps are a
warm taupe, not a gray; at small sizes tertiary can read warm-brown or olive,
which is the warm-neutral character, not a chromatic role. These are the
primitive tones from which the content roles are resolved.

| Token | Hex | Role |
| --- | --- | --- |
| `bg` | `#1b1b1b` | body behind the frame; recessed ground |
| `paper` | `#242424` | page / content-surface background |
| `raised-1` | `#2d2d2d` | raised surface; hover; selected-tab surface |
| `raised-2` | `#383838` | second raise step; nested or pressed surface |
| `line` | `#4d4d4d` | hairlines, dotted rules |
| `rule` | `#666666` | secondary rule; muted divider |
| `border` | `#8c8c8c` | control border; container edge |
| `ink-max` | `#f5ecd9` | maximum emphasis |
| `ink` | `#e4d8c4` | primary content text |
| `muted` | `#c9bda7` | secondary text, notes |
| `tertiary` | `#b4a591` | tertiary labels and metadata |
| `disabled` | `#8f8271` | disabled text and inert marks |

---

## 3. Chromatic accents: text and mark values

Each chromatic role has two values. The **text** value is for state words and
links on the dark substrate. The **mark** value is darker and is for rules,
chips, underlines, and figure marks. A role's text and mark are the same
meaning at two densities; they are not separate roles.

| Accent | Text (words) | Mark (rules, chips) | Meaning |
| --- | --- | --- | --- |
| red | `#e88379` | `#cf6257` | fail / urgent / error |
| green | `#a3b25c` | `#87964a` | action / positive / live |
| yellow | `#d6ad58` | `#b58e3f` | status / in-progress / WIP |
| blue | `#77a8c4` | `#5b8ba8` | links / navigation |
| purple | `#c08aa6` | `#a8708c` | additional quantity |
| aqua | `#72b59c` | `#559a82` | auxiliary constructions / projections / ghosts |
| orange | `#d98e58` | `#c1743c` | additional quantity |

- The text value is the readable expression: state words and links set in it
  meet the text-contrast requirement in §11.
- The mark value is the structural expression: it carries rules, chips,
  underlines, and figure marks at the non-text contrast requirement.
- There is no separate high-intensity set and no link-only exception. The
  text/mark pair carries both reading and structure; links use the blue text
  value (`#77a8c4`).

Tokens pair as `--ct-{color}` / `--ct-{color}-mark` for the primitive accent
set, and as `--ct-color-{semantic-role}` / `--ct-color-{semantic-role}-mark`
for semantic roles (for example `--ct-color-link` and
`--ct-color-link-mark`).

---

## 4. Light-soft chrome surface

For menus, tooltips, popups, the desktop bar, and the launcher. A warm,
paper-like surface with dark ink and a warm hairline rule.

| Token | Hex | Role |
| --- | --- | --- |
| `paper` | `#efe5d4` | chrome paper |
| `raised-1` | `#e5dac7` | raised / hover |
| `raised-2` | `#d9cbb5` | second raise step / pressed |
| `ink` | `#332e28` | ink on paper |
| `muted` | `#675f53` | secondary text |
| `tertiary` | `#6b6254` | tertiary labels |
| `border` | `#8b7f6f` | panel border; control edge |
| `hairline` | `#c5b8a2` | hairline rule; divider |

### Chrome role values

Chrome has its own role values, calibrated against chrome paper `#efe5d4`.
They are used for words, links, and rules on the light overlay only.

| Role | Value | Use on chrome |
| --- | --- | --- |
| link | `#2a6482` | links / navigation |
| action | `#5d6a20` | action / positive / live |
| status | `#7a5a0d` | status / in-progress / WIP |
| danger | `#9c3026` | fail / urgent / error |
| aqua | `#2c6b58` | auxiliary constructions |
| purple | `#7d4467` | additional quantity |
| orange | `#8f5320` | additional quantity |

Chrome role tokens are `--ct-color-chrome-{role}` (for example
`--ct-color-chrome-link` and `--ct-color-chrome-danger`).

Chrome role values are not interchangeable with dark-substrate accent text
values: `#2a6482` is the link in chrome, `#77a8c4` is the link on a content
surface. A chrome role value does not appear on the dark substrate, and a
dark-substrate text value does not appear as a word on chrome paper.

Focus inside any surface is not a role color: use local fill inversion plus a
2px rule in the surface's own ink (`#332e28` on light chrome, `#e4d8c4` on
dark substrates). The active window's board edge alone turns sand `#cbb98f`.

---

## 5. Semantic roles

Content-surface roles. The neutral roles build the ground; the chromatic
roles carry the controlled contract. Every role is resolved from the palette
in §2 and §3.

| Role | Value | Mark | Function / notes |
| --- | --- | --- | --- |
| `paper` | `#242424` | - | page / content surface background |
| `surround` | `#1b1b1b` | - | body behind the frame; recessed ground |
| `raised-1` | `#2d2d2d` | - | hover / selected surface |
| `raised-2` | `#383838` | - | nested or pressed surface |
| `ink-max` | `#f5ecd9` | - | maximum emphasis |
| `ink` | `#e4d8c4` | - | text, borders, active navigation |
| `muted` | `#c9bda7` | - | secondary text, notes |
| `tertiary` | `#b4a591` | - | tertiary labels and metadata |
| `disabled` | `#8f8271` | - | disabled text and inert marks |
| `line` | `#4d4d4d` | - | hairlines, dotted rules |
| `rule` | `#666666` | - | secondary rule; muted divider |
| `border` | `#8c8c8c` | - | control border; container edge |
| `red` | `#e88379` | `#cf6257` | fail / urgent / error |
| `green` | `#a3b25c` | `#87964a` | action / positive / live |
| `yellow` | `#d6ad58` | `#b58e3f` | status / in-progress / WIP |
| `blue` | `#77a8c4` | `#5b8ba8` | links / navigation |
| `purple` | `#c08aa6` | `#a8708c` | additional quantity |
| `aqua` | `#72b59c` | `#559a82` | auxiliary constructions / projections / ghosts |
| `orange` | `#d98e58` | `#c1743c` | additional quantity |

On the light-soft chrome the same roles resolve to the chrome role values in
§4: state words use the chrome value, and rules or chips use that value at the
chrome non-text requirement.

### Placeholder text

Placeholder text uses `tertiary` on the dark substrate and `chrome-tertiary`
on light chrome. It is guidance, not inert UI, so it is never set in
`disabled`. Placeholder text still meets the text-contrast requirement in
[09-accessibility.md](09-accessibility.md).

---

## 6. The Words model

CTD uses the **Words model** of role color: a state speaks in a readable
word, and the structure repeats it in a darker mark.

- State words use the role's text value. Links use the blue text value; code
  and inline technical values use the same readable roles.
- Rules, chips, underlines, and figure marks use the role's mark value.
- The word is primary and the mark is secondary. Where the color carries
  state, the word label is present; a mark is never the sole carrier.
- On the light-soft chrome, role words resolve to the chrome role values in
  §4. Dark-substrate text values are not used as words on chrome paper.
- Neither value is used as a large fill. Role color is applied as a word, a
  rule, a border, or a mark.
- Focus never uses a role value. It uses the two-layer treatment in §8.

Together the word and the mark make one role legible in two registers: the
word for reading, the mark for scanning.

---

## 7. Tonal direction within a material

Within a material, the ground is the most recessive tone; raised and hover
surfaces step one rung toward that material's ink.

| Material | Ground (recessive) | Ink | Raise steps (toward ink) |
| --- | --- | --- | --- |
| Dark substrate | `#1b1b1b` | `#e4d8c4` | `#242424` → `#2d2d2d` → `#383838` |
| Light overlay | `#efe5d4` | `#332e28` | `#e5dac7` → `#d9cbb5` |

- On the dark substrate, `paper` `#242424` is the first raise step above the
  `bg` ground `#1b1b1b`; content sits on paper, not on the ground.
- Raised and hover surfaces step one rung toward the ink, not jump.
- Selection and focus are fill inversion, a separate primitive; see
  [Two-layer focus and border states](#8-two-layer-focus-and-border-states).
- Urgent and attention use semantic accent values, not tonal steps.
- Gradients are not used; every step is flat and hard-edged.

### State fills

Hover uses `raised-1`. A pressed control uses `raised-2`. A selected row, tab,
or cell uses local fill inversion plus a 2px rule in the surface's own ink; it
is not a second tonal raise. Text on a hover or pressed fill still meets the
text-contrast requirement.

---

## 8. Two-layer focus and border states

Focus is expressed at two scales, never as a role hue. Sand `#cbb98f` marks
the ACTIVE WINDOW (board) only, a 2px border, paired with the active window
title in the desktop bar as a non-color cue. Inside any surface, focus and
selection use a local fill inversion plus a 2px rule in that surface's own
ink: `#332e28` on light overlays, `#e4d8c4` on dark substrates. There is no
blue focus hue and no second focus color; blue remains the link/navigation
role. Sand never appears inside a surface.

| Border state | Color |
| --- | --- |
| active window | `#cbb98f` (sand board edge) |
| inactive window | `#8b7f6f` (muted warm gray) |
| urgent, dark substrate | `#e88379` |
| urgent, light chrome | `#9c3026` |

Window borders are 2px. Default windows carry no titlebar and no close button.

---

## 9. Controlled color contract

Each role has one fixed meaning. The mapping below is invariant across
surfaces; only the value source changes (dark text, dark mark, or chrome
role).

| Role | Fixed meaning |
| --- | --- |
| green | action / positive / live |
| yellow | status / in-progress / WIP |
| blue | links / navigation |
| red | fail / urgent / error |
| aqua | auxiliary constructions, projections, ghosts |
| purple / orange | additional quantities |
| muted | parenthetical notes |

Contract rules:

- **Reserve.** Red, purple, aqua, and orange are held in reserve. Most
  surfaces use paper + ink + muted + line only.
- **Text and mark.** A state word takes the role's text value; its rule,
  chip, or figure mark takes the role's mark value. The pair is one role, not
  two.
- **Chrome substitution.** On light chrome, a role word takes the chrome role
  value (§4); dark-substrate text values stay on dark content.
- **Selection by inversion.** Selection is expressed as a fill inversion,
  never as a new hue.
- **Variables in figures.** The same contract governs figures and
  visualizations: colors are semantic role names resolved to variables, so
  role variables need no redraw.
- **Flat tonal steps.** Figures and surfaces use flat, hard-edged tonal steps
  rather than gradients.
- **Word plus color.** Every semantic color that conveys state is paired with
  a word label; color is never the sole carrier of meaning.

Token prefix is `--ct-`. Primitive tokens expose the dark neutral ramp
(`--ct-bg0`, `--ct-bg0-soft`, `--ct-bg1`, `--ct-bg2`, `--ct-bg3`, `--ct-bg4`,
`--ct-fg0` through `--ct-fg4`, `--ct-gray`), the accent text and mark pairs
(`--ct-red`/`--ct-red-mark`, …), and the light-soft chrome
(`--ct-chrome-bg`, `--ct-chrome-bg1`, `--ct-chrome-bg2`, `--ct-chrome-fg`,
`--ct-chrome-muted`, `--ct-chrome-tertiary`, `--ct-chrome-border`,
`--ct-chrome-hairline`). Semantic tokens expose the roles
(`--ct-color-paper`, `--ct-color-ink`, `--ct-color-muted`,
`--ct-color-muted-2`, `--ct-color-line`, `--ct-color-rule`,
`--ct-color-border`, `--ct-color-link`, `--ct-color-link-mark`,
`--ct-color-focus-board`, `--ct-color-focus-element`, …). Implementations
consume semantic roles rather than raw hex.

---

## 10. Color usage rules

To read as CTD, a surface uses color as described below.

### Core rules

- CTD applies the controlled color contract: green = action, yellow = status,
  blue = links/navigation, red = fail, aqua = auxiliary, purple/orange =
  additional quantity, muted = note.
- Red, purple, aqua, and orange are held in reserve; ordinary surfaces stay
  at paper + ink + muted + line.
- State words use readable role text; marks use the darker mark values.
- Chrome role words use the chrome values in §4; dark-substrate text values
  do not appear as words on chrome paper.
- Selection and in-surface focus use fill inversion plus a 2px rule in the
  surface's own ink, never a new hue.
- Figure and visualization colors resolve as semantic variables, so role
  variables need no redraw.
- Every semantic color is paired with a word label; color is never the sole
  carrier of meaning.
- The active window is marked with sand `#cbb98f` plus its title in the
  desktop bar; there is no second focus hue and blue is not used for focus.
- Surfaces are flat and explicit, with functional accents applied as borders
  or left rules rather than fills.

### Excluded uses

- Color is not used decoratively, and no ad-hoc hues are introduced outside
  the fixed set.
- Gradients are not used.
- The text value is not used as a structural mark, and the mark value is not
  used as a state word.
- Dark-substrate accent text is not used on light chrome, and chrome role
  values are not used on dark content.

### Typical practice

- A callout carries a readable role word plus a role mark: for example a
  green word with a `#87964a` left rule.
- Accents are applied as borders or left rules, not as fills.
- Links use blue text `#77a8c4` on content and chrome link `#2a6482` on
  chrome.
- Light-soft chrome is kept distinct from dark content surfaces.

### Discouraged practice

- The palette is not pushed to maximum intensity; the text/mark pair already
  resolves contrast, so there is no secondary set to reach for.
- A role color is not reused for a second meaning, even at a different
  value.

---

## 11. Accessibility

- Dark-substrate text values are selected to meet readable text contrast on
  paper `#242424`; body ink `#e4d8c4` measures about 11.0:1.
- Chrome ink `#332e28` on chrome paper `#efe5d4` measures about 10.8:1, and
  the chrome role values meet text contrast on the same paper.
- Mark values are for non-text structure and meet the 3:1 non-text
  requirement; they are not substituted for small text.
- Color is never the sole carrier of meaning: every role color is paired with
  a word label (for example "live", "WIP", "error").
- Visible focus indicators are required on all interactive elements: mark the
  active window with sand `#cbb98f` plus its title in the desktop bar, and mark
  in-surface focus with local fill inversion plus a 2px rule in the surface's
  own ink; there is no blue focus hue.
- Disabled text is exempt from text-contrast minimums but remains legible and
  is never the only cue that a control is unavailable.
- See `spec/09-accessibility.md` for the full accessibility contract.

---

## Do / Don't

**Do**

- keep surfaces dense and explicit
- use hairline and dotted structure
- use functional accents only
- use the text value for words and the mark value for structure
- use chrome role values on chrome and dark text values on dark content
- pair color with a word label
- keep figures in flat, hard-edged tonal steps

**Don't**

- use color decoratively or introduce ad-hoc hues
- represent selection with a new hue instead of an inversion
- rely on color alone to convey state
- add gradients
- use one role's text value as another role's mark

---

*Palette: CTD Harmonised One / Meet. Historical reference: gruvbox, MIT/X11,
Copyright (c) 2017 Pavel Pertsev, [ATTRIBUTION.md](../ATTRIBUTION.md).*
