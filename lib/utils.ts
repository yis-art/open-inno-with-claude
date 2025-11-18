import { SDGGoal, AICategory, DifficultyLevel, Skill } from './types';

// SDGs 17개 목표 - 한글명
export const sdgNames: Record<SDGGoal, string> = {
  'sdg-1': '빈곤퇴치',
  'sdg-2': '기아종식',
  'sdg-3': '건강과 웰빙',
  'sdg-4': '양질의 교육',
  'sdg-5': '성평등',
  'sdg-6': '물과 위생',
  'sdg-7': '깨끗한 에너지',
  'sdg-8': '양질의 일자리와 경제성장',
  'sdg-9': '산업, 혁신과 사회기반시설',
  'sdg-10': '불평등 완화',
  'sdg-11': '지속가능한 도시와 공동체',
  'sdg-12': '책임감있는 소비와 생산',
  'sdg-13': '기후변화 대응',
  'sdg-14': '해양 생태계',
  'sdg-15': '육상 생태계',
  'sdg-16': '평화, 정의와 제도',
  'sdg-17': 'SDGs를 위한 파트너십',
};

// SDGs 축약 한글명 (카드용)
export const sdgShortNames: Record<SDGGoal, string> = {
  'sdg-1': '빈곤퇴치',
  'sdg-2': '기아종식',
  'sdg-3': '건강',
  'sdg-4': '교육',
  'sdg-5': '성평등',
  'sdg-6': '물',
  'sdg-7': '에너지',
  'sdg-8': '일자리',
  'sdg-9': '혁신',
  'sdg-10': '평등',
  'sdg-11': '도시',
  'sdg-12': '소비생산',
  'sdg-13': '기후',
  'sdg-14': '해양',
  'sdg-15': '육상',
  'sdg-16': '정의',
  'sdg-17': '파트너십',
};

// SDGs 이모지
export const sdgIcons: Record<SDGGoal, string> = {
  'sdg-1': '🏠',
  'sdg-2': '🌾',
  'sdg-3': '❤️',
  'sdg-4': '📚',
  'sdg-5': '⚖️',
  'sdg-6': '💧',
  'sdg-7': '⚡',
  'sdg-8': '💼',
  'sdg-9': '🏭',
  'sdg-10': '🤝',
  'sdg-11': '🏙️',
  'sdg-12': '♻️',
  'sdg-13': '🌍',
  'sdg-14': '🌊',
  'sdg-15': '🌳',
  'sdg-16': '⚖️',
  'sdg-17': '🤝',
};

// 원 숫자 (①②③...)
export const circledNumbers: Record<string, string> = {
  '1': '①', '2': '②', '3': '③', '4': '④', '5': '⑤',
  '6': '⑥', '7': '⑦', '8': '⑧', '9': '⑨', '10': '⑩',
  '11': '⑪', '12': '⑫', '13': '⑬', '14': '⑭', '15': '⑮',
  '16': '⑯', '17': '⑰',
};

// SDGs 공식 색상 (UN 가이드라인)
export const sdgColors: Record<SDGGoal, string> = {
  'sdg-1': 'bg-[#E5243B]',   // Red
  'sdg-2': 'bg-[#DDA63A]',   // Yellow
  'sdg-3': 'bg-[#4C9F38]',   // Green
  'sdg-4': 'bg-[#C5192D]',   // Dark Red
  'sdg-5': 'bg-[#FF3A21]',   // Orange Red
  'sdg-6': 'bg-[#26BDE2]',   // Cyan
  'sdg-7': 'bg-[#FCC30B]',   // Yellow
  'sdg-8': 'bg-[#A21942]',   // Burgundy
  'sdg-9': 'bg-[#FD6925]',   // Orange
  'sdg-10': 'bg-[#DD1367]',  // Magenta
  'sdg-11': 'bg-[#FD9D24]',  // Orange
  'sdg-12': 'bg-[#BF8B2E]',  // Brown
  'sdg-13': 'bg-[#3F7E44]',  // Dark Green
  'sdg-14': 'bg-[#0A97D9]',  // Blue
  'sdg-15': 'bg-[#56C02B]',  // Light Green
  'sdg-16': 'bg-[#00689D]',  // Dark Blue
  'sdg-17': 'bg-[#19486A]',  // Navy
};

// AI 아젠다 카테고리
export const aiCategoryNames: Record<AICategory, string> = {
  'rag-search': 'RAG/검색',
  'agent-automation': '에이전트',
  'data-analysis': '데이터분석',
  'matching-algorithm': '매칭/추천',
  'document-processing': '문서처리',
  'research-development': 'R&D연구',
  'customer-experience': '고객경험',
  'education-training': 'AI교육',
};

export const aiCategoryIcons: Record<AICategory, string> = {
  'rag-search': '🔍',
  'agent-automation': '🤖',
  'data-analysis': '📊',
  'matching-algorithm': '🎯',
  'document-processing': '📄',
  'research-development': '🔬',
  'customer-experience': '💡',
  'education-training': '📚',
};

export const difficultyNames: Record<DifficultyLevel, string> = {
  beginner: '초급',
  intermediate: '중급',
  advanced: '고급',
};

export const difficultyDots: Record<DifficultyLevel, string> = {
  beginner: '●○○',
  intermediate: '●●○',
  advanced: '●●●',
};

export const difficultyColors: Record<DifficultyLevel, string> = {
  beginner: 'text-green-600',
  intermediate: 'text-yellow-600',
  advanced: 'text-red-600',
};

// 난이도 별 친근한 문구
export const difficultyLabels: Record<DifficultyLevel, string> = {
  beginner: '입문자 환영',
  intermediate: '중급자 추천',
  advanced: '전문가 레벨',
};

// 난이도 별 별 표시
export const difficultyStars: Record<DifficultyLevel, string> = {
  beginner: '⭐⭐○',
  intermediate: '⭐⭐⭐',
  advanced: '⭐⭐⭐⭐',
};

// AI/Tech 스킬
export const skillNames: Record<Skill, string> = {
  'python': 'Python',
  'rag': 'RAG',
  'prompt-engineering': '프롬프트 엔지니어링',
  'fine-tuning': 'Fine-tuning',
  'data-analysis': '데이터 분석',
  'machine-learning': '머신러닝',
  'nlp': '자연어처리',
  'computer-vision': '컴퓨터 비전',
  'api-development': 'API 개발',
  'frontend': '프론트엔드',
  'backend': '백엔드',
  'devops': 'DevOps',
};

export const skillIcons: Record<Skill, string> = {
  'python': '🐍',
  'rag': '📚',
  'prompt-engineering': '✍️',
  'fine-tuning': '⚙️',
  'data-analysis': '📊',
  'machine-learning': '🤖',
  'nlp': '💬',
  'computer-vision': '👁️',
  'api-development': '🔌',
  'frontend': '💻',
  'backend': '🖥️',
  'devops': '🚀',
};
