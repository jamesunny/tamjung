export default {
  id: 'c10', no: 10, difficulty: 'medium', category: 'mystery', par: 11, art: 'c10',
  title: { ko: '짖지 않은 개', en: "The Dog That Didn't Bark" },
  summary: {
    ko: '낯선 그림자만 보여도 짖어 대는 경비견. 그런데 창고 금고가 텅 빈 그날 밤, 개는 한 번도 짖지 않았다.',
    en: 'A guard dog that barked at any stranger’s shadow stayed silent the night the warehouse safe was emptied.',
  },
  prompt: {
    ko: '밤마다 창고를 지키는 개가 있었다. 낯선 사람의 그림자만 보여도 짖어 대는 개였다. 그런데 그날 밤, 창고의 금고가 텅 비었는데도 개는 한 번도 짖지 않았다. 다음 날 경찰은 그 침묵만으로 범인이 누구인지 알았다. 어떻게?',
    en: 'A dog guarded the warehouse every night. It barked at the slightest shadow of a stranger. Yet the night the warehouse safe was emptied, the dog never barked once. From that silence alone, the police knew who the thief was. How?',
  },
  keywords: [
    {
      id: 'k1',
      label: { ko: '낯선 사람에게만 짖는 개', en: 'a dog that barks only at strangers' },
      accept: [
        '낯선', '모르는 사람', '초면', 'stranger', 'strangers', 'unknown person', 'unfamiliar person',
        'bark* at stranger',
      ],
    },
    {
      id: 'k2',
      label: { ko: '그날 밤 짖지 않음', en: 'it did not bark that night' },
      accept: [
        '짖지 않', '짖지', '한 번도 짖', '조용', '침묵', '소리가 없', 'no bark', 'did not bark',
        'didnt bark', 'never barked', 'silent', 'silence', 'quiet', 'did not make a sound',
      ],
    },
    {
      id: 'k3',
      label: { ko: '개가 아는 내부자(경비원)', en: 'someone the dog knew — an insider, the guard' },
      accept: [
        '아는 사람', '안면', '내부', '경비원', '경비', '직원', '주인', '단골', '함께 일', '아는 사람',
        'familiar', 'known', 'insider', 'guard', 'employee', 'owner', 'handler', 'watchman',
        'staff', 'the dog knew',
      ],
    },
  ],
  links: [
    {
      id: 'l1', needs: ['k1', 'k2'],
      label: { ko: '개는 낯선 사람에게만 짖는데 → 그날 밤 짖지 않았다', en: 'The dog barks only at strangers → yet it was silent that night' },
      accept: ['낯선 사람에게만 짖는데 짖지', 'barks only at strangers yet'],
    },
    {
      id: 'l2', needs: ['k2', 'k3'],
      label: { ko: '짖지 않았다 → 범인은 개가 아는 내부자다', en: 'It did not bark → the thief was someone the dog knew' },
      accept: ['짖지 않아 아는 사람', 'did not bark so someone the dog knew'],
    },
  ],
  facts: [
    { id: 'f01', a: 'yes', w: 1, p: ['짖는 개', '평소', '원래', '잘 짖', '경계', 'bark*', 'guard dog'],
      r: { ko: '작은 그림자에도 짖어 대는 경계견이었습니다.', en: 'It was a guard dog that barked at the smallest shadow.' } },
    { id: 'f02', a: 'yes', w: 2, p: ['낯선 사람에게', '낯선 사람만', '모르는 사람', 'strangers', 'strange people'],
      r: { ko: '낯선 사람에게만 짖고, 아는 사람에게는 조용했습니다.', en: 'It barked at strangers only — and stayed quiet around people it knew.' } },
    { id: 'f03', a: 'no', w: 2, p: ['그날 밤 개', '개는 짖', '짖었', '짖었나', 'barked', 'did the dog bark', 'did it bark'],
      r: { ko: '그날 밤 개는 한 번도 짖지 않았습니다.', en: 'That night the dog never barked once.' } },
    { id: 'f04', a: 'no', w: 1, p: ['잠들', '잠이 들', '자고 있', '졸았', '마취', '약을 먹', 'asleep', 'sleeping', 'drugged', 'sedated'],
      r: { ko: '개는 깨어 있었습니다. 약을 먹인 흔적도 없었지요.', en: 'The dog was wide awake. There was no sign it had been drugged either.' } },
    { id: 'f05', a: 'yes', w: 2, p: ['범인을 알', '개가 아는', '아는 사람', '안면이 있', 'familiar with the thief', 'knew the thief', 'knows the thief', 'knows the culprit', 'the dog knew'],
      r: { ko: '개는 범인을 낯선 사람으로 여기지 않았습니다.', en: 'The dog did not consider the thief a stranger.' } },
    { id: 'f06', a: 'yes', w: 2, p: ['내부', '직원', '경비원', '경비', '관리인', '주인인가', '주인이 범인', '점주', '함께 일', 'insider', 'employee', 'guard', 'staff', 'owner is the thief', 'watchman', 'handler', 'is the owner'],
      r: { ko: '그날 밤을 아는 안쪽 사람, 곧 경비원이었습니다.', en: 'Someone on the inside who knew the night routine — the guard himself.' } },
    { id: 'f07', a: 'close', w: 1, p: ['창문', '칼로', '유리', 'window', 'broke in'],
      r: { ko: '가까운 추측입니다. 침입 흔적을 찾을 필요도 없었지요. 그는 정당하게 문을 열고 들어왔으니까요.', en: 'Close. There was no need to look for a break-in — he simply unlocked the door and walked in.' } },
    { id: 'f08', a: 'yes', w: 1, p: ['금고가 비', '금고가 텅', '비었', '텅 비', 'empty', 'safe was empty', 'safe empty'],
      r: { ko: '금고는 텅 비어 있었습니다.', en: 'The safe was completely empty.' } },
    { id: 'f09', a: 'no', w: 1, p: ['마취', '진정제', '수면제', 'drugged', 'sedated', 'tranquiliz'],
      r: { ko: '개는 약을 먹지 않았습니다. 그저 낯익은 사람을 향해 짖지 않았을 뿐입니다.', en: 'No drugs. It simply did not bark at a familiar face.' } },
    { id: 'f10', a: 'close', w: 1, p: ['꼬리를', '반가', '달려가', 'tail', 'wag'],
      r: { ko: '가까운 추측입니다. 개는 낯익은 사람에게 짖지 않았을 뿐, 꼬리를 흔들었을 수도 있겠지요.', en: 'Close. It did not bark at a familiar person; it may even have wagged its tail.' } },
    { id: 'f11', a: 'no', w: 1, p: ['개를 데려', '개를 훔', '개를 가져', '개가 사라', 'dog was stolen', 'took the dog', 'stole the dog'],
      r: { ko: '개는 그 자리에 그대로 있었습니다.', en: 'The dog was right where it belonged.' } },
    { id: 'f12', a: 'yes', w: 1, p: ['침묵', '짖지 않은 것', '짖지 않은', '개의 침묵', 'silence', 'not barking'],
      r: { ko: '짖지 않았다는 사실이 곧 단서였습니다.', en: 'The very fact that it stayed silent was the clue.' } },
    { id: 'f13', a: 'yes', w: 1, p: ['근무', '당직', '야간', 'on duty', 'night shift'],
      r: { ko: '경비원은 그날 밤 당직이었습니다.', en: 'The guard was on duty that night.' } },
    { id: 'f14', a: 'no', w: 1, p: ['주인에게', '주인한테', 'owner', 'master'],
      r: { ko: '개는 주인에게는 짖지 않습니다. 그래서 짖지 않았다는 사실이 곧 ‘아는 사람’을 가리켰지요.', en: 'It does not bark at its owner. That is why the silence pointed straight at someone it knew.' } },
    { id: 'f15', a: 'close', w: 1, p: ['두 명', '여러 명', '공범', '외부인', 'accomplice', 'several', 'two thieves'],
      r: { ko: '핵심에 가깝습니다. 안쪽 사정을 아는 사람의 소행이라는 점이 이 수수께끼의 열쇠입니다.', en: 'Close. The key is that it was done by someone who knew the inside of the place.' } },
    { id: 'f16', a: 'irrelevant', w: 1, p: ['개 종', '품종', '나이', '이름', 'breed', 'dog s name', 'what breed'],
      r: { ko: '개의 품종이나 이름은 이 수수께끼와 상관없습니다.', en: 'The dog’s breed or name has nothing to do with it.' } },
  ],
  chips: [
    { ko: '그날 밤 개는 짖었나요?', en: 'Did the dog bark that night?' },
    { ko: '개는 낯선 사람에게만 짖나요?', en: 'Does the dog bark only at strangers?' },
    { ko: '개는 잠들어 있었나요?', en: 'Was the dog asleep?' },
  ],
  clues: [
    { ko: '개는 잠들지 않았고, 약을 먹지도 않았습니다. 그냥 짖지 않았지요.', en: 'The dog was not asleep and had not been drugged. It simply did not bark.' },
    { ko: '그 개는 낯선 사람에게만 짖습니다. 짖지 않았다면, 그 밤 창고에 들어간 사람은 개가 아는 사람입니다.', en: 'It barks only at strangers. If it stayed quiet, whoever entered the warehouse that night was someone the dog knew.' },
    { ko: '범인은 안쪽 사람, 그날 밤 당직이던 경비원이었습니다. 개에게는 늘 보던 얼굴이었으니까요.', en: 'The thief was on the inside — the guard on duty that night. To the dog, he was just a familiar face.' },
  ],
  solution: {
    ko: [
      '그 개는 낯선 사람에게만 짖는 경비견이었습니다. 그런데 금고가 텅 빈 그날 밤, 개는 깨어 있었는데도 한 번도 짖지 않았습니다. 약을 먹은 것도, 잠든 것도 아니었습니다.',
      '낯익은 사람에게는 짖지 않는 개가 침묵했다는 것은, 그 밤 창고에 들어간 사람이 바로 개가 매일 보던 얼굴이라는 뜻입니다. 범인은 바깥에서 들어온 도둑이 아니라, 그날 밤 당직이던 경비원이었습니다.',
    ],
    en: [
      'The dog barked only at strangers. Yet the night the safe was emptied, it was awake and undrugged — and it never made a sound.',
      'A dog that stays silent around familiar faces told the police everything: whoever walked into that warehouse was someone it saw every day. Not an outsider — the guard on duty that night.',
    ],
  },
  sample: {
    ko: '그 개는 낯선 사람에게만 짖는 개였는데 그날 밤에는 한 번도 짖지 않았습니다. 그러니 범인은 개가 아는 사람, 곧 내부자인 경비원입니다.',
    en: 'The dog barked only at strangers, yet it did not bark at all that night. So the thief had to be someone the dog knew — an insider, the night guard.',
  },
};
