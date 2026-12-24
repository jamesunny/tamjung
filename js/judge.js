// tamjung — offline judge engine (pure ESM, no DOM, works in browser and Node)
// Handles: question normalisation, yes/no matching with negation, and final-theory evaluation.

const PUNCT_RE = /[?!.,;:~…·()\[\]{}<>\/\\|_"“”‘’`^%+=$@#&*—–-]/g;

/** Basic normalisation shared by text and tokens. */
export function normText(input) {
  let t = String(input == null ? '' : input).normalize('NFKC').toLowerCase();
  t = t.replace(/[’‘`]/g, "'");
  t = t.replace(PUNCT_RE, ' ');
  t = t.replace(/\s+/g, ' ').trim();
  // English contractions -> expanded so negation markers are visible
  t = t.replace(/\bcan't\b/g, 'can not')
       .replace(/\bwon't\b/g, 'will not')
       .replace(/\bcannot\b/g, 'can not')
       .replace(/n't\b/g, ' not');
  t = t.replace(/'s\b/g, 's').replace(/'/g, '');
  t = t.replace(/\s+/g, ' ').trim();
  return t;
}

/** Remove every space (Korean matching is whitespace-insensitive). */
export function compactOf(norm) {
  return norm.replace(/\s+/g, '');
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const HANGUL_RE = /[\u3131-\u318E\uAC00-\uD7A3]/;

/**
 * Match a single pattern token against normalised text.
 * - Korean tokens: whitespace-insensitive substring match (compact form).
 * - Latin tokens: word-boundary match; trailing "*" allows a prefix match (e.g. "fabricat*").
 * Returns a positive specificity score (length of the matched token) or 0.
 */
export function matchToken(norm, compactStr, token) {
  const rawToken = String(token == null ? '' : token).trim();
  const isPrefix = rawToken.endsWith('*');
  const t = normText(isPrefix ? rawToken.slice(0, -1) : rawToken);
  if (!t) return 0;
  if (HANGUL_RE.test(t)) {
    const tc = t.replace(/\s+/g, '');
    return compactStr.includes(tc) ? Math.max(1, tc.length) : 0;
  }
  const body = t;
  const lead = '(?:^|[^a-z0-9])';
  const re = isPrefix
    ? new RegExp(lead + escapeRe(body))
    : new RegExp(lead + escapeRe(body) + '(?![a-z0-9])');
  return re.test(norm) ? Math.max(1, body.length) : 0;
}

// ---------------------------------------------------------------------------
// Inflection-tolerant matching for final-theory keywords/links
// (questions keep the stricter matchToken above; the final theory accepts
// natural conjugations, colloquial forms and common synonyms)
// ---------------------------------------------------------------------------

const SYL_START = 0xac00;
const SYL_COUNT = 11172;

// Hangul vowel indices (0..20): 0ㅏ 1ㅐ 2ㅑ 3ㅒ 4ㅓ 5ㅔ 6ㅕ 7ㅖ 8ㅗ 9ㅘ 10ㅙ 11ㅚ 12ㅛ 13ㅜ 14ㅝ 15ㅞ 16ㅟ 17ㅠ 18ㅡ 19ㅢ 20ㅣ
// When a vowel-final stem meets 어/아 the vowel contracts to the value below.
const KO_CONTRACT_VOWEL = [0, 1, 2, 3, 4, 5, 6, 7, 9, 9, 10, 11, 12, 14, 14, 15, 16, 17, 4, 19, 6];
// Reverse contraction candidates (e.g. ㅝ came from ㅜ: 주 → 줘, 줬).
const KO_BASE_VOWELS = {
  1: [0],        // ㅐ ← ㅏ (하 → 해, 했)
  4: [18],       // ㅓ ← ㅡ (쓰 → 써, 썼)
  6: [20],       // ㅕ ← ㅣ (치 → 쳐, 쳤)
  9: [8],        // ㅘ ← ㅗ (보 → 봐, 봤)
  10: [11, 8],   // ㅙ ← ㅚ (되 → 돼, 됐), ㅗ
  11: [8],       // ㅚ ← ㅗ
  14: [13],      // ㅝ ← ㅜ (주 → 줘, 줬)
  15: [14, 13],  // ㅞ ← ㅝ, ㅜ
};
// Noun/particle syllables that should not be treated as a verb's ㄴ adnominal form.
const KO_PARTICLE_LAST = new Set([
  '을', '를', '은', '는', '이', '가', '에', '게', '도', '만', '로', '와', '과', '요',
  '나', '야', '의', '께', '데', '대', '래', '네', '어', '아', '자', '서', '고', '지', '면', '며', '다',
]);

function composeSyl(L, V, T) {
  return String.fromCodePoint(SYL_START + L * 588 + V * 28 + T);
}

/**
 * Generate conjugated Korean surface forms for a token's final syllable
 * (e.g. "돈을 주" → "돈을 줘", "돈을 줬"; "불을 끄" → "불을 껐"; "걸린" → "걸려").
 */
export function koInflectionVariants(compactToken) {
  const out = new Set();
  const tc = String(compactToken || '');
  if (tc.length < 2) return out;
  let base = tc;
  if (base.endsWith('다') && base.length >= 3) base = base.slice(0, -1);
  const last = base[base.length - 1];
  const code = last.codePointAt(0) - SYL_START;
  if (code < 0 || code >= SYL_COUNT) return out;
  const L = Math.floor(code / 588);
  const V = Math.floor((code % 588) / 28);
  const T = code % 28;
  const prefix = base.slice(0, -1);

  const stems = new Set();
  if (T === 0) {
    // vowel-final stem (주, 끄, 사, 되, 하 …)
    stems.add(V);
  } else if (T === 20) {
    // past ㅆ form (줬, 됐, 했, 봤, 썼 …) → recover the base stem too
    stems.add(V);
    for (const v of KO_BASE_VOWELS[V] || []) stems.add(v);
  } else if (T === 4) {
    // ㄴ adnominal form (걸린, 막힌, 비친 …) → recover the base stem too
    if (KO_PARTICLE_LAST.has(last)) return out;
    stems.add(V);
    for (const v of KO_BASE_VOWELS[V] || []) stems.add(v);
  } else {
    return out;
  }

  for (const v0 of stems) {
    let vc = KO_CONTRACT_VOWEL[v0];
    if (L === 18 && v0 === 0) vc = 1; // 하 → 해, 했
    const forms = [
      [v0, 0], [vc, 0], [vc, 20], [v0, 4], [v0, 8], [v0, 16], [v0, 17],
    ];
    for (const [v, t] of forms) {
      const syl = composeSyl(L, v, t);
      if (syl !== last) out.add(prefix + syl);
    }
  }
  return out;
}

// Irregular English verbs: every form in a group matches every other form.
const EN_IRREGULAR_GROUPS = [
  ['be', 'is', 'are', 'was', 'were', 'been', 'being', 'am'],
  ['have', 'has', 'had', 'having'],
  ['do', 'does', 'did', 'done', 'doing'],
  ['go', 'goes', 'went', 'gone', 'going'],
  ['give', 'gave', 'given', 'giving'],
  ['take', 'took', 'taken', 'taking'],
  ['make', 'made', 'making'],
  ['come', 'came', 'coming'],
  ['see', 'saw', 'seen', 'seeing'],
  ['eat', 'ate', 'eaten', 'eating'],
  ['buy', 'bought', 'buying'],
  ['get', 'got', 'gotten', 'getting'],
  ['say', 'said', 'saying'],
  ['find', 'found', 'finding'],
  ['tell', 'told', 'telling'],
  ['think', 'thought', 'thinking'],
  ['feel', 'felt', 'feeling'],
  ['leave', 'left', 'leaving'],
  ['keep', 'kept', 'keeping'],
  ['hear', 'heard', 'hearing'],
  ['bring', 'brought', 'bringing'],
  ['write', 'wrote', 'written', 'writing'],
  ['run', 'ran', 'running'],
  ['begin', 'began', 'begun', 'beginning'],
  ['know', 'knew', 'known', 'knowing'],
  ['grow', 'grew', 'grown', 'growing'],
  ['fly', 'flew', 'flown', 'flying'],
  ['die', 'died', 'dying', 'dead'],
  ['lie', 'lied', 'lying'],
  ['lay', 'laid', 'lying'],
  ['pay', 'paid', 'paying'],
  ['sell', 'sold', 'selling'],
  ['spend', 'spent', 'spending'],
  ['build', 'built', 'building'],
  ['break', 'broke', 'broken', 'breaking'],
  ['steal', 'stole', 'stolen', 'stealing'],
  ['hide', 'hid', 'hidden', 'hiding'],
  ['fall', 'fell', 'fallen', 'falling'],
  ['rise', 'rose', 'risen', 'rising'],
  ['feed', 'fed', 'feeding'],
  ['meet', 'met', 'meeting'],
  ['send', 'sent', 'sending'],
  ['strike', 'struck', 'striking'],
  ['stick', 'stuck', 'sticking'],
  ['hang', 'hung', 'hanging'],
  ['freeze', 'froze', 'frozen', 'freezing'],
  ['wake', 'woke', 'woken', 'waking'],
  ['drive', 'drove', 'driven', 'driving'],
  ['ride', 'rode', 'ridden', 'riding'],
  ['shine', 'shone', 'shining'],
  ['shoot', 'shot', 'shooting'],
  ['light', 'lit', 'lighting'],
  ['smell', 'smelt', 'smelled', 'smelling'],
  ['spill', 'spilt', 'spilled', 'spilling'],
  ['learn', 'learnt', 'learned', 'learning'],
  ['burn', 'burnt', 'burned', 'burning'],
  ['sleep', 'slept', 'sleeping'],
  ['keep', 'kept', 'keeping'],
  ['lose', 'lost', 'losing'],
  ['win', 'won', 'winning'],
  ['sit', 'sat', 'sitting'],
  ['stand', 'stood', 'standing'],
  ['understand', 'understood', 'understanding'],
  ['shut', 'shutting'],
  ['cut', 'cutting'],
  ['put', 'putting'],
  ['set', 'setting'],
  ['let', 'letting'],
  ['read', 'reading'],
  ['hold', 'held', 'holding'],
  ['show', 'showed', 'shown', 'showing'],
  ['speak', 'spoke', 'spoken', 'speaking'],
  ['choose', 'chose', 'chosen', 'choosing'],
  ['forget', 'forgot', 'forgotten', 'forgetting'],
  ['forgive', 'forgave', 'forgiven', 'forgiving'],
  ['blow', 'blew', 'blown', 'blowing'],
  ['draw', 'drew', 'drawn', 'drawing'],
  ['throw', 'threw', 'thrown', 'throwing'],
  ['wear', 'wore', 'worn', 'wearing'],
  ['tear', 'tore', 'torn', 'tearing'],
  ['beat', 'beaten', 'beating'],
  ['bite', 'bit', 'bitten', 'biting'],
  ['dig', 'dug', 'digging'],
  ['lead', 'led', 'leading'],
  ['seek', 'sought', 'seeking'],
  ['fight', 'fought', 'fighting'],
  ['teach', 'taught', 'teaching'],
  ['catch', 'caught', 'catching'],
  ['deal', 'dealt', 'dealing'],
  ['mean', 'meant', 'meaning'],
  ['ring', 'rang', 'rung', 'ringing'],
  ['sing', 'sang', 'sung', 'singing'],
  ['drink', 'drank', 'drunk', 'drinking'],
  ['swim', 'swam', 'swum', 'swimming'],
  ['sink', 'sank', 'sunk', 'sinking'],
  ['slide', 'slid', 'sliding'],
  ['forbid', 'forbade', 'forbidden', 'forbidding'],
  ['wear', 'wore', 'worn', 'wearing'],
];

function enWordVariants(word) {
  const out = new Set([word]);
  const w = word;
  if (w.length >= 2) {
    if (w.endsWith('e')) out.add(w + 's');
    else if (/(?:s|x|z|ch|sh)$/.test(w)) out.add(w + 'es');
    else out.add(w + 's');
    if (w.endsWith('e')) out.add(w + 'd');
    else {
      out.add(w + 'ed');
      if (/[^aeiou][aeiou][bcdfglmnprstvz]$/.test(w) && w.length >= 3) out.add(w + w.slice(-1) + 'ed');
    }
    if (/[^aeiou]y$/.test(w)) { out.add(w.slice(0, -1) + 'ies'); out.add(w.slice(0, -1) + 'ied'); }
    if (w.endsWith('ie')) out.add(w.slice(0, -2) + 'ying');
    else if (w.endsWith('e') && !w.endsWith('ee')) out.add(w.slice(0, -1) + 'ing');
    else {
      out.add(w + 'ing');
      if (/[^aeiou][aeiou][bcdfglmnprstvz]$/.test(w) && w.length >= 3) out.add(w + w.slice(-1) + 'ing');
    }
    // reverse: if the token itself is inflected, allow its base form too
    if (w.endsWith('ing')) { out.add(w.slice(0, -3)); out.add(w.slice(0, -3) + 'e'); }
    if (w.endsWith('ed')) { out.add(w.slice(0, -2)); out.add(w.slice(0, -1)); }
    if (w.endsWith('es')) out.add(w.slice(0, -2));
    if (w.endsWith('s')) out.add(w.slice(0, -1));
  }
  for (const group of EN_IRREGULAR_GROUPS) {
    if (group.includes(w)) for (const g of group) out.add(g);
  }
  return out;
}

function enWordRegex(word) {
  const isPrefix = word.endsWith('*');
  const w = isPrefix ? word.slice(0, -1) : word;
  if (!w) return null;
  const lead = '(?:^|[^a-z0-9])';
  if (isPrefix) return new RegExp(lead + escapeRe(w));
  const vars = [...enWordVariants(w)].sort((a, b) => b.length - a.length);
  return new RegExp(lead + '(?:' + vars.map(escapeRe).join('|') + ')(?![a-z0-9])');
}

/**
 * Tolerant keyword/link matching for final theories.
 * - Korean: inflection-aware (주→줘, 끄→껐, 걸린→걸려 …) on top of matchToken.
 * - English: word-level inflection (plural/past/gerund and irregular verbs) and "*" prefixes.
 */
export function matchTheoryToken(norm, compactStr, token) {
  const direct = matchToken(norm, compactStr, token);
  if (direct > 0) return direct;
  const rawToken = String(token == null ? '' : token).trim();
  const t = normText(rawToken.endsWith('*') ? rawToken.slice(0, -1) : rawToken);
  if (!t) return 0;
  if (HANGUL_RE.test(t)) {
    const tc = t.replace(/\s+/g, '');
    for (const v of koInflectionVariants(tc)) {
      if (compactStr.includes(v)) return Math.max(1, tc.length - 1);
    }
    return 0;
  }
  // Latin token: every content word must appear (in any inflected form).
  // Articles are optional so "buy a meal" also matches "bought meals".
  let words = t.split(' ').filter(Boolean);
  if (words.length >= 2) {
    const content = words.filter((w) => w !== 'a' && w !== 'an' && w !== 'the');
    if (content.length) words = content;
  }
  if (!words.length) return 0;
  for (const w of words) {
    const re = enWordRegex(w);
    if (!re || !re.test(norm)) return 0;
  }
  return Math.max(1, t.length - 1);
}

// ---------------------------------------------------------------------------
// Negation detection (Korean / English)
// ---------------------------------------------------------------------------

const NEG_KO_WORD_EXCLUSIONS = [
  '틀림', '다름', '어김', '끊임', '빠짐', '거침', '미련', '가차', '예외', '쉼', '하나', '말', '소리',
];

/** Returns true if the question appears to negate its own proposition. */
export function detectNegation(norm) {
  if (!norm) return false;
  let hit = false;

  // Korean: ~하지 않다, 않았나요, 않나요 ...
  if (/않/.test(norm)) return true;

  // Korean: 못 하다 (question forms only — "못하게 하는" is attributive, not a negated predicate)
  if (/못\s?(?:하(?!게|도록|는|던|면|고)|했|해|들|먹|가|보|있|나|되|된|돼)/.test(norm)) return true;

  // Korean: standalone adverb 안 (avoid 안경, 안방, 안개 ...)
  if (/(?:^|\s)안(?:\s|$|하|했|한|해|들|먹|가|보|있|나|되|된|돼|맞|좋|싶|주|사|팔|잘|끝|내|잊|울|서|앉|일어)/.test(norm)) return true;

  // Korean: 아니다 question forms (아닌가요, 아니었나요 ... but not "A가 아닌 B")
  if (/아닌가|아닌지|아니냐|아니죠|아니야|아니다|아니에요|아니었|아닐까|아니겠|아닌데|아니던|아닌감|아녜요/.test(norm)) return true;

  // Korean: 없다 / 없었나요 — unless part of idioms like 틀림없다, 다름없다 ...
  let from = 0;
  const comp = compactOf(norm);
  while (true) {
    const i = comp.indexOf('없', from);
    if (i < 0) break;
    const before = comp.slice(Math.max(0, i - 3), i);
    const excluded = NEG_KO_WORD_EXCLUSIONS.some((w) => before.endsWith(w));
    if (!excluded) { hit = true; break; }
    from = i + 1;
  }
  if (hit) return true;

  // English
  if (/\b(?:not|never|no|none|nothing|nobody|nowhere|neither|nor|without|unable)\b/.test(norm)) return true;

  return false;
}

// ---------------------------------------------------------------------------
// Open (non yes/no) question detection
// ---------------------------------------------------------------------------

const KO_OPEN_RE = /^(?:왜|어째서|어찌|어떻게|무엇|뭐|무슨|누구|누가|언제|어디|어느|몇|얼마|어떤|어떠한)/;
const EN_OPEN_RE = /^(?:why|how|what|who|whom|whose|where|when|which)(?:\s|$)/;

export function isOpenQuestion(norm) {
  return KO_OPEN_RE.test(norm) || EN_OPEN_RE.test(norm);
}

// ---------------------------------------------------------------------------
// Question judging
// ---------------------------------------------------------------------------

/**
 * Judge a player's yes/no question against a case.
 * Returns one of:
 *  { kind:'empty' } | { kind:'short' } | { kind:'open' }
 *  { kind:'answer', answer:'yes'|'no'|'irrelevant'|'close', reply?, factId, flipped }
 */
export function judgeQuestion(caseData, raw, lang = 'ko') {
  const norm = normText(raw);
  if (!norm) return { kind: 'empty' };
  if (norm.length < 2) return { kind: 'short' };
  if (isOpenQuestion(norm)) return { kind: 'open' };

  const compactStr = compactOf(norm);
  const negated = detectNegation(norm);

  const scored = [];
  for (const fact of caseData.facts || []) {
    let score = 0;
    for (const tok of fact.p || []) {
      const s = matchToken(norm, compactStr, tok);
      if (s > 0) score += s;
    }
    if (score > 0) scored.push({ fact, score: score * (fact.w || 1) });
  }
  scored.sort((a, b) => b.score - a.score);

  if (!scored.length) {
    return { kind: 'answer', answer: 'irrelevant', generic: true, factId: null, flipped: negated };
  }

  const top = scored[0].fact;
  let answer = top.a;
  let flipped = false;
  if (negated && !top.nf && (answer === 'yes' || answer === 'no')) {
    answer = answer === 'yes' ? 'no' : 'yes';
    flipped = true;
  }
  return {
    kind: 'answer',
    answer,
    reply: (top.r && (top.r[lang] || top.r.ko)) || '',
    factId: top.id || null,
    flipped,
    generic: false,
  };
}

// ---------------------------------------------------------------------------
// Final theory evaluation
// ---------------------------------------------------------------------------

const CONNECTORS = {
  ko: [
    '그래서', '때문', '덕분', '덕에', '탓', '해서', '하니까', '으니까', '니까', '므로', '므로써',
    '인해', '결국', '그리하여', '그러자', '그러다', '그 후', '후에', '뒤에', '나서', '면서',
    '자마자', '하자마자', '길래', '결과', '바람에', '까닭', '원인', '그런데', '그러나',
    '하지만', '따라서', '그러므로', '그러니', '이로써', '이에', '했더니', '었더니',
    '더니', '게 되어', '게 됐', '게 되', '이어져', '이어졌', '해졌', '해진', '되어', '되었다',
    '됐다', '되면서', '되니', '만들어', '만드니', '이끌', '하여', '해 주', '해줘', '주어',
    '주니', '줘서', '했고', '었고', '였고', '어서', '위해', '하려고', '없자', '있자', '하니', '으니',
    // broader natural connectives (final theory must still state every keyword)
    '아서', '여서', '라서', '이라서', '이어서', '이어', '었으며', '았으며', '였으며', '했으며', '줬으며',
    '으며', '았고', '줬고', '됐고', '났고', '갔고', '왔고', '켰고', '렸고', '쳤고', '졌고',
    '었으니', '았으니', '였으니', '했으니', '었지만', '았지만', '했지만', '는데', '길래', '덕택', '탓에',
    '기 때문에', '는 바람에', '고 나서', '고서', '으면', '려면', '려고', '도록', '덕분에', '으로 인해',
    '로 인해', '덕에', '탓으로', '결과적으로', '그 덕에', '그 덕분', '그 탓',
    '애서', '워서', '와서', '둬서', '쳐서', '켜서', '써서', '꺼서', '돼서', '봐서', '져서', '내서',
    '이니', '이므로', '이기는', '이기려', '인해',
  ],
  en: [
    'because', 'so', 'since', 'therefore', 'thus', 'hence', 'as a result', 'that is why',
    'which is why', 'this is why', 'due to', 'thanks to', 'after', 'then', 'caused', 'cause*',
    'led to', 'leads to', 'making', 'made', 'so that', 'consequently', 'result*', 'while',
    'when', 'and so', 'for this reason', 'by doing', 'which made', 'which led',
    'but', 'yet', 'however', 'though', 'although', 'whereas', 'and',
  ],
};

function countConnectors(norm, compactStr, lang) {
  const list = CONNECTORS[lang] || CONNECTORS.ko;
  let count = 0;
  for (const tok of list) {
    if (lang === 'ko') {
      // short connectors (고, 며, 뒤, 해서) are matched loosely; count each token once
      const tc = compactOf(normText(tok));
      if (tc && compactStr.includes(tc)) count += 1;
    } else if (matchToken(norm, compactStr, tok) > 0) {
      count += 1;
    }
  }
  return count;
}

// Past-tense declarative endings: several of them mean the player narrated the events
// in sentences even without an explicit connective word.
const KO_PAST_END_RE = /(?:았|었|했|줬|됐|났|갔|왔|켰|렸|쳤|졌|썼|봤|탔|팠)다/g;

function keywordHit(kw, norm, compactStr) {
  return (kw.accept || []).some((tok) => matchTheoryToken(norm, compactStr, tok) > 0);
}

/**
 * Evaluate a final theory text.
 * Returns { solved, tooShort, kwFound, kwMissing, links:[{id, ok, missing}], linksOk, linksTotal, causal, causalCount }
 */
export function evaluateTheory(caseData, raw, lang = 'ko') {
  const norm = normText(raw);
  const compactStr = compactOf(norm);
  const keywords = caseData.keywords || [];
  const kwFound = keywords.filter((k) => keywordHit(k, norm, compactStr)).map((k) => k.id);
  const kwMissing = keywords.filter((k) => !kwFound.includes(k.id)).map((k) => k.id);
  const causalCount = countConnectors(norm, compactStr, lang);
  const narrative = lang === 'ko' && compactStr.length >= 20 &&
    ((compactStr.match(KO_PAST_END_RE) || []).length >= 3);
  const causal = causalCount > 0 || narrative;

  const links = (caseData.links || []).map((link) => {
    const needs = link.needs || [];
    const missing = needs.filter((id) => !kwFound.includes(id));
    const accepted = (link.accept || []).some((tok) => matchTheoryToken(norm, compactStr, tok) > 0);
    const ok = accepted || (missing.length === 0 && causal);
    return { id: link.id, ok, missing, accepted };
  });
  const linksOk = links.filter((l) => l.ok).length;
  const tooShort = norm.length < 4;
  const solved = !tooShort && keywords.length > 0 && kwMissing.length === 0 && links.every((l) => l.ok);

  return {
    solved,
    tooShort,
    kwFound,
    kwMissing,
    links,
    linksOk,
    linksTotal: links.length,
    causal,
    causalCount,
    hasKeyword: (id) => kwFound.includes(id),
  };
}

// ---------------------------------------------------------------------------
// Rating
// ---------------------------------------------------------------------------

/**
 * Rating from the final question count (which already includes penalties).
 * par = question count that earns an S.
 */
export function ratingFor(par, questions, emergency = 0) {
  let rating;
  if (questions <= par) rating = 'S';
  else if (questions <= Math.ceil(par * 1.6)) rating = 'A';
  else if (questions <= Math.ceil(par * 2.8)) rating = 'B';
  else rating = 'C';
  if (emergency > 0 && rating === 'S') rating = 'A';
  if (emergency >= 2 && rating === 'A') rating = 'B';
  return rating;
}

/** Normalised text has at least a handful of meaningful characters. */
export function isMeaningful(text) {
  return normText(text).replace(/\s+/g, '').length >= 8;
}
