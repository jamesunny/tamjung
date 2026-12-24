// Final-theory leniency tests — run with: node tests/theory-leniency.test.mjs
// Covers the user's Case 01 sentence, colloquial paraphrases for all 12 cases
// (ko/en), inflection matching, and rejection of clearly wrong theories.
import assert from 'node:assert/strict';
import { CASES } from '../js/cases/index.js';
import {
  normText, compactOf, evaluateTheory, matchTheoryToken, koInflectionVariants,
} from '../js/judge.js';

let passed = 0;
const failures = [];
function check(name, fn) {
  try { fn(); passed += 1; } catch (err) { failures.push({ name, message: err.message }); }
}

const byId = Object.fromEntries(CASES.map((c) => [c.id, c]));

function expectSolved(id, lang, text, expected = true) {
  const ev = evaluateTheory(byId[id], text, lang);
  const detail = `kwFound=${ev.kwFound} kwMissing=${ev.kwMissing} links=${JSON.stringify(ev.links)} causal=${ev.causal}`;
  assert.equal(ev.solved, expected, `"${text}" -> solved=${ev.solved} (expected ${expected}); ${detail}`);
}

// ---------------------------------------------------------------------------
// 1. The report that started this: Case 01 user sentence
// ---------------------------------------------------------------------------
const USER_SENTENCE = '노인이 돈이 없어서 병원에 갔는데 의사가 돈을 줘서 노인이 밥을 사먹어서 기력을 회복하고 병이 나았다';

check('c01 user sentence alone solves', () => expectSolved('c01', 'ko', USER_SENTENCE, true));

check('c01 user sentence with pasted clue-envelope text solves', () => {
  const c = byId.c01;
  const pasted = `${USER_SENTENCE}1 단서 봉투 1 · 자동 개봉 ${c.clues[0].ko} 2 단서 봉투 2 · 자동 개봉 ${c.clues[1].ko} 3 단서 봉투 3 · 자동 개봉 ${c.clues[2].ko}`;
  expectSolved('c01', 'ko', pasted, true);
});

check('c01 user sentence without spaces solves', () => {
  expectSolved('c01', 'ko', USER_SENTENCE.replace(/\s+/g, ''), true);
});

check('c01 sentence-per-line narrative without a connective word solves', () => {
  expectSolved('c01', 'ko', '노인은 돈이 없었다. 의사가 돈을 주었다. 노인은 밥을 사 먹었다. 병이 나았다.', true);
});

// ---------------------------------------------------------------------------
// 2. Inflection helpers
// ---------------------------------------------------------------------------
check('korean inflection: 주 → 줘/줬', () => {
  assert.ok(koInflectionVariants('돈을주').has('돈을줘'));
  assert.ok(koInflectionVariants('돈을주').has('돈을줬'));
});

check('korean inflection: 끄 → 꺼/껐', () => {
  assert.ok(koInflectionVariants('불을끄').has('불을꺼'));
  assert.ok(koInflectionVariants('불을끄').has('불을껐'));
});

check('korean inflection: past/adnominal forms recover the stem', () => {
  assert.ok(koInflectionVariants('돈을줬').has('돈을주'));
  assert.ok(koInflectionVariants('비친').has('비쳐'));
  assert.ok(koInflectionVariants('걸린').has('걸려'));
});

check('matchTheoryToken: korean spacing + inflection', () => {
  const n = normText('의사가 돈을 줘서 노인이 밥을 사먹었다');
  const c = compactOf(n);
  assert.ok(matchTheoryToken(n, c, '돈을 주') > 0);
  assert.ok(matchTheoryToken(n, c, '밥을 사') > 0);
});

check('matchTheoryToken: english inflection and irregular verbs', () => {
  const n = normText('The doctor gave him cash and he bought meals');
  const c = compactOf(n);
  assert.ok(matchTheoryToken(n, c, 'give him cash') > 0);
  assert.ok(matchTheoryToken(n, c, 'buy a meal') > 0);
  assert.ok(matchTheoryToken(n, c, 'meal') > 0);
});

check('matchTheoryToken: unrelated words still miss', () => {
  const n = normText('어제는 비가 와서 집에서 낮잠을 잤습니다.');
  const c = compactOf(n);
  assert.equal(matchTheoryToken(n, c, '돈을 주'), 0);
  assert.equal(matchTheoryToken(n, c, 'give him cash'), 0);
});

// ---------------------------------------------------------------------------
// 3. Natural colloquial paraphrases for all 12 cases (ko/en) must solve
// ---------------------------------------------------------------------------
const PARAPHRASES = {
  c01: {
    ko: [
      USER_SENTENCE,
      '노인은 가난해서 끼니를 못 챙기고 있었는데, 의사가 처방전 대신 만 원을 줘서 그 돈으로 밥을 사 먹고 감기가 나았다.',
      '돈이 없어 밥을 제대로 못 먹던 노인에게 의사가 약 대신 현금을 건네 따뜻한 밥을 사 먹게 했고, 노인은 기력을 차려 감기를 이겼다.',
      '노인이 생활고로 굶고 있어서 의사가 처방전 대신 만원짜리 지폐를 줬더니, 노인이 국밥을 사먹고 병이 나았다.',
      '노인은 돈이 없어 끼니를 거르고 있었고 의사가 만 원을 주어서 밥을 사 먹었기 때문에 감기가 나았다.',
    ],
    en: [
      'The old man was poor and skipping meals, so the doctor gave him 10,000 won in cash instead of a prescription, and he bought a warm meal and recovered.',
      'Because the old man had no money for food, the doctor handed him a ten-thousand-won bill instead of medicine. The old man bought a meal with it and got better.',
      "The poor old man couldn't afford meals, so the doctor gave him money instead of pills; he used it to buy food and his cold went away.",
    ],
  },
  c02: {
    ko: [
      '시계는 손님 등 뒤 벽에 걸려 있어서 손님은 거울에 비친 시계를 봅니다. 거울에 비치면 방향이 반대로 보이기 때문에 시계공이 바늘을 거꾸로 돌게 만든 거예요.',
      '이발소 손님은 고개를 못 돌리니 앞의 거울로 시계를 봐야 했고, 거울에 비치면 좌우가 뒤집히니까 시계를 일부러 거꾸로 돌게 만들어서 정확한 시간이 보이게 한 겁니다.',
      '손님 등 뒤에 걸린 벽시계가 거울에 비치면 방향이 뒤집히기 때문에, 바늘이 반시계 방향으로 도는 시계를 만든 것입니다.',
    ],
    en: [
      'The clock hangs on the wall behind the customer, so he reads it in the mirror. Since a mirror flips the direction, the watchmaker made the hands run backwards so the time looks right.',
      'Because the customer can only see the clock reflected in the mirror, and a reflection reverses left and right, the clock was made to run counterclockwise.',
    ],
  },
  c03: {
    ko: [
      '탐정이 달력을 확인해 보니 그날은 신월이라 달이 없었습니다. 그런데 목격자가 달을 봤다고 했으니 그 증언은 거짓말이고, 목격자가 바로 범인입니다.',
      '그날 밤은 달이 없는 신월이었는데 목격자가 보름달을 봤다고 거짓 증언을 했으므로, 그녀가 범인입니다.',
      '달력으로 날짜를 확인하니 그날은 달이 떠 있는 날이 아니었고, 달을 보았다는 목격자의 말은 거짓이니 목격자 자신이 범인이에요.',
    ],
    en: [
      'The detective checked the calendar and found it was a new moon that night, so there was no moon. Since the witness claimed she saw the moon, her testimony is a lie and she is the killer.',
      'That night was moonless — a new moon — so the witness who said she saw the full moon was lying, and the witness herself did it.',
    ],
  },
  c04: {
    ko: [
      '그는 편집자와 영어에서 가장 흔한 글자인 e를 한 번도 쓰지 않고 장편을 쓰는 내기를 해서, e가 들어간 단어를 피해 소설을 썼습니다.',
      'e는 영어에서 가장 많이 쓰이는 글자라서, 그걸 빼고 소설을 완성하는 어려운 내기를 편집자와 했기 때문입니다.',
      '소설가는 편집자와 내기를 걸었습니다. 가장 자주 쓰이는 글자 e를 한 번도 안 쓰고 장편을 끝내면 이기는 거였죠.',
    ],
    en: [
      'He had a bet with his editor that he could write a whole novel without using the most common letter, E.',
      'He made a wager with his editor: finish a novel without ever using the letter that appears most often in English, which is E.',
    ],
  },
  c05: {
    ko: [
      '소방관은 큰 산불이 번지지 않게 하려고 마른 풀과 잡목 같은 연료를 미리 태우는 맞불을 놓았습니다. 그래서 불이 옮겨 붙을 연료가 없어 산불이 막혔습니다.',
      '불이 크게 번지려면 마른 풀 같은 연료가 필요한데, 소방관이 일부러 미리 그 풀을 태워 없애서 큰 산불을 예방한 겁니다.',
      '그 불은 사고가 아니라 계획된 맞불이었습니다. 마른 풀과 잡목을 미리 태워 연료를 없애서 나중에 산불이 번지지 않게 한 거예요.',
    ],
    en: [
      'The firefighter set a controlled burn to remove the dry grass and brush that would fuel a wildfire, so when a fire broke out later it had no fuel to spread through and the village was saved.',
      'He deliberately burned away the dry grass and brush in advance so that a big wildfire would have nothing to burn and could not reach the village.',
    ],
  },
  c06: {
    ko: [
      '위층에 혼자 사는 노인과 아래층 남자가 매일 밤 노크로 서로 무사한지 안부를 확인하던 사이였는데, 그날 답이 없어서 남자가 바로 119에 신고해 노인을 살린 겁니다.',
      '그 노크는 위층 독거노인이 무사한지 확인하는 신호였어요. 그날 밤 응답이 없자 남자는 이상을 느끼고 119에 신고한 겁니다.',
      '매일 밤 서로 살아 있는지 노크로 신호를 주고받았는데, 그날 위층 노인에게서 답이 없어서 119에 신고한 것이었습니다.',
    ],
    en: [
      'The knocks were a nightly safety check between the man downstairs and the elderly woman living alone upstairs. When she gave no answer that night, he realized something was wrong and called 119.',
      'He and the old woman upstairs knocked every night to check that each other was alive and okay; that night she did not answer, so he called the emergency services and saved her.',
    ],
  },
  c07: {
    ko: [
      '이 호텔은 4층이 없는 건물이라 404호도 존재하지 않습니다. 그러니 404호에서 시계를 도둑맞았다는 말은 거짓이고, 보험금을 노린 사기입니다.',
      '호텔에 4층이 없어서 404호는 애초에 없는 방인데, 그 방에서 시계를 도둑맞았다고 신고했으니 그건 보험 사기를 노린 거짓말입니다.',
      '숫자 4를 꺼려 4층을 건너뛰는 호텔이라 404호가 없는데, 도둑맞았다는 신고는 허위 신고예요.',
    ],
    en: [
      'The hotel has no fourth floor, so Room 404 does not exist. Therefore his claim that the watch was stolen from Room 404 is a lie — he was trying to commit insurance fraud.',
      "There is no fourth floor in the hotel, so there is no Room 404 at all; the guest's report was a false claim made up to get the insurance money.",
    ],
  },
  c08: {
    ko: [
      '이 식당은 불을 꺼서 어둠 속에서 식사하는 곳입니다. 시각이 없으면 미각과 후각에 집중하게 되고, 메뉴가 보이지 않으니 다 먹고 나서야 메뉴를 알려 줍니다.',
      '어두운 방에서 식사를 하면서 맛과 향에 집중하게 하고, 메뉴를 숨겨 두었다가 식사가 끝난 뒤에 공개하는 겁니다.',
      '불이 꺼진 어둠 속에서 밥을 먹기 때문에 미각과 후각이 예민해지고, 메뉴를 미리 보여 주지 않아서 다 먹은 뒤에 메뉴를 알게 됩니다.',
    ],
    en: [
      'The restaurant turns the lights out so guests eat in the dark, which sharpens taste and smell. Because the menu cannot be seen, guests receive it only after the meal.',
      'Guests eat in darkness so their senses of taste and smell are heightened, and the menu is hidden until after the meal.',
    ],
  },
  c09: {
    ko: [
      '서재의 타자기는 ㅇ을 찍는 타자 막대가 막혀 있었는데, 유서에는 ㅇ이 또렷하게 찍혀 있었습니다. 그러니 그 유서는 다른 기계로 찍은 위조이고, 따라서 타살입니다.',
      '타자기에 종이 뭉치가 끼어 ㅇ이 찍히지 않는 상태였는데 유서에 ㅇ 글자가 선명하니, 그 유서는 다른 타자기로 미리 찍어 둔 위조 유서입니다.',
      'ㅇ 타자 막대가 고장 나서 ㅇ을 찍을 수 없었는데 유서에 ㅇ이 있으니, 다른 기계로 찍은 위조라는 뜻이고 이건 타살이에요.',
    ],
    en: [
      'The ㅇ typebar in the study typewriter was jammed, so it could not strike that letter. Yet the note contains clear ㅇ letters — therefore it was forged on another machine, and the death is murder.',
      "The typewriter's ㅇ bar was stuck and could not print, but the note clearly had ㅇ letters, so the note was forged on a different machine and the writer was murdered.",
    ],
  },
  c10: {
    ko: [
      '그 개는 낯선 사람에게만 짖는 개였는데 그날 밤에는 짖지 않았습니다. 그러니 범인은 개가 아는 사람, 즉 내부자인 경비원입니다.',
      '낯선 사람에게만 짖는 개가 짖지 않았다는 건 들어온 사람이 개가 아는 사람이라는 뜻이니, 범인은 내부자입니다.',
      '낯선 사람에게만 짖는 개가 그날 밤 창고에 들어간 사람에게는 짖지 않았으니, 범인은 개가 매일 보던 경비원인 겁니다.',
    ],
    en: [
      'The dog barked only at strangers, yet it did not bark at all that night. So the thief had to be someone the dog knew — an insider, the night guard.',
      'Since the dog only barks at strangers and stayed silent that night, the person who entered must have been someone it knew, like the guard.',
    ],
  },
  c11: {
    ko: [
      '연료 단위를 착각해 계산이 틀려 연료가 바닥났지만, 기장이 글라이더 경력이 있어서 활공해 옛 공군 활주로에 내렸습니다.',
      '킬로그램과 파운드를 헷갈려 연료 계산이 잘못돼 엔진이 멈췄는데, 글라이더 조종 경력이 있는 기장이 무동력으로 활공해 옛 활주로에 착륙시킨 겁니다.',
      '단위를 섞어 연료를 계산하는 실수로 연료가 떨어졌고, 기장은 글라이더 경력으로 활공해서 옛 공군 활주로에 내렸어요.',
    ],
    en: [
      'A mix-up between pounds and kilograms meant the fuel calculation was wrong, so the tanks ran dry. Because the captain was an experienced glider pilot, he glided the powerless jet down onto an old airbase runway.',
      'The crew confused litres with gallons and the fuel calculation was off, but the captain had glider experience and glided the plane onto an old runway.',
    ],
  },
  c12: {
    ko: [
      '한 시계는 한국 시간이고, 다른 한 시계는 시간대가 다른 곳에 있는 아들의 시간에 맞춰져 있습니다. 그래서 그는 아들 시간을 확인하며 말이 통하는 시간에 맞춰 전화를 겁니다.',
      '두 시계는 고장 난 게 아니라 하나는 한국 시간, 하나는 해외에 있는 아들 시간이라서, 아들과 통화하기 좋은 시간을 알려고 두 개를 차고 다니는 겁니다.',
      '아들이 다른 시간대에 있어서, 아들 시간에 맞춘 시계를 보고 전화할 시간을 정하는 겁니다.',
    ],
    en: [
      'One watch shows Korean time and the other is set to the time zone where his son lives, so he can call at a time when they are both awake.',
      "The two watches show different times because one is set to his son's time zone; he checks his son's time so he can call when the boy is awake.",
    ],
  },
};

for (const c of CASES) {
  for (const lang of ['ko', 'en']) {
    PARAPHRASES[c.id][lang].forEach((text, i) => {
      check(`${c.id} paraphrase#${i + 1} [${lang}] solves`, () => expectSolved(c.id, lang, text, true));
    });
  }
}

// ---------------------------------------------------------------------------
// 4. Clearly wrong theories must stay rejected
// ---------------------------------------------------------------------------
const WRONG = {
  c01: {
    ko: [
      '노인이 부자여서 병원에 갔고 의사가 돈을 훔쳐 갔다. 그래서 노인이 화가 났다.',
      '의사가 노인을 살해하고 돈을 가져갔다. 그래서 경찰이 조사했다.',
      '노인은 돈이 없어서 병원에 갔는데 의사가 돈을 줘서 약을 사 먹고 나았다. 그래서 완치됐다.',
    ],
    en: [
      'The old man was rich and the doctor stole his money, so he called the police.',
      'The doctor murdered the old man and took his money, so the hospital closed.',
      'The old man had no money, and the doctor gave him money, and he bought medicine and got better.',
    ],
  },
  c02: {
    ko: ['시계공이 시계를 고장 내서 거꾸로 돌게 만들었다. 그래서 손님이 시간을 몰랐다.'],
    en: ['The watchmaker broke the clock so it ran backwards, and the customer got angry.'],
  },
  c03: {
    ko: ['범인이 달을 좋아해서 달력을 훔쳤다. 그래서 목격자가 화가 났다.'],
    en: ['The killer stole a calendar because he liked the moon, so the witness was upset.'],
  },
  c04: {
    ko: ['작가가 e를 싫어해서 e 없이 책을 쓴 게 아니라, 타자기가 고장 나서 e가 안 찍혔다.'],
    en: ['The writer did not hate the letter E; his typewriter was broken and could not print it.'],
  },
  c05: {
    ko: ['소방관이 실수로 불을 질러서 주민들이 화가 났다. 그래서 소방서에서 조사했다.'],
    en: ['The firefighter accidentally started the fire and the villagers got angry, so he was fired.'],
  },
  c06: {
    ko: ['위층 남자가 노크를 너무 세게 해서 아래층에서 항의했다. 그래서 싸웠다.'],
    en: ['The man upstairs knocked too loudly, so the neighbor complained and they fought.'],
  },
  c07: {
    ko: ['투숙객이 시계를 404호에 두고 나와서 도둑맞은 줄 알았다. 그래서 경찰이 찾아줬다.'],
    en: ['The guest left his watch in Room 404 and thought it was stolen, so the police found it.'],
  },
  c08: {
    ko: ['식당 메뉴가 비싸서 손님들이 화가 났다. 그래서 주인이 메뉴를 바꿨다.'],
    en: ['The food was too expensive, so the customers complained and the owner changed the menu.'],
  },
  c09: {
    ko: ['작가가 스스로 목숨을 끊고 유서를 남겼다. 그래서 자살로 끝났다.'],
    en: ['The writer killed himself and left a note, so the police closed the case as suicide.'],
  },
  c10: {
    ko: ['개가 약을 먹고 잠들어서 짖지 않았다. 그래서 도둑이 금고를 털었다.'],
    en: ['The dog was drugged and asleep, so it did not bark and the thief robbed the safe.'],
  },
  c11: {
    ko: ['조종사가 실수로 연료를 다 써서 엔진이 멈췄고, 그냥 바다에 불시착했다.'],
    en: ['The pilot ran out of fuel by mistake and crashed the plane into the sea.'],
  },
  c12: {
    ko: ['할아버지가 시계를 두 개나 훔쳐서 번갈아 보고 있었다. 그래서 경찰에 잡혔다.'],
    en: ['The grandfather stole two watches and was caught by the police.'],
  },
};

for (const c of CASES) {
  for (const lang of ['ko', 'en']) {
    WRONG[c.id][lang].forEach((text, i) => {
      check(`${c.id} wrong theory#${i + 1} [${lang}] is rejected`, () => expectSolved(c.id, lang, text, false));
    });
  }
}

// ---------------------------------------------------------------------------
// 5. Report
// ---------------------------------------------------------------------------
if (failures.length) {
  console.error(`\n✗ ${failures.length} failed, ${passed} passed\n`);
  for (const f of failures) console.error(`  ✗ ${f.name}\n      ${f.message}`);
  process.exit(1);
} else {
  console.log(`✓ all ${passed} final-theory leniency checks passed`);
}
