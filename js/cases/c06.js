export default {
  id: 'c06', no: 6, difficulty: 'easy', category: 'heart', par: 8, art: 'c06',
  title: { ko: '위층의 세 번 노크', en: 'Three Knocks from Upstairs' },
  summary: {
    ko: '매일 밤 10시, 위층의 세 번 노크에 아래층 남자가 지팡이로 답한다. 어느 날 답이 없자 그는 즉시 119에 신고했다.',
    en: 'Every night at ten, three knocks from upstairs, answered by a cane on the ceiling. The one night there was no answer, he called 119 at once.',
  },
  prompt: {
    ko: '매일 밤 10시, 위층에서 ‘쿵, 쿵, 쿵’ 세 번 노크 소리가 난다. 아래층 남자는 지팡이로 천장을 세 번 두드려 답한다. 어느 날 답이 없자 남자는 즉시 119에 신고해 위층 노인을 살렸다. 이 노크는 무엇이었을까?',
    en: 'Every night at ten, three knocks sound from upstairs. The man below answers by tapping his cane three times on the ceiling. One night no answer came — and he immediately called 119, saving the elderly woman upstairs. What were the knocks?',
  },
  keywords: [
    {
      id: 'k1',
      label: { ko: '서로 무사한지 알리는 안부 신호', en: 'a safety-check signal' },
      accept: [
        '안부', '무사', '살아 있', '생존', '신호', '확인', '노크', 'safety check', 'check in',
        'check', 'signal', 'alive', 'okay', 'wellbeing', 'well being', 'all right',
      ],
    },
    {
      id: 'k2',
      label: { ko: '그날의 응답 없음', en: 'no answer that night' },
      accept: [
        '답이 없', '응답이 없', '대답이 없', '답 없', '노크가 없', '소리가 없', '반응이 없',
        'no answer', 'no response', 'no knock', 'no sound', 'did not answer', 'did not knock',
        'silence', 'silent', 'quiet',
      ],
    },
    {
      id: 'k3',
      label: { ko: '위층에 홀로 사는 노인', en: 'the elderly neighbour living alone upstairs' },
      accept: [
        '독거', '혼자 사', '노인', '할머니', '어르신', '위층', '이웃', 'old woman', 'elderly',
        'lives alone', 'living alone', 'neighbor', 'neighbour', 'upstairs',
      ],
    },
  ],
  links: [
    {
      id: 'l1', needs: ['k1', 'k3'],
      label: { ko: '위층 독거노인과 매일 노크로 안부를 확인하던 사이여서', en: 'They checked on each other every night with the knocks' },
      accept: ['노크로 안부', 'knocks were a safety check', 'nightly safety check'],
    },
    {
      id: 'l2', needs: ['k1', 'k2'],
      label: { ko: '그날 답이 없어서 위급을 직감하고 119에 신고했다', en: 'No answer that night → he sensed an emergency and called 119' },
      accept: ['답이 없어 119', 'no answer so he called', 'when she gave no answer'],
    },
  ],
  facts: [
    { id: 'f01', a: 'no', w: 1, p: ['우연', '바람', '배관', '기계', '파이프', '우연히', 'noise', 'pipe', 'wind'],
      r: { ko: '누군가 일부러 두드리는 소리였습니다.', en: 'Someone was deliberately knocking.' } },
    { id: 'f02', a: 'yes', w: 3, p: ['약속', '규칙', '정한', '신호', 'signal', 'agreed', 'routine'],
      r: { ko: '두 사람이 매일 밤 정해 둔 신호였습니다.', en: 'It was a signal the two had set for every night.' } },
    { id: 'f03', a: 'yes', w: 2, p: ['혼자', '독거', 'alone', 'by herself', 'by himself', 'lives alone', 'living alone'],
      r: { ko: '위층에는 몸이 불편한 노인이 홀로 살고 있습니다.', en: 'An elderly woman with limited mobility lives upstairs on her own.' } },
    { id: 'f04', a: 'yes', w: 1, p: ['노인', '할머니', '할아버지', '어르신', 'old', 'elderly', 'senior'],
      r: { ko: '위층에 사는 노인입니다.', en: 'The elderly woman upstairs.' } },
    { id: 'f05', a: 'yes', w: 1, p: ['안부', '무사', '살아 있', '생존', '괜찮', '확인', 'wellbeing', 'well being', 'okay', 'alive', 'check'],
      r: { ko: '서로 무사한지 확인하는 신호였습니다.', en: 'It was a way of confirming that both were safe.' } },
    { id: 'f06', a: 'yes', w: 1, p: ['위층이 먼저', '위층 사람이 먼저', '위층에서 먼저', '먼저 노크', '먼저 두드', 'upstairs first'],
      r: { ko: '위층 노인이 먼저 세 번 두드리면, 아래층 남자가 답합니다.', en: 'The woman upstairs knocks three times first; the man below taps back.' } },
    { id: 'f07', a: 'no', w: 2, p: ['그날 밤 위층', '그날 위층', '그날 밤 노크', '그날 노크', '그날 밤 소리', '그날 밤 대답', '그날 밤 응답', '그날 밤 답', '그날 밤 아무 소리', '노크가 없', '대답이 없', '응답이 없', '답이 없'],
      r: { ko: '그날 밤, 위층에서는 아무 소리도 들리지 않았습니다.', en: 'That night, nothing at all came from upstairs.' } },
    { id: 'f08', a: 'no', w: 1, p: ['그냥 잤', '무시', '그냥 넘', '모르는 척', '잠들', '잤', '자고 있', 'ignored', 'went to sleep', 'slept', 'asleep'],
      r: { ko: '평소와 다른 침묵을 바로 알아채고 119에 신고했습니다.', en: 'He recognized the unusual silence at once and called 119.' } },
    { id: 'f09', a: 'yes', w: 1, p: ['쓰러', '의식을 잃', '졸도', '뇌졸중', '심장', '병원', '넘어', 'collapsed', 'fainted', 'stroke', 'unconscious', 'passed out'],
      r: { ko: '노인이 쓰러져 움직이지 못하고 있었습니다.', en: 'She had collapsed and could not move.' } },
    { id: 'f10', a: 'no', w: 1, p: ['가족', '모자', '부자', '친척', '아들', '딸', '손자', 'family', 'relative', 'mother and son', 'father and son'],
      r: { ko: '가족이 아니라 위아래 층에 사는 이웃입니다.', en: 'Not family — just neighbours on the floors above and below.' } },
    { id: 'f11', a: 'close', w: 1, p: ['얼굴을', '아는 사이', '친한', '친구', '알고 지', 'know each other', 'friends'],
      r: { ko: '가까운 추측입니다. 깊게 아는 사이라기보다, 매일 노크로만 안부를 나누던 이웃이었습니다.', en: 'Close. They were not close friends — just neighbours who checked on each other nightly by knocking.' } },
    { id: 'f12', a: 'close', w: 1, p: ['지팡이', '장애', '앉은', 'wheelchair', 'disabled', 'cane'],
      r: { ko: '지팡이로 천장을 두드리던 남자임은 분명합니다. 그 이상의 사정은 이 수수께끼와 크게 상관없습니다.', en: 'He was certainly the man who tapped the ceiling with a cane. Beyond that, his circumstances hardly matter here.' } },
    { id: 'f13', a: 'yes', w: 1, p: ['119', '구조대', '구급', '살렸', '병원으로', '병원에 데려', 'ambulance', 'rescue', 'saved'],
      r: { ko: '신고를 받고 출동한 119가 노인을 병원으로 옮겨 목숨을 구했습니다.', en: 'The ambulance crew rushed over and got her to hospital in time.' } },
    { id: 'f14', a: 'yes', w: 1, p: ['천장', 'ceiling', 'floor', '위층에서 나', '위층에서 들', 'from upstairs'],
      r: { ko: '위층 바닥, 곧 아래층 천장을 두드리는 소리였습니다.', en: 'It was her floor — his ceiling — being tapped.' } },
    { id: 'f15', a: 'no', w: 1, p: ['사건이 생긴', '그날부터', '처음', '시작', '그 뒤로', 'first time', 'since then', 'started after'],
      r: { ko: '두 사람은 수년째 매일 밤 이 신호를 주고받았습니다.', en: 'They had exchanged this signal every night for years.' } },
    { id: 'f16', a: 'irrelevant', w: 1, p: ['문자', '전화', '메시지', 'text', 'phone call', 'message'],
      r: { ko: '두 사람이 어떤 연락 수단을 썼는지는 이 수수께끼와 상관없습니다.', en: 'What other ways they might have messaged is irrelevant here.' } },
  ],
  chips: [
    { ko: '노크는 약속된 신호인가요?', en: 'Was the knocking an agreed signal?' },
    { ko: '위층에 사는 사람은 혼자인가요?', en: 'Does the woman upstairs live alone?' },
    { ko: '노인이 쓰러진 건가요?', en: 'Had the old woman collapsed?' },
  ],
  clues: [
    { ko: '노크는 우연한 소리가 아닙니다. 두 사람이 매일 밤 정해 놓은 ‘신호’였습니다.', en: 'Not a random noise. It was a nightly signal the two had agreed on.' },
    { ko: '위층에는 혼자 사는 노인이 있습니다. 두 사람은 ‘오늘도 무사하다’는 뜻으로 노크를 주고받았습니다.', en: 'An elderly woman lives alone upstairs. “Still safe tonight” — that was the message of the knocks.' },
    { ko: '그날 밤 위층의 노크가 없었습니다. 침묵을 눈치챈 남자가 119에 신고해, 쓰러져 있던 노인을 살렸습니다.', en: 'That night the knocks never came. Sensing the silence, the man called 119 and saved her as she lay unconscious.' },
  ],
  solution: {
    ko: [
      '위층에는 몸이 불편한 노인이 홀로 살고 있었고, 아래층에는 지팡이를 짚는 남자가 살았습니다. 두 사람은 깊은 사이는 아니었지만, 매일 밤 10시에 위층 노인이 바닥을 세 번 두드리면 아래층 남자가 천장을 세 번 두드려 답하는 ‘무사 확인 신호’를 수년째 이어 왔습니다.',
      '그날 밤, 위층에서 노크가 오지 않았습니다. 평소와 다른 침묵에 남자는 곧바로 119에 신고했고, 쓰러져 움직이지 못하던 노인은 제때 병원으로 옮겨져 목숨을 구했습니다. 매일의 노크가 서로의 생명줄이었던 것입니다.',
    ],
    en: [
      'Upstairs lived an elderly woman on her own; downstairs lived a man who leaned on a cane. They were not close, but for years they had kept a nightly ritual: at ten o’clock she knocked three times on her floor, and he tapped three times on his ceiling to say “I’m here, I’m safe.”',
      'That night her knocks never came. The unusual silence sent him straight to the phone, and the ambulance crew found her collapsed and got her to hospital in time. A nightly knock, it turned out, had been each of them holding the other’s lifeline.',
    ],
  },
  sample: {
    ko: '두 사람은 위층에 혼자 사는 노인과 아래층 남자로, 매일 밤 노크로 서로 무사한지 안부를 확인하는 신호를 주고받았습니다. 그날 밤 위층에서 답이 없어서 남자는 위급을 직감하고 119에 신고해 쓰러진 노인을 살렸습니다.',
    en: 'The knocks were a nightly safety check between the man downstairs and the elderly woman living alone upstairs. When she gave no answer that night, he realized something was wrong and called 119, saving her after she had collapsed.',
  },
};
