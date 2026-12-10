# Porting to a new surface or theme

## Scope

This chapter is for a person or agent porting Controlled Technical Design
(CTD) to an application, toolkit, or theme engine. It turns the settled rules
into a procedure that can be executed against a new surface.

A port reads as CTD when it applies the same decisions by ROLE (
classification, material, focus, color, elevation, motion, contrast, shape,
and type) rather than copying values from any one existing implementation.
Hard-coding an application to a fixed tone does not read as CTD.

## Decision procedure

Apply these steps in order to the surface being designed. Each step is a
question about that surface, not about the application that hosts it.

1. **Is the surface an overlay, a substrate, or the substrate's edge?**
   - Classify by interaction: read from or chosen from → overlay; worked
     within → substrate; marks board ownership → edge (the active window
     edge).
   - Assign every layer deliberately. Overlays are system chrome only (bar,
     launcher, popups, menus, tooltips, panels); the content surface is
     content that chrome frames, using semantic role tokens directly on the
     dark substrate.

2. **Which material follows from that class?**
   - Overlays use light-soft chrome; substrates and edges use the neutral
     dark ramp.
   - A port uses the dark substrate and content surfaces with light-soft
     overlays; a host platform light mode is outside CTD.
   - CTD Harmonised One / Meet is the canonical theme. A port assigns its
     values by role rather than copying a host platform's palette.

3. **Assign tonal direction:** within each material the ground is most
   recessive; `paper` is the first raise step on the dark substrate, and
   raised/hover surfaces step one rung toward that material's ink;
   selection/focus uses fill inversion as a separate primitive.

4. **Where does focus live?**
   - Sand `#cbb98f` marks only the active window edge, paired with a
     non-color title cue.
   - Everything inside a surface uses fill inversion plus a 2px rule in
     that surface's own ink (`#332e28` light, `#e4d8c4` dark).
   - There is no blue focus, no second hue, and no role-color focus.

5. **Which semantic role, if any, carries color?**
   - Map color by role only: green action, yellow status/attention, blue
     links, red urgent/fail, aqua auxiliary, muted notes.
   - Words model: state words use readable role text; rules, chips,
     underlines, and figure marks use the darker mark value; light chrome
     uses the chrome role values.
   - Color does not decorate and does not carry focus alone.

6. **Does the surface need elevation?**
   - Overlays do not cast shadows.
   - Only a content sheet uses the hard offset `4px 4px 0` shadow; soft
     shadows are not used anywhere.

7. **Does anything animate?**
   - Use one curve, `cubic-bezier(0.2, 0, 0, 1)`, at 80-120ms.
   - Only open, close, view-switch, and move/resize animate.
   - Focus, hover, menus, tooltips, and tabs are instant.
   - Global motion-off and reduced-motion are honored.
   - An application's own functional animation (e.g. an explanatory
     visualization) can be explicitly out of scope.

8. **Is the contrast budget respected?**
   - Show no more than one active-board marker and one active-element
     marker at a time.
   - Fields recede.

9. **Do shape and type follow the fixed grammar?**
   - Corner radius is 0; use hairline/dotted structure.
   - Use uppercase mono structural labels with tracking and tabular values.
   - Controls are word-labelled; keep the layout dense.

## Token wiring map

| CTD concept | canonical token(s) | what to set in a new platform |
| --- | --- | --- |
| Overlay ground / ink / border | `--ct-chrome-bg`, `--ct-chrome-fg`, `--ct-chrome-border` | paper `#efe5d4`, ink `#332e28`, border `#8b7f6f` |
| Overlay raise steps / hairline | `--ct-chrome-bg1`, `--ct-chrome-bg2`, `--ct-chrome-hairline` | `#e5dac7` → `#d9cbb5`; hairline `#c5b8a2` |
| Overlay secondary / tertiary | `--ct-chrome-muted`, `--ct-chrome-tertiary` | `#675f53`, `#6b6254` |
| Substrate ground / paper | `--ct-bg0`, `--ct-bg0-soft` | ground `#1b1b1b`, paper `#242424` |
| Substrate raise steps | `--ct-bg1`, `--ct-bg2` | `#2d2d2d` → `#383838` |
| Substrate ink / max / muted / tertiary / disabled | `--ct-fg1`, `--ct-fg0`, `--ct-fg2`, `--ct-fg3`, `--ct-gray` | `#e4d8c4`, `#f5ecd9`, `#c9bda7`, `#b3a68e`, `#8f8271` |
| Structural line / rule / control border | `--ct-color-line`, `--ct-color-rule`, `--ct-color-border` | `#4d4d4d`, `#666666`, `#8c8c8c` |
| Role text / role mark | `--ct-color-link` / `--ct-color-link-mark`, `--ct-color-danger` / `--ct-color-danger-mark`, … | readable text value / darker mark value from the accent table below |
| Chrome role words | `--ct-color-chrome-{role}` | link `#2a6482`, action `#5d6a20`, status `#7a5a0d`, danger `#9c3026`, aqua `#2c6b58`, purple `#7d4467`, orange `#8f5320` |
| Board focus | `--ct-color-focus-board`, `--ct-focus-sand` | sand `#cbb98f` on the active window edge only |
| In-surface focus ink | `--ct-color-focus-element` | light `#332e28`, dark `#e4d8c4`; fill inversion + 2px rule |
| Inactive / urgent border | `--ct-focus-unfocused`, `--ct-focus-urgent-dark`, `--ct-focus-urgent-light` | `#8b7f6f`; `#e88379` dark / `#9c3026` light |
| Radius | `--ct-radius` | `0` everywhere (the only exception a circular graphic) |
| Single shadow (content sheet) | `--ct-shadow-panel` | `4px 4px 0 rgba(0,0,0,0.35)` on the sheet only |
| Single easing + duration | `--ct-ease`, `--ct-duration-fast`, `--ct-duration-medium` | `cubic-bezier(0.2, 0, 0, 1)`; 80-120ms |

### Accent wiring

| Role | Text token / value | Mark token / value | Chrome token / value |
| --- | --- | --- | --- |
| red (fail / urgent) | `--ct-red` / `#e88379` | `--ct-red-mark` / `#cf6257` | `--ct-color-chrome-danger` / `#9c3026` |
| green (action / live) | `--ct-green` / `#a3b25c` | `--ct-green-mark` / `#87964a` | `--ct-color-chrome-action` / `#5d6a20` |
| yellow (status / WIP) | `--ct-yellow` / `#d6ad58` | `--ct-yellow-mark` / `#b58e3f` | `--ct-color-chrome-status` / `#7a5a0d` |
| blue (links) | `--ct-blue` / `#77a8c4` | `--ct-blue-mark` / `#5b8ba8` | `--ct-color-chrome-link` / `#2a6482` |
| purple (quantity) | `--ct-purple` / `#c08aa6` | `--ct-purple-mark` / `#a8708c` | `--ct-color-chrome-purple` / `#7d4467` |
| aqua (auxiliary) | `--ct-aqua` / `#72b59c` | `--ct-aqua-mark` / `#559a82` | `--ct-color-chrome-aqua` / `#2c6b58` |
| orange (quantity) | `--ct-orange` / `#d98e58` | `--ct-orange-mark` / `#c1743c` | `--ct-color-chrome-orange` / `#8f5320` |

Platform constraints:

- CTD is single-mode → set dark-substrate and light-soft overlay values
  directly; no theme attribute or switch is needed.
- CTD is standalone: Material and GTK are host systems, not palette sources.
  No Material adapter is provided, and CTD is not a Material or GTK theme
  derivative.
- If icon glyphs from the structural font are unavailable → use plain
  uppercase word labels; keep the tabular value.
- No CSS `box-shadow` → use the material step plus a 1px hairline; do not
  substitute a soft shadow.

## CTD characteristics

A port reads as CTD when it shows each characteristic below.

- [ ] Classification/material: is every chrome surface classified
      as overlay, substrate, or edge, with light-soft chrome for overlays
      and the neutral dark ramp for substrates/edges? Is the content surface
      using semantic role tokens directly on the dark substrate?
- [ ] Focus, board layer: does sand `#cbb98f` appear on exactly
      one active window edge only, paired with a non-color title cue?
- [ ] Focus, in-surface layer: is every in-surface focus a fill
      inversion plus 2px rule in that surface's own ink (`#332e28` light /
      `#e4d8c4` dark), with no blue or second hue?
- [ ] Raised/hover surfaces step one rung toward the material's
      ink; selection/focus is fill inversion, not a tone.
- [ ] Color roles: does every color map to a semantic role
      (green action, yellow status, blue links, red urgent, aqua auxiliary,
      muted notes) with a word label, and no module or decorative colors?
- [ ] Words model: do state words use readable role text, does structure
      use the darker mark values, and do light-chrome words use the chrome
      role values rather than the dark-substrate text values?
- [ ] Shadows: do no overlays, menus, tooltips, or controls cast
      a shadow, and does only the content sheet use one flat `4px 4px 0`
      hard shadow?
- [ ] Motion curve/duration: is the only easing
      `cubic-bezier(0.2, 0, 0, 1)` with every animated transition in
      80-120ms?
- [ ] Instant states/reduced-motion: are focus, hover, menus,
      tooltips, and tabs instant (0ms), and do global motion-off and
      reduced-motion snap all motion to the end state?
- [ ] Contrast budget: at any instant, is there no more than one
      active-board marker and one active-element marker, with fields
      receding?
- [ ] Radius/structure: is radius 0 (the only exception a
      circular graphic), with 1px solid borders, 1px dotted rules, and no
      gradients, blur, or translucency?
- [ ] Shape/type: are structural labels uppercase mono with
      tracking, values tabular, and every control word-labelled in a dense
      layout?

## Theme and file naming

A port keeps a recognizable CTD identity in its name.

## Attribution when porting

A port keeps the CTD Harmonised One credit (a custom CTD palette in the
warm-neutral direction), the gruvbox historical-reference credit and its
MIT/X11 notice, and the U.S. Graphics Company (USGC) inspiration credit.
These notices live in [ATTRIBUTION.md](../ATTRIBUTION.md); a port does not
drop, reword, or relocate them.

CTD is standalone. Material and GTK remain host systems that can carry a CTD
port; a port provides no Material adapter and does not present CTD as a
Material or GTK derivative.
