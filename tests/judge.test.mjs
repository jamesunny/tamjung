// Offline engine tests — run with: node tests/judge.test.mjs
import assert from 'node:assert/strict';
import { CASES } from '../js/cases/index.js';
import {
  normText, compactOf, matchToken, detectNegation, isOpenQuestion,
  judgeQuestion, evaluateTheory, ratingFor,
} from '../js/judge.js';

let passed = 0;
const failures = [];
function check(name, fn) {
  try { fn(); passed += 1; } catch (err) { failures.push({ name, message: err.message }); }
}

function expectAnswer(caseData, q, lang, answer) {
  const res = judgeQuestion(caseData, q, lang);
  assert.equal(res.kind, 'answer', `"${q}" -> kind ${res.kind}`);
  assert.equal(res.answer, answer, `"${q}" -> ${res.answer} (expected ${answer}; fact ${res.factId}; reply: ${res.reply})`);
}

const byId = Object.fromEntries(CASES.map((c) => [c.id, c]));

// ---------------------------------------------------------------------------
// 1. Unit helpers
// ---------------------------------------------------------------------------
check('normalise contractions', () => {
  assert.equal(normText("He didn't bark."), 'he did not bark');
  assert.equal(normText('Was there NO moon?'), 'was there no moon');
});
check('korean whitespace-insensitive matching', () => {
  const n = normText('노인은 약 을 살 돈 이 없 었나요');
  assert.ok(matchToken(n, compactOf(n), '약을 살') > 0);
  assert.ok(matchToken(n, compactOf(n), '없었') > 0);
});
check('english word boundary + prefix', () => {
  const n = normText('the jet glided down; he would not believe a lie');
  assert.ok(matchToken(n, compactOf(n), 'glid*') > 0);
  assert.ok(matchToken(n, compactOf(n), 'glide') === 0);
  assert.ok(matchToken(n, compactOf(n), 'lie') > 0);
  assert.ok(matchToken(n, compactOf(n), 'belief') === 0);
});
check('negation detection', () => {
  assert.equal(detectNegation(normText('달이 없었나요?')), true);
  assert.equal(detectNegation(normText('그는 가난했나요?')), false);
  assert.equal(detectNegation(normText('틀림없나요?')), false);
  assert.equal(detectNegation(normText('e를 쓰지 못하게 하는 규칙이 있나요?')), false);
  assert.equal(detectNegation(normText('영어가 아닌 다른 언어로 썼나요?')), false);
  assert.equal(detectNegation(normText('범인이 아닌가요?')), true);
  assert.equal(detectNegation(normText("Isn't he the killer?")), true);
  assert.equal(detectNegation(normText('The dog did not bark?')), true);
  assert.equal(detectNegation(normText('안경을 썼나요?')), false);
});
check('open question detection', () => {
  assert.equal(isOpenQuestion(normText('왜 그랬나요?')), true);
  assert.equal(isOpenQuestion(normText('무엇을 보았을까?')), true);
  assert.equal(isOpenQuestion(normText('Why did he do it?')), true);
  assert.equal(isOpenQuestion(normText('Is he the killer?')), false);
  assert.equal(isOpenQuestion(normText('그는 범인인가요?')), false);
});
check('rating thresholds', () => {
  assert.equal(ratingFor(10, 6, 0), 'S');
  assert.equal(ratingFor(10, 12, 0), 'A');
  assert.equal(ratingFor(10, 20, 0), 'B');
  assert.equal(ratingFor(10, 40, 0), 'C');
  assert.equal(ratingFor(10, 6, 1), 'A');
  assert.equal(ratingFor(10, 12, 2), 'B');
});

// ---------------------------------------------------------------------------
// 2. Case data completeness
// ---------------------------------------------------------------------------
check('at least 12 cases with unique ids and case numbers', () => {
  assert.ok(CASES.length >= 12, `only ${CASES.length} cases`);
  assert.equal(new Set(CASES.map((c) => c.id)).size, CASES.length);
  assert.equal(new Set(CASES.map((c) => c.no)).size, CASES.length);
});

for (const c of CASES) {
  check(`${c.id} structure & bilingual content`, () => {
    for (const key of ['title', 'summary', 'prompt', 'sample']) {
      assert.ok(c[key] && c[key].ko && c[key].en, `${key} ko/en missing`);
    }
    assert.ok(Array.isArray(c.solution.ko) && c.solution.ko.length >= 1 && c.solution.en.length >= 1, 'solution');
    assert.ok(c.keywords.length >= 2, 'keywords >= 2');
    assert.ok(c.links.length >= 1, 'links >= 1');
    assert.ok(c.facts.length >= 8, 'facts >= 8');
    assert.equal(c.clues.length, 3, 'clues == 3');
    assert.equal(c.chips.length, 3, 'chips == 3');
    for (const kw of c.keywords) {
      assert.ok(kw.label.ko && kw.label.en && kw.accept.length >= 3, `keyword ${kw.id}`);
    }
    for (const link of c.links) {
      assert.ok(link.label.ko && link.label.en, `link label ${link.id}`);
      for (const n of link.needs) assert.ok(c.keywords.some((k) => k.id === n), `link ${link.id} needs unknown ${n}`);
    }
    for (const f of c.facts) {
      assert.ok(['yes', 'no', 'irrelevant', 'close'].includes(f.a), `fact ${f.id} answer ${f.a}`);
      assert.ok(Array.isArray(f.p) && f.p.length >= 1, `fact ${f.id} patterns`);
      assert.ok(f.r && f.r.ko && f.r.en, `fact ${f.id} replies`);
    }
    for (const ch of c.chips) assert.ok(ch.ko && ch.en, 'chip bilingual');
    for (const cl of c.clues) assert.ok(cl.ko && cl.en, 'clue bilingual');
  });
}

// ---------------------------------------------------------------------------
// 3. Chip questions -> expected answers
// ---------------------------------------------------------------------------
const CHIP_EXPECT = {
  c01: { ko: ['yes', 'yes', 'no'], en: ['no', 'yes', 'no'] },
  c02: { ko: ['no', 'yes', 'no'], en: ['no', 'yes', 'no'] },
  c03: { ko: ['no', 'no', 'yes'], en: ['no', 'no', 'yes'] },
  c04: { ko: ['no', 'yes', 'yes'], en: ['no', 'yes', 'yes'] },
  c05: { ko: ['no', 'yes', 'no'], en: ['no', 'yes', 'no'] },
  c06: { ko: ['yes', 'yes', 'yes'], en: ['yes', 'yes', 'yes'] },
  c07: { ko: ['no', 'no', 'yes'], en: ['no', 'no', 'yes'] },
  c08: { ko: ['yes', 'no', 'yes'], en: ['yes', 'no', 'yes'] },
  c09: { ko: ['yes', 'yes', 'yes'], en: ['yes', 'yes', 'yes'] },
  c10: { ko: ['no', 'yes', 'no'], en: ['no', 'yes', 'no'] },
  c11: { ko: ['yes', 'yes', 'yes'], en: ['yes', 'yes', 'yes'] },
  c12: { ko: ['no', 'yes', 'yes'], en: ['no', 'yes', 'yes'] },
};

for (const c of CASES) {
  for (const lang of ['ko', 'en']) {
    c.chips.forEach((chip, i) => {
      const expected = CHIP_EXPECT[c.id]?.[lang]?.[i];
      check(`${c.id} chip#${i + 1} [${lang}] -> ${expected}`, () => {
        expectAnswer(c, chip[lang], lang, expected);
      });
    });
  }
}

// ---------------------------------------------------------------------------
// 4. Extra phrasing + negation checks
// ---------------------------------------------------------------------------
const EXTRA = [
  ['c01', '노인은 돈이 없었나요?', 'ko', 'yes'],
  ['c01', '의사는 노인을 동정했나요?', 'ko', 'close'],
  ['c01', '그날이 공휴일이었나요?', 'ko', 'irrelevant'],
  ['c01', 'Was the old man poor?', 'en', 'yes'],
  ['c02', '손님은 시계를 직접 볼 수 있나요?', 'ko', 'no'],
  ['c02', '시계의 숫자도 거꾸로인가요?', 'ko', 'no'],
  ['c02', '시계는 거울에 비친 걸 보려고 만든 건가요?', 'ko', 'yes'],
  ['c03', '그날 밤 달이 없었나요?', 'ko', 'yes'],
  ['c03', '그날 밤 하늘이 흐렸나요?', 'ko', 'no'],
  ['c03', '목격자가 실제로 범인인가요?', 'ko', 'yes'],
  ['c03', 'Was it cloudy that night?', 'en', 'no'],
  ['c04', 'e를 쓰지 못하게 하는 규칙이 있나요?', 'ko', 'no'],
  ['c04', '그는 글자를 몰랐나요?', 'ko', 'no'],
  ['c04', 'Was he illiterate?', 'en', 'no'],
  ['c05', '주민들은 화가 났나요?', 'ko', 'no'],
  ['c05', '소방관은 허가를 받았나요?', 'ko', 'yes'],
  ['c06', '그날 위층 사람은 답이 없었나요?', 'ko', 'yes'],
  ['c06', '그날 밤 위층에서 노크가 있었나요?', 'ko', 'no'],
  ['c06', '두 사람은 가족인가요?', 'ko', 'no'],
  ['c07', '4층이 없나요?', 'ko', 'yes'],
  ['c07', '투숙객의 목적은 보험금인가요?', 'ko', 'yes'],
  ['c07', '시계는 정말로 도둑맞았나요?', 'ko', 'no'],
  ['c08', '식당은 어둡지 않나요?', 'ko', 'no'],
  ['c08', '메뉴를 보고 고를 수 있나요?', 'ko', 'no'],
  ['c08', 'Is the restaurant actually dark?', 'en', 'yes'],
  ['c09', '유서에 ㅇ이 있나요?', 'ko', 'yes'],
  ['c09', '타자기의 ㅇ 키가 눌렸나요?', 'ko', 'no'],
  ['c09', '유서는 작가가 직접 쓴 건가요?', 'ko', 'no'],
  ['c09', '종이 뭉치가 타자기 안에 끼어 있었나요?', 'ko', 'yes'],
  ['c09', '타자기의 모든 키가 멀쩡했나요?', 'ko', 'no'],
  ['c10', '개는 짖지 않았나요?', 'ko', 'yes'],
  ['c10', '개는 잠들어 있었나요?', 'ko', 'no'],
  ['c10', '범인은 내부자인가요?', 'ko', 'yes'],
  ['c10', '개는 주인에게 짖나요?', 'ko', 'no'],
  ['c11', '연료가 처음부터 없었나요?', 'ko', 'no'],
  ['c11', '연료가 부족했나요?', 'ko', 'yes'],
  ['c11', '착륙한 곳은 공항인가요?', 'ko', 'close'],
  ['c11', '엔진은 다시 켜졌나요?', 'ko', 'no'],
  ['c11', 'Is the story based on a real event?', 'en', 'yes'],
  ['c12', '두 시계는 고장 나지 않았나요?', 'ko', 'yes'],
  ['c12', '한 시계는 아들 시간인가요?', 'ko', 'yes'],
  ['c12', '그는 시계공인가요?', 'ko', 'no'],
];
for (const [id, q, lang, expected] of EXTRA) {
  check(`${id} extra "${q}" [${lang}] -> ${expected}`, () => expectAnswer(byId[id], q, lang, expected));
}

// Open questions & irrelevant generic
for (const c of CASES) {
  check(`${c.id} open question is rejected`, () => {
    assert.equal(judgeQuestion(c, '왜 그랬나요?', 'ko').kind, 'open');
    assert.equal(judgeQuestion(c, 'Why did that happen?', 'en').kind, 'open');
  });
  check(`${c.id} unrelated question -> irrelevant`, () => {
    const res = judgeQuestion(c, '피자에 파인애플을 올리나요?', 'ko');
    assert.equal(res.kind, 'answer');
    assert.equal(res.answer, 'irrelevant');
  });
}

// ---------------------------------------------------------------------------
// 5. Final theory evaluation
// ---------------------------------------------------------------------------
function koreanStub(c) {
  return c.keywords.map((k) => k.accept.find((t) => /[가-힣]/.test(t))).join(' ');
}

for (const c of CASES) {
  for (const lang of ['ko', 'en']) {
    check(`${c.id} sample theory solves [${lang}]`, () => {
      const ev = evaluateTheory(c, c.sample[lang], lang);
      assert.equal(ev.solved, true, `kwMissing=${ev.kwMissing} links=${JSON.stringify(ev.links)} causal=${ev.causal}`);
    });
    check(`${c.id} nonsensical theory fails [${lang}]`, () => {
      const ev = evaluateTheory(c, lang === 'ko' ? '어제는 비가 와서 집에서 낮잠을 잤습니다.' : 'It rained yesterday so I took a nap at home.', lang);
      assert.equal(ev.solved, false);
    });
  }
  check(`${c.id} keyword stub alone (no causal connector) is not solved`, () => {
    const stub = koreanStub(c);
    const ev = evaluateTheory(c, stub, 'ko');
    assert.equal(ev.kwMissing.length, 0, `missing: ${ev.kwMissing} stub: ${stub}`);
    assert.equal(ev.causal, false, `unexpected connector in stub: ${stub}`);
    assert.equal(ev.solved, false);
    assert.ok(ev.links.every((l) => !l.ok), 'links should fail without a connector');
  });
  check(`${c.id} keywords missing one -> not solved`, () => {
    const stub = koreanStub(c) + ' 그래서 그랬습니다.';
    const last = c.keywords[c.keywords.length - 1];
    const stripped = stub.replace(last.accept.find((t) => /[가-힣]/.test(t)), '');
    const ev = evaluateTheory(c, stripped, 'ko');
    assert.equal(ev.solved, false);
    assert.ok(ev.kwMissing.includes(last.id), 'last keyword should be missing');
  });
}

// ---------------------------------------------------------------------------
// 6. Print report
// ---------------------------------------------------------------------------
if (failures.length) {
  console.error(`\n✗ ${failures.length} failed, ${passed} passed\n`);
  for (const f of failures) console.error(`  ✗ ${f.name}\n      ${f.message}`);
  process.exit(1);
} else {
  console.log(`✓ all ${passed} checks passed across ${CASES.length} cases`);
}
