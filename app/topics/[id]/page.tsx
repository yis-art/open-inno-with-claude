import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Building2,
  User,
  CheckCircle,
  Heart,
  Target,
  Users,
  Clock,
  AlertCircle,
} from 'lucide-react';
import topicsData from '@/data/topics.json';
import { Topic } from '@/lib/types';
import {
  sdgNames,
  sdgColors,
  aiCategoryNames,
  aiCategoryIcons,
  difficultyNames,
  difficultyDots,
  difficultyColors,
  skillNames,
} from '@/lib/utils';

export default async function TopicDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const topics = topicsData as Topic[];
  const topic = topics.find((t) => t.id === id);

  if (!topic) {
    notFound();
  }

  const primarySDG = topic.sdgs[0];
  const primarySDGColor = primarySDG ? sdgColors[primarySDG] : 'bg-gray-500';
  const difficultyColor = difficultyColors[topic.difficulty];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">주제 목록으로</span>
          </Link>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 대표 이미지 */}
        <div className="relative w-full h-80 bg-gray-200 rounded-2xl overflow-hidden mb-8 shadow-lg">
          <img
            src={topic.imageUrl}
            alt={topic.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40"></div>

          {/* 기업명 태그 */}
          <div className={`absolute top-6 left-6 px-4 py-2 rounded-full ${primarySDGColor} text-white font-medium shadow-lg`}>
            {topic.companyName}
          </div>

          {/* 마감 임박 */}
          {topic.deadline && (
            <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-red-500 text-white text-sm font-medium shadow-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              마감 임박
            </div>
          )}
        </div>

        {/* 제목 & 기본 정보 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-6">
          {/* AI 카테고리 */}
          <div className="flex items-center gap-2 text-gray-600 mb-4">
            <span className="text-2xl">{aiCategoryIcons[topic.aiCategory]}</span>
            <span className="text-lg font-medium">{aiCategoryNames[topic.aiCategory]}</span>
          </div>

          {/* SDGs 배지 */}
          <div className="mb-4">
            <div className="text-sm font-semibold text-gray-700 mb-2">기여하는 SDGs</div>
            <div className="flex flex-wrap gap-2">
              {topic.sdgs.map((sdg) => {
                const sdgNumber = sdg.split('-')[1];
                return (
                  <span
                    key={sdg}
                    className={`px-3 py-1.5 rounded-lg text-white text-sm font-semibold ${sdgColors[sdg]}`}
                    title={sdgNames[sdg]}
                  >
                    SDG {sdgNumber}: {sdgNames[sdg]}
                  </span>
                );
              })}
            </div>
          </div>

          {/* 제목 */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{topic.title}</h1>

          {/* 한 줄 스토리 */}
          <p className="text-xl text-gray-700 mb-6">{topic.tagline}</p>

          {/* 메타 정보 */}
          <div className="flex flex-wrap gap-6 text-sm text-gray-600 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              <span>{topic.companyName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>등록일: {topic.registeredAt}</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              <span>{topic.interestedCount}명 관심</span>
            </div>
            {topic.isVerified && (
              <div className="flex items-center gap-2 text-blue-600">
                <CheckCircle className="w-4 h-4" />
                <span>검증완료</span>
              </div>
            )}
          </div>

          {/* 핵심 정보 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              <Target className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm text-gray-600 mb-1">난이도</div>
                <div className={`font-semibold ${difficultyColor}`}>
                  {difficultyDots[topic.difficulty]} {difficultyNames[topic.difficulty]}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              <Users className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm text-gray-600 mb-1">필요 인원</div>
                <div className="font-semibold text-gray-900">{topic.teamSize}</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              <Clock className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm text-gray-600 mb-1">예상 기간</div>
                <div className="font-semibold text-gray-900">{topic.duration}</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              <Target className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm text-gray-600 mb-1">필요 스킬</div>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {topic.requiredSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium"
                    >
                      {skillNames[skill]}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CTA 버튼 */}
          <div className="mt-8 flex gap-4">
            <button className="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md flex items-center justify-center gap-2">
              <Heart className="w-5 h-5" />
              관심 표시
            </button>
            <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-colors">
              공유하기
            </button>
          </div>
        </div>

        {/* 상세 설명 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">프로젝트 상세</h2>

          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">📋</span>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">배경</h3>
                <p className="text-gray-700 leading-relaxed">{topic.background}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">📊</span>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">현황</h3>
                <p className="text-gray-700 leading-relaxed">{topic.currentStatus}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">🎯</span>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">목표</h3>
                <p className="text-gray-700 leading-relaxed">{topic.expectedOutcome}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 지원 항목 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl">💡</span>
            <h2 className="text-2xl font-bold text-gray-900">제공 지원</h2>
          </div>

          <ul className="space-y-3">
            {topic.supportItems.map((item) => (
              <li key={item.id} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{item.description}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 제안자 정보 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">제안자 정보</h2>

          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
              <Building2 className="w-8 h-8 text-gray-400" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  {topic.provider.organization}
                </h3>
                {topic.isVerified && (
                  <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    검증완료
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-gray-600">
                <User className="w-4 h-4" />
                <span>{topic.provider.contact}</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 푸터 */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600 text-sm">
            © 2024 Quest for Community. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
