import Link from 'next/link';
import { Users } from 'lucide-react';
import { Topic } from '@/lib/types';
import {
  sdgColors,
  sdgNames,
  sdgIcons,
  circledNumbers,
  aiCategoryNames,
  aiCategoryIcons,
  difficultyStars,
  difficultyLabels,
  skillNames,
} from '@/lib/utils';

interface TopicCardProps {
  topic: Topic;
}

export default function TopicCard({ topic }: TopicCardProps) {
  const primarySDG = topic.sdgs[0]; // 대표 SDG 1개만

  return (
    <Link href={`/topics/${topic.id}`}>
      <div className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer h-[680px]">

        {/* ===== 상단 영역: 이미지 썸네일 ===== */}
        {topic.companyImageUrl && (
          <div className="relative h-48 overflow-hidden flex-shrink-0">
            <img
              src={topic.companyImageUrl}
              alt={topic.companyName}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* ===== 중간 영역: 프로젝트 요청사항 ===== */}
        <div className="flex flex-col flex-1 p-5">
          {/* AI 카테고리 배지 */}
          <div className="inline-flex items-center gap-1.5 text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full w-fit mb-3">
            <span>{aiCategoryIcons[topic.aiCategory]}</span>
            <span className="font-medium">{aiCategoryNames[topic.aiCategory]}</span>
          </div>

          {/* 제목 */}
          <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors leading-tight">
            {topic.title}
          </h3>

          {/* 상세 설명 (새로운 형식) */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4 space-y-2">
            <p className="text-sm text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="flex-shrink-0">📋</span>
              <span><span className="font-semibold">배경:</span> {topic.background.length > 40 ? topic.background.substring(0, 40) + '...' : topic.background}</span>
            </p>
            <p className="text-sm text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="flex-shrink-0">📊</span>
              <span><span className="font-semibold">현황:</span> {topic.currentStatus.length > 40 ? topic.currentStatus.substring(0, 40) + '...' : topic.currentStatus}</span>
            </p>
            <p className="text-sm text-gray-700 leading-relaxed flex items-start gap-2">
              <span className="flex-shrink-0">🎯</span>
              <span><span className="font-semibold">목표:</span> {topic.expectedOutcome.length > 40 ? topic.expectedOutcome.substring(0, 40) + '...' : topic.expectedOutcome}</span>
            </p>
          </div>

          {/* 난이도 + 필요 기술 */}
          <div className="space-y-3 mb-4">
            {/* 난이도 */}
            <div className="flex items-center gap-2">
              <span className="text-base">{difficultyStars[topic.difficulty]}</span>
              <span className="text-xs text-gray-500">{difficultyLabels[topic.difficulty]}</span>
            </div>

            {/* 필요 기술 */}
            <div className="flex flex-wrap gap-1.5">
              {topic.requiredSkills.slice(0, 2).map((skill, index) => (
                <span
                  key={index}
                  className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium"
                >
                  {skillNames[skill]}
                </span>
              ))}
              {topic.requiredSkills.length > 2 && (
                <span className="px-2.5 py-1 text-xs text-gray-400">
                  +{topic.requiredSkills.length - 2}
                </span>
              )}
            </div>
          </div>

          {/* 관심 수 */}
          <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-auto">
            <Users className="w-4 h-4" />
            <span>{topic.interestedCount}명 관심 표시</span>
          </div>
        </div>

        {/* ===== 천공 구분선 ===== */}
        <div className="relative h-0">
          <div className="absolute inset-0 border-t-2 border-dashed border-gray-300"></div>
        </div>

        {/* ===== 하단 영역: 기업 정보 (어두운 배경) ===== */}
        <div className="bg-gray-800 p-4 flex flex-col gap-2">
          {/* 기업 아이콘 + 로고 + 이름 + 검증완료 */}
          <div className="flex items-center gap-2">
            <span className="text-lg">🏢</span>
            {topic.companyLogoUrl && (
              <img
                src={topic.companyLogoUrl}
                alt={`${topic.companyName} 로고`}
                className="w-6 h-6 rounded object-contain bg-white p-0.5"
              />
            )}
            <h4 className="text-base font-bold text-white">{topic.companyName}</h4>
            {topic.isVerified && (
              <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded">검증완료</span>
            )}
          </div>

          {/* 제안자 이름 */}
          {topic.provider?.contactPerson && (
            <p className="text-xs text-gray-400 ml-9">
              제안자: {topic.provider.contactPerson}
            </p>
          )}

          {/* 기업 미션 */}
          {topic.companyMission && (
            <p className="text-sm text-gray-300 line-clamp-2 flex items-start gap-1.5">
              <span className="flex-shrink-0">💡</span>
              <span>{topic.companyMission}</span>
            </p>
          )}

          {/* SDG 배지: 대표 1개만 전체 표시 */}
          {primarySDG && (
            <div className="flex gap-2">
              <span
                className={`px-2.5 py-1 rounded-md text-white text-xs font-semibold ${sdgColors[primarySDG]}`}
              >
                SDG-{primarySDG.split('-')[1]}: {sdgIcons[primarySDG]} {sdgNames[primarySDG]}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
