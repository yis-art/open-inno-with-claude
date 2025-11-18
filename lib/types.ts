// SDGs 17개 목표
export type SDGGoal =
  | 'sdg-1'  // 빈곤퇴치
  | 'sdg-2'  // 기아종식
  | 'sdg-3'  // 건강과 웰빙
  | 'sdg-4'  // 양질의 교육
  | 'sdg-5'  // 성평등
  | 'sdg-6'  // 물과 위생
  | 'sdg-7'  // 깨끗한 에너지
  | 'sdg-8'  // 양질의 일자리와 경제성장
  | 'sdg-9'  // 산업, 혁신과 사회기반시설
  | 'sdg-10' // 불평등 완화
  | 'sdg-11' // 지속가능한 도시와 공동체
  | 'sdg-12' // 책임감있는 소비와 생산
  | 'sdg-13' // 기후변화 대응
  | 'sdg-14' // 해양 생태계
  | 'sdg-15' // 육상 생태계
  | 'sdg-16' // 평화, 정의와 제도
  | 'sdg-17'; // SDGs를 위한 파트너십

// AI 아젠다 카테고리
export type AICategory =
  | 'rag-search'           // RAG/검색 고도화
  | 'agent-automation'     // 에이전트/자동화
  | 'data-analysis'        // 데이터 분석/인사이트
  | 'matching-algorithm'   // 매칭/추천 알고리즘
  | 'document-processing'  // 문서 처리/분석
  | 'research-development' // R&D/신기술 연구
  | 'customer-experience'  // 고객 경험 개선
  | 'education-training';  // AI 교육/컨설팅

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

// AI/Tech 스킬
export type Skill =
  | 'python'             // Python
  | 'rag'                // RAG
  | 'prompt-engineering' // 프롬프트 엔지니어링
  | 'fine-tuning'        // Fine-tuning
  | 'data-analysis'      // 데이터 분석
  | 'machine-learning'   // 머신러닝
  | 'nlp'                // 자연어처리
  | 'computer-vision'    // 컴퓨터 비전
  | 'api-development'    // API 개발
  | 'frontend'           // 프론트엔드
  | 'backend'            // 백엔드
  | 'devops';            // DevOps

export interface SupportItem {
  id: string;
  description: string;
}

export interface Topic {
  id: string;
  companyName: string;        // 기업명
  companyId: string;          // 기업 ID (URL-safe)
  companyLogoUrl?: string;    // 기업 로고 URL
  companyImageUrl?: string;   // 기업 배경 이미지 URL
  companyMission?: string;    // 기업이 해결하고자 하는 사회문제
  sdgs: SDGGoal[];           // SDGs 목표 (복수 선택 가능)
  aiCategory: AICategory;     // AI 아젠다 카테고리
  aiCategoryName: string;     // AI 카테고리 한글명

  // 핵심 정보
  title: string;              // 아젠다 제목
  tagline: string;            // 한 줄 요약

  // 상세 정보
  background: string;         // 문제 배경 및 맥락
  currentStatus: string;      // 현재 상황 및 도전과제
  expectedOutcome: string;    // 기대 효과 및 임팩트

  // 프로젝트 정보
  difficulty: DifficultyLevel; // 기술 복잡도
  teamSize: string;           // 예: "2-3명"
  requiredSkills: Skill[];    // 필요한 기술 스킬
  duration: string;           // 예: "2-3개월"

  // 지원 정보
  supportItems: SupportItem[];
  provider: {
    organization: string;     // 기업명 (companyName과 동일)
    contact: string;          // 담당자
  };

  // 메타 정보
  imageUrl: string;
  registeredAt: string;       // 등록일
  interestedCount: number;    // 관심 표시 수
  isVerified: boolean;        // 검증 완료 여부
  deadline?: string;          // 마감일 (선택사항)
}

export interface FilterState {
  sdgs: SDGGoal[];
  aiCategories: AICategory[];
  difficulties: DifficultyLevel[];
  skills: Skill[];
  searchQuery: string;
}
