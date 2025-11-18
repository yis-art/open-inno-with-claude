'use client';

import { X } from 'lucide-react';
import { SDGGoal, AICategory, DifficultyLevel, Skill } from '@/lib/types';
import {
  sdgNames,
  aiCategoryNames,
  aiCategoryIcons,
  difficultyNames,
  skillNames,
} from '@/lib/utils';

interface FilterBarProps {
  selectedSDGs: SDGGoal[];
  selectedAICategories: AICategory[];
  selectedDifficulties: DifficultyLevel[];
  selectedSkills: Skill[];
  onSDGToggle: (sdg: SDGGoal) => void;
  onAICategoryToggle: (category: AICategory) => void;
  onDifficultyToggle: (difficulty: DifficultyLevel) => void;
  onSkillToggle: (skill: Skill) => void;
  onClearAll: () => void;
}

export default function FilterBar({
  selectedSDGs,
  selectedAICategories,
  selectedDifficulties,
  selectedSkills,
  onSDGToggle,
  onAICategoryToggle,
  onDifficultyToggle,
  onSkillToggle,
  onClearAll,
}: FilterBarProps) {
  const hasActiveFilters =
    selectedSDGs.length > 0 ||
    selectedAICategories.length > 0 ||
    selectedDifficulties.length > 0 ||
    selectedSkills.length > 0;

  // 실제 데이터에 존재하는 SDG만 표시
  const sdgs: SDGGoal[] = [
    'sdg-2', 'sdg-3', 'sdg-4', 'sdg-7', 'sdg-8', 'sdg-9',
    'sdg-10', 'sdg-11', 'sdg-12', 'sdg-13', 'sdg-14', 'sdg-16', 'sdg-17',
  ];

  const aiCategories: AICategory[] = [
    'rag-search',
    'agent-automation',
    'data-analysis',
    'matching-algorithm',
    'document-processing',
    'research-development',
    'customer-experience',
    'education-training',
  ];

  const difficulties: DifficultyLevel[] = ['beginner', 'intermediate', 'advanced'];

  const skills: Skill[] = [
    'python',
    'rag',
    'prompt-engineering',
    'fine-tuning',
    'data-analysis',
    'machine-learning',
    'nlp',
    'computer-vision',
    'api-development',
    'frontend',
    'backend',
    'devops',
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-5">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900">필터</h3>
        {hasActiveFilters && (
          <button
            onClick={onClearAll}
            className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            <X className="w-4 h-4" />
            초기화
          </button>
        )}
      </div>

      {/* SDGs 필터 */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-3">SDGs (지속가능발전목표)</h4>
        <div className="flex flex-wrap gap-2">
          {sdgs.map((sdg) => {
            const isSelected = selectedSDGs.includes(sdg);
            const sdgNumber = sdg.split('-')[1];
            return (
              <button
                key={sdg}
                onClick={() => onSDGToggle(sdg)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all border ${
                  isSelected
                    ? 'bg-blue-500 text-white border-blue-600 shadow-md'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
                title={sdgNames[sdg]}
              >
                SDG {sdgNumber}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-gray-500 mt-2">
          번호 위에 마우스를 올려 목표명을 확인하세요
        </p>
      </div>

      {/* AI 아젠다 카테고리 필터 */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-3">AI 아젠다 유형</h4>
        <div className="flex flex-wrap gap-2">
          {aiCategories.map((category) => {
            const isSelected = selectedAICategories.includes(category);
            return (
              <button
                key={category}
                onClick={() => onAICategoryToggle(category)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{aiCategoryIcons[category]}</span>
                <span>{aiCategoryNames[category]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 난이도 필터 */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-3">기술 복잡도</h4>
        <div className="flex flex-wrap gap-2">
          {difficulties.map((difficulty) => {
            const isSelected = selectedDifficulties.includes(difficulty);
            return (
              <button
                key={difficulty}
                onClick={() => onDifficultyToggle(difficulty)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {difficultyNames[difficulty]}
              </button>
            );
          })}
        </div>
      </div>

      {/* 스킬 필터 */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-3">필요 기술</h4>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => {
            const isSelected = selectedSkills.includes(skill);
            return (
              <button
                key={skill}
                onClick={() => onSkillToggle(skill)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {skillNames[skill]}
              </button>
            );
          })}
        </div>
      </div>

      {/* 활성 필터 표시 */}
      {hasActiveFilters && (
        <div className="pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">
              {selectedSDGs.length + selectedAICategories.length + selectedDifficulties.length + selectedSkills.length}
            </span>
            개 필터 활성화
          </p>
        </div>
      )}
    </div>
  );
}
