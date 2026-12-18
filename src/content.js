export const content = {
  brand: 'K-TGTG',
  navigation: {
    label: '페이지 메뉴',
    links: [
      { label: '함께 얻는 가치', href: '#benefits' },
      { label: '이용 방법', href: '#how-it-works' },
      { label: '자주 묻는 질문', href: '#faq' },
      { label: '신청 안내', href: '#contact' },
    ],
  },
  hero: {
    eyebrow: '환경을 지키는 새로운 방식',
    title: ['깜짝 꾸러미로', '맛있는 한 끼를'],
    description: '동네 가게의 깜짝 꾸러미를 예약·결제하고, 매장에서 픽업하세요.',
    actions: [
      { label: '우리 동네 오픈 알림 받기', href: '#waitlist', style: 'primary' },
      { label: '가게 파트너 신청하기', href: '#partner', style: 'secondary' },
    ],
    visual: {
      label: '오늘의 깜짝 꾸러미',
      title: '맛있는 하루를 함께 나눠요',
      subtitle: ' ',
      badge: '환경을 생각하는 한 끼 식사',
      note: '오늘의 구성은 매일매일 달라질 수 있어요',
    },
  },
  benefits: {
    id: 'benefits',
    eyebrow: 'K-TGTG와 함께',
    title: '좋은 음식은 나누고, 낭비는 줄이고',
    description: '작은 나눔이 고객과 가게, 우리 모두에게 좋은 변화가 돼요.',
    cards: [
      {
        icon: 'neighbor',
        label: '고객에게',
        description: '할인된 깜짝 꾸러미로 동네의 좋은 음식을 알뜰하게 만나보세요.',
      },
      {
        icon: 'store',
        label: '가게에게',
        description: '마감 전 남은 음식에 새로운 판매 기회를 더해보세요.',
      },
      {
        icon: 'together',
        label: '함께',
        description: '음식을 다시 나누며 음식물 낭비를 줄이는 소비에 참여해요.',
      },
    ],
  },
  steps: {
    id: 'how-it-works',
    eyebrow: '간단한 세 단계',
    title: '오늘의 꾸러미를 찾고, 예약하고, 픽업하세요',
    description: '마음에 드는 꾸러미를 발견했다면, 가까운 가게에서 만나보세요.',
    items: [
      {
        number: '01',
        title: '주변 가게 둘러보기',
        description: '지도나 목록에서 오늘의 꾸러미를 확인해요.',
      },
      {
        number: '02',
        title: '꾸러미 예약·결제하기',
        description: '원하는 꾸러미를 앱에서 예약하고 결제해요.',
      },
      {
        number: '03',
        title: '매장에서 픽업하기',
        description: '안내된 시간에 가게를 방문해 꾸러미를 받아요.',
      },
    ],
    note: '꾸러미 구성은 당일 남은 음식에 따라 달라질 수 있어요.',
  },
  faq: {
    id: 'faq',
    eyebrow: '궁금한 점이 있나요?',
    title: '자주 묻는 질문',
    items: [
      {
        question: '오늘의 깜짝 꾸러미는 무엇인가요?',
        answer:
          '가게가 당일 남은 음식을 할인된 꾸러미로 등록하는 상품이에요. 구성은 그날 남은 음식에 따라 달라질 수 있어요.',
      },
      {
        question: '어떻게 예약하고 픽업하나요?',
        answer:
          '주변 가게의 꾸러미를 확인하고 예약·결제한 뒤, 안내된 시간에 매장에서 픽업하면 돼요.',
      },
      {
        question: '가게도 참여할 수 있나요?',
        answer: '네. 가게 파트너 신청을 통해 참여 의사를 알려주세요.',
      },
    ],
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: '오픈 소식을 기다리세요',
    title: '오픈 알림 대기자 등록',
    description: '이메일은 이 브라우저에만 저장돼요. 실제 알림 발송 기능은 준비 중입니다.',
    emailLabel: '이메일 주소',
    placeholder: '이메일 주소를 입력하세요',
    submit: '등록하기',
    error: '이메일 주소 형식을 확인해 주세요.',
    done: '등록 완료! 이 브라우저에 이메일이 저장됐어요.',
    storageError: '대기자 정보를 읽거나 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  trust: {
    id: 'trust',
    eyebrow: '안심하고 이용하는 방법',
    title: '안내를 확인하고, 편하게 픽업하세요',
    description: '꾸러미 정보를 미리 살펴보고 안내된 시간에 매장에서 픽업해요.',
    items: [
      {
        number: '01',
        title: '오늘의 구성을 확인해요',
        description: '꾸러미 구성은 당일 남은 음식에 따라 달라질 수 있어요.',
      },
      {
        number: '02',
        title: '픽업 시간을 확인해요',
        description: '상품별 안내된 픽업 시간을 확인하고 방문해요.',
      },
      {
        number: '03',
        title: '주변 가게를 살펴봐요',
        description: '지도나 목록에서 주변 가게와 오늘의 꾸러미를 확인해요.',
      },
    ],
  },
  contact: {
    id: 'contact',
    eyebrow: '곧 우리 동네에서 만나요',
    title: '우리 동네에서 K-TGTG를 만나보세요',
    description:
      '오픈 소식을 기다리거나, 마감 전 음식을 새로운 기회로 연결하고 싶은 가게라면 신청해 주세요.',
    cards: [
      {
        id: 'open-alert',
        label: '동네 오픈 알림',
        title: '우리 동네 오픈 알림 받기',
        fieldsLabel: '신청 항목',
        fields: ['동네', '이메일 주소'],
        action: '오픈 알림 신청하기',
      },
      {
        id: 'partner',
        label: '가게 파트너 신청',
        title: '가게 파트너로 참여하기',
        fieldsLabel: '신청 항목',
        fields: ['가게 이름', '동네', '이메일 주소'],
        action: '파트너 신청하기',
      },
    ],
    unavailable: '신청 기능을 준비하고 있어요. 조금만 기다려 주세요.',
  },
  footer: {
    description: '좋은 음식은 나누고, 낭비는 줄이는 동네의 시작.',
    backToTop: '맨 위로',
    copyright: '© K-TGTG',
  },
}
