export default {
  id: 'c05', no: 5, difficulty: 'easy', category: 'disaster', par: 8, art: 'c05',
  title: { ko: '불을 지른 소방관', en: 'The Firefighter Who Set the Fire' },
  summary: {
    ko: '가뭄이 심한 늦가을, 소방관이 야산에 일부러 불을 질렀다. 주민들은 박수를 보냈고, 몇 달 뒤 마을은 큰 산불을 피했다.',
    en: 'In a dry late autumn, a firefighter deliberately set a hillside ablaze. The villagers applauded — and months later their village escaped a huge wildfire.',
  },
  prompt: {
    ko: '가뭄이 심한 늦가을. 소방관이 마을 앞 야산에 일부러 불을 질렀다. 주민들은 오히려 박수를 보냈고, 몇 달 뒤 마을은 큰 산불을 피할 수 있었다. 왜?',
    en: 'In a dry late autumn, a firefighter deliberately set the hillside above a village on fire. The villagers applauded, and months later the village was spared a huge wildfire. Why?',
  },
  keywords: [
    {
      id: 'k1',
      label: { ko: '맞불(계획된 소각)', en: 'a controlled burn' },
      accept: [
        '맞불', '계획된 불', '계획 소각', '의도적', '일부러 지른', '미리 태', '미리 불', '사전 소각',
        '소각', '통제', '역화', 'prescribed', 'controlled burn', 'controlled fire', 'burn off',
        'burned in advance', 'burning in advance', 'set intentionally', 'deliberate', 'backburn',
        'backfire',
      ],
    },
    {
      id: 'k2',
      label: { ko: '연료가 될 마른 풀·잡목 제거', en: 'removing fuel — dry grass and brush' },
      accept: [
        '연료', '마른 풀', '마른풀', '관목', '낙엽', '풀을 태', '덤불', '잡목', '가연물',
        'fuel', 'dry grass', 'brush', 'undergrowth', 'tinder', 'kindling', 'deadwood', 'leaves',
        'dry plants', 'dry vegetation',
      ],
    },
    {
      id: 'k3',
      label: { ko: '큰 산불 예방', en: 'preventing a big wildfire' },
      accept: [
        '산불', '화재를 막', '불을 막', '번지지', '번지는 걸', '막기 위해', '예방', '대형 화',
        'wildfire', 'prevent', 'stop the fire', 'spread', 'contain', 'forest fire',
      ],
    },
  ],
  links: [
    {
      id: 'l1', needs: ['k1', 'k2'],
      label: { ko: '마른 풀과 잡목을 미리 태우는 맞불을 놓아서', en: 'A controlled burn set in advance to burn off dry grass and brush' },
      accept: ['맞불을 놓아 연료', 'controlled burn to remove', 'burned the fuel in advance'],
    },
    {
      id: 'l2', needs: ['k2', 'k3'],
      label: { ko: '연료가 없으니 큰 산불이 번지지 못한다', en: 'With no fuel left, a wildfire cannot spread' },
      accept: ['연료가 없어 산불', 'no fuel so the wildfire', 'no fuel left to spread'],
    },
  ],
  facts: [
    { id: 'f01', a: 'no', w: 2, p: ['실수', '착오', '사고로', '잘못', 'accident', 'mistake', 'by accident'],
      r: { ko: '처음부터 계획한 불이었습니다.', en: 'It was a planned fire from the start.' } },
    { id: 'f02', a: 'no', w: 1, p: ['방화범', '범인', '체포', '잡았', 'arrest', 'arsonist'],
      r: { ko: '불을 지른 사람은 소방관 자신입니다. 방화범이 아닙니다.', en: 'The one who lit it was the firefighter — not an arsonist.' } },
    { id: 'f03', a: 'no', w: 1, p: ['바람이 세', '강풍', '바람이 많이', '바람이 거', 'wind'],
      r: { ko: '바람과 습도를 따져, 불이 번지지 않을 날을 골라 태웠습니다.', en: 'They checked wind and humidity and picked a day when the fire would not run.' } },
    { id: 'f04', a: 'no', w: 1, p: ['마을까지', '번졌', '집이 탔', '불에 탔', 'burn the village', 'houses burn', 'spread to the village', 'reach the village', 'reached the village', 'reach the town', 'burn down the village'],
      r: { ko: '불은 정해 둔 구역 안에서만 타다 꺼졌습니다.', en: 'The fire burned only inside the marked zone and went out.' } },
    { id: 'f05', a: 'yes', w: 2, p: ['미리 태', '연료', '마른 풀', '마른풀', '풀을', '잡목', '덤불', '낙엽', '관목', 'fuel', 'dry grass', 'brush', 'undergrowth', 'tinder', 'deadwood'],
      r: { ko: '마른 풀과 잡목, 곧 불에 잘 붙는 연료를 미리 태워 없앴습니다.', en: 'They burned off the dry grass and brush — the fuel a fire would feed on.' } },
    { id: 'f06', a: 'yes', w: 2, p: ['산불', '화재를 막', '불을 막', '예방', '번지는 걸 막', 'wildfire', 'prevent', 'forest fire'],
      r: { ko: '큰 산불이 번지지 못하게 하려는 불이었습니다.', en: 'It was a fire meant to keep a bigger wildfire from spreading.' } },
    { id: 'f07', a: 'yes', w: 2, p: ['맞불', '역화', '계획된 소각', '소각', 'backfire', 'backburn', 'controlled burn', 'prescribed burn'],
      r: { ko: '맞불입니다. 일부러 태워 방화선을 만든 것입니다.', en: 'A backburn: deliberately lit to carve a firebreak.' } },
    { id: 'f08', a: 'close', w: 1, p: ['이미 불', '산불이 나고', '불이 나고', '화재 중', 'wildfire was', 'already burning'],
      r: { ko: '핵심에 가깝습니다. 이번에는 불이 나기 전에 미리 태운 경우였습니다.', en: 'Close. This time it was burned in advance, before any fire had started.' } },
    { id: 'f09', a: 'no', w: 1, p: ['화가 났', '항의', '반대', '싫어', '비난', 'angry', 'protest'],
      r: { ko: '주민들은 뜻을 알고 박수를 보냈습니다.', en: 'The villagers understood and applauded.' } },
    { id: 'f10', a: 'no', w: 1, p: ['범죄', '처벌', '불법', 'illegal', 'crime'],
      r: { ko: '허가를 받은 계획된 소각이었습니다.', en: 'It was a permitted, planned burn.' } },
    { id: 'f11', a: 'no', w: 1, p: ['불이 났나', '불이 발생', '산불이 났', '산불이 발생', '산불이 일어', 'did a wildfire', 'did the fire burn'],
      r: { ko: '그해 마른 풀이 이미 재가 되어, 불이 옮겨 붙을 연료가 없었습니다.', en: 'The dry grass was already ash — there was no fuel left for a fire to jump to.' } },
    { id: 'f12', a: 'close', w: 1, p: ['비가', '비를', '강우', '젖어', 'rain'],
      r: { ko: '가까운 추측입니다. 소방관은 비가 적은 계절을 골라, 오히려 타기 쉬운 상태일 때 계획적으로 태웠습니다.', en: 'Close. They chose a dry season, when the brush would burn most readily — and did it on purpose.' } },
    { id: 'f13', a: 'yes', w: 1, p: ['마을을 구', '주민을 구', '지키', '보호', 'save', 'protect'],
      r: { ko: '마을과 숲을 지키려는 선제 조치였습니다.', en: 'A preemptive move to protect the village and the forest.' } },
    { id: 'f14', a: 'irrelevant', w: 1, p: ['밤에', '낮에', '새벽', 'night', 'daytime'],
      r: { ko: '언제였는지는 이 수수께끼와 상관없습니다.', en: 'What time of day it was does not matter here.' } },
    { id: 'f15', a: 'yes', w: 1, p: ['허가', '허락', '승인', 'permit', 'approval'],
      r: { ko: '소방 당국의 허가를 받은 계획된 소각이었습니다.', en: 'It was a planned burn carried out with the fire authority’s permit.' } },
  ],
  chips: [
    { ko: '소방관이 실수로 불을 냈나요?', en: 'Did the firefighter light it by accident?' },
    { ko: '소방관은 산불을 막으려 한 건가요?', en: 'Was the fire meant to stop a wildfire?' },
    { ko: '불은 마을까지 번졌나요?', en: 'Did the fire reach the village?' },
  ],
  clues: [
    { ko: '그 불은 사고도, 방화도 아닙니다. 소방관이 허가를 받아 스스로 지른 불이었습니다.', en: 'Not an accident, not arson. The firefighter lit it themselves, with permission.' },
    { ko: '산불이 크게 번지는 데는 ‘먹이’가 필요합니다. 마른 풀과 잡목, 즉 불에 탈 연료지요.', en: 'A wildfire needs food to grow: dry grass and brush — fuel.' },
    { ko: '미리 맞불을 놓아 연료를 태워 없앴습니다. 연료가 없는 땅에서는 큰 산불이 번질 수 없습니다.', en: 'They set a controlled burn to consume the fuel in advance. With no fuel left, a big wildfire has nothing to spread through.' },
  ],
  solution: {
    ko: [
      '그 불은 사고도 방화도 아닌 ‘맞불’이었습니다. 가뭄이 이어져 마른 풀과 잡목이 가득한 야산은, 겨울에 작은 불씨 하나만 들어와도 순식간에 타오를 위험이 있었습니다.',
      '소방관은 허가를 받고, 바람이 잦아든 날을 골라 그 연료를 미리 태워 없앴습니다. 몇 달 뒤 이웃한 산에서 불이 났을 때, 이미 재가 된 땅에는 옮겨 붙을 것이 없었습니다. 마을을 삼켰을 큰 산불은 방화선에서 멈춘 것입니다.',
    ],
    en: [
      'It was not an accident or arson — it was a backburn. After a dry autumn, the hillside was packed with dry grass and brush that could catch from a single spark and roar through the village.',
      'With a permit and the right weather, the firefighter burned that fuel away on purpose. Months later, when a fire started on the neighbouring slope, there was nothing on the already-burned ground for it to eat. The wildfire that could have swallowed the village stopped at the firebreak.',
    ],
  },
  sample: {
    ko: '소방관은 큰 산불을 막기 위해 마른 풀과 잡목 같은 연료를 미리 태우는 맞불을 놓았습니다. 그래서 연료가 없는 땅에서는 산불이 번지지 못했습니다.',
    en: 'The firefighter set a controlled burn, deliberately burning away the dry grass and brush that would feed a wildfire. Because that fuel was gone, the big wildfire had nothing to spread through and the village was safe.',
  },
};
