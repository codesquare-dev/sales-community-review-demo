// 데모용 mock 데이터. 실제 서비스에서는 백엔드 API/DB로 대체됩니다.

export type Grade = "영업인" | "전문가" | "대표인증";

export type CommunityPost = {
  id: string;
  board: "자유" | "질문답변" | "실적인증" | "노하우";
  title: string;
  author: string;
  grade: Grade;
  likes: number;
  comments: number;
  views: number;
  excerpt: string;
  createdAt: string;
};

export type TrendingCompany = {
  id: string;
  name: string;
  industry: string;
  views: number;
  avgRating: number;
};

export type QnaAnswer = {
  id: string;
  author: string;
  isAi: boolean;
  body: string;
  createdAt: string;
  likes: number;
};

export type QnaQuestion = {
  id: string;
  title: string;
  body: string;
  author: string;
  grade: Grade;
  tags: string[];
  createdAt: string;
  answers: QnaAnswer[];
};

export type ReviewScore = {
  salary: number; // 연봉·복지
  workLife: number; // 워라밸
  culture: number; // 사내문화
  growth: number; // 성장·비전
};

export type CompanyReview = {
  id: string;
  companyId: string;
  scores: ReviewScore;
  oneLiner: string;
  pros: string;
  cons: string;
  position: string;
  status: "재직" | "퇴사";
  createdAt: string;
};

export type Company = {
  id: string;
  name: string;
  industry: string;
  location: string;
};

export type BadgeRequest = {
  id: string;
  user: string;
  requestedGrade: Grade;
  evidence: string;
  submittedAt: string;
  status: "대기" | "승인" | "반려";
};

export const GRADE_STYLE: Record<Grade, string> = {
  영업인: "bg-slate-100 text-slate-600",
  전문가: "bg-brand-soft text-brand-strong",
  대표인증: "bg-amber-100 text-amber-700",
};

// ── 메인 큐레이션 ─────────────────────────────────────────
export const trendingPosts: CommunityPost[] = [
  {
    id: "p1",
    board: "노하우",
    title: "콜드콜 거절을 재방문 약속으로 바꾸는 3단계 스크립트",
    author: "이도현",
    grade: "전문가",
    likes: 312,
    comments: 48,
    views: 4210,
    excerpt:
      "\"관심 없어요\" 이후 30초가 승부입니다. 반박이 아니라 질문으로 넘기면 재방문율이 확 올라갑니다.",
    createdAt: "2시간 전",
  },
  {
    id: "p2",
    board: "실적인증",
    title: "3분기 개인 목표 142% 달성 인증합니다 (B2B SaaS)",
    author: "박서준",
    grade: "대표인증",
    likes: 289,
    comments: 61,
    views: 3880,
    excerpt: "리드 소싱 채널을 두 개로 좁히고 나서 전환율이 눈에 띄게 올랐습니다. 채널별 수치 공유해요.",
    createdAt: "5시간 전",
  },
  {
    id: "p3",
    board: "질문답변",
    title: "인센티브 구조가 애매한 회사, 이직 신호로 봐야 할까요?",
    author: "최유진",
    grade: "영업인",
    likes: 174,
    comments: 33,
    views: 2560,
    excerpt: "기본급은 괜찮은데 성과급 산정 기준이 매번 바뀝니다. 다들 어떻게 판단하시나요?",
    createdAt: "어제",
  },
  {
    id: "p4",
    board: "자유",
    title: "영업 5년차, 번아웃 극복한 루틴 공유",
    author: "정민호",
    grade: "전문가",
    likes: 156,
    comments: 27,
    views: 2140,
    excerpt: "실적 압박이 심할수록 오히려 기록을 줄였습니다. 하루 3줄 회고가 저를 살렸어요.",
    createdAt: "어제",
  },
];

export const trendingCompanies: TrendingCompany[] = [
  { id: "c1", name: "넥스트리치 세일즈", industry: "B2B SaaS", views: 1820, avgRating: 4.1 },
  { id: "c2", name: "한빛제약", industry: "제약·헬스케어", views: 1540, avgRating: 3.4 },
  { id: "c3", name: "메가모터스", industry: "자동차·유통", views: 1370, avgRating: 3.9 },
  { id: "c4", name: "블루오션보험", industry: "금융·보험", views: 1180, avgRating: 2.8 },
  { id: "c5", name: "그린필드리테일", industry: "리테일·FMCG", views: 990, avgRating: 4.3 },
];

export const performanceHighlights: CommunityPost[] = [
  {
    id: "perf1",
    board: "실적인증",
    title: "신규 거래처 12곳 오픈 — 하반기 첫 달 인증",
    author: "강태오",
    grade: "대표인증",
    likes: 98,
    comments: 12,
    views: 1120,
    excerpt: "지역 도매상 위주로 돌던 걸 온라인 채널까지 확장했습니다.",
    createdAt: "3시간 전",
  },
  {
    id: "perf2",
    board: "실적인증",
    title: "리텐션 캠페인으로 이탈 고객 34% 복귀",
    author: "윤서아",
    grade: "전문가",
    likes: 76,
    comments: 9,
    views: 890,
    excerpt: "해지 직전 고객만 따로 리스트업해서 맞춤 제안을 돌렸어요.",
    createdAt: "6시간 전",
  },
];

export const knowhowToday: CommunityPost[] = [
  {
    id: "kh1",
    board: "노하우",
    title: "제안서 첫 장에서 결정권자를 붙잡는 한 문장",
    author: "임재현",
    grade: "전문가",
    likes: 134,
    comments: 21,
    views: 1760,
    excerpt: "회사 소개 대신 상대가 겪는 문제를 숫자로 먼저 던집니다.",
    createdAt: "1시간 전",
  },
  {
    id: "kh2",
    board: "노하우",
    title: "CRM에 남기는 메모, 이렇게 쓰면 다음 미팅이 쉬워집니다",
    author: "한지우",
    grade: "영업인",
    likes: 89,
    comments: 15,
    views: 1230,
    excerpt: "대화 내용보다 '상대의 감정선'을 기록해 두면 재접촉이 자연스러워요.",
    createdAt: "4시간 전",
  },
];

// ── 질문답변 게시판 ───────────────────────────────────────
export const qnaSeed: QnaQuestion[] = [
  {
    id: "q1",
    title: "첫 방문에서 결정권자를 못 만났을 때 다음 접점을 어떻게 만드나요?",
    body: "총무 담당자까지만 미팅이 되고 실무 결정권자로 연결이 잘 안 됩니다. 무례하지 않게 윗선으로 올라가는 방법이 궁금합니다.",
    author: "신입영업2년차",
    grade: "영업인",
    tags: ["B2B", "결정권자", "콜드콜"],
    createdAt: "10분 전",
    answers: [
      {
        id: "q1a1",
        author: "세일즈봇 AI",
        isAi: true,
        body: "결정권자로 올라가는 가장 자연스러운 통로는 '지금 만난 담당자를 우군으로 만드는 것'입니다.\n\n1) 담당자에게 결정 구조를 직접 묻습니다 — \"이 건은 최종적으로 어느 팀에서 검토하실까요?\" 처럼 사람이 아니라 절차를 물으면 방어감이 줄어듭니다.\n2) 담당자가 윗선에 보고할 자료를 대신 만들어 줍니다. 한 장짜리 요약을 건네면 담당자가 스스로 다리를 놓습니다.\n3) 다음 미팅을 잡을 때 \"결정하시는 분도 5분만 함께 보시면 좋겠다\"고 명분을 담당자 편익으로 포장하세요.\n\n윗선을 건너뛰기보다, 담당자를 통해 초대받는 구조를 만드는 편이 관계가 오래 갑니다.",
        createdAt: "9분 전",
        likes: 12,
      },
    ],
  },
  {
    id: "q2",
    title: "견적을 낮춰달라는 요구, 어디까지 맞춰줘야 할까요?",
    body: "경쟁사 대비 15% 비싸다며 깎아달라고 합니다. 마진을 지키면서 설득할 논리가 필요합니다.",
    author: "협상고민",
    grade: "영업인",
    tags: ["가격협상", "마진"],
    createdAt: "40분 전",
    answers: [
      {
        id: "q2a1",
        author: "세일즈봇 AI",
        isAi: true,
        body: "가격을 방어할 때는 '할인'이 아니라 '기준'을 바꾸는 대화로 끌고 가세요.\n\n- 총소유비용(TCO)으로 프레임을 옮깁니다: 도입가가 아니라 1년 운영·장애·교체 비용까지 합산해 비교하면 15% 차이가 희석됩니다.\n- 깎아야 한다면 반드시 무언가를 받으세요 — 계약 기간 연장, 선결제, 레퍼런스 제공 등 등가 교환으로 만드는 겁니다.\n- 그래도 어렵다면 범위를 줄인 하위 옵션을 제시해 '더 싼 다른 상품'으로 눈을 돌리게 하세요.\n\n무조건 맞춰주면 다음 협상의 기준선이 그 가격이 됩니다.",
        createdAt: "38분 전",
        likes: 9,
      },
      {
        id: "q2a2",
        author: "정민호",
        isAi: false,
        body: "TCO 프레임 진짜 효과 좋습니다. 저는 여기에 '레퍼런스 콜' 하나 붙여서 심리적 저항을 낮췄어요.",
        createdAt: "20분 전",
        likes: 4,
      },
    ],
  },
];

// AI 자동답변 데모용 mock 응답 풀. 질문 키워드에 맞춰 하나를 골라 타이핑 연출로 노출.
export const aiAnswerPool: { keywords: string[]; body: string }[] = [
  {
    keywords: ["가격", "견적", "할인", "협상", "마진", "깎"],
    body: "가격 압박에는 '할인' 대신 '기준 재설정'으로 대응하는 것이 정석입니다.\n\n1) 총소유비용(도입가 + 운영·유지비)으로 비교 프레임을 옮겨 단순 단가 차이를 희석하세요.\n2) 양보가 불가피하면 계약 기간·선결제·레퍼런스 같은 등가 대가를 반드시 받으세요.\n3) 그래도 좁혀지지 않으면 범위를 축소한 하위 옵션을 제시해 선택지를 바꿔주세요.\n\n한 번 깎아준 가격은 다음 협상의 기준선이 된다는 점을 기억하세요.",
  },
  {
    keywords: ["콜드콜", "거절", "방문", "접점", "리드", "신규"],
    body: "신규 접점을 여는 콜드콜은 '설득'이 아니라 '작은 승낙'을 얻는 게임입니다.\n\n1) 첫 30초는 상대의 문제를 숫자로 짚어 '내 얘기구나'를 만들어야 합니다.\n2) 미팅을 요청하지 말고, 자료 한 장을 보낼 허락만 먼저 받으세요. 승낙의 문턱을 낮추는 겁니다.\n3) 거절은 정보입니다 — \"어떤 점이 지금은 안 맞으실까요?\"로 다음 접점의 단서를 확보하세요.\n\n거절을 끝이 아니라 다음 대화의 시작점으로 재정의하는 습관이 재방문율을 높입니다.",
  },
  {
    keywords: ["결정권자", "윗선", "담당자", "보고"],
    body: "결정권자로 올라가는 가장 안전한 길은 지금 만난 담당자를 우군으로 만드는 것입니다.\n\n1) 사람이 아니라 절차를 물으세요 — \"이 건은 최종적으로 어느 팀에서 검토하실까요?\"\n2) 담당자가 윗선에 보고할 한 장짜리 요약을 대신 만들어 주면, 담당자가 스스로 다리를 놓습니다.\n3) 다음 미팅을 잡을 때 결정권자 참석을 '담당자의 편익'으로 포장하세요.\n\n건너뛰기보다 초대받는 구조를 만드는 편이 관계가 오래 갑니다.",
  },
  {
    keywords: ["이직", "인센티브", "연봉", "성과급", "번아웃", "퇴사"],
    body: "커리어·보상 고민은 감정이 아니라 기준으로 판단하는 게 좋습니다.\n\n1) 지금 회사의 성과급 산정식을 문서로 확인하세요. 규칙이 계속 바뀐다면 그 자체가 신뢰의 신호입니다.\n2) 이직 시장가를 익명 리뷰·채용공고로 3곳 이상 대조해 내 위치를 객관화하세요.\n3) 옮기는 이유가 '회피(불만)'인지 '지향(성장)'인지 구분하세요. 회피성 이직은 다음 회사에서도 반복되기 쉽습니다.\n\n숫자와 규칙으로 먼저 정리한 뒤 감정을 얹으면 후회가 줄어듭니다.",
  },
  {
    keywords: [],
    body: "질문 주신 상황을 세 가지 관점에서 정리해 보겠습니다.\n\n1) 상대의 진짜 관심사가 무엇인지부터 확인하세요. 표면 요구 뒤의 동기를 알아야 제안이 통합니다.\n2) 한 번에 설득하려 하지 말고, 다음 접점을 만드는 작은 승낙을 목표로 잡으세요.\n3) 대화 후에는 상대의 반응을 기록해 다음 미팅의 출발점으로 삼으세요.\n\n영업은 한 번의 큰 설득보다 작은 신뢰가 쌓이는 과정에 가깝습니다. 구체적인 업종·상황을 덧붙여 주시면 더 맞춤한 답을 드릴 수 있습니다.",
  },
];

// ── 회사 리뷰 ────────────────────────────────────────────
export const companies: Company[] = [
  { id: "c1", name: "넥스트리치 세일즈", industry: "B2B SaaS", location: "서울 강남" },
  { id: "c2", name: "한빛제약", industry: "제약·헬스케어", location: "경기 성남" },
  { id: "c3", name: "메가모터스", industry: "자동차·유통", location: "서울 서초" },
  { id: "c4", name: "블루오션보험", industry: "금융·보험", location: "서울 영등포" },
  { id: "c5", name: "그린필드리테일", industry: "리테일·FMCG", location: "서울 마포" },
  { id: "c6", name: "테크브릿지", industry: "IT·솔루션", location: "경기 판교" },
];

export const reviewSeed: CompanyReview[] = [
  {
    id: "r1",
    companyId: "c1",
    scores: { salary: 4, workLife: 4, culture: 5, growth: 4 },
    oneLiner: "성과가 투명하게 보상으로 돌아오는 구조",
    pros: "인센티브 산정식이 공개돼 있어 예측이 됩니다. 신규 채널 시도를 팀 차원에서 지원해줘요.",
    cons: "분기 목표가 공격적이라 초반 적응이 빡셉니다.",
    position: "B2B 영업",
    status: "재직",
    createdAt: "2일 전",
  },
  {
    id: "r2",
    companyId: "c1",
    scores: { salary: 4, workLife: 3, culture: 4, growth: 5 },
    oneLiner: "배우는 건 확실히 많은 곳",
    pros: "시니어들이 노하우를 아끼지 않고 공유합니다.",
    cons: "성수기엔 야근이 잦은 편.",
    position: "인사이드 세일즈",
    status: "재직",
    createdAt: "5일 전",
  },
  {
    id: "r3",
    companyId: "c4",
    scores: { salary: 3, workLife: 2, culture: 2, growth: 3 },
    oneLiner: "실적 압박 대비 보상 체계가 아쉬움",
    pros: "고객 DB가 방대해 리드 확보는 수월합니다.",
    cons: "성과급 기준이 자주 바뀌어 예측이 어렵습니다.",
    position: "법인 영업",
    status: "퇴사",
    createdAt: "1주 전",
  },
  {
    id: "r4",
    companyId: "c5",
    scores: { salary: 4, workLife: 5, culture: 5, growth: 4 },
    oneLiner: "워라밸과 성장의 균형이 좋은 회사",
    pros: "유연근무가 정착돼 있고, 매니저가 숫자로만 사람을 보지 않습니다.",
    cons: "조직이 커지며 절차가 조금씩 늘고 있어요.",
    position: "채널 영업",
    status: "재직",
    createdAt: "3일 전",
  },
];

export const reviewCriteria: { key: keyof ReviewScore; label: string }[] = [
  { key: "salary", label: "연봉·복지" },
  { key: "workLife", label: "워라밸" },
  { key: "culture", label: "사내문화" },
  { key: "growth", label: "성장·비전" },
];

// ── 관리자 백오피스 ───────────────────────────────────────
export const badgeRequestSeed: BadgeRequest[] = [
  {
    id: "b1",
    user: "김상무",
    requestedGrade: "대표인증",
    evidence: "사업자등록증.jpg",
    submittedAt: "1시간 전",
    status: "대기",
  },
  {
    id: "b2",
    user: "이수석",
    requestedGrade: "전문가",
    evidence: "재직증명서.pdf",
    submittedAt: "3시간 전",
    status: "대기",
  },
  {
    id: "b3",
    user: "박대리",
    requestedGrade: "영업인",
    evidence: "명함_스캔.png",
    submittedAt: "어제",
    status: "대기",
  },
];

export const adminPostSeed: {
  id: string;
  title: string;
  board: string;
  author: string;
  reports: number;
  blinded: boolean;
}[] = [
  { id: "ap1", title: "콜드콜 거절을 재방문 약속으로...", board: "노하우", author: "이도현", reports: 0, blinded: false },
  { id: "ap2", title: "특정 회사 실명 비방성 글", board: "자유", author: "익명123", reports: 7, blinded: false },
  { id: "ap3", title: "3분기 개인 목표 142% 달성...", board: "실적인증", author: "박서준", reports: 0, blinded: false },
  { id: "ap4", title: "광고성 외부 링크 도배", board: "자유", author: "promo_x", reports: 12, blinded: true },
];
