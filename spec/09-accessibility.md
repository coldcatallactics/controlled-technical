# 09: Accessibility

**Status:** v0.4.1, settled
**Version:** 0.4.1
**Scope:** focus, semantic state, motion, color-plus-label, contrast, and
validation requirements
**Palette:** CTD Harmonised One; see [ATTRIBUTION.md](../ATTRIBUTION.md).

---

## Recognition

A surface reads as CTD when its accessibility behaviors match the
characteristics below. These apply in both the dark content surfaces and
the light-soft chrome surfaces, and in every component described in
`spec/08-components.md`.

---

## 1. Visible focus indicators

Every interactive element exposes a visible focus indicator when reached by
keyboard. The indicator is driven by the focus-visible state so it appears
for keyboard navigation without being forced on pointer interaction.

- Focus is two-layered. Sand `#cbb98f` marks the ACTIVE WINDOW (board) only
  (a 2px border), paired with the active window title in the desktop bar as
  a non-color cue.
- Inside any surface, focus and selection are a local fill inversion plus a
  2px rule in the surface's own ink: `#332e28` on light overlays, `#e4d8c4`
  on dark substrates. There is no blue focus hue and no second focus color;
  blue remains the link/navigation role.
- The indicator remains visible against both dark content surfaces and
  light-soft chrome surfaces.
- The active window edge uses the sand marker (`#cbb98f`) defined in
  `spec/08-components.md` and `spec/02-color.md`; sand never appears inside
  a surface.
- CTD does not remove or reduce the focus indicator for any interactive
  element, including buttons, links, menu rows, and table controls.

## 2. Semantic HTML and ARIA state

Where a native semantic element or attribute exists, CTD uses it in
preference to a visual-only imitation. Interactive state is exposed
programmatically as well as visually.

- Navigation and selection state is conveyed with the appropriate
  semantics: for example `current`, `pressed`, and `selected`.
- The active rail row, the active view, and any toggled button expose
  their state through the matching semantic attribute, not through
  the ink bar, fill inversion, or border color alone.
- Labels are associated with their controls; word labels from
  `spec/07-iconography.md` and `spec/08-components.md` satisfy this where a
  visible text label is present.
- CTD uses native elements first and reserves ARIA for state that native
  elements cannot express.

## 3. Reduced motion

The `prefers-reduced-motion` preference disables all animations and
transitions. This extends the global "motion off" setting described in
`spec/06-motion.md`.

- With reduced motion active, panel open/close, view switches, and
  window move/resize apply their end state immediately, with no
  animated interpolation.
- Hover, menu appearance, and tab changes are already instant and
  remain instant.
- Motion is limited to state changes and uses the single governing curve in
  `spec/06-motion.md`; it applies only when motion is permitted, and the
  reduced-motion preference disables it.
- Security-critical surface motion and blur stay off regardless of the
  preference.

## 4. Color is not the sole carrier of meaning

Color carries semantic information in CTD, but it is never the only
signal for that information. Every role color is paired with a word
label, or an equivalent non-color cue such as the specified active-row
accent bar and 700 weight.

- The controlled color contract pairs with explicit labels: action live,
  status wip, muted plan; status modules use ink and muted with word labels,
  and semantic color is reserved for actual state: danger/urgent and
  status/attention.
- View states idle, active, focused, urgent are distinguishable by
  paper/ink/rules and state text, not by color alone.
- Selection is expressed by fill inversion together with its semantic
  `selected`/`current` state, never by a new hue alone.
- Urgency shown by the urgent border (`#e88379` on dark, `#9c3026` on
  light) is accompanied by a word label or other non-color indication
  where the state is presented in content.
- Figures and visualizations provide a legend or word labels for
  role-colored series, per `spec/08-components.md`.

## 5. Contrast

The CTD Harmonised One pairs fixed by this specification meet readable
contrast in both of their defined surfaces.

- Dark content surfaces use paper `#242424` with ink `#e4d8c4` as the
  primary text pairing (11.0:1; 12.2:1 on surround `#1b1b1b`). Secondary and
  lower-emphasis foregrounds step down through muted `#c9bda7` (8.4:1),
  tertiary `#b4a591` (6.5:1), and disabled `#8f8271` (4.1:1, inactive UI).
  Hairlines use line `#4d4d4d` and rule `#666666`; control borders use
  `#8c8c8c` (4.6:1).
- Light-soft chrome uses `#efe5d4` with ink `#332e28` as the primary text
  pairing (10.8:1), muted `#675f53` for secondary text (5.0:1), tertiary
  `#6b6254` (4.8:1), and border `#8b7f6f` (3.1:1).
- Placeholder text is guidance, not disabled text: tertiary `#b4a591` on dark
  content (6.5:1) and chrome-tertiary `#6b6254` on light chrome (4.8:1) both
  meet the text-contrast requirement.
- The accent set is readable as text on paper: link `#77a8c4` (6.0:1),
  action `#a3b25c` (6.7:1), status `#d6ad58` (7.4:1), danger `#e88379`
  (5.9:1), aqua `#72b59c` (6.5:1), purple `#c08aa6` (5.5:1), and orange
  `#d98e58` (5.9:1). Accents are used as role text or marks, not as a
  general-purpose foreground.
- The in-surface focus rule uses the surface's own ink (`#332e28` on light
  overlays at 10.8:1, `#e4d8c4` on dark substrates at 11.0:1) so the
  indicator clears the contrast requirement on its background; the active
  window edge uses sand `#cbb98f` (8.9:1 on surround `#1b1b1b`).
- Inactive borders use `#8b7f6f` (4.0:1 on paper); urgent borders use
  `#e88379` on dark (5.9:1) and `#9c3026` on light (5.9:1).
- CTD verifies any new foreground/background pairing against an established
  contrast criterion before adopting it; it does not lower contrast to achieve
  a tonal effect.

## 6. Validation

Validation targets the fully abled average reader on a standard sRGB display.
It is a verification pass for this specification, not a claim about every
viewer, display, or environment.

### Automated

- WCAG 2.2 AA/AAA pair matrix across every foreground/background token pair.
- APCA 0.1.9 Lc for body, muted, chrome ink, and the lowest-magnitude role
  text.
- Token audit: every semantic token resolves to a defined primitive, with no
  undeclared color values.
- Grayscale check: state and hierarchy remain legible without hue.
- `focus-visible` check: every interactive element shows an indicator.
- Reduced-motion check: all animations and transitions are disabled under
  `prefers-reduced-motion`.
- 200% zoom and text-spacing check (WCAG 1.4.4 and 1.4.12).

### Manual

- Standard sRGB display at normal brightness.
- Dim-room and bright-room check.
- A 10-minute continuous-reading sample.
- 100% and 200% zoom.

### Deferred

- Color-vision-deficiency simulation.
- User testing.
- OLED and ambient-light measurement.

Word plus mark redundancy remains a design invariant; deferring these checks
does not permit color-only state.

### Acceptance

- All active text pairs at least 4.5:1; body prose at least 7:1.
- Non-text state marks and control boundaries at least 3:1.
- APCA body around -81 Lc at 17px/400.
- No color-only state.
- Focus visible on every interactive element.
- Reduced motion honored.

---

## CTD characteristics

A surface reads as CTD when it shows every characteristic below. Each item
is derived directly from the requirements in this chapter.

- [ ] CTD shows a visible focus indicator on every interactive element,
      driven by the `focus-visible` state.
- [ ] CTD shows two-layered focus: sand `#cbb98f` marks only the active
      window edge (plus its title in the desktop bar), and in-surface focus
      is a local inversion plus 2px rule in the surface's own ink (`#332e28`
      on light overlays, `#e4d8c4` on dark substrates); no blue or second
      focus hue.
- [ ] CTD keeps focus indicators visible on both dark content
      surfaces and light-soft chrome surfaces.
- [ ] CTD exposes interactive state (`current`, `pressed`, `selected`)
      through semantic HTML or ARIA, not by styling alone.
- [ ] CTD uses native semantic elements where available; ARIA is
      reserved for state native elements cannot express.
- [ ] CTD associates visible word labels with their controls; no
      control is icon-only where a word label is required.
- [ ] CTD disables all animations and transitions under
      `prefers-reduced-motion`, applying end states immediately.
- [ ] CTD keeps hover, menu appearance, and tab changes instant,
      and security-critical surface motion and blur off.
- [ ] CTD shows no role color as the sole carrier of meaning; each is
      paired with a word label or equivalent non-color cue.
- [ ] CTD distinguishes view states (idle, active, focused, urgent) by
      paper/ink/rules and text, not color alone.
- [ ] CTD uses fill inversion plus semantic state for selection,
      never a new hue alone.
- [ ] CTD includes a legend or word labels for role-colored series in
      figures and visualizations.
- [ ] CTD uses the dark paper pair (`#242424`/`#e4d8c4`) for text on content
      surfaces and the chrome pair (`#efe5d4`/`#332e28`) on light-soft chrome.
- [ ] CTD uses link blue `#77a8c4` for links and keeps role accents at
      4.5:1 or better on paper.
- [ ] CTD checks new foreground/background pairings against WCAG 2.2 and
      APCA before adoption.
- [ ] CTD passes the automated validation set: WCAG 2.2 AA/AAA pair matrix,
      APCA 0.1.9 Lc, token audit, grayscale, `focus-visible`, reduced motion,
      200% zoom, and text-spacing.
- [ ] CTD passes the manual validation set on a standard sRGB display:
      normal brightness, dim/bright room, 10-minute reading sample, and
      100%/200% zoom.
- [ ] CTD reports the deferred checks (color-vision-deficiency simulation,
      user testing, OLED/ambient measurement) as not covered; word plus mark
      redundancy remains an invariant.
