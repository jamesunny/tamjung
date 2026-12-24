export default {
  id: 'c07', no: 7, difficulty: 'medium', category: 'crime', par: 10, art: 'c07',
  title: { ko: '404호의 도둑', en: 'The Thief of Room 404' },
  summary: {
    ko: '“404호에서 값비싼 시계를 도둑맞았다”는 신고를 듣자마자 지배인은 그것이 거짓임을 알았다. 호텔의 무엇을 보고 알았을까.',
    en: 'The moment the manager heard “my watch was stolen from Room 404,” he knew it was a lie. What did he know about the hotel?',
  },
  prompt: {
    ko: '한 호텔 투숙객이 “404호에서 값비싼 시계를 도둑맞았다”며 경찰을 불렀다. 지배인은 그의 말을 듣자마자 그가 거짓말을 하고 있다는 걸 알았다. 호텔의 어디를 보고 알았을까?',
    en: 'A guest called the police, claiming his expensive watch was stolen “from Room 404.” The manager knew at once he was lying. What did the manager know about the hotel?',
  },
  keywords: [
    {
      id: 'k1',
      label: { ko: '4층이 없는 호텔', en: 'the hotel has no 4th floor' },
      accept: [
        '4층이 없', '4층 없', '4층은 없', '4층을 건너', '4를 건너', '4층 건너', '없는 4층',
        'no 4th floor', 'no fourth floor', 'fourth floor does not exist', 'fourth floor doesn t exist',
        'skips the fourth floor', 'skipped the fourth floor', 'floor 4 does not exist',
        'no floor 4', 'fourth floor is missing', 'missing fourth floor',
      ],
    },
    {
      id: 'k2',
      label: { ko: '404호는 존재하지 않는다', en: 'Room 404 does not exist' },
      accept: [
        '404호가 없', '404호 없', '404호는 없', '404호도 없', '404호가 존재하지', '404호는 존재하지',
        '404호도', '존재하지 않', 'no room 404', 'room 404 does not exist', 'room 404 doesn t exist',
        'room 404 doesnt exist', '404 does not exist', '404 room does not', 'there is no 404',
      ],
    },
    {
      id: 'k3',
      label: { ko: '허위 신고 · 보험 사기', en: 'a false report / insurance fraud' },
      accept: [
        '허위', '거짓', '사기', '보험', '꾸며', '조작', '거짓 신고', 'false', 'fraud', 'fabricat',
        'scam', 'insurance', 'lie', 'lying', 'made up', 'fake claim', 'false report',
      ],
    },
  ],
  links: [
    {
      id: 'l1', needs: ['k1', 'k2'],
      label: { ko: '4층이 없는 호텔이라 → 404호는 애초에 없다', en: 'No 4th floor → so Room 404 cannot exist' },
      accept: ['4층이 없어 404', 'no fourth floor so room 404'],
    },
    {
      id: 'l2', needs: ['k2', 'k3'],
      label: { ko: '404호가 없으니 → 도난 신고는 거짓(보험 사기)이다', en: 'No Room 404 → so the theft report is false / insurance fraud' },
      accept: ['404호가 없어 거짓', 'no room 404 so the claim is false', 'no room 404 therefore'],
    },
  ],
  facts: [
    { id: 'f01', a: 'no', w: 2, p: ['4층이 있', '4층은 있', '4층이 존재', '4층', 'fourth floor', '4th floor', 'floor 4', '4 층', '사 층'],
      r: { ko: '이 호텔에는 4층이 없습니다.', en: 'This hotel has no fourth floor.' } },
    { id: 'f02', a: 'yes', w: 2, p: ['건너뛰', '건너', '뛰어넘', 'skip', 'skips', 'skipped'],
      r: { ko: '3층 다음은 곧바로 5층입니다.', en: 'Right after the third floor comes the fifth.' } },
    { id: 'f03', a: 'yes', w: 1, p: ['4를 꺼', '숫자 4', '4자', '미신', '불길', '죽음', 'superstition', 'unlucky', 'death', 'four sounds', 'number 4', 'number four'],
      r: { ko: '동아시아에서는 숫자 4를 ‘사(死)’와 같은 소리라 꺼리기도 하고, 서양에서는 13층을 건너뛰지요.', en: 'In East Asia the number four sounds like “death” and is avoided; in the West it is the thirteenth floor.' } },
    { id: 'f04', a: 'no', w: 2, p: ['404호', '404', 'room 404'],
      r: { ko: '404호는 존재하지 않습니다.', en: 'Room 404 does not exist.' } },
    { id: 'f05', a: 'no', w: 2, p: ['404호에 묵', '404호에 머', '404호 투숙', 'stayed in 404', 'stayed in room 404', 'stay in room 404', 'staying in room 404'],
      r: { ko: '묵을 수도 없는 방입니다.', en: 'It is a room no one could ever stay in.' } },
    { id: 'f06', a: 'yes', w: 2, p: ['거짓말', '거짓', '허위', '꾸며', '조작', 'lying', 'lie', 'false', 'made up', 'fabricat'],
      r: { ko: '그는 방의 존재 자체를 지어냈습니다.', en: 'He invented the very existence of the room.' } },
    { id: 'f07', a: 'yes', w: 2, p: ['보험', '보상', '돈을 받', '금전', '사기', 'fraud', 'insurance', 'compensat', 'claim'],
      r: { ko: '값비싼 시계를 도난당했다며 보험금을 타려 한 것으로 보입니다.', en: 'It looks like he claimed an expensive watch was stolen to collect the insurance.' } },
    { id: 'f08', a: 'no', w: 1, p: ['도둑맞', '도난', '사라졌', '잃어버', 'stolen', 'lost', 'missing'],
      r: { ko: '도난 자체가 없었습니다.', en: 'There was no theft at all.' } },
    { id: 'f09', a: 'close', w: 1, p: ['이 호텔에 묵', '다른 방', '실제로 묵', '머물', 'room number', '어느 방'],
      r: { ko: '핵심에 가깝습니다. 그는 다른 방에 묵으면서, 존재하지 않는 방 번호를 댄 것입니다.', en: 'Close. He was staying in another room and simply made up the room number.' } },
    { id: 'f10', a: 'close', w: 1, p: ['13층', '열세', 'thirteenth', '13th'],
      r: { ko: '가까운 추측입니다. 이 호텔은 4층을 건너뛰었습니다. 13층을 건너뛰는 호텔도 흔하지요.', en: 'Close. This hotel skips the fourth floor — though plenty of hotels skip the thirteenth.' } },
    { id: 'f11', a: 'yes', w: 1, p: ['방 번호', '번호만', '듣자마자', '말을 듣자', '이름을 듣', '번호를 듣', 'room number', 'only hearing'],
      r: { ko: '‘404호’라는 말 한마디로 눈치챘습니다.', en: 'Hearing the words “Room 404” was enough.' } },
    { id: 'f12', a: 'close', w: 1, p: ['체포', '잡았', '구속', '검거', 'arrest'],
      r: { ko: '그 뒤의 처리는 이 수수께끼의 범위 밖입니다. 다만 허위 신고로 조사를 받게 될 일이지요.', en: 'What happens next is outside this puzzle. He will at least be questioned over a false report.' } },
    { id: 'f13', a: 'no', w: 1, p: ['직원이 훔', '직원이 가져', '종업원', '하녀', '청소부', 'staff', 'maid'],
      r: { ko: '호텔 직원이 얽힌 일이 아닙니다.', en: 'No hotel employee is involved.' } },
    { id: 'f14', a: 'no', w: 1, p: ['잘못 기억', '착각', '헷갈', 'forgot', 'misremember', 'mistake'],
      r: { ko: '단순한 착각이 아닙니다. 그는 값비싼 시계와 보험사까지 입에 올렸으니까요.', en: 'Not a simple mix-up — he brought up an expensive watch and the insurer.' } },
  ],
  chips: [
    { ko: '호텔에 4층이 있나요?', en: 'Does the hotel have a fourth floor?' },
    { ko: '투숙객은 404호에 묵었나요?', en: 'Did the guest stay in Room 404?' },
    { ko: '투숙객은 거짓말을 하고 있나요?', en: 'Is the guest lying?' },
  ],
  clues: [
    { ko: '지배인은 방 안을 보지도 않았습니다. 그저 ‘404호’라는 말만 듣고 알았지요.', en: 'The manager never looked inside any room. Hearing “Room 404” was enough.' },
    { ko: '이 호텔은 숫자 4를 꺼려 4층을 건너뜁니다. 3층 다음은 5층입니다.', en: 'This hotel skips the fourth floor — the number four is considered unlucky. After three comes five.' },
    { ko: '4층이 없으니 404호도 없습니다. 존재하지 않는 방에서 시계를 도둑맞았다는 말은, 곧 보험금을 노린 허위 신고입니다.', en: 'No fourth floor means no Room 404. Claiming a theft from a room that does not exist is a false report — aimed at an insurance payout.' },
  ],
  solution: {
    ko: [
      '이 호텔은 숫자 4를 불길하게 여겨 4층을 통째로 건너뛰는 건물이었습니다. 3층 다음은 바로 5층이고, 이름에 4가 들어가는 404호라는 방은 애초에 만들어진 적이 없습니다.',
      '그런데 투숙객은 “404호에서 값비싼 시계를 도둑맞았다”고 신고했습니다. 존재하지 않는 방을 말할 수 있는 사람은 그 방에 묵은 사람이 아니라, 방의 존재를 지어낸 사람뿐입니다. 그가 노린 건 보험금이었고, 지배인은 방 번호 한마디로 그 거짓을 알아챈 것입니다.',
    ],
    en: [
      'The hotel considered four an unlucky number and skipped the fourth floor entirely. After three came five — and a Room 404 had never been built.',
      'Yet the guest reported that an expensive watch had been stolen from Room 404. Only someone inventing the room could name it; no guest could ever have stayed there. He was after the insurance money, and a single room number gave him away.',
    ],
  },
  sample: {
    ko: '이 호텔은 4층이 없는 건물이라 404호도 존재하지 않습니다. 그러니 404호에서 시계를 도둑맞았다는 신고는 허위이며, 그는 보험금을 노린 사기범입니다.',
    en: 'The hotel has no fourth floor and no Room 404 at all. Therefore the claim that a watch was stolen from Room 404 is a false report — he was trying to commit insurance fraud.',
  },
};
