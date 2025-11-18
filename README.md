# Quest for Community

대학생 팀과 지역 사회 문제를 연결하는 프로젝트 기반 학습 플랫폼입니다. (리빙랩, 캡스톤 프로젝트, 예비창업 프로그램 등)

## 🚀 주요 기능

- **토픽 탐색**: 지역별, 카테고리별, 난이도별 필터링
- **실시간 검색**: 제목, 설명, 지역 등 전체 검색
- **상세 정보**: 배경, 현황, 기대효과, 지원사항 등
- **Supabase 연동**: 데이터베이스 및 인증 준비 완료

## 📋 기술 스택

- **Frontend**: Next.js 15 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Development**: Turbopack

## 🛠️ 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example`을 복사해서 `.env.local` 파일을 생성하고 Supabase 정보를 입력하세요:

```bash
cp .env.example .env.local
```

`.env.local` 파일을 열어 실제 값을 입력:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Supabase 설정

#### 3.1 테이블 생성

Supabase 대시보드 → SQL Editor에서 `supabase/schema.sql` 파일의 내용을 실행하세요.

#### 3.2 데이터 마이그레이션

```bash
npx tsx scripts/migrate-to-supabase.ts
```

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 을 열어주세요.

## 📁 프로젝트 구조

```
.
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 메인 페이지 (필터링 + 검색)
│   └── topics/[id]/       # 토픽 상세 페이지
│       └── page.tsx
├── components/            # React 컴포넌트
│   ├── FilterBar.tsx     # 필터 바
│   ├── SearchBar.tsx     # 검색 바
│   └── TopicCard.tsx     # 토픽 카드
├── lib/                   # 유틸리티 및 타입
│   ├── types.ts          # TypeScript 타입 정의
│   ├── utils.ts          # 유틸리티 함수
│   └── supabase.ts       # Supabase 클라이언트
├── data/                  # 샘플 데이터
│   └── topics.json       # 토픽 JSON 데이터
├── supabase/             # Supabase 설정
│   └── schema.sql        # 데이터베이스 스키마
├── scripts/              # 유틸리티 스크립트
│   └── migrate-to-supabase.ts  # 데이터 마이그레이션
└── CLAUDE.md             # Claude Code 가이드
```

## 🎨 주요 컴포넌트

### TopicCard
토픽 요약 정보를 그리드로 표시합니다.
- 지역 태그, 카테고리, 제목
- 난이도, 팀 규모, 필요 스킬, 기간
- 지원 항목 미리보기

### FilterBar
다중 선택 필터를 제공합니다.
- 지역, 카테고리, 난이도별 필터링
- 활성 필터 개수 표시
- 전체 초기화 기능

### SearchBar
실시간 검색 기능을 제공합니다.
- 제목, 설명, 배경, 지역, 카테고리 전체 검색
- 검색 결과 개수 표시

## 🗂️ 데이터 타입

### Topic
```typescript
{
  id: string;
  region: 'cheongdo' | 'mungyeong' | 'boeun' | 'taebaek';
  category: 'idle-space' | 'heritage' | 'commerce' | 'product' | 'tourism' | 'environment';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  title: string;
  tagline: string;
  background: string;
  currentStatus: string;
  expectedOutcome: string;
  teamSize: string;
  requiredSkills: Skill[];
  duration: string;
  supportItems: SupportItem[];
  provider: { organization: string; contact: string; };
  // ... 기타 필드
}
```

## 🔧 커스터마이징

### 새 지역 추가
1. `lib/types.ts`의 `Region` 타입에 추가
2. `lib/utils.ts`의 `regionNames`, `regionBgColors`에 추가
3. `tailwind.config.ts`의 색상 및 safelist에 추가

### 새 카테고리 추가
1. `lib/types.ts`의 `Category` 타입에 추가
2. `lib/utils.ts`의 `categoryNames`, `categoryIcons`에 추가

### 새 토픽 추가
- 개발 중: `data/topics.json` 편집
- 프로덕션: Supabase 대시보드에서 직접 추가

## 📝 빌드 및 배포

### 프로덕션 빌드
```bash
npm run build
```

### 프로덕션 서버 실행
```bash
npm start
```

### Vercel 배포
1. GitHub 저장소에 푸시
2. Vercel에서 프로젝트 임포트
3. 환경 변수 설정 (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY)
4. 자동 배포 완료

## 🔮 향후 개발 계획

- [ ] 사용자 인증 (학생/교수/이해관계자 역할)
- [ ] 구글 로그인
- [ ] 이미지 업로드
- [ ] "관심 표시" 기능
- [ ] 팀 구성 기능
- [ ] 프로젝트 진행 상황 추적

## 📄 라이선스

이 프로젝트는 템플릿으로 자유롭게 사용 가능합니다.

## 🤝 기여

이슈 및 PR은 언제든지 환영합니다!
