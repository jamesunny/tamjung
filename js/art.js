// tamjung — artwork module
// 19th-century Baker Street casebook art (Higgsfield, Nano Banana · 16:9 WebP)
// + small hand-drawn UI marks (seal, envelopes, scribe, stamp)

export const PAL = {
  paper: '#efe2c4', paper2: '#e3d2ae', paperD: '#d3bf96', cream: '#f8f0dd',
  ink: '#2a1c14', ink2: '#4a3526', soft: '#7a634c',
  crimson: '#9a2a2a', crimsonD: '#6d1b1b', brass: '#b6893f', brassL: '#d8b66c',
  forest: '#33503f', forestL: '#4f6e58', teal: '#3f5a66', night: '#1d1611',
  amber: '#d07a2c', skin: '#dfb48d',
};

const ART_BASE = 'assets/art/';
const ART_IDS = new Set(['c01', 'c02', 'c03', 'c04', 'c05', 'c06', 'c07', 'c08', 'c09', 'c10', 'c11', 'c12']);

const escAttr = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

function caseAlt(caseData, id, lang = 'ko') {
  const num = Number(id.slice(1));
  const title = caseData && caseData.title ? (caseData.title[lang] ?? caseData.title.ko ?? caseData.title.en ?? '') : '';
  if (lang === 'en') return title ? `Case ${num} illustration — ${title}` : `Case ${num} illustration`;
  return title ? `사건 ${num} 삽화 — ${title}` : `사건 ${num} 삽화`;
}

/**
 * Case illustration as a lightweight responsive <img> (WebP, fixed 16:9 box).
 * opts: { lang, loading ('lazy' | 'eager'), fetchpriority, alt }
 */
export function illustration(caseData, opts = {}) {
  const id = typeof caseData === 'string' ? caseData : caseData?.id;
  if (!id || !ART_IDS.has(id)) return '';
  const caseObj = typeof caseData === 'string' ? null : caseData;
  const lang = opts.lang || 'ko';
  const alt = opts.alt ?? caseAlt(caseObj, id, lang);
  const loading = opts.loading || 'lazy';
  const priority = opts.fetchpriority ? ` fetchpriority="${escAttr(opts.fetchpriority)}"` : '';
  return `<img class="case-art-img" src="${ART_BASE}${id}.webp" width="960" height="540" alt="${escAttr(alt)}" loading="${loading}" decoding="async"${priority}>`;
}

/* --------------------------------- hero --------------------------------- */
export function heroArt(lang = 'ko') {
  const alt = lang === 'en'
    ? 'A gaslit Victorian detective study at 221B Baker Street — leather case file, brass magnifying glass and fireplace on a mahogany desk, foggy London and Big Ben beyond the window'
    : '안개 낀 런던 베이커가 221B의 탐정 서재 — 마호가니 책상 위 가죽 사건철과 황동 돋보기, 벽난로와 가스등 불빛, 창밖의 빅벤';
  return `<img class="hero-img" src="${ART_BASE}hero.webp" width="1200" height="675" alt="${escAttr(alt)}" fetchpriority="high" decoding="async">`;
}

/* --------------------------------- icons --------------------------------- */
export function sealMark(size = 34) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="32" cy="32" r="29" fill="#9a2a2a" stroke="#f8f0dd" stroke-width="4"/>
    <circle cx="32" cy="32" r="21" fill="none" stroke="#f8f0dd" stroke-width="1.8" stroke-dasharray="2 4"/>
    <text x="32" y="42" text-anchor="middle" font-family="Georgia, 'Nanum Myeongjo', serif" font-size="28" font-weight="700" fill="#f8f0dd">探</text>
  </svg>`;
}

export function envelopeSvg(opened = false, num = 1) {
  if (opened) {
    return `<svg viewBox="0 0 56 48" class="env-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M2 20 L28 4 L54 20" fill="${PAL.paper}" stroke="${PAL.ink}" stroke-width="2.4" stroke-linejoin="round"/>
      <rect x="2" y="18" width="52" height="28" rx="2" fill="${PAL.paper}" stroke="${PAL.ink}" stroke-width="2.4"/>
      <path d="M28 20 L2 44 M28 20 L54 44" fill="none" stroke="${PAL.ink}" stroke-width="1.6" opacity="0.45"/>
      <circle cx="28" cy="31" r="9" fill="${PAL.crimson}"/>
      <text x="28" y="35" text-anchor="middle" font-family="Courier New, monospace" font-size="10" font-weight="700" fill="${PAL.cream}">${num}</text>
    </svg>`;
  }
  return `<svg viewBox="0 0 56 48" class="env-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="2" y="12" width="52" height="28" rx="2" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.4"/>
    <path d="M2 14 L28 30 L54 14" fill="none" stroke="${PAL.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="28" cy="26" r="9" fill="${PAL.crimson}"/>
    <text x="28" y="30" text-anchor="middle" font-family="Courier New, monospace" font-size="10" font-weight="700" fill="${PAL.cream}">${num}</text>
  </svg>`;
}

export function scribeSvg() {
  return `<svg viewBox="0 0 72 72" class="scribe-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="36" cy="36" r="34" fill="${PAL.ink}"/>
    <circle cx="36" cy="36" r="29" fill="none" stroke="${PAL.brass}" stroke-width="2" stroke-dasharray="3 4"/>
    <circle cx="36" cy="30" r="13" fill="${PAL.cream}"/>
    <path d="M22 28 q14 -22 30 -2 q-2 -16 -16 -16 q-13 0 -14 18 Z" fill="${PAL.crimson}"/>
    <circle cx="31" cy="30" r="2.2" fill="${PAL.ink}"/><circle cx="41" cy="30" r="2.2" fill="${PAL.ink}"/>
    <path d="M32 37 q4 3 8 0" fill="none" stroke="${PAL.ink}" stroke-width="2" stroke-linecap="round"/>
    <path d="M14 68 q22 -18 44 0 Z" fill="${PAL.crimson}"/>
    <path d="M50 22 q10 -14 18 -18 q-2 12 -8 16 q-4 3 -10 2 Z" fill="${PAL.brassL}" stroke="${PAL.ink}" stroke-width="1.6"/>
  </svg>`;
}

export function stampBadge(text, sub = '', cls = '') {
  return `<span class="stamp ${cls}"><span class="stamp-main">${text}</span>${sub ? `<span class="stamp-sub">${sub}</span>` : ''}</span>`;
}
