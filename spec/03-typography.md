# CTD: Typography Specification

**Status:** v0.4.2, settled
**Version:** 0.4.2
**Scope:** type roles, stacks, type scale, treatments, measures, reading
modes, delivery
**Palette:** CTD Harmonised One; see [ATTRIBUTION.md](../ATTRIBUTION.md).

Type is a controlled vocabulary of two fixed roles plus one optional third. A
monospace role carries all structure; a sans role carries prose; an optional
serif role carries academic-style papers and essays. Roles are never mixed
within a single function, and weights in the prose role are restricted to two.

---

## 1. Type roles

| Role | Family | Status | Carries |
| --- | --- | --- | --- |
| 1: Structural | monospace | fixed, required | labels, navigation, headers, metadata, tables, captions, buttons, status values, machine/browser chrome |
| 2: Prose | sans | fixed, required | body prose, headings |
| 3: Content | serif | optional | academic-style papers and essays |

---

## 2. Role 1: Structural (monospace)

**Family:** Ioskeley Mono.

**Stack (verbatim):**

```
"Ioskeley Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace
```

**Used for:** all structural labels, navigation, headers, metadata, tables,
captions, buttons, status values, and browser/machine chrome.

**Treatment:** UPPERCASE, with letter-spacing in the range `0.04em`-`0.08em`
(`0.06em` typical).

### Type scale: structural

| Use | Size | Weight | Notes |
| --- | --- | --- | --- |
| anchor / default | 14px | 400 | base for structural text |
| labels, shortcuts, tooltips | 11px | 400 | compact mono labels |
| dense chrome | 10-12.5px | 400 | high-density surfaces |
| titles / emphasis | 14px | 700 | bold anchor size |

Regular weight (400) everywhere except titles/emphasis. Numeric readouts use
fixed-width / tabular figures so values do not jitter. Long values use
single-ellipsis truncation (one `…`, not a repeated run). Compact
three-character labels are used for dense status readouts; the specific set is
application-defined.

### Treatment details

| Property | Value |
| --- | --- |
| case | UPPERCASE |
| letter-spacing | `0.04em`-`0.08em` (typical `0.06em`) |
| numerals | fixed-width / tabular for numeric readouts |
| overflow | single-ellipsis truncation |
| compact labels | 3 characters maximum for dense status labels |

---

## 3. Role 2: Prose (sans)

**Family:** IBM Plex Sans.

**Stack (verbatim):**

```
"IBM Plex Sans", system-ui, -apple-system, sans-serif
```

| Property | Value |
| --- | --- |
| weights | 400 and 700 only |
| base size | 16px |
| body line-height | 1.55 |
| heading line-height | 1.2 |
| rendering | antialiased |
| delivery | self-hosted, `font-display: swap` |

No intermediate or bold-black weights are permitted in the prose role.

### Measures

| Context | Measure |
| --- | --- |
| intro | 66ch |
| prose panels | 68ch |
| body prose | 72ch |
| notes | 76ch |

---

## 4. Role 3: Content (optional serif)

**Family:** Literata.

**Stack (verbatim):**

```
"Literata", serif
```

Reserved for **academic-style papers and essays**: typeset reading surfaces
where the content is a scholarly paper or long-form essay.

Use it for continuous reading of an academic paper or essay. Do not use it for
interface chrome, labels, buttons, navigation, ordinary prose panels, technical
reports, white papers, business documents, product documentation, or general
long-form articles; those remain in the sans and structural roles.

Length alone does not promote prose to content. The surface must be an
academic-style paper or essay. The role is optional and should read as a
rendered document, not as a second UI font.

---

## 5. Fallback families

In constrained chrome, use:

- **Liberation Sans** (fallback for the sans role)
- **Liberation Mono** (fallback for the monospace role)

These are fallbacks for constrained rendering contexts, not additions to the
fixed role set.

---

## 6. Type usage rules

To read as CTD, a surface uses type as described below.

### Core rules

- CTD uses the monospace role for all structural text: labels, navigation,
  headers, metadata, tables, captions, buttons, status values, and chrome.
- The prose role carries body text and headings.
- Structural labels are UPPERCASE with `0.04em`-`0.08em` letter-spacing.
- Prose weights are restricted to 400 and 700.
- Numeric readouts use fixed-width / tabular figures so values do not jitter.
- Overflowing values use single-ellipsis truncation.
- The serif role is optional and limited to academic-style papers and essays.
  Interface prose, technical reports, white papers, business documents,
  product documentation, and general long-form articles stay in the sans and
  structural roles.

### Typical practice

- The 14px anchor is the structural default; 11px is used for labels,
  shortcuts, and tooltips.
- Dense chrome stays within the 10-12.5px range.
- Structural titles and emphasis use 14px/700.
- Dense status readouts use compact three-character labels.
- Measures are 66ch intro, 68ch panels, 72ch body, 76ch notes.
- Prose is antialiased with body line-height 1.55 and heading line-height 1.2.
- Type profiles follow the reading purpose: continuous prose, dense UI prose
  and notes, structural labels, code, chrome, status labels, and figure labels
  (§7).

### Discouraged practice

- Roles are not mixed within a single function (for example, prose set in the
  structural face for body copy).
- Weights outside the two permitted prose weights are not introduced.

---

## 7. Reading modes

Type profiles are selected by reading purpose, not by surface. The fixed roles
in §1-§4 serve every mode; only size, weight, measure, and color change. Every
profile uses the CTD Harmonised One values.

| Mode | Role | Size / weight | Treatment |
| --- | --- | --- | --- |
| Continuous prose | sans | 17px / 400 | line-height 1.55; measure 72ch; body ink `#e4d8c4` on paper `#242424`; links use link blue `#77a8c4` plus underline |
| Dense UI prose / notes | sans | 16px / 400; notes 13-14px / 400 | compact interface prose; notes use muted `#c9bda7` |
| Structural labels | mono | 10-12.5px / 400; titles 14px / 700 | UPPERCASE with `0.04em`-`0.08em` tracking |
| Code | mono | 11-13px / 400 | syntax uses the semantic role text colors; comments use muted `#c9bda7` |
| Chrome / menu | mono | 10-12px / 400 | dark-on-light: ink `#332e28` on chrome `#efe5d4` |
| Status / error labels | mono | 10-12px / 700 | word plus mark; color is never the sole cue |
| Figure labels | mono | 9-11px / 400 | word labels and legend entries |

The 17px setting is a size in the continuous-prose mode, not a new weight.
Prose weights remain 400 and 700 only; 500 and 600 are disallowed in every
mode.

---

## 8. Web-font delivery

- Fonts are **self-hosted**; no external font host is required at runtime.
- Use `font-display: swap` so text renders immediately with the fallback face
  while the web font loads.
- Serve subset font files (only the glyph ranges and weights actually used) to
  limit payload: the two prose weights only, and the monospace weights needed
  by the structural role.
- The referenced faces are not redistributed as part of this specification;
  each is used under its own license. See [ATTRIBUTION.md](../ATTRIBUTION.md)
  for typeface credits.

---

## Do / Don't

**Do**

- keep all structure in the monospace role
- keep all prose in the sans role at 400/700 only
- keep the serif to academic-style papers and essays
- use uppercase, tracked structural labels
- use tabular numerals and single-ellipsis truncation for data

**Don't**

- set body copy in the structural face
- introduce intermediate or black prose weights
- use the serif for technical reports, white papers, business documents, or
  general long-form articles
- allow numeric readouts to jitter with proportional figures
- rely on a remote font host at runtime

---

*Referenced typefaces are credited in [ATTRIBUTION.md](../ATTRIBUTION.md).*
