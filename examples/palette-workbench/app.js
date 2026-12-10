'use strict';

/* --------------------------------------------------------------------------
 * Harmonised One / Meet — the single final.
 *
 * Neutral ground, High ramp, Words model, 17px/400 body. Warmth enters through
 * the body ink #e4d8c4 and the cream chrome overlay #efe5d4.
 * -------------------------------------------------------------------------- */

const MEET = {
  key: 'warmth-meet',
  code: 'HARMONISED · MEET',
  name: 'Harmonised One / Meet',
  desc: 'Warmth meets the neutral ground in the cream overlay #efe5d4. Body ink #e4d8c4 measures 11.0:1 on paper; overlay 12.4:1 vs paper. Type profile: 17px/400.',
  typeNote: '17px / 400 body · APCA profile (specimen shows 14.5px/400)',
  reading: 'Body text is ink. State words and marks both use role color; text values pass 4.5:1 and marks pass 3:1. Focus is never a hue.',
  note: 'TEXT = readable role word · MARK = darker rule or chip · both pass 4.5 / 3.0',
  palette: {
    bg: '#1b1b1b',
    paper: '#242424',
    raise1: '#2d2d2d',
    raise2: '#383838',
    line: '#4d4d4d',
    rule: '#666666',
    border: '#8c8c8c',

    ink: '#e4d8c4',
    inkMax: '#f5ecd9',
    muted: '#c9bda7',
    tertiary: '#b3a68e',
    disabled: '#8f8271',

    focusBoard: '#cbb98f',

    chromeBg: '#efe5d4',
    chromeBg1: '#e5dac7',
    chromeBg2: '#d9cbb5',
    chromeInk: '#332e28',
    chromeInkMax: '#241f1a',
    chromeMuted: '#675f53',
    chromeTertiary: '#6b6254',
    chromeBorder: '#8b7f6f',
    chromeHairline: '#c5b8a2',

    chromeLink: '#2a6482',
    chromeAction: '#5d6a20',
    chromeStatus: '#7a5a0d',
    chromeDanger: '#9c3026',
    chromeAqua: '#2c6b58',
    chromePurple: '#7d4467',
    chromeOrange: '#8f5320',

    linkText: '#77a8c4',
    linkMark: '#5b8ba8',
    actionText: '#a3b25c',
    actionMark: '#87964a',
    statusText: '#d6ad58',
    statusMark: '#b58e3f',
    dangerText: '#e88379',
    dangerMark: '#cf6257',
    aquaText: '#72b59c',
    aquaMark: '#559a82',
    purpleText: '#c08aa6',
    purpleMark: '#a8708c',
    orangeText: '#d98e58',
    orangeMark: '#c1743c'
  }
};

/* --------------------------------------------------------------------------
 * Token construction
 * -------------------------------------------------------------------------- */

function buildTokens(base) {
  return {
    '--bg': base.bg,
    '--paper': base.paper,
    '--raise1': base.raise1,
    '--raise2': base.raise2,
    '--line': base.line,
    '--rule': base.rule,
    '--border': base.border,

    '--ink': base.ink,
    '--ink-max': base.inkMax,
    '--muted': base.muted,
    '--tertiary': base.tertiary,
    '--disabled': base.disabled,

    '--focus-board': base.focusBoard,
    '--focus-element': base.ink,

    '--link': base.linkText,
    '--link-mark': base.linkMark,
    '--action': base.actionText,
    '--action-mark': base.actionMark,
    '--status': base.statusText,
    '--status-mark': base.statusMark,
    '--danger': base.dangerText,
    '--danger-mark': base.dangerMark,
    '--aqua': base.aquaText,
    '--aqua-mark': base.aquaMark,
    '--purple': base.purpleText,
    '--purple-mark': base.purpleMark,
    '--orange': base.orangeText,
    '--orange-mark': base.orangeMark,

    '--chrome-bg': base.chromeBg,
    '--chrome-bg1': base.chromeBg1,
    '--chrome-bg2': base.chromeBg2,
    '--chrome-ink': base.chromeInk,
    '--chrome-ink-max': base.chromeInkMax,
    '--chrome-muted': base.chromeMuted,
    '--chrome-tertiary': base.chromeTertiary,
    '--chrome-border': base.chromeBorder,
    '--chrome-hairline': base.chromeHairline,
    '--chrome-link': base.chromeLink,
    '--chrome-action': base.chromeAction,
    '--chrome-status': base.chromeStatus,
    '--chrome-danger': base.chromeDanger,
    '--chrome-aqua': base.chromeAqua,
    '--chrome-purple': base.chromePurple,
    '--chrome-orange': base.chromeOrange,

    '--code-keyword': base.purpleText,
    '--code-string': base.actionText,
    '--code-number': base.statusText,
    '--code-name': base.linkText,
    '--code-error': base.dangerText,

    '--figure-live': base.actionMark,
    '--figure-wip': base.statusMark,
    '--figure-fail': base.dangerMark,
    '--figure-aux': base.aquaMark,
    '--figure-qty-a': base.purpleMark,
    '--figure-qty-b': base.orangeMark,

    '--prose-size': '14.5px',
    '--prose-weight': '400'
  };
}

MEET.tokens = buildTokens(MEET.palette);

/* --------------------------------------------------------------------------
 * Contrast pairs
 * min: 4.5 for normal text, 3.0 for non-text marks / boundaries
 * -------------------------------------------------------------------------- */

const PAIRS = {
  'ink-max-paper': { fg: '--ink-max', bg: '--paper', min: 4.5, label: 'Max ink / paper' },
  'ink-paper': { fg: '--ink', bg: '--paper', min: 4.5, label: 'Ink / paper' },
  'muted-paper': { fg: '--muted', bg: '--paper', min: 4.5, label: 'Muted / paper' },
  'tertiary-paper': { fg: '--tertiary', bg: '--paper', min: 4.5, label: 'Tertiary / paper' },
  'disabled-paper': { fg: '--disabled', bg: '--paper', min: 3.0, label: 'Disabled / paper' },
  'border-paper': { fg: '--border', bg: '--paper', min: 3.0, label: 'Control border / paper' },
  'focus-bg': { fg: '--focus-board', bg: '--bg', min: 3.0, label: 'Focus board / background' },
  'focus-element-paper': { fg: '--focus-element', bg: '--paper', min: 3.0, label: 'Focus element / paper' },

  'link-paper': { fg: '--link', bg: '--paper', min: 4.5, label: 'Link text / paper' },
  'action-paper': { fg: '--action', bg: '--paper', min: 4.5, label: 'Action text / paper' },
  'status-paper': { fg: '--status', bg: '--paper', min: 4.5, label: 'Status text / paper' },
  'danger-paper': { fg: '--danger', bg: '--paper', min: 4.5, label: 'Danger text / paper' },
  'aqua-paper': { fg: '--aqua', bg: '--paper', min: 4.5, label: 'Aqua text / paper' },
  'purple-paper': { fg: '--purple', bg: '--paper', min: 4.5, label: 'Purple text / paper' },
  'orange-paper': { fg: '--orange', bg: '--paper', min: 4.5, label: 'Orange text / paper' },

  'link-mark-paper': { fg: '--link-mark', bg: '--paper', min: 3.0, label: 'Link mark / paper' },
  'action-mark-paper': { fg: '--action-mark', bg: '--paper', min: 3.0, label: 'Action mark / paper' },
  'status-mark-paper': { fg: '--status-mark', bg: '--paper', min: 3.0, label: 'Status mark / paper' },
  'danger-mark-paper': { fg: '--danger-mark', bg: '--paper', min: 3.0, label: 'Danger mark / paper' },
  'aqua-mark-paper': { fg: '--aqua-mark', bg: '--paper', min: 3.0, label: 'Aqua mark / paper' },
  'purple-mark-paper': { fg: '--purple-mark', bg: '--paper', min: 3.0, label: 'Purple mark / paper' },
  'orange-mark-paper': { fg: '--orange-mark', bg: '--paper', min: 3.0, label: 'Orange mark / paper' },

  'chrome-ink': { fg: '--chrome-ink', bg: '--chrome-bg', min: 4.5, label: 'Chrome ink / chrome paper' },
  'chrome-bg-paper': { fg: '--chrome-bg', bg: '--paper', min: 0, label: 'Overlay / paper' },
  'chrome-muted': { fg: '--chrome-muted', bg: '--chrome-bg', min: 4.5, label: 'Chrome muted / chrome paper' },
  'chrome-tertiary': { fg: '--chrome-tertiary', bg: '--chrome-bg', min: 4.5, label: 'Chrome tertiary / chrome paper' },
  'chrome-border': { fg: '--chrome-border', bg: '--chrome-bg', min: 3.0, label: 'Chrome border / chrome paper' },
  'chrome-link': { fg: '--chrome-link', bg: '--chrome-bg', min: 4.5, label: 'Chrome link / chrome paper' },
  'chrome-action': { fg: '--chrome-action', bg: '--chrome-bg', min: 4.5, label: 'Chrome action / chrome paper' },
  'chrome-status': { fg: '--chrome-status', bg: '--chrome-bg', min: 4.5, label: 'Chrome status / chrome paper' },
  'chrome-danger': { fg: '--chrome-danger', bg: '--chrome-bg', min: 4.5, label: 'Chrome danger / chrome paper' },
  'chrome-aqua': { fg: '--chrome-aqua', bg: '--chrome-bg', min: 4.5, label: 'Chrome aqua / chrome paper' },
  'chrome-purple': { fg: '--chrome-purple', bg: '--chrome-bg', min: 4.5, label: 'Chrome purple / chrome paper' },
  'chrome-orange': { fg: '--chrome-orange', bg: '--chrome-bg', min: 4.5, label: 'Chrome orange / chrome paper' }
};

/* --------------------------------------------------------------------------
 * Helpers
 * -------------------------------------------------------------------------- */

const stage = document.getElementById('stage');
const template = document.getElementById('specimen-template');

function hexToRgb(hex) {
  const match = String(hex).trim().match(/^#([0-9a-f]{6})$/i);
  if (!match) return null;
  const int = parseInt(match[1], 16);
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255];
}

function linearize(value) {
  const channel = value / 255;
  return channel <= 0.04045
    ? channel / 12.92
    : Math.pow((channel + 0.055) / 1.055, 2.4);
}

function luminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return NaN;
  const [r, g, b] = rgb.map(linearize);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  if (Number.isNaN(la) || Number.isNaN(lb)) return 0;
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

/* APCA 0.1.9 (G-4g constants). Diagnostic only; WCAG remains normative. */
function apcaY(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return NaN;
  const [r, g, b] = rgb.map((value) => Math.pow(value / 255, 2.4));
  return 0.2126729 * r + 0.7151522 * g + 0.0721750 * b;
}

function apcaContrast(textHex, backgroundHex) {
  let txtY = apcaY(textHex);
  let bgY = apcaY(backgroundHex);
  if (Number.isNaN(txtY) || Number.isNaN(bgY)) return 0;

  const blkThrs = 0.022;
  const blkClmp = 1.414;
  const normBG = 0.56;
  const normTXT = 0.57;
  const revTXT = 0.62;
  const revBG = 0.65;
  const scale = 1.14;
  const offset = 0.027;

  if (txtY <= blkThrs) txtY += Math.pow(blkThrs - txtY, blkClmp);
  if (bgY <= blkThrs) bgY += Math.pow(blkThrs - bgY, blkClmp);
  if (Math.abs(bgY - txtY) < 0.0005) return 0;

  let sapc;
  let output;
  if (bgY > txtY) {
    sapc = (Math.pow(bgY, normBG) - Math.pow(txtY, normTXT)) * scale;
    output = sapc < 0.1 ? 0 : sapc - offset;
  } else {
    sapc = (Math.pow(bgY, revBG) - Math.pow(txtY, revTXT)) * scale;
    output = sapc > -0.1 ? 0 : sapc + offset;
  }
  return output * 100;
}

function createSpecimen(theme) {
  const scope = document.createElement('div');
  scope.className = 'theme-scope';
  scope.dataset.theme = theme.key;
  Object.entries(theme.tokens).forEach(([name, value]) => {
    scope.style.setProperty(name, value);
  });
  scope.appendChild(template.content.cloneNode(true));
  return scope;
}

/* --------------------------------------------------------------------------
 * Hydration
 * -------------------------------------------------------------------------- */

function setText(scope, selector, value) {
  scope.querySelectorAll(selector).forEach((el) => {
    el.textContent = value;
  });
}

function hydrate() {
  const scope = stage.querySelector('.theme-scope');
  if (!scope) return;

  const theme = MEET;
  const css = getComputedStyle(scope);
  const get = (name) => css.getPropertyValue(name).trim();

  setText(scope, '[data-theme-name]', theme.name);
  setText(scope, '[data-theme-desc]', theme.desc);
  setText(scope, '[data-theme-code]', theme.code);
  setText(scope, '[data-type-note]', theme.typeNote);
  setText(scope, '[data-reading-model]', theme.reading);
  setText(scope, '[data-reading-note]', theme.note);

  const bodyRatio = contrast(get('--ink'), get('--paper'));
  setText(
    scope,
    '[data-contrast-note]',
    'BODY INK / PAPER TARGET ~11:1 · MEASURED ' + bodyRatio.toFixed(1) + ':1'
  );

  scope.querySelectorAll('[data-hex]').forEach((el) => {
    const value = get(el.dataset.hex);
    el.textContent = value ? value.toUpperCase() : '—';
  });

  scope.querySelectorAll('[data-pair]').forEach((el) => {
    const pair = PAIRS[el.dataset.pair];
    if (!pair) {
      el.textContent = '—';
      return;
    }
    const ratio = contrast(get(pair.fg), get(pair.bg));
    if (!ratio) {
      el.textContent = '—';
      return;
    }
    el.textContent = ratio.toFixed(1) + ':1';
    el.classList.toggle('low', pair.min > 0 && ratio < pair.min);
    el.title = pair.label + ': ' + ratio.toFixed(2) + ':1 (minimum ' + pair.min.toFixed(1) + ':1)';
  });

  scope.querySelectorAll('[data-apca]').forEach((el) => {
    const pair = PAIRS[el.dataset.apca];
    if (!pair) {
      el.textContent = '—';
      return;
    }
    const lc = apcaContrast(get(pair.fg), get(pair.bg));
    el.textContent = (lc >= 0 ? '+' : '') + lc.toFixed(0);
    el.title = pair.label + ': APCA Lc ' + lc.toFixed(1);
  });

  const roleKeys = ['link', 'action', 'status', 'danger', 'aqua', 'purple', 'orange'];
  const roleLcs = roleKeys.map((role) => apcaContrast(get('--' + role), get('--paper')));
  const roleMin = roleLcs.reduce((a, b) => (Math.abs(a) <= Math.abs(b) ? a : b));
  const roleMinEl = scope.querySelector('[data-apca-min]');
  if (roleMinEl) {
    roleMinEl.textContent = (roleMin >= 0 ? '+' : '') + roleMin.toFixed(0);
    roleMinEl.title = 'Lowest-magnitude role text APCA Lc on paper';
  }
}

function render() {
  stage.innerHTML = '';
  stage.className = 'stage mode-single';
  stage.appendChild(createSpecimen(MEET));
  hydrate();
}

render();
