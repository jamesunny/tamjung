// custom editorial SVG artwork (no external assets)
// "Paper Dossier & Crimson-Brass Casebook" — every illustration is original.
export const PAL = {
  paper: '#efe2c4', paper2: '#e3d2ae', paperD: '#d3bf96', cream: '#f8f0dd',
  ink: '#2a1c14', ink2: '#4a3526', soft: '#7a634c',
  crimson: '#9a2a2a', crimsonD: '#6d1b1b', brass: '#b6893f', brassL: '#d8b66c',
  forest: '#33503f', forestL: '#4f6e58', teal: '#3f5a66', night: '#1d1611',
  amber: '#d07a2c', skin: '#dfb48d',
};

function defs(p) {
  return `<defs>
    <filter id="${p}-grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.15  0 0 0 0 0.08  0 0 0 0.6 0"/>
      <feComposite operator="in" in2="SourceGraphic"/>
    </filter>
    <pattern id="${p}-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#2a1c14" stroke-width="1.3" opacity="0.3"/>
    </pattern>
    <pattern id="${p}-hatch2" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
      <line x1="0" y1="0" x2="0" y2="5" stroke="#f8f0dd" stroke-width="1.1" opacity="0.3"/>
    </pattern>
    <pattern id="${p}-dots" width="7" height="7" patternUnits="userSpaceOnUse">
      <circle cx="1.6" cy="1.6" r="1" fill="#2a1c14" opacity="0.25"/>
    </pattern>
    <radialGradient id="${p}-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f6d58a" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#f6d58a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}-vig" cx="50%" cy="48%" r="72%">
      <stop offset="62%" stop-color="#2a1c14" stop-opacity="0"/>
      <stop offset="100%" stop-color="#2a1c14" stop-opacity="0.36"/>
    </radialGradient>
  </defs>`;
}

function wrap(p, num, inner) {
  return `<svg class="case-art-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">${defs(p)}${inner}
    <rect width="480" height="300" filter="url(#${p}-grain)" opacity="0.5" style="mix-blend-mode:multiply"/>
    <rect width="480" height="300" fill="url(#${p}-vig)"/>
    <g transform="translate(430,36) rotate(7)"><rect x="-32" y="-13" width="64" height="26" rx="3" fill="none" stroke="#9a2a2a" stroke-width="2.2"/><text x="0" y="4" text-anchor="middle" font-family="Courier New, monospace" font-size="11" font-weight="700" fill="#9a2a2a" letter-spacing="1">NO.${String(num).padStart(2, '0')}</text></g>
    <rect x="5" y="5" width="470" height="290" fill="none" stroke="#2a1c14" stroke-width="3"/>
    <rect x="10" y="10" width="460" height="280" fill="none" stroke="#f8f0dd" stroke-width="1.5" opacity="0.45"/>
  </svg>`;
}

/* ---------------------------------- c01 ---------------------------------- */
function c01(p) {
  return `
  <rect width="480" height="300" fill="#eadcbd"/>
  <rect y="152" width="480" height="12" fill="${PAL.forest}"/>
  <rect y="164" width="480" height="136" fill="${PAL.forest}"/>
  <rect y="164" width="480" height="136" fill="url(#${p}-hatch2)" opacity="0.35"/>
  <rect y="152" width="480" height="148" fill="url(#${p}-dots)" opacity="0.35"/>
  <!-- diploma -->
  <g transform="translate(46,34)">
    <rect width="104" height="76" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="9" y="9" width="86" height="58" fill="none" stroke="${PAL.brass}" stroke-width="2"/>
    <line x1="22" y1="27" x2="82" y2="27" stroke="${PAL.ink}" stroke-width="2.4"/>
    <line x1="30" y1="38" x2="74" y2="38" stroke="${PAL.ink}" stroke-width="1.6"/>
    <circle cx="52" cy="52" r="7" fill="${PAL.crimson}"/>
  </g>
  <!-- coat on wall -->
  <g transform="translate(380,26)">
    <rect x="22" y="0" width="10" height="10" fill="${PAL.brass}"/>
    <path d="M27 10 L0 34 L8 40 L27 24 L46 40 L54 34 Z" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M20 24 L20 82 L34 82 L34 24" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <path d="M27 30 L27 78" stroke="${PAL.ink}" stroke-width="1.6"/>
    <circle cx="27" cy="46" r="2.4" fill="${PAL.ink}"/><circle cx="27" cy="60" r="2.4" fill="${PAL.ink}"/>
    <path d="M34 44 q16 6 14 22" fill="none" stroke="${PAL.ink}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="48" cy="70" r="6" fill="none" stroke="${PAL.ink}" stroke-width="3"/>
  </g>
  <!-- desk -->
  <rect y="196" width="480" height="26" fill="#8a4426" stroke="${PAL.ink}" stroke-width="3"/>
  <rect y="222" width="480" height="78" fill="#5f2b19"/>
  <rect y="222" width="480" height="78" fill="url(#${p}-hatch)" opacity="0.55"/>
  <path d="M0 226 H480" stroke="${PAL.brass}" stroke-width="3"/>
  <!-- soup bowl -->
  <g transform="translate(58,154)">
    <path d="M14 8 q-6 -12 4 -18 q8 -6 0 -16" fill="none" stroke="${PAL.brass}" stroke-width="3" stroke-linecap="round" opacity="0.9"/>
    <path d="M36 10 q6 -12 -2 -20 q-6 -6 2 -14" fill="none" stroke="${PAL.brass}" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
    <path d="M0 14 H70 q-4 30 -35 30 q-31 0 -35 -30 Z" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="3"/>
    <ellipse cx="35" cy="14" rx="35" ry="7" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3"/>
    <ellipse cx="35" cy="14" rx="26" ry="4" fill="#e7c987"/>
    <path d="M22 10 q8 6 16 0 q8 -5 12 1" fill="none" stroke="${PAL.forest}" stroke-width="2" opacity="0.7"/>
    <rect x="14" y="44" width="42" height="6" rx="2" fill="${PAL.ink}"/>
  </g>
  <!-- prescription pad -->
  <g transform="translate(150,170) rotate(-7)">
    <rect width="92" height="40" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <text x="10" y="24" font-family="Georgia, serif" font-size="17" font-weight="700" fill="${PAL.crimson}">Rx</text>
    <line x1="36" y1="13" x2="82" y2="13" stroke="${PAL.ink}" stroke-width="1.8"/>
    <line x1="36" y1="22" x2="82" y2="22" stroke="${PAL.ink}" stroke-width="1.8"/>
    <line x1="36" y1="31" x2="66" y2="31" stroke="${PAL.ink}" stroke-width="1.8"/>
    <rect x="58" y="-14" width="42" height="32" fill="none" stroke="${PAL.crimson}" stroke-width="2" stroke-dasharray="4 3" transform="rotate(6)"/>
  </g>
  <!-- 10,000 won note -->
  <g transform="translate(298,168) rotate(-8)">
    <rect width="104" height="46" rx="3" fill="#cddab8" stroke="${PAL.ink}" stroke-width="2.8"/>
    <rect x="6" y="6" width="92" height="34" rx="2" fill="none" stroke="${PAL.forest}" stroke-width="1.8"/>
    <circle cx="76" cy="23" r="11" fill="${PAL.forest}" opacity="0.3"/>
    <text x="13" y="30" font-family="Georgia, serif" font-size="16" font-weight="700" fill="${PAL.forest}">10000</text>
    <text x="13" y="15" font-family="Courier New, monospace" font-size="6" fill="${PAL.forest}">TEN THOUSAND WON</text>
  </g>
  <!-- doctor's sleeve & hand -->
  <g>
    <path d="M480 148 L398 186 L410 224 L480 204 Z" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3"/>
    <path d="M420 178 L440 200" stroke="${PAL.ink}" stroke-width="2" opacity="0.5"/>
    <path d="M398 186 q-18 -4 -26 8 q-6 10 6 18 q10 6 26 8 q8 -16 -6 -34 Z" fill="${PAL.skin}" stroke="${PAL.ink}" stroke-width="2.8"/>
    <path d="M378 196 q8 6 4 16" fill="none" stroke="${PAL.ink}" stroke-width="1.6"/>
    <rect x="388" y="196" width="34" height="12" rx="6" fill="${PAL.brass}" opacity="0.9"/> <!-- wrist watch -->
  </g>
  <!-- stethoscope -->
  <path d="M250 236 q10 26 40 22 q30 -4 30 -30 q0 -18 -18 -18" fill="none" stroke="${PAL.ink}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="302" cy="206" r="8" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="3"/>
  `;
}

/* ---------------------------------- c02 ---------------------------------- */
function c02(p) {
  return `
  <rect width="480" height="300" fill="#e7d7b3"/>
  <g opacity="0.5">${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 54}" y="0" width="27" height="176" fill="${PAL.paperD}"/>`).join('')}</g>
  <rect y="176" width="480" height="10" fill="${PAL.brass}"/>
  <rect y="186" width="480" height="114" fill="${PAL.forest}"/>
  <rect y="186" width="480" height="114" fill="url(#${p}-hatch2)" opacity="0.3"/>
  <!-- mirror (brass frame) -->
  <g transform="translate(36,26)">
    <rect x="0" y="0" width="212" height="228" rx="18" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="14" y="14" width="184" height="200" rx="10" fill="#cfd9cf" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="14" y="14" width="184" height="200" rx="10" fill="url(#${p}-hatch)" opacity="0.25"/>
    <path d="M30 30 L92 30 L30 96 Z" fill="${PAL.cream}" opacity="0.45"/>
    <!-- the reflected backwards clock -->
    <g transform="translate(106,112)">
      <circle r="72" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="5"/>
      <circle r="62" fill="none" stroke="${PAL.brass}" stroke-width="2"/>
      ${Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 - 90) * Math.PI / 180;
        const x1 = Math.cos(a) * 54, y1 = Math.sin(a) * 54, x2 = Math.cos(a) * 62, y2 = Math.sin(a) * 62;
        const tx = Math.cos(a) * 46, ty = Math.sin(a) * 46 + 4;
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${PAL.ink}" stroke-width="${i % 3 === 0 ? 3 : 1.6}"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="${PAL.ink}">${((12 - i) % 12) || 12}</text>`;
      }).join('')}
      <!-- counter-clockwise hands -->
      <line x1="0" y1="0" x2="-24" y2="-30" stroke="${PAL.ink}" stroke-width="5" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="-40" y2="26" stroke="${PAL.ink}" stroke-width="4" stroke-linecap="round"/>
      <circle r="5" fill="${PAL.crimson}"/>
      <path d="M52 -46 A68 68 0 0 0 46 52" fill="none" stroke="${PAL.crimson}" stroke-width="3.4" stroke-dasharray="6 5" marker-end=""/>
      <path d="M46 52 l-10 -5 l10 -6 z" fill="${PAL.crimson}"/>
    </g>
    <text x="106" y="204" text-anchor="middle" font-family="Courier New, monospace" font-size="8" letter-spacing="2" fill="${PAL.ink2}">MIRROR · 鏡</text>
  </g>
  <!-- barber pole on right edge -->
  <g transform="translate(440,30)">
    <rect x="4" y="0" width="22" height="240" rx="10" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3"/>
    <clipPath id="${p}-pole"><rect x="4" y="0" width="22" height="240" rx="10"/></clipPath>
    <g clip-path="url(#${p}-pole)">
      ${Array.from({ length: 12 }, (_, i) => `<path d="M-10 ${i * 24} L40 ${i * 24 - 22} L40 ${i * 24 - 12} L-10 ${i * 24 + 10} Z" fill="${i % 2 ? PAL.crimson : PAL.forest}"/>`).join('')}
    </g>
    <rect x="0" y="0" width="30" height="12" rx="4" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <rect x="0" y="228" width="30" height="12" rx="4" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2.6"/>
  </g>
  <!-- barber chair -->
  <g transform="translate(286,118)">
    <path d="M20 92 L96 92 L84 60 L32 60 Z" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="3"/> <!-- seat -->
    <path d="M30 60 L26 4 q30 -14 62 0 L86 60 Z" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="3"/> <!-- backrest -->
    <path d="M40 16 q20 -8 40 0" fill="none" stroke="${PAL.brass}" stroke-width="3"/>
    <rect x="14" y="88" width="92" height="14" rx="4" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="52" y="104" width="16" height="44" fill="${PAL.ink}"/>
    <ellipse cx="60" cy="152" rx="36" ry="8" fill="${PAL.ink}"/>
    <path d="M10 96 L0 78 M112 96 L122 78" stroke="${PAL.ink}" stroke-width="4" stroke-linecap="round"/>
    <!-- customer silhouette -->
    <circle cx="58" cy="20" r="15" fill="${PAL.ink}"/>
    <path d="M44 34 q14 -6 28 0 L80 62 L36 62 Z" fill="${PAL.ink}"/>
   </g>
  <!-- counter + tools -->
  <rect x="250" y="236" width="180" height="18" fill="#8a4426" stroke="${PAL.ink}" stroke-width="3"/>
  <g transform="translate(280,222)" stroke="${PAL.ink}" stroke-width="2.6" fill="none">
    <line x1="0" y1="12" x2="34" y2="0"/><line x1="6" y1="14" x2="34" y2="4"/><circle cx="0" cy="12" r="4" fill="${PAL.brass}"/>
    <rect x="52" y="2" width="34" height="10" rx="2" fill="${PAL.cream}"/>
    ${Array.from({ length: 7 }, (_, i) => `<line x1="${55 + i * 4}" y1="2" x2="${55 + i * 4}" y2="12"/>`).join('')}
  </g>
  <!-- tiny arrow note -->
  <g transform="translate(214,20) rotate(6)">
    <rect width="128" height="30" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.2"/>
    <text x="10" y="19" font-family="Courier New, monospace" font-size="9.5" fill="${PAL.ink}" letter-spacing="1">↺ TURNS BACKWARD</text>
  </g>
  `;
}

/* ---------------------------------- c03 ---------------------------------- */
function c03(p) {
  const stars = Array.from({ length: 26 }, (_, i) => {
    const x = 60 + ((i * 53) % 170), y = 26 + ((i * 37) % 96);
    return `<circle cx="${x}" cy="${y}" r="${1 + (i % 3) * 0.7}" fill="${PAL.cream}"/>`;
  }).join('');
  return `
  <rect width="480" height="300" fill="#dcc9a2"/>
  <rect y="206" width="480" height="94" fill="#5e2a18"/>
  <rect y="206" width="480" height="94" fill="url(#${p}-hatch)" opacity="0.5"/>
  <!-- arched night window -->
  <g transform="translate(48,20)">
    <path d="M0 152 L0 74 A72 74 0 0 1 144 74 L144 152 Z" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="3.5"/>
    <path d="M12 144 L12 74 A60 62 0 0 1 132 74 L132 144 Z" fill="#243244" stroke="${PAL.ink}" stroke-width="3"/>
    ${stars}
    <!-- empty sky, no moon: dashed circle with X -->
    <circle cx="72" cy="62" r="22" fill="none" stroke="${PAL.cream}" stroke-width="1.8" stroke-dasharray="4 5" opacity="0.8"/>
    <path d="M58 48 L86 76 M86 48 L58 76" stroke="${PAL.crimson}" stroke-width="4" stroke-linecap="round"/>
    <line x1="72" y1="12" x2="72" y2="144" stroke="${PAL.ink}" stroke-width="3" opacity="0.55"/>
    <line x1="12" y1="86" x2="132" y2="86" stroke="${PAL.ink}" stroke-width="3" opacity="0.55"/>
    <path d="M0 152 L-22 176 L-22 152 Z" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="3"/>
    <path d="M144 152 L166 176 L166 152 Z" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="-24" y="152" width="192" height="10" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="3"/>
  </g>
  <!-- calendar page -->
  <g transform="translate(226,30) rotate(4)">
    <rect width="92" height="112" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3"/>
    <rect width="92" height="28" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="3"/>
    <text x="46" y="19" text-anchor="middle" font-family="Courier New, monospace" font-size="11" fill="${PAL.cream}" letter-spacing="2">NOVEMBER</text>
    ${Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => `<text x="${13 + c * 16}" y="${50 + r * 15}" font-family="Courier New, monospace" font-size="9" fill="${PAL.ink2}">${r * 5 + c + 3}</text>`).join('')).join('')}
    <circle cx="62" cy="93" r="16" fill="none" stroke="${PAL.crimson}" stroke-width="3"/>
    <path d="M62 85 A8 8 0 1 0 62 101 A10 10 0 1 1 62 85" fill="${PAL.ink}"/>
    <line x1="46" y1="28" x2="46" y2="112" stroke="${PAL.brass}" stroke-width="3"/>
  </g>
  <!-- witness stand silhouette -->
  <g transform="translate(330,96)">
    <circle cx="56" cy="34" r="24" fill="${PAL.ink}"/>
    <path d="M22 30 q34 -40 68 0 q-8 -26 -34 -26 q-26 0 -34 26 Z" fill="${PAL.ink}"/>
    <path d="M14 74 q42 -22 84 0 L98 150 L0 150 Z" fill="${PAL.ink}"/>
    <rect x="-16" y="112" width="130" height="18" fill="#8a4426" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="-16" y="130" width="130" height="64" fill="#6b321d" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="-16" y="130" width="130" height="64" fill="url(#${p}-hatch)" opacity="0.5"/>
    <text x="49" y="166" text-anchor="middle" font-family="Courier New, monospace" font-size="10" fill="${PAL.cream}" letter-spacing="2">WITNESS</text>
  </g>
  <!-- gavel -->
  <g transform="translate(36,232) rotate(-16)">
    <rect x="0" y="0" width="58" height="16" rx="4" fill="${PAL.ink}"/>
    <rect x="24" y="16" width="10" height="42" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <rect x="-14" y="58" width="76" height="10" rx="3" fill="${PAL.ink}"/>
  </g>
  <!-- question marks in the dark sky -->
  <text x="420" y="72" font-family="Georgia, serif" font-size="30" fill="${PAL.crimson}" transform="rotate(10 420 72)" opacity="0.85">?</text>
  `;
}

/* ---------------------------------- c04 ---------------------------------- */
function c04(p) {
  return `
  <rect width="480" height="300" fill="#e6d4ad"/>
  <rect y="214" width="480" height="86" fill="#6b321d"/>
  <rect y="214" width="480" height="86" fill="url(#${p}-hatch)" opacity="0.5"/>
  <rect y="206" width="480" height="12" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2.6"/>
  <!-- lamp cone -->
  <path d="M362 40 L214 214 L452 214 Z" fill="url(#${p}-glow)" opacity="0.8"/>
  <!-- desk lamp -->
  <g transform="translate(348,22)">
    <path d="M0 96 L34 28 L68 96 Z" fill="${PAL.forest}" stroke="${PAL.ink}" stroke-width="3"/>
    <path d="M34 28 L34 0" stroke="${PAL.ink}" stroke-width="4"/>
    <rect x="8" y="96" width="52" height="10" rx="3" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2.6"/>
  </g>
  <!-- fanned manuscript pages -->
  <g transform="translate(44,90)">
    <g transform="rotate(-12)"><rect width="112" height="140" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6"/>
      ${Array.from({ length: 11 }, (_, i) => `<line x1="12" y1="${20 + i * 10}" x2="${12 + (i % 3 === 0 ? 58 : 88)}" y2="${20 + i * 10}" stroke="${PAL.ink2}" stroke-width="2" opacity="0.7"/>`).join('')}
    </g>
    <g transform="translate(44,8) rotate(6)"><rect width="112" height="140" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6"/>
      ${Array.from({ length: 11 }, (_, i) => `<line x1="12" y1="${20 + i * 10}" x2="${12 + (i % 4 === 0 ? 50 : 90)}" y2="${20 + i * 10}" stroke="${PAL.ink2}" stroke-width="2" opacity="0.7"/>`).join('')}
    </g>
    <text x="70" y="172" font-family="Courier New, monospace" font-size="10" fill="${PAL.cream}" letter-spacing="2">200 PAGES</text>
  </g>
  <!-- huge crossed E -->
  <g transform="translate(196,40)">
    <text x="0" y="96" font-family="Georgia, 'Times New Roman', serif" font-size="132" font-weight="700" fill="${PAL.crimson}" opacity="0.9">E</text>
    <line x1="-6" y1="8" x2="104" y2="102" stroke="${PAL.ink}" stroke-width="7" stroke-linecap="round"/>
  </g>
  <!-- typewriter on desk -->
  <g transform="translate(288,128)">
    <rect x="0" y="50" width="176" height="44" rx="8" fill="${PAL.ink}" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="16" y="16" width="144" height="42" rx="6" fill="${PAL.forest}" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="34" y="-18" width="108" height="36" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <line x1="46" y1="-4" x2="130" y2="-4" stroke="${PAL.ink}" stroke-width="2"/>
    <line x1="46" y1="6" x2="112" y2="6" stroke="${PAL.ink}" stroke-width="2"/>
    <!-- keys -->
    ${Array.from({ length: 3 }, (_, r) => Array.from({ length: 8 }, (_, c) => `<circle cx="${26 + c * 17.5}" cy="${64 + r * 10}" r="4.6" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="1.6"/>`).join('')).join('')}
    <text x="88" y="88" text-anchor="middle" font-family="Courier New, monospace" font-size="7" fill="${PAL.brassL}" letter-spacing="2">NO · E · KEY</text>
  </g>
  <!-- coffee cup -->
  <g transform="translate(434,178)">
    <path d="M0 0 H30 V20 q0 10 -15 10 q-15 0 -15 -10 Z" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <path d="M30 4 q14 0 12 10 q-2 8 -12 6" fill="none" stroke="${PAL.ink}" stroke-width="2.6"/>
    <ellipse cx="15" cy="0" rx="15" ry="4" fill="#5e3a22" stroke="${PAL.ink}" stroke-width="2"/>
    <path d="M6 -10 q-4 -8 3 -12 M18 -10 q5 -8 -2 -12" fill="none" stroke="${PAL.ink2}" stroke-width="2" opacity="0.6"/>
  </g>
  `;
}

/* ---------------------------------- c05 ---------------------------------- */
function c05(p) {
  const pines = (x0, y0, n, s = 1) => Array.from({ length: n }, (_, i) => {
    const x = x0 + i * 22 * s, h = (26 + (i % 3) * 8) * s;
    return `<path d="M${x} ${y0} l${-9 * s} ${h * 0.5} l${5 * s} 0 l${-8 * s} ${h * 0.5} l${14 * s} 0 l${14 * s} 0 l${-8 * s} ${-h * 0.5} l${5 * s} 0 z" fill="${PAL.forest}" stroke="${PAL.ink}" stroke-width="2.2"/>`;
  }).join('');
  return `
  <rect width="480" height="300" fill="#e3cfa0"/>
  <circle cx="398" cy="74" r="34" fill="${PAL.amber}" opacity="0.85"/>
  <circle cx="398" cy="74" r="46" fill="none" stroke="${PAL.amber}" stroke-width="2.4" opacity="0.5"/>
  <!-- hills -->
  <path d="M0 196 Q120 120 250 168 Q370 208 480 150 L480 240 L0 240 Z" fill="#c8b083" stroke="${PAL.ink}" stroke-width="3"/>
  <path d="M0 224 Q140 178 300 214 Q400 236 480 208 L480 300 L0 300 Z" fill="${PAL.forest}" stroke="${PAL.ink}" stroke-width="3"/>
  <path d="M0 224 Q140 178 300 214 Q400 236 480 208 L480 300 L0 300 Z" fill="url(#${p}-hatch2)" opacity="0.3"/>
  <!-- village -->
  <g transform="translate(18,150)">
    <path d="M0 70 L34 42 L68 70 Z" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <rect x="10" y="70" width="48" height="34" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <rect x="24" y="82" width="14" height="22" fill="${PAL.ink}"/>
    <path d="M62 70 L90 46 L118 70 Z" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <rect x="72" y="70" width="38" height="30" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <rect x="82" y="80" width="12" height="20" fill="${PAL.ink}"/>
    <path d="M100 40 q-8 -14 4 -20 q10 -6 0 -16" fill="none" stroke="${PAL.cream}" stroke-width="3" opacity="0.85"/>
  </g>
  <!-- trees right (untouched green) -->
  ${pines(388, 196, 4, 1.05)}
  <!-- fire strip flames -->
  <g>
    ${Array.from({ length: 9 }, (_, i) => {
      const x = 196 + i * 19, base = 238 - (i % 2) * 4, h = 26 + (i % 3) * 12;
      return `<path d="M${x} ${base} q${-10} ${-h * 0.4} ${2} ${-h} q${4} ${h * 0.35} ${8} ${-h * 0.2} q${6} ${h * 0.5} ${10} ${h * 1.2} z" fill="${i % 2 ? PAL.crimson : PAL.amber}" stroke="${PAL.ink}" stroke-width="2"/>`;
    }).join('')}
    ${Array.from({ length: 5 }, (_, i) => `<path d="M${214 + i * 30} ${206 - (i % 2) * 10} q-8 -14 4 -22 q12 -8 2 -22" fill="none" stroke="${PAL.ink2}" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>`).join('')}
  </g>
  <!-- ash band -->
  <path d="M180 246 q80 -16 180 2 q-60 18 -180 -2 z" fill="${PAL.ink}" opacity="0.88"/>
  <!-- firefighter silhouette -->
  <g transform="translate(118,150)">
    <path d="M4 22 q26 -20 54 0 l6 14 H0 Z" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2.6"/> <!-- helmet -->
    <rect x="6" y="34" width="48" height="10" fill="${PAL.ink}"/>
    <path d="M12 44 L48 44 L54 110 L6 110 Z" fill="${PAL.ink2}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <path d="M12 44 L48 44 L54 110 L6 110 Z" fill="url(#${p}-hatch2)" opacity="0.2"/>
    <rect x="14" y="62" width="32" height="8" fill="${PAL.brassL}" opacity="0.9"/>
    <path d="M50 58 L88 40" stroke="${PAL.ink}" stroke-width="6" stroke-linecap="round"/>
    <rect x="82" y="26" width="16" height="22" rx="3" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="2.6" transform="rotate(-28 90 36)"/>
    <path d="M88 40 q8 10 2 22" fill="none" stroke="${PAL.amber}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="30" cy="20" r="12" fill="${PAL.skin}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <path d="M6 112 L0 150 L18 150 L26 118 L36 118 L44 150 L62 150 L54 112 Z" fill="${PAL.ink}"/>
    <rect x="-4" y="128" width="20" height="10" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="2"/>
  </g>
  <!-- dashed control line -->
  <path d="M170 256 L404 244" stroke="${PAL.cream}" stroke-width="2.4" stroke-dasharray="8 6"/>
  <text x="286" y="276" text-anchor="middle" font-family="Courier New, monospace" font-size="9" fill="${PAL.cream}" letter-spacing="2">FIREBREAK · CONTROLLED</text>
  `;
}

/* ---------------------------------- c06 ---------------------------------- */
function c06(p) {
  return `
  <rect width="480" height="300" fill="#2b3a44"/>
  ${Array.from({ length: 18 }, (_, i) => `<circle cx="${24 + (i * 67) % 440}" cy="${18 + (i * 41) % 60}" r="${1 + (i % 3) * 0.6}" fill="${PAL.cream}" opacity="0.85"/>`).join('')}
  <path d="M392 38 A16 16 0 1 0 392 62 A12 12 0 1 1 392 38" fill="${PAL.cream}" opacity="0.9"/>
  <!-- building cutaway -->
  <g transform="translate(150,42)">
    <rect x="0" y="0" width="190" height="240" fill="#b89c6e" stroke="${PAL.ink}" stroke-width="4"/>
    <rect x="0" y="0" width="190" height="10" fill="${PAL.crimson}"/>
    <!-- roof -->
    <path d="M-16 0 L95 -34 L206 0 Z" fill="#6b321d" stroke="${PAL.ink}" stroke-width="3.4"/>
    <!-- upstairs room (lit) -->
    <rect x="20" y="22" width="150" height="92" fill="#f1d18a" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="20" y="22" width="150" height="92" fill="url(#${p}-hatch)" opacity="0.18"/>
    <rect x="34" y="34" width="42" height="42" fill="#2b3a44" stroke="${PAL.ink}" stroke-width="3"/>
    <line x1="55" y1="34" x2="55" y2="76" stroke="${PAL.ink}" stroke-width="2.4"/>
    <line x1="34" y1="55" x2="76" y2="55" stroke="${PAL.ink}" stroke-width="2.4"/>
    <circle cx="55" cy="44" r="7" fill="${PAL.cream}" opacity="0.8"/>
    <!-- old woman silhouette with cane -->
    <g transform="translate(104,44)">
      <circle cx="24" cy="14" r="12" fill="${PAL.ink}"/>
      <path d="M14 14 q10 -18 22 -2 q4 -10 -6 -12 q-14 -2 -16 14 Z" fill="#7d7d7d"/>
      <path d="M12 28 L40 28 L44 66 L8 66 Z" fill="${PAL.ink}"/>
      <path d="M40 34 L62 58" stroke="${PAL.ink}" stroke-width="5" stroke-linecap="round"/>
      <path d="M42 38 q-4 -8 2 -12" fill="none" stroke="${PAL.ink}" stroke-width="3"/>
      <rect x="4" y="64" width="44" height="6" fill="${PAL.crimson}"/>
    </g>
    <!-- knock arcs between floors -->
    <g transform="translate(95,112)" fill="none" stroke="${PAL.crimson}" stroke-width="3.4" stroke-linecap="round">
      <path d="M-18 8 q18 12 36 0"/><path d="M-26 2 q26 18 52 0"/><path d="M-34 -4 q34 24 68 0"/>
    </g>
    <text x="112" y="106" text-anchor="middle" font-family="Courier New, monospace" font-size="8.5" fill="${PAL.crimson}" letter-spacing="1">KNOCK · KNOCK · KNOCK</text>
    <!-- downstairs room -->
    <rect x="20" y="128" width="150" height="92" fill="#f1d18a" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="20" y="128" width="150" height="92" fill="url(#${p}-hatch)" opacity="0.18"/>
    <rect x="34" y="140" width="40" height="34" fill="${PAL.ink}"/>
    <rect x="50" y="146" width="8" height="22" fill="${PAL.cream}" opacity="0.85"/>
    <!-- man below with cane tapping ceiling -->
    <g transform="translate(102,126)">
      <circle cx="26" cy="20" r="12" fill="${PAL.ink}"/>
      <path d="M14 34 L40 34 L44 76 L10 76 Z" fill="${PAL.ink}"/>
      <path d="M46 40 L60 8" stroke="${PAL.ink}" stroke-width="5" stroke-linecap="round"/>
      <path d="M56 12 q10 -2 12 -8" fill="none" stroke="${PAL.ink}" stroke-width="3.4"/>
      <rect x="20" y="72" width="24" height="4" fill="${PAL.forest}"/>
    </g>
    <!-- phone on table -->
    <g transform="translate(152,196)">
      <rect width="22" height="12" rx="2" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="2"/>
      <rect x="4" y="4" width="14" height="22" fill="${PAL.ink}"/>
    </g>
    <text x="112" y="238" text-anchor="middle" font-family="Courier New, monospace" font-size="8.5" fill="${PAL.ink}" letter-spacing="1.5">EVERY NIGHT · 10 PM</text>
  </g>
  <!-- street lamp left -->
  <g transform="translate(46,96)">
    <rect x="10" y="30" width="7" height="172" fill="${PAL.ink}"/>
    <path d="M13 30 q0 -26 30 -26" fill="none" stroke="${PAL.ink}" stroke-width="6"/>
    <path d="M34 4 q10 -4 16 4 l-4 14 q-10 8 -20 2 Z" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2.8"/>
    <ellipse cx="48" cy="30" rx="28" ry="34" fill="url(#${p}-glow)" opacity="0.55"/>
    <rect x="0" y="200" width="26" height="8" fill="${PAL.ink}"/>
  </g>
  <!-- fire escape lines right -->
  <g stroke="${PAL.ink}" stroke-width="3" opacity="0.8" fill="none">
    <path d="M340 70 L402 70 M340 130 L402 130 M340 190 L402 190 M340 250 L402 250"/>
    <path d="M344 70 L344 250 M398 70 L398 250"/>
    <path d="M344 70 L398 130 M344 130 L398 190 M344 190 L398 250"/>
  </g>
  <text x="450" y="262" text-anchor="end" font-family="Courier New, monospace" font-size="9" fill="${PAL.cream}" letter-spacing="2">119 · CALLED AT ONCE</text>
  `;
}

/* ---------------------------------- c07 ---------------------------------- */
function c07(p) {
  const doors = (x, y, w, h, num, alpha = 1) => `
    <g transform="translate(${x},${y})" opacity="${alpha}">
      <rect width="${w}" height="${h}" fill="#6b321d" stroke="${PAL.ink}" stroke-width="3"/>
      <rect x="8" y="10" width="${w - 16}" height="${h * 0.36}" fill="none" stroke="${PAL.brass}" stroke-width="2"/>
      <rect x="8" y="${h * 0.44}" width="${w - 16}" height="${h * 0.42}" fill="none" stroke="${PAL.brass}" stroke-width="2"/>
      <circle cx="${w - 12}" cy="${h * 0.56}" r="4" fill="${PAL.brassL}" stroke="${PAL.ink}" stroke-width="1.6"/>
      <rect x="${w / 2 - 20}" y="14" width="40" height="20" rx="2" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2"/>
      <text x="${w / 2}" y="29" text-anchor="middle" font-family="Courier New, monospace" font-size="12" font-weight="700" fill="${PAL.ink}">${num}</text>
    </g>`;
  return `
  <rect width="480" height="300" fill="#d9c59b"/>
  <!-- perspective corridor -->
  <path d="M0 0 L170 86 L170 234 L0 300 Z" fill="#c7ae7f" stroke="${PAL.ink}" stroke-width="3"/>
  <path d="M480 0 L310 86 L310 234 L480 300 Z" fill="#c7ae7f" stroke="${PAL.ink}" stroke-width="3"/>
  <rect x="170" y="86" width="140" height="148" fill="#e9d7b2" stroke="${PAL.ink}" stroke-width="3"/>
  <!-- crimson runner carpet -->
  <path d="M0 300 L170 234 L310 234 L480 300 Z" fill="${PAL.crimson}"/>
  <path d="M0 300 L170 234 L310 234 L480 300 Z" fill="url(#${p}-hatch)" opacity="0.35"/>
  <path d="M110 262 L206 234 L274 234 L370 262" fill="none" stroke="${PAL.brassL}" stroke-width="3"/>
  <!-- left doors -->
  ${doors(14, 128, 58, 94, '301')}
  ${doors(84, 104, 44, 78, '302')}
  ${doors(136, 92, 30, 62, '303')}
  <!-- right side: number panel showing skip 3 -> 5 -->
  <g transform="translate(326,96)">
    <rect width="126" height="70" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3"/>
    <text x="24" y="32" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="700" fill="${PAL.ink}">3</text>
    <text x="63" y="32" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="${PAL.crimson}">↑</text>
    <text x="102" y="32" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="700" fill="${PAL.ink}">5</text>
    <text x="63" y="56" text-anchor="middle" font-family="Courier New, monospace" font-size="8" letter-spacing="1.5" fill="${PAL.ink2}">NO 4TH FLOOR</text>
    <line x1="63" y1="8" x2="63" y2="44" stroke="${PAL.crimson}" stroke-width="2.4" stroke-dasharray="3 4"/>
  </g>
  <!-- ghost door 404 on the wall -->
  <g transform="translate(366,178)">
    <rect width="86" height="112" fill="none" stroke="${PAL.crimson}" stroke-width="3" stroke-dasharray="7 5"/>
    <text x="43" y="60" text-anchor="middle" font-family="Courier New, monospace" font-size="22" font-weight="700" fill="${PAL.crimson}">404</text>
    <path d="M18 26 L68 86 M68 26 L18 86" stroke="${PAL.crimson}" stroke-width="4" stroke-linecap="round"/>
    <text x="43" y="102" text-anchor="middle" font-family="Courier New, monospace" font-size="8" letter-spacing="1.5" fill="${PAL.crimson}">DOES NOT EXIST</text>
  </g>
  <!-- key tags hanging -->
  <g transform="translate(26,40)">
    <circle cx="14" cy="10" r="10" fill="none" stroke="${PAL.ink}" stroke-width="3"/>
    <line x1="14" y1="20" x2="14" y2="70" stroke="${PAL.ink}" stroke-width="2.4"/>
    <g transform="translate(4,70)"><rect width="26" height="34" rx="3" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2.4"/><text x="13" y="22" text-anchor="middle" font-family="Courier New, monospace" font-size="9" font-weight="700" fill="${PAL.ink}">404</text></g>
    <text x="30" y="120" font-family="Courier New, monospace" font-size="8" fill="${PAL.ink2}">?</text>
  </g>
  <!-- manager silhouette with clipboard -->
  <g transform="translate(196,196)">
    <circle cx="24" cy="10" r="11" fill="${PAL.ink}"/>
    <path d="M12 22 L38 22 L44 78 L4 78 Z" fill="${PAL.ink}"/>
    <rect x="32" y="30" width="30" height="40" rx="2" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6" transform="rotate(8 47 50)"/>
    <line x1="40" y1="42" x2="58" y2="44" stroke="${PAL.ink}" stroke-width="2"/>
    <line x1="39" y1="50" x2="55" y2="52" stroke="${PAL.ink}" stroke-width="2"/>
    <rect x="4" y="76" width="14" height="24" fill="${PAL.ink}"/><rect x="28" y="76" width="14" height="24" fill="${PAL.ink}"/>
  </g>
  <!-- luggage cart -->
  <g transform="translate(60,226)">
    <rect x="0" y="0" width="60" height="38" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <rect x="8" y="-22" width="44" height="24" rx="4" fill="${PAL.forest}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <circle cx="10" cy="44" r="7" fill="${PAL.ink}"/><circle cx="50" cy="44" r="7" fill="${PAL.ink}"/>
  </g>
  `;
}

/* ---------------------------------- c08 ---------------------------------- */
function c08(p) {
  return `
  <rect width="480" height="300" fill="#1c1410"/>
  <rect width="480" height="300" fill="url(#${p}-dots)" opacity="0.5"/>
  <ellipse cx="240" cy="150" rx="200" ry="120" fill="url(#${p}-glow)" opacity="0.5"/>
  <!-- table -->
  <ellipse cx="240" cy="212" rx="190" ry="46" fill="#3b2a1d" stroke="${PAL.ink}" stroke-width="4"/>
  <ellipse cx="240" cy="212" rx="190" ry="46" fill="none" stroke="${PAL.brass}" stroke-width="2" opacity="0.7"/>
  <ellipse cx="240" cy="204" rx="170" ry="36" fill="#57402c"/>
  <!-- cloche dome lifted (mystery dish) -->
  <g transform="translate(236,150)">
    <ellipse cx="0" cy="52" rx="64" ry="16" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3"/>
    <path d="M-52 50 A52 46 0 0 1 52 50 Z" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="3"/>
    <path d="M-52 50 A52 46 0 0 1 52 50 Z" fill="url(#${p}-hatch)" opacity="0.35"/>
    <circle cx="0" cy="0" r="9" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3"/>
    <text x="0" y="66" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="${PAL.cream}">?</text>
    <path d="M-26 44 q-8 -16 6 -24 q12 -8 4 -22 M6 46 q10 -18 -4 -28" fill="none" stroke="${PAL.cream}" stroke-width="2.6" opacity="0.6" stroke-linecap="round"/>
  </g>
  <!-- blindfolded guest silhouette on right -->
  <g transform="translate(330,86)">
    <circle cx="44" cy="30" r="24" fill="${PAL.ink}" stroke="${PAL.cream}" stroke-width="2.6"/>
    <rect x="20" y="20" width="48" height="13" rx="3" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="2.4"/>
    <path d="M8 80 q36 -24 72 0 L86 168 L-6 168 Z" fill="${PAL.ink}" stroke="${PAL.cream}" stroke-width="2.6"/>
    <path d="M0 76 L-36 118" stroke="${PAL.skin}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="-40" cy="122" r="8" fill="${PAL.skin}" stroke="${PAL.ink}" stroke-width="2.4"/>
    <!-- fork -->
    <path d="M-40 122 L-64 104" stroke="${PAL.cream}" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M-64 104 l-8 -8 m10 5 l-6 -9 m9 5 l-4 -9" stroke="${PAL.cream}" stroke-width="2.6"/>
  </g>
  <!-- hidden menu slip on the table -->
  <g transform="translate(84,196) rotate(-8)">
    <rect width="86" height="52" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <rect x="6" y="6" width="74" height="40" fill="none" stroke="${PAL.crimson}" stroke-width="1.6" stroke-dasharray="5 4"/>
    <text x="43" y="24" text-anchor="middle" font-family="Courier New, monospace" font-size="8" letter-spacing="1.5" fill="${PAL.ink2}">TONIGHT’S MENU</text>
    <text x="43" y="40" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="${PAL.crimson}">? ? ?</text>
  </g>
  <!-- glass + candle glow left -->
  <g transform="translate(40,170)">
    <path d="M0 0 H22 L18 34 H4 Z" fill="${PAL.cream}" opacity="0.85" stroke="${PAL.ink}" stroke-width="2.6"/>
    <path d="M2 12 H20" stroke="${PAL.crimson}" stroke-width="3" opacity="0.8"/>
  </g>
  <!-- big dark vignette corners with words -->
  <text x="24" y="288" font-family="Courier New, monospace" font-size="9" letter-spacing="2.4" fill="${PAL.cream}" opacity="0.75">NO MENU · NO LIGHTS</text>
  <g transform="translate(420,36) rotate(-6)"><text text-anchor="middle" font-family="Courier New, monospace" font-size="9" fill="${PAL.brassL}" letter-spacing="1.5">RESERVED</text></g>
  `;
}

/* ---------------------------------- c09 ---------------------------------- */
function c09(p) {
  return `
  <rect width="480" height="300" fill="#d7c39b"/>
  <!-- storm window -->
  <g transform="translate(24,22)">
    <rect width="132" height="132" fill="#232c38" stroke="${PAL.ink}" stroke-width="4"/>
    <line x1="66" y1="0" x2="66" y2="132" stroke="${PAL.ink}" stroke-width="3.4"/>
    <line x1="0" y1="66" x2="132" y2="66" stroke="${PAL.ink}" stroke-width="3.4"/>
    <path d="M96 14 L70 60 L92 60 L64 112" fill="none" stroke="${PAL.brassL}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    ${Array.from({ length: 16 }, (_, i) => `<line x1="${8 + (i * 29) % 120}" y1="${6 + (i * 17) % 40}" x2="${4 + (i * 29) % 120}" y2="${20 + (i * 17) % 40}" stroke="${PAL.cream}" stroke-width="1.8" opacity="0.7"/>`).join('')}
  </g>
  <!-- desk -->
  <rect y="206" width="480" height="94" fill="#5e2a18"/>
  <rect y="206" width="480" height="94" fill="url(#${p}-hatch)" opacity="0.5"/>
  <rect y="198" width="480" height="12" fill="#8a4426" stroke="${PAL.ink}" stroke-width="3"/>
  <!-- typewriter big -->
  <g transform="translate(120,106)">
    <rect x="0" y="56" width="250" height="46" rx="10" fill="${PAL.ink}" stroke="${PAL.ink}" stroke-width="3"/>
    <path d="M18 56 L40 26 L210 26 L232 56 Z" fill="${PAL.forest}" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="46" y="-18" width="158" height="48" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3"/>
    <text x="125" y="6" text-anchor="middle" font-family="Georgia, 'Nanum Myeongjo', serif" font-size="11.5" fill="${PAL.ink}">내 손으로 이 모든 것을 끝내겠다</text>
    <line x1="58" y1="18" x2="192" y2="18" stroke="${PAL.ink2}" stroke-width="1.5" opacity="0.6"/>
    ${Array.from({ length: 2 }, (_, r) => Array.from({ length: 11 }, (_, c) => `<circle cx="${34 + c * 19}" cy="${68 + r * 14}" r="5.4" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="1.8"/>`).join('')).join('')}
    <!-- exposed typebars: jammed ㅇ bar -->
    <g transform="translate(72,30)">
      <circle cx="0" cy="0" r="0"/>
    </g>
  </g>
  <!-- magnifier over the jammed typebar with ㅇ -->
  <g transform="translate(300,128)">
    <circle cx="0" cy="0" r="58" fill="#f7edd2" fill-opacity="0.55" stroke="${PAL.brass}" stroke-width="8"/>
    <circle cx="0" cy="0" r="58" fill="none" stroke="${PAL.ink}" stroke-width="2.4"/>
    <circle cx="0" cy="0" r="49" fill="none" stroke="${PAL.ink}" stroke-width="1.2" opacity="0.4"/>
    <!-- typebars fan -->
    ${Array.from({ length: 7 }, (_, i) => {
      const a = (-60 + i * 20) * Math.PI / 180;
      const x = Math.sin(a) * 44, y = -Math.cos(a) * 44;
      return `<line x1="0" y1="42" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${PAL.ink}" stroke-width="3.4" stroke-linecap="round"/>`;
    }).join('')}
    <!-- jammed bar (red) with paper wad -->
    <line x1="0" y1="42" x2="-30" y2="-32" stroke="${PAL.crimson}" stroke-width="5" stroke-linecap="round"/>
    <path d="M-40 -40 l16 -6 l10 10 l-6 16 l-16 2 l-8 -10 z" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.4"/>
    <text x="-34" y="-46" font-family="Georgia, serif" font-size="27" font-weight="700" fill="${PAL.crimson}">ㅇ</text>
    <path d="M24 24 L74 74" stroke="${PAL.ink}" stroke-width="11" stroke-linecap="round"/>
    <path d="M24 24 L74 74" stroke="${PAL.brass}" stroke-width="5" stroke-linecap="round"/>
  </g>
  <text x="404" y="286" text-anchor="end" font-family="Courier New, monospace" font-size="9" letter-spacing="1.6" fill="${PAL.cream}">JAMMED TYPEBAR · ㅇ</text>
  <!-- candle + ink -->
  <g transform="translate(38,168)">
    <rect x="0" y="14" width="22" height="42" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <path d="M11 14 q-9 -12 0 -22 q9 10 0 22" fill="${PAL.amber}" stroke="${PAL.ink}" stroke-width="2"/>
    <ellipse cx="11" cy="60" rx="26" ry="8" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2.6"/>
  </g>
  <g transform="translate(448,176)">
    <rect x="0" y="10" width="22" height="26" rx="3" fill="${PAL.ink}"/>
    <rect x="6" y="0" width="10" height="12" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2"/>
    <path d="M-2 16 q-14 6 -22 -6" fill="none" stroke="${PAL.ink}" stroke-width="3.4" stroke-linecap="round"/>
  </g>
  `;
}

/* ---------------------------------- c10 ---------------------------------- */
function c10(p) {
  return `
  <rect width="480" height="300" fill="#2a3340"/>
  ${Array.from({ length: 14 }, (_, i) => `<circle cx="${20 + (i * 71) % 440}" cy="${16 + (i * 43) % 54}" r="${1 + (i % 3) * 0.6}" fill="${PAL.cream}" opacity="0.8"/>`).join('')}
  <!-- warehouse wall/floor -->
  <rect y="212" width="480" height="88" fill="#4d3a28"/>
  <rect y="212" width="480" height="88" fill="url(#${p}-hatch)" opacity="0.45"/>
  <rect y="60" width="480" height="152" fill="#6b5640"/>
  <rect y="60" width="480" height="152" fill="url(#${p}-hatch)" opacity="0.3"/>
  <path d="M0 60 L480 60" stroke="${PAL.ink}" stroke-width="5"/>
  ${Array.from({ length: 8 }, (_, i) => `<line x1="${30 + i * 60}" y1="60" x2="${30 + i * 60}" y2="212" stroke="${PAL.ink}" stroke-width="3" opacity="0.5"/>`).join('')}
  <!-- beam of flashlight on open safe -->
  <path d="M300 118 L206 132 L206 206 L300 176 Z" fill="url(#${p}-glow)" opacity="0.75"/>
  <!-- open safe -->
  <g transform="translate(86,108)">
    <rect x="0" y="0" width="126" height="118" rx="8" fill="#3c3c3c" stroke="${PAL.ink}" stroke-width="4"/>
    <rect x="14" y="14" width="98" height="90" rx="4" fill="${PAL.night}" stroke="${PAL.ink}" stroke-width="3"/>
    <!-- empty shelves -->
    <line x1="14" y1="46" x2="112" y2="46" stroke="${PAL.brass}" stroke-width="3"/>
    <line x1="14" y1="76" x2="112" y2="76" stroke="${PAL.brass}" stroke-width="3"/>
    <text x="63" y="68" text-anchor="middle" font-family="Courier New, monospace" font-size="9" fill="${PAL.brassL}" letter-spacing="2">EMPTY</text>
    <!-- open door -->
    <path d="M126 6 L186 22 L186 132 L126 112 Z" fill="#555" stroke="${PAL.ink}" stroke-width="3.4"/>
    <circle cx="142" cy="60" r="9" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="3"/>
    <path d="M142 60 L154 44" stroke="${PAL.ink}" stroke-width="4"/>
  </g>
  <!-- guard dog lying by the door: calm, no bark -->
  <g transform="translate(316,196)">
    <path d="M0 52 q10 -34 54 -34 q40 0 52 30 q4 12 -6 12 l-94 0 q-10 0 -6 -8 Z" fill="#8a6a44" stroke="${PAL.ink}" stroke-width="3.4"/>
    <path d="M26 20 q18 -14 44 -4" fill="none" stroke="${PAL.ink}" stroke-width="3" opacity="0.6"/>
    <circle cx="88" cy="26" r="20" fill="#a07a4e" stroke="${PAL.ink}" stroke-width="3.4"/>
    <path d="M76 8 l-8 -18 l16 8 Z" fill="#5e4428" stroke="${PAL.ink}" stroke-width="3"/>
    <path d="M100 8 l8 -18 l-16 8 Z" fill="#5e4428" stroke="${PAL.ink}" stroke-width="3"/>
    <circle cx="82" cy="24" r="3" fill="${PAL.ink}"/><circle cx="96" cy="24" r="3" fill="${PAL.ink}"/>
    <ellipse cx="89" cy="34" rx="7" ry="5" fill="${PAL.ink}"/>
    <path d="M104 38 q10 4 8 14" fill="none" stroke="${PAL.ink}" stroke-width="3" stroke-linecap="round"/>
    <path d="M10 50 q-12 8 -6 22" fill="none" stroke="${PAL.ink}" stroke-width="4" stroke-linecap="round"/>
    <!-- zzz? no. quiet marks: crossed-out bark symbol -->
    <g transform="translate(96,-6)">
      <circle r="16" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.6"/>
      <text x="0" y="5" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="700" fill="${PAL.ink}">!</text>
      <line x1="-12" y1="-12" x2="12" y2="12" stroke="${PAL.crimson}" stroke-width="4" stroke-linecap="round"/>
    </g>
  </g>
  <!-- guard cap left on a crate -->
  <g transform="translate(46,224)">
    <rect width="74" height="46" fill="#8a6a44" stroke="${PAL.ink}" stroke-width="3"/>
    <path d="M62 10 q30 2 34 -8 q4 12 -14 18 q-10 2 -20 -2 Z" fill="${PAL.forest}" stroke="${PAL.ink}" stroke-width="2.8"/>
    <rect x="66" y="0" width="8" height="10" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2"/>
  </g>
  <!-- watchman silhouette with torch -->
  <g transform="translate(388,112)">
    <circle cx="30" cy="18" r="16" fill="${PAL.ink}"/>
    <path d="M10 12 q20 -16 40 0 l-4 -12 q-16 -8 -32 0 Z" fill="${PAL.forest}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <path d="M8 38 L52 38 L60 116 L0 116 Z" fill="${PAL.ink}"/>
    <path d="M52 56 L-2 44" stroke="${PAL.ink}" stroke-width="8" stroke-linecap="round"/>
    <rect x="-14" y="36" width="16" height="14" rx="2" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2"/>
    <circle cx="34" cy="62" r="7" fill="none" stroke="${PAL.brassL}" stroke-width="3"/>
    <circle cx="50" cy="76" r="5" fill="none" stroke="${PAL.brassL}" stroke-width="3"/>
  </g>
  <text x="24" y="288" font-family="Courier New, monospace" font-size="9" letter-spacing="2.2" fill="${PAL.cream}" opacity="0.8">THE DOG NEVER BARKED</text>
  `;
}

/* ---------------------------------- c11 ---------------------------------- */
function c11(p) {
  return `
  <rect width="480" height="300" fill="#c9d3d6"/>
  <rect width="480" height="150" fill="#33546b"/>
  <rect width="480" height="150" fill="url(#${p}-hatch2)" opacity="0.25"/>
  <!-- clouds -->
  <g fill="${PAL.cream}" opacity="0.85">
    <ellipse cx="80" cy="150" rx="70" ry="20"/><ellipse cx="150" cy="162" rx="56" ry="16"/>
    <ellipse cx="390" cy="40" rx="64" ry="16"/><ellipse cx="330" cy="50" rx="40" ry="12"/>
  </g>
  <path d="M0 176 H480" stroke="${PAL.ink}" stroke-width="3" opacity="0.3"/>
  <!-- distant hills + old runway -->
  <path d="M0 300 L0 250 Q120 216 250 250 Q360 276 480 240 L480 300 Z" fill="${PAL.forest}" stroke="${PAL.ink}" stroke-width="3.4"/>
  <path d="M0 300 L0 250 Q120 216 250 250 Q360 276 480 240 L480 300 Z" fill="url(#${p}-hatch2)" opacity="0.3"/>
  <g transform="translate(268,250) rotate(-9)">
    <path d="M0 22 L190 0 L214 16 L16 40 Z" fill="#5d5d5d" stroke="${PAL.ink}" stroke-width="3.4"/>
    <path d="M40 22 L64 20 M104 14 L128 12 M160 8 L184 6" stroke="${PAL.cream}" stroke-width="4" stroke-dasharray="14 12"/>
  </g>
  <!-- gliding airliner -->
  <g transform="translate(112,84) rotate(-9)">
    <path d="M0 30 Q30 4 150 12 Q196 16 218 28 Q150 44 40 46 Q10 44 0 30 Z" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3.4"/>
    <path d="M86 22 L58 78 L92 78 L120 24 Z" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3.4"/>
    <path d="M96 30 L176 34 L182 44 L100 42 Z" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="3"/>
    <path d="M198 16 L222 4 L228 16 L208 26 Z" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3"/>
    <!-- dead engines: grey crossed circles -->
    <g transform="translate(112,50)"><ellipse rx="14" ry="9" fill="#9aa5a8" stroke="${PAL.ink}" stroke-width="2.8"/><line x1="-8" y1="-6" x2="8" y2="6" stroke="${PAL.crimson}" stroke-width="3.4" stroke-linecap="round"/><line x1="8" y1="-6" x2="-8" y2="6" stroke="${PAL.crimson}" stroke-width="3.4" stroke-linecap="round"/></g>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${30 + i * 20}" y="24" width="9" height="7" rx="2" fill="${PAL.ink}"/>`).join('')}
    <!-- windows -->
    ${Array.from({ length: 7 }, (_, i) => `<circle cx="${44 + i * 16}" cy="35" r="2.6" fill="${PAL.ink}"/>`).join('')}
  </g>
  <!-- dashed glide path to the runway -->
  <path d="M330 110 Q330 190 372 256" fill="none" stroke="${PAL.crimson}" stroke-width="3" stroke-dasharray="8 7"/>
  <path d="M372 256 l-12 -4 l8 -10 z" fill="${PAL.crimson}"/>
  <text x="348" y="176" font-family="Courier New, monospace" font-size="9" fill="${PAL.cream}" letter-spacing="1.5" transform="rotate(64 348 176)">17 MIN · GLIDE</text>
  <!-- fuel gauge -->
  <g transform="translate(34,176)">
    <rect x="0" y="0" width="104" height="96" rx="10" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3.4"/>
    <path d="M14 60 A38 38 0 0 1 90 60" fill="none" stroke="${PAL.ink}" stroke-width="3"/>
    <path d="M66 40 A38 38 0 0 1 90 60" fill="none" stroke="${PAL.crimson}" stroke-width="7"/>
    <line x1="52" y1="60" x2="18" y2="42" stroke="${PAL.ink}" stroke-width="4.4" stroke-linecap="round"/>
    <circle cx="52" cy="60" r="5" fill="${PAL.ink}"/>
    <text x="12" y="82" font-family="Georgia, serif" font-size="18" font-weight="700" fill="${PAL.crimson}">E</text>
    <text x="80" y="82" font-family="Georgia, serif" font-size="14" fill="${PAL.ink}">F</text>
    <text x="52" y="93" text-anchor="middle" font-family="Courier New, monospace" font-size="7.5" letter-spacing="1" fill="${PAL.ink2}">FUEL · EMPTY</text>
  </g>
  <!-- paper glider hint -->
  <g transform="translate(52,94) rotate(-14)">
    <path d="M0 20 L64 0 L38 28 L30 18 Z" fill="${PAL.brassL}" stroke="${PAL.ink}" stroke-width="2.6"/>
  </g>
  <text x="24" y="288" font-family="Courier New, monospace" font-size="9" letter-spacing="2" fill="${PAL.cream}" opacity="0.9">ENGINES OUT · RUNWAY STILL THERE</text>
  `;
}

/* ---------------------------------- c12 ---------------------------------- */
function c12(p) {
  return `
  <rect width="480" height="300" fill="#e8d5ab"/>
  <rect y="214" width="480" height="86" fill="#6b321d"/>
  <rect y="214" width="480" height="86" fill="url(#${p}-hatch)" opacity="0.5"/>
  <rect y="206" width="480" height="12" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="2.6"/>
  <!-- warm lamp glow -->
  <ellipse cx="392" cy="120" rx="130" ry="120" fill="url(#${p}-glow)" opacity="0.75"/>
  <!-- window with two skies -->
  <g transform="translate(26,26)">
    <rect width="120" height="120" fill="#2b3a44" stroke="${PAL.ink}" stroke-width="4"/>
    <line x1="60" y1="0" x2="60" y2="120" stroke="${PAL.ink}" stroke-width="3.4"/>
    <line x1="0" y1="60" x2="120" y2="60" stroke="${PAL.ink}" stroke-width="3.4"/>
    <circle cx="90" cy="26" r="10" fill="${PAL.cream}" opacity="0.9"/>
    <circle cx="26" cy="26" r="10" fill="${PAL.amber}" opacity="0.9"/>
    <text x="30" y="104" text-anchor="middle" font-family="Courier New, monospace" font-size="7.5" fill="${PAL.cream}" letter-spacing="1">SEOUL</text>
    <text x="90" y="104" text-anchor="middle" font-family="Courier New, monospace" font-size="7.5" fill="${PAL.cream}" letter-spacing="1">SON</text>
  </g>
  <!-- framed photo of son in uniform -->
  <g transform="translate(168,28) rotate(3)">
    <rect width="70" height="90" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="8" y="8" width="54" height="74" fill="#cfd9cf" stroke="${PAL.ink}" stroke-width="2"/>
    <circle cx="35" cy="34" r="13" fill="${PAL.ink}"/>
    <path d="M14 46 q21 -12 42 0 l0 30 l-42 0 z" fill="${PAL.forest}" stroke="${PAL.ink}" stroke-width="2"/>
    <path d="M22 36 q13 -12 26 0 l-3 -9 q-10 -5 -20 0 Z" fill="${PAL.forest}"/>
    <rect x="30" y="52" width="10" height="8" fill="${PAL.brassL}"/>
  </g>
  <!-- grandfather silhouette seated -->
  <g transform="translate(252,92)">
    <circle cx="46" cy="34" r="27" fill="${PAL.skin}" stroke="${PAL.ink}" stroke-width="3.4"/>
    <path d="M20 30 q26 -34 56 -4 q4 -18 -14 -26 q-28 -8 -42 30 Z" fill="#8a8578" stroke="${PAL.ink}" stroke-width="3"/>
    <circle cx="36" cy="34" r="9" fill="none" stroke="${PAL.ink}" stroke-width="2.6"/>
    <circle cx="58" cy="34" r="9" fill="none" stroke="${PAL.ink}" stroke-width="2.6"/>
    <line x1="45" y1="34" x2="49" y2="34" stroke="${PAL.ink}" stroke-width="2.6"/>
    <path d="M38 52 q8 6 16 0" fill="none" stroke="${PAL.ink}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M12 66 L82 66 L96 150 L-4 150 Z" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="3.4"/>
    <path d="M46 66 L46 150" stroke="${PAL.ink}" stroke-width="2.4" opacity="0.5"/>
    <circle cx="60" cy="90" r="3" fill="${PAL.brassL}"/><circle cx="60" cy="110" r="3" fill="${PAL.brassL}"/>
  </g>
  <!-- two wrists with watches: left 19:00, right 04:00 -->
  <g transform="translate(300,166)">
    <!-- left arm horizontal -->
    <rect x="0" y="0" width="172" height="30" rx="15" fill="${PAL.skin}" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="18" y="0" width="46" height="30" fill="${PAL.crimson}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <circle cx="40" cy="36" r="27" fill="${PAL.cream}" stroke="${PAL.brass}" stroke-width="6"/>
    <circle cx="40" cy="36" r="21" fill="none" stroke="${PAL.ink}" stroke-width="1.6"/>
    <line x1="40" y1="36" x2="40" y2="22" stroke="${PAL.ink}" stroke-width="3.4" stroke-linecap="round"/>
    <line x1="40" y1="36" x2="52" y2="42" stroke="${PAL.ink}" stroke-width="2.8" stroke-linecap="round"/>
    <text x="40" y="78" text-anchor="middle" font-family="Courier New, monospace" font-size="10" font-weight="700" fill="${PAL.ink}">19:00</text>
    <!-- right arm -->
    <rect x="58" y="56" width="172" height="30" rx="15" fill="${PAL.skin}" stroke="${PAL.ink}" stroke-width="3"/>
    <rect x="120" y="56" width="46" height="30" fill="${PAL.forest}" stroke="${PAL.ink}" stroke-width="2.6"/>
    <circle cx="142" cy="98" r="27" fill="${PAL.cream}" stroke="${PAL.brass}" stroke-width="6"/>
    <circle cx="142" cy="98" r="21" fill="none" stroke="${PAL.ink}" stroke-width="1.6"/>
    <line x1="142" y1="98" x2="132" y2="86" stroke="${PAL.ink}" stroke-width="3.4" stroke-linecap="round"/>
    <line x1="142" y1="98" x2="158" y2="94" stroke="${PAL.ink}" stroke-width="2.8" stroke-linecap="round"/>
    <text x="184" y="102" font-family="Courier New, monospace" font-size="10" font-weight="700" fill="${PAL.ink}">04:00</text>
  </g>
  <!-- phone on table -->
  <g transform="translate(288,232)">
    <rect width="46" height="32" rx="6" fill="${PAL.ink}" stroke="${PAL.ink}" stroke-width="2"/>
    <rect x="5" y="5" width="36" height="22" rx="3" fill="${PAL.forestL}"/>
    <path d="M14 16 l8 -8 l6 6 l8 -10" fill="none" stroke="${PAL.cream}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="34" cy="4" r="7" fill="${PAL.crimson}" stroke="${PAL.cream}" stroke-width="2"/>
  </g>
  <!-- tiny airmail plane between watches -->
  <g transform="translate(214,54) rotate(12)">
    <path d="M0 14 L44 2 L22 22 L18 14 Z" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="2.4"/>
    <path d="M44 2 q10 -6 16 -2" fill="none" stroke="${PAL.crimson}" stroke-width="2.4" stroke-dasharray="4 4"/>
  </g>
  <text x="456" y="286" text-anchor="end" font-family="Courier New, monospace" font-size="9" letter-spacing="2" fill="${PAL.cream}">TWO WATCHES · TWO TIMES</text>
  `;
}

const RENDERERS = { c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12 };

export function illustration(caseData) {
  const id = typeof caseData === 'string' ? caseData : caseData.id;
  const num = typeof caseData === 'string' ? Number(id.slice(1)) : caseData.no;
  const fn = RENDERERS[id];
  if (!fn) return '';
  return wrap(id, num, fn(id));
}

/* --------------------------------- hero --------------------------------- */
export function heroArt() {
  const p = 'hero';
  return `<svg class="hero-svg" viewBox="0 0 560 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Detective's desk with case folder, magnifying glass and wax seal">${defs(p)}
    <rect width="560" height="360" rx="10" fill="#d8c59c"/>
    <rect width="560" height="360" rx="10" fill="url(#${p}-dots)" opacity="0.4"/>
    <!-- leather desk blotter -->
    <rect x="30" y="60" width="500" height="260" rx="8" fill="#6d3a24" stroke="${PAL.ink}" stroke-width="4"/>
    <rect x="42" y="72" width="476" height="236" rx="5" fill="#8a4a2e" stroke="${PAL.brass}" stroke-width="2" stroke-dasharray="10 6"/>
    <rect x="42" y="72" width="476" height="236" rx="5" fill="url(#${p}-hatch)" opacity="0.35"/>
    <!-- manila folder -->
    <g transform="translate(84,96) rotate(-3)">
      <path d="M0 26 L0 6 Q0 0 8 0 L92 0 Q100 0 104 8 L112 22 L246 22 L246 190 L0 190 Z" fill="#c9a261" stroke="${PAL.ink}" stroke-width="4"/>
      <rect x="20" y="40" width="206" height="132" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3"/>
      <text x="34" y="72" font-family="Courier New, monospace" font-size="12" letter-spacing="3" fill="${PAL.ink2}">CASE FILE · NO. 07</text>
      <text x="34" y="104" font-family="Georgia, 'Nanum Myeongjo', serif" font-size="23" font-weight="700" fill="${PAL.ink}">탐정기록관</text>
      <text x="34" y="126" font-family="Courier New, monospace" font-size="10.5" letter-spacing="2" fill="${PAL.crimson}">THE TAMJUNG ARCHIVE</text>
      <line x1="34" y1="140" x2="196" y2="140" stroke="${PAL.ink}" stroke-width="1.6"/>
      ${Array.from({ length: 3 }, (_, i) => `<line x1="34" y1="${152 + i * 8}" x2="${170 - i * 24}" y2="${152 + i * 8}" stroke="${PAL.ink2}" stroke-width="2" opacity="0.6"/>`).join('')}
      <rect x="196" y="24" width="34" height="34" fill="none" stroke="${PAL.crimson}" stroke-width="2" opacity="0" />
    </g>
    <!-- magnifying glass -->
    <g transform="translate(360,128)">
      <circle r="70" fill="#f7edd2" fill-opacity="0.32" stroke="${PAL.brass}" stroke-width="12"/>
      <circle r="70" fill="none" stroke="${PAL.ink}" stroke-width="3"/>
      <circle r="58" fill="none" stroke="${PAL.ink}" stroke-width="1.4" opacity="0.4"/>
      <text x="-26" y="4" font-family="Georgia, serif" font-size="36" font-weight="700" fill="${PAL.crimson}">?</text>
      <text x="6" y="10" font-family="Georgia, serif" font-size="44" font-weight="700" fill="${PAL.ink}">?</text>
      <path d="M48 50 L118 122" stroke="${PAL.ink}" stroke-width="20" stroke-linecap="round"/>
      <path d="M48 50 L118 122" stroke="${PAL.brass}" stroke-width="11" stroke-linecap="round"/>
    </g>
    <!-- ink bottle & quill -->
    <g transform="translate(452,252)">
      <rect x="0" y="18" width="46" height="40" rx="5" fill="${PAL.ink}" stroke="${PAL.ink}" stroke-width="3"/>
      <rect x="12" y="2" width="22" height="18" fill="${PAL.brass}" stroke="${PAL.ink}" stroke-width="3"/>
      <rect x="8" y="30" width="30" height="18" rx="2" fill="${PAL.cream}" opacity="0.9"/>
      <text x="23" y="43" text-anchor="middle" font-family="Courier New, monospace" font-size="8" fill="${PAL.ink}">INK</text>
      <path d="M30 4 q26 -34 54 -50 q-4 30 -22 44 q-12 10 -26 14 Z" fill="${PAL.cream}" stroke="${PAL.ink}" stroke-width="3"/>
      <path d="M30 6 L76 -36" stroke="${PAL.ink}" stroke-width="2"/>
    </g>
    <!-- wax seal -->
    <g transform="translate(66,262)">
      <circle r="34" fill="${PAL.crimson}" stroke="${PAL.crimsonD}" stroke-width="4"/>
      <circle r="24" fill="none" stroke="${PAL.cream}" stroke-width="2" stroke-dasharray="2 4"/>
      <text x="0" y="10" text-anchor="middle" font-family="Georgia, 'Nanum Myeongjo', serif" font-size="28" font-weight="700" fill="${PAL.cream}">探</text>
    </g>
    <!-- paper clips -->
    <g transform="translate(300,296)" stroke="${PAL.brass}" stroke-width="5" fill="none" stroke-linecap="round">
      <path d="M0 0 L34 0 Q46 0 46 10 Q46 20 34 20 L12 20 Q4 20 4 13 Q4 6 12 6 L32 6"/>
    </g>
    <rect width="560" height="360" filter="url(#${p}-grain)" opacity="0.5" style="mix-blend-mode:multiply"/>
    <rect x="4" y="4" width="552" height="352" rx="8" fill="none" stroke="${PAL.ink}" stroke-width="5"/>
    <rect x="10" y="10" width="540" height="340" rx="5" fill="none" stroke="${PAL.cream}" stroke-width="1.5" opacity="0.4"/>
  </svg>`;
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
