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
  ],
  en: [
    'because', 'so', 'since', 'therefore', 'thus', 'hence', 'as a result', 'that is why',
    'which is why', 'this is why', 'due to', 'thanks to', 'after', 'then', 'caused', 'cause*',
    'led to', 'leads to', 'making', 'made', 'so that', 'consequently', 'result*', 'while',
    'when', 'and so', 'for this reason', 'by doing', 'which made', 'which led',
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

function keywordHit(kw, norm, compactStr) {
  return (kw.accept || []).some((tok) => matchToken(norm, compactStr, tok) > 0);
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
  const causal = causalCount > 0;

  const links = (caseData.links || []).map((link) => {
    const needs = link.needs || [];
    const missing = needs.filter((id) => !kwFound.includes(id));
    const accepted = (link.accept || []).some((tok) => matchToken(norm, compactStr, tok) > 0);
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
