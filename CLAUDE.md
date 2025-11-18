# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Quest for Community is a web platform connecting university student teams with regional community problems for project-based learning (living labs, capstone projects, pre-startup programs). The MVP focuses on topic discovery with filtering and search capabilities.

## Development Commands

```bash
# Development server (uses Turbopack)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting (if configured)
npm run lint
```

Dev server runs on http://localhost:3000 (or next available port like 3001).

## Architecture

### Data Flow
- **Static JSON Data**: Sample topics stored in `data/topics.json`
- **No Backend Yet**: This is a frontend-only MVP using local JSON data
- **Client-Side Filtering**: All search/filter logic happens in React state on the main page

### Key Type System (`lib/types.ts`)

The platform is built around the `Topic` type which represents regional problems:

```typescript
Topic {
  id, region, category, difficulty
  title, tagline (for quick scanning)
  background, currentStatus, expectedOutcome (detailed info)
  teamSize, requiredSkills, duration
  supportItems[] (what's provided to students)
  provider (organization info)
  interestedCount, isVerified, deadline
}
```

Supporting types:
- `Region`: 'cheongdo' | 'mungyeong' | 'boeun' | 'taebaek'
- `Category`: 'idle-space' | 'heritage' | 'commerce' | 'product' | 'tourism' | 'environment'
- `DifficultyLevel`: 'beginner' | 'intermediate' | 'advanced'

### Utility System (`lib/utils.ts`)

Contains mapping dictionaries for display:
- `regionNames`: Korean display names
- `regionBgColors`: Tailwind background classes (e.g., 'bg-cheongdo-500')
- `categoryNames`, `categoryIcons`: Category display with emoji icons
- `difficultyNames`, `difficultyDots`, `difficultyColors`: Difficulty visualization (●●○ format)

**Important**: Use `regionBgColors` for dynamic Tailwind classes, not string interpolation. Tailwind's JIT compiler needs complete class names.

### Page Structure (Next.js 15 App Router)

```
app/
├── layout.tsx          # Root layout with metadata
├── page.tsx            # Homepage with grid + filters (CLIENT component)
└── topics/[id]/
    └── page.tsx        # Detail page (SERVER component)
```

### Component Architecture

**TopicCard** (`components/TopicCard.tsx`)
- Displays topic summary in grid
- Shows: region tag, category, title, tagline, core info (difficulty/team/skills/duration), support items preview
- Hover effects: lift + shadow
- Links to detail page

**FilterBar** (`components/FilterBar.tsx`)
- Multi-select filters for regions, categories, difficulties
- Shows active filter count
- Clear all functionality
- CLIENT component (needs 'use client')

**SearchBar** (`components/SearchBar.tsx`)
- Real-time search across title, tagline, background, region, category
- Displays result count

### Styling System

**Tailwind Configuration** (`tailwind.config.ts`)
- Custom region colors defined: cheongdo (blue), mungyeong (green), boeun (red), taebaek (purple)
- Safelist includes all `bg-{region}-500` classes for dynamic usage
- Only use Tailwind utility classes (per global instructions)

**Design Patterns**:
- Cards: rounded-xl, border, shadow-sm, hover:shadow-xl + translate
- Grid: `grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6`
- Spacing: p-5 for cards, p-8 for sections
- Typography: text-lg/xl for titles, text-sm for metadata

### State Management

Main page (`app/page.tsx`) manages all filter state:
```typescript
const [selectedRegions, setSelectedRegions] = useState<Region[]>([]);
const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
const [selectedDifficulties, setSelectedDifficulties] = useState<DifficultyLevel[]>([]);
const [searchQuery, setSearchQuery] = useState('');
```

Filtering uses `useMemo` to derive filtered topics from all state.

## Future Development Notes

### Next Steps (Not Yet Implemented)
- Image uploads/integration (currently placeholder "이미지 영역")
- Database integration (replace `data/topics.json`)
- User authentication (student/professor/stakeholder roles)
- "관심 표시" (interest) button functionality
- Team formation features
- Project progress tracking

### Adding New Topics
Edit `data/topics.json` following the Topic type structure. Ensure all required fields are present.

### Adding New Regions
1. Add to Region type in `lib/types.ts`
2. Add to `regionNames` and `regionBgColors` in `lib/utils.ts`
3. Add color definition in `tailwind.config.ts` (both theme.extend.colors and safelist)

### Adding New Categories
1. Add to Category type in `lib/types.ts`
2. Add to `categoryNames` and `categoryIcons` in `lib/utils.ts`
3. Update FilterBar if needed for ordering
