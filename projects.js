// 프로젝트 카드 목록입니다. 위에 있는 카드부터 순서대로 나옵니다.
// 새 데모는 아래 { ... } 한 덩어리를 복사해 내용을 바꾸면 카드가 하나 늘어납니다.
// main: true 인 카드는 크게 나옵니다. image, evidence, note는 없으면 지워도 됩니다.
window.PROJECTS = [
  {
    main: true,
    kind: '가상 차량 화면(AVN)',
    title: '한 번 녹화한 터치로 회귀 테스트하기',
    problem: '업데이트마다 같은 터치를 손으로 반복하면 그 밖의 이슈를 찾을 시간이 부족합니다.',
    method: '터치를 녹화해 기대 결과를 붙이고, 새 버전에서 재생해 비교합니다. 버튼을 위치가 아닌 이름으로 찾아, 배치가 바뀌어도 그대로 씁니다.',
    result: '녹화 6개를 세 버전에서 재생해, 심어 둔 결함 2건만 실패로 나왔습니다.',
    evidence: { check: '시속 11 km로 달리며 설정 열기', expected: '주행 중 조작 제한', actual: '조작 가능' },
    image: { src: 'assets/avn.png', alt: '가상 AVN의 설정 화면. 주행 중인데 조작 가능이라고 표시되어 있다.', width: 1000, height: 620 },
    tools: ['Playwright', 'JavaScript', 'GitHub Actions'],
    demo: 'https://agagtmdtlr.github.io/avn-can-qa-demo/',
    code: 'https://github.com/agagtmdtlr/avn-can-qa-demo'
  },
  {
    kind: '가상 예약 서비스',
    title: '예약 서비스의 결함을 찾는 검증 구조 만들기',
    problem: '정원과 금액, 검색 조건은 평범한 값으로만 확인하면 결함이 드러나지 않습니다.',
    method: '정원의 경계값, 따로 계산한 금액, 겹친 조건 등을 테스트 케이스 20건으로 자동 확인합니다.',
    result: '심어 둔 결함 3건을 모두 찾았고, 고친 버전에서는 20건이 모두 통과했습니다.',
    evidence: { check: '남은 정원을 넘겨 예약하기', expected: '예약 거절', actual: '예약 완료' },
    note: '네이버 예약의 공개된 이용 규칙을 참고한 비공식 데모입니다.',
    tools: ['Playwright', 'TypeScript', 'GitHub Actions'],
    demo: 'https://agagtmdtlr.github.io/booking-qa-demo/',
    code: 'https://github.com/agagtmdtlr/booking-qa-demo'
  }
];
