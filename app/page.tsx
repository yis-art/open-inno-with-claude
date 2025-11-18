'use client';

import { useState, useMemo } from 'react';
import TopicCard from '@/components/TopicCard';
import FilterBar from '@/components/FilterBar';
import SearchBar from '@/components/SearchBar';
import { Topic, SDGGoal, AICategory, DifficultyLevel, Skill } from '@/lib/types';
import topicsData from '@/data/topics.json';

export default function HomePage() {
  const topics = topicsData as Topic[];

  // 필터 상태
  const [selectedSDGs, setSelectedSDGs] = useState<SDGGoal[]>([]);
  const [selectedAICategories, setSelectedAICategories] = useState<AICategory[]>([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState<DifficultyLevel[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<Skill[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // 필터 토글 함수
  const handleSDGToggle = (sdg: SDGGoal) => {
    setSelectedSDGs((prev) =>
      prev.includes(sdg) ? prev.filter((s) => s !== sdg) : [...prev, sdg]
    );
  };

  const handleAICategoryToggle = (category: AICategory) => {
    setSelectedAICategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const handleDifficultyToggle = (difficulty: DifficultyLevel) => {
    setSelectedDifficulties((prev) =>
      prev.includes(difficulty) ? prev.filter((d) => d !== difficulty) : [...prev, difficulty]
    );
  };

  const handleSkillToggle = (skill: Skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleClearAll = () => {
    setSelectedSDGs([]);
    setSelectedAICategories([]);
    setSelectedDifficulties([]);
    setSelectedSkills([]);
  };

  // 필터링 로직
  const filteredTopics = useMemo(() => {
    return topics.filter((topic) => {
      // SDGs 필터 (선택된 SDG 중 하나라도 토픽의 SDGs에 포함되어야 함)
      if (selectedSDGs.length > 0) {
        const hasMatchingSDG = selectedSDGs.some((sdg) =>
          topic.sdgs.includes(sdg)
        );
        if (!hasMatchingSDG) {
          return false;
        }
      }

      // AI 카테고리 필터
      if (selectedAICategories.length > 0 && !selectedAICategories.includes(topic.aiCategory)) {
        return false;
      }

      // 난이도 필터
      if (selectedDifficulties.length > 0 && !selectedDifficulties.includes(topic.difficulty)) {
        return false;
      }

      // 스킬 필터 (선택된 스킬 중 하나라도 주제의 스킬에 포함되어야 함)
      if (selectedSkills.length > 0) {
        const hasMatchingSkill = selectedSkills.some((skill) =>
          topic.requiredSkills.includes(skill)
        );
        if (!hasMatchingSkill) {
          return false;
        }
      }

      // 검색 쿼리
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          topic.title.toLowerCase().includes(query) ||
          topic.tagline.toLowerCase().includes(query) ||
          topic.companyName.toLowerCase().includes(query) ||
          topic.aiCategoryName.toLowerCase().includes(query) ||
          topic.background.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [topics, selectedSDGs, selectedAICategories, selectedDifficulties, selectedSkills, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Open Innovation with Claude Code</h1>
          <p className="text-gray-600">AI를 통해 사회적 가치를 창출하는 기업들의 협업 아젠다</p>
          <p className="text-sm text-gray-500 mt-1">
            MYSC Impact Family 기업들이 공유하는 AI 연구·개발 아젠다를 탐색하고, 함께 문제를 해결하세요
          </p>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 검색바 */}
        <div className="mb-8">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            resultCount={filteredTopics.length}
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* 필터 사이드바 */}
          <aside className="lg:w-80 flex-shrink-0">
            <div className="lg:sticky lg:top-32">
              <FilterBar
                selectedSDGs={selectedSDGs}
                selectedAICategories={selectedAICategories}
                selectedDifficulties={selectedDifficulties}
                selectedSkills={selectedSkills}
                onSDGToggle={handleSDGToggle}
                onAICategoryToggle={handleAICategoryToggle}
                onDifficultyToggle={handleDifficultyToggle}
                onSkillToggle={handleSkillToggle}
                onClearAll={handleClearAll}
              />
            </div>
          </aside>

          {/* 주제 그리드 */}
          <div className="flex-1">
            {filteredTopics.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredTopics.map((topic) => (
                  <TopicCard key={topic.id} topic={topic} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  검색 결과가 없습니다
                </h3>
                <p className="text-gray-600 mb-6">
                  다른 필터나 검색어를 시도해보세요
                </p>
                <button
                  onClick={() => {
                    handleClearAll();
                    setSearchQuery('');
                  }}
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  필터 초기화
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* 푸터 */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600 text-sm">
            © 2025 Quests for Impact Family. Powered by MYSC x Anthropic.
          </p>
        </div>
      </footer>
    </div>
  );
}
