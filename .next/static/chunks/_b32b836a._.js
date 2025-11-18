(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "aiCategoryIcons",
    ()=>aiCategoryIcons,
    "aiCategoryNames",
    ()=>aiCategoryNames,
    "circledNumbers",
    ()=>circledNumbers,
    "difficultyColors",
    ()=>difficultyColors,
    "difficultyDots",
    ()=>difficultyDots,
    "difficultyLabels",
    ()=>difficultyLabels,
    "difficultyNames",
    ()=>difficultyNames,
    "difficultyStars",
    ()=>difficultyStars,
    "sdgColors",
    ()=>sdgColors,
    "sdgIcons",
    ()=>sdgIcons,
    "sdgNames",
    ()=>sdgNames,
    "sdgShortNames",
    ()=>sdgShortNames,
    "skillIcons",
    ()=>skillIcons,
    "skillNames",
    ()=>skillNames
]);
const sdgNames = {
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
    'sdg-17': 'SDGs를 위한 파트너십'
};
const sdgShortNames = {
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
    'sdg-17': '파트너십'
};
const sdgIcons = {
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
    'sdg-17': '🤝'
};
const circledNumbers = {
    '1': '①',
    '2': '②',
    '3': '③',
    '4': '④',
    '5': '⑤',
    '6': '⑥',
    '7': '⑦',
    '8': '⑧',
    '9': '⑨',
    '10': '⑩',
    '11': '⑪',
    '12': '⑫',
    '13': '⑬',
    '14': '⑭',
    '15': '⑮',
    '16': '⑯',
    '17': '⑰'
};
const sdgColors = {
    'sdg-1': 'bg-[#E5243B]',
    'sdg-2': 'bg-[#DDA63A]',
    'sdg-3': 'bg-[#4C9F38]',
    'sdg-4': 'bg-[#C5192D]',
    'sdg-5': 'bg-[#FF3A21]',
    'sdg-6': 'bg-[#26BDE2]',
    'sdg-7': 'bg-[#FCC30B]',
    'sdg-8': 'bg-[#A21942]',
    'sdg-9': 'bg-[#FD6925]',
    'sdg-10': 'bg-[#DD1367]',
    'sdg-11': 'bg-[#FD9D24]',
    'sdg-12': 'bg-[#BF8B2E]',
    'sdg-13': 'bg-[#3F7E44]',
    'sdg-14': 'bg-[#0A97D9]',
    'sdg-15': 'bg-[#56C02B]',
    'sdg-16': 'bg-[#00689D]',
    'sdg-17': 'bg-[#19486A]'
};
const aiCategoryNames = {
    'rag-search': 'RAG/검색',
    'agent-automation': '에이전트',
    'data-analysis': '데이터분석',
    'matching-algorithm': '매칭/추천',
    'document-processing': '문서처리',
    'research-development': 'R&D연구',
    'customer-experience': '고객경험',
    'education-training': 'AI교육'
};
const aiCategoryIcons = {
    'rag-search': '🔍',
    'agent-automation': '🤖',
    'data-analysis': '📊',
    'matching-algorithm': '🎯',
    'document-processing': '📄',
    'research-development': '🔬',
    'customer-experience': '💡',
    'education-training': '📚'
};
const difficultyNames = {
    beginner: '초급',
    intermediate: '중급',
    advanced: '고급'
};
const difficultyDots = {
    beginner: '●○○',
    intermediate: '●●○',
    advanced: '●●●'
};
const difficultyColors = {
    beginner: 'text-green-600',
    intermediate: 'text-yellow-600',
    advanced: 'text-red-600'
};
const difficultyLabels = {
    beginner: '입문자 환영',
    intermediate: '중급자 추천',
    advanced: '전문가 레벨'
};
const difficultyStars = {
    beginner: '⭐⭐○',
    intermediate: '⭐⭐⭐',
    advanced: '⭐⭐⭐⭐'
};
const skillNames = {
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
    'devops': 'DevOps'
};
const skillIcons = {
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
    'devops': '🚀'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/TopicCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TopicCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
function TopicCard(param) {
    let { topic } = param;
    var _topic_provider;
    const primarySDG = topic.sdgs[0]; // 대표 SDG 1개만
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: "/topics/".concat(topic.id),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer h-[680px]",
            children: [
                topic.companyImageUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative h-32 overflow-hidden flex-shrink-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: topic.companyImageUrl,
                        alt: topic.companyName,
                        className: "w-full h-full object-cover"
                    }, void 0, false, {
                        fileName: "[project]/components/TopicCard.tsx",
                        lineNumber: 30,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/TopicCard.tsx",
                    lineNumber: 29,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col flex-1 p-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "inline-flex items-center gap-1.5 text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full w-fit mb-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aiCategoryIcons"][topic.aiCategory]
                                }, void 0, false, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-medium",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aiCategoryNames"][topic.aiCategory]
                                }, void 0, false, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 43,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors leading-tight",
                            children: topic.title
                        }, void 0, false, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 47,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4 space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-gray-700 leading-relaxed flex items-start gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "flex-shrink-0",
                                            children: "📋"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 54,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold",
                                                    children: "배경:"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/TopicCard.tsx",
                                                    lineNumber: 55,
                                                    columnNumber: 21
                                                }, this),
                                                " ",
                                                topic.background.length > 40 ? topic.background.substring(0, 40) + '...' : topic.background
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 55,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 53,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-gray-700 leading-relaxed flex items-start gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "flex-shrink-0",
                                            children: "🎯"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 58,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold",
                                                    children: "목표:"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/TopicCard.tsx",
                                                    lineNumber: 59,
                                                    columnNumber: 21
                                                }, this),
                                                " ",
                                                topic.expectedOutcome.length > 40 ? topic.expectedOutcome.substring(0, 40) + '...' : topic.expectedOutcome
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 59,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 57,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3 mb-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-base",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["difficultyStars"][topic.difficulty]
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 67,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs text-gray-500",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["difficultyLabels"][topic.difficulty]
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 68,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 66,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-1.5",
                                    children: [
                                        topic.requiredSkills.slice(0, 2).map((skill, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium",
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["skillNames"][skill]
                                            }, index, false, {
                                                fileName: "[project]/components/TopicCard.tsx",
                                                lineNumber: 74,
                                                columnNumber: 17
                                            }, this)),
                                        topic.requiredSkills.length > 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "px-2.5 py-1 text-xs text-gray-400",
                                            children: [
                                                "+",
                                                topic.requiredSkills.length - 2
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 82,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 72,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 64,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-1.5 text-sm text-gray-500 mt-auto",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                    className: "w-4 h-4"
                                }, void 0, false, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 91,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        topic.interestedCount,
                                        "명 관심 표시"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 92,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 90,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/TopicCard.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative h-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 border-t-2 border-dashed border-gray-300"
                    }, void 0, false, {
                        fileName: "[project]/components/TopicCard.tsx",
                        lineNumber: 98,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/TopicCard.tsx",
                    lineNumber: 97,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-gray-800 p-4 flex flex-col gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-lg",
                                    children: "🏢"
                                }, void 0, false, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 105,
                                    columnNumber: 13
                                }, this),
                                topic.companyLogoUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: topic.companyLogoUrl,
                                    alt: "".concat(topic.companyName, " 로고"),
                                    className: "w-6 h-6 rounded object-contain bg-white p-0.5"
                                }, void 0, false, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 107,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                    className: "text-base font-bold text-white",
                                    children: topic.companyName
                                }, void 0, false, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 113,
                                    columnNumber: 13
                                }, this),
                                topic.isVerified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-xs bg-green-600 text-white px-2 py-0.5 rounded",
                                    children: "검증완료"
                                }, void 0, false, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 115,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 104,
                            columnNumber: 11
                        }, this),
                        ((_topic_provider = topic.provider) === null || _topic_provider === void 0 ? void 0 : _topic_provider.contactPerson) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-gray-400 ml-9",
                            children: [
                                "제안자: ",
                                topic.provider.contactPerson
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 121,
                            columnNumber: 13
                        }, this),
                        topic.companyMission && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-gray-300 line-clamp-2 flex items-start gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex-shrink-0",
                                    children: "💡"
                                }, void 0, false, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 129,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: topic.companyMission
                                }, void 0, false, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 130,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 128,
                            columnNumber: 13
                        }, this),
                        primarySDG && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "px-2.5 py-1 rounded-md text-white text-xs font-semibold ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sdgColors"][primarySDG]),
                                children: [
                                    "SDG-",
                                    primarySDG.split('-')[1],
                                    ": ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sdgIcons"][primarySDG],
                                    " ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sdgShortNames"][primarySDG]
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/TopicCard.tsx",
                                lineNumber: 137,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 136,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/TopicCard.tsx",
                    lineNumber: 102,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/TopicCard.tsx",
            lineNumber: 25,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/TopicCard.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_c = TopicCard;
var _c;
__turbopack_context__.k.register(_c, "TopicCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/FilterBar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FilterBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
'use client';
;
;
;
function FilterBar(param) {
    let { selectedSDGs, selectedAICategories, selectedDifficulties, selectedSkills, onSDGToggle, onAICategoryToggle, onDifficultyToggle, onSkillToggle, onClearAll } = param;
    const hasActiveFilters = selectedSDGs.length > 0 || selectedAICategories.length > 0 || selectedDifficulties.length > 0 || selectedSkills.length > 0;
    // 실제 데이터에 존재하는 SDG만 표시
    const sdgs = [
        'sdg-2',
        'sdg-3',
        'sdg-4',
        'sdg-7',
        'sdg-8',
        'sdg-9',
        'sdg-10',
        'sdg-11',
        'sdg-12',
        'sdg-13',
        'sdg-14',
        'sdg-16',
        'sdg-17'
    ];
    const aiCategories = [
        'rag-search',
        'agent-automation',
        'data-analysis',
        'matching-algorithm',
        'document-processing',
        'research-development',
        'customer-experience',
        'education-training'
    ];
    const difficulties = [
        'beginner',
        'intermediate',
        'advanced'
    ];
    const skills = [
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
        'devops'
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white border border-gray-200 rounded-lg p-5 space-y-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-lg font-bold text-gray-900",
                        children: "필터"
                    }, void 0, false, {
                        fileName: "[project]/components/FilterBar.tsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this),
                    hasActiveFilters && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onClearAll,
                        className: "flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/components/FilterBar.tsx",
                                lineNumber: 86,
                                columnNumber: 13
                            }, this),
                            "초기화"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/FilterBar.tsx",
                        lineNumber: 82,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FilterBar.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "text-sm font-semibold text-gray-700 mb-3",
                        children: "SDGs (지속가능발전목표)"
                    }, void 0, false, {
                        fileName: "[project]/components/FilterBar.tsx",
                        lineNumber: 94,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: sdgs.map((sdg)=>{
                            const isSelected = selectedSDGs.includes(sdg);
                            const sdgNumber = sdg.split('-')[1];
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>onSDGToggle(sdg),
                                className: "px-3 py-2 rounded-lg text-xs font-semibold transition-all border ".concat(isSelected ? 'bg-blue-500 text-white border-blue-600 shadow-md' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'),
                                title: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sdgNames"][sdg],
                                children: [
                                    "SDG ",
                                    sdgNumber
                                ]
                            }, sdg, true, {
                                fileName: "[project]/components/FilterBar.tsx",
                                lineNumber: 100,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/FilterBar.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-gray-500 mt-2",
                        children: "번호 위에 마우스를 올려 목표명을 확인하세요"
                    }, void 0, false, {
                        fileName: "[project]/components/FilterBar.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FilterBar.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "text-sm font-semibold text-gray-700 mb-3",
                        children: "AI 아젠다 유형"
                    }, void 0, false, {
                        fileName: "[project]/components/FilterBar.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: aiCategories.map((category)=>{
                            const isSelected = selectedAICategories.includes(category);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>onAICategoryToggle(category),
                                className: "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ".concat(isSelected ? 'bg-blue-500 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aiCategoryIcons"][category]
                                    }, void 0, false, {
                                        fileName: "[project]/components/FilterBar.tsx",
                                        lineNumber: 136,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aiCategoryNames"][category]
                                    }, void 0, false, {
                                        fileName: "[project]/components/FilterBar.tsx",
                                        lineNumber: 137,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, category, true, {
                                fileName: "[project]/components/FilterBar.tsx",
                                lineNumber: 127,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/FilterBar.tsx",
                        lineNumber: 123,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FilterBar.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "text-sm font-semibold text-gray-700 mb-3",
                        children: "기술 복잡도"
                    }, void 0, false, {
                        fileName: "[project]/components/FilterBar.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: difficulties.map((difficulty)=>{
                            const isSelected = selectedDifficulties.includes(difficulty);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>onDifficultyToggle(difficulty),
                                className: "px-4 py-2 rounded-full text-sm font-medium transition-all ".concat(isSelected ? 'bg-blue-500 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'),
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["difficultyNames"][difficulty]
                            }, difficulty, false, {
                                fileName: "[project]/components/FilterBar.tsx",
                                lineNumber: 151,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/FilterBar.tsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FilterBar.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "text-sm font-semibold text-gray-700 mb-3",
                        children: "필요 기술"
                    }, void 0, false, {
                        fileName: "[project]/components/FilterBar.tsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-2",
                        children: skills.map((skill)=>{
                            const isSelected = selectedSkills.includes(skill);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>onSkillToggle(skill),
                                className: "px-3 py-1.5 rounded-full text-sm font-medium transition-all ".concat(isSelected ? 'bg-purple-500 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'),
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["skillNames"][skill]
                            }, skill, false, {
                                fileName: "[project]/components/FilterBar.tsx",
                                lineNumber: 174,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/components/FilterBar.tsx",
                        lineNumber: 170,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FilterBar.tsx",
                lineNumber: 168,
                columnNumber: 7
            }, this),
            hasActiveFilters && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-4 border-t border-gray-200",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm text-gray-600",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-semibold",
                            children: selectedSDGs.length + selectedAICategories.length + selectedDifficulties.length + selectedSkills.length
                        }, void 0, false, {
                            fileName: "[project]/components/FilterBar.tsx",
                            lineNumber: 194,
                            columnNumber: 13
                        }, this),
                        "개 필터 활성화"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/FilterBar.tsx",
                    lineNumber: 193,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/FilterBar.tsx",
                lineNumber: 192,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/FilterBar.tsx",
        lineNumber: 77,
        columnNumber: 5
    }, this);
}
_c = FilterBar;
var _c;
__turbopack_context__.k.register(_c, "FilterBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/SearchBar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SearchBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
;
;
function SearchBar(param) {
    let { value, onChange, resultCount } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                        className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                    }, void 0, false, {
                        fileName: "[project]/components/SearchBar.tsx",
                        lineNumber: 13,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "text",
                        placeholder: "주제, 지역, 키워드로 검색...",
                        value: value,
                        onChange: (e)=>onChange(e.target.value),
                        className: "w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    }, void 0, false, {
                        fileName: "[project]/components/SearchBar.tsx",
                        lineNumber: 14,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/SearchBar.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            value && resultCount !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-2 text-sm text-gray-600",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-semibold text-blue-600",
                        children: resultCount
                    }, void 0, false, {
                        fileName: "[project]/components/SearchBar.tsx",
                        lineNumber: 24,
                        columnNumber: 11
                    }, this),
                    "개의 주제를 찾았습니다"
                ]
            }, void 0, true, {
                fileName: "[project]/components/SearchBar.tsx",
                lineNumber: 23,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SearchBar.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = SearchBar;
var _c;
__turbopack_context__.k.register(_c, "SearchBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/data/topics.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("[{\"id\":\"workvisa-ai-matching\",\"companyName\":\"워크비자\",\"companyId\":\"workvisa\",\"companyMission\":\"외국인 근로자의 구직 정보 불평등과 비자 복잡성을 AI로 해결합니다\",\"companyImageUrl\":\"https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop\",\"sdgs\":[\"sdg-8\",\"sdg-10\"],\"aiCategory\":\"matching-algorithm\",\"aiCategoryName\":\"매칭/추천 알고리즘\",\"title\":\"외국인 구인구직 AI 매칭 시스템 고도화\",\"tagline\":\"이력서-채용공고 데이터 기반 정교한 매칭 알고리즘 및 비자 상담 자동화\",\"background\":\"외국인의 구인구직을 위해 반드시 취업비자가 필요합니다. 현재 플랫폼 내에는 외국인 이력서 데이터와 기업 채용 데이터를 대규모로 보유하고 있으며, 이를 활용해 더욱 정교한 매칭 프로세스를 구축하고자 합니다.\",\"currentStatus\":\"기존 매칭 시스템이 있으나, AI 기반 고도화가 필요합니다. 특히 비자 유형, 기업 요건 등을 빠르게 분석하여 정확한 판단을 제공하는 시스템이 필요합니다.\",\"expectedOutcome\":\"외국인 고용 분야에서 취업매칭과 비자발급 부분에서 정확도 높은 AI 매칭 시스템 구축. 비자 상담(변호사·행정사) 분야를 AI 기반으로 자동화하여 전문가들의 업무 생산성 향상\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"data-analysis\",\"api-development\"],\"duration\":\"3-4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"이력서 및 채용 데이터 제공\"},{\"id\":\"2\",\"description\":\"API 접근 권한\"},{\"id\":\"3\",\"description\":\"비자 전문가 자문\"},{\"id\":\"4\",\"description\":\"Claude API 크레딧 지원\"}],\"provider\":{\"organization\":\"워크비자\",\"contact\":\"고경우 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":12,\"isVerified\":true,\"deadline\":\"2026-02-28\"},{\"id\":\"textway-rag-personalization\",\"companyName\":\"텍스트웨이\",\"companyId\":\"textway\",\"companyMission\":\"모든 사용자가 개인화된 정보 접근성을 가질 수 있도록 AI 기술을 발전시킵니다\",\"companyImageUrl\":\"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop\",\"sdgs\":[\"sdg-4\",\"sdg-9\"],\"aiCategory\":\"rag-search\",\"aiCategoryName\":\"RAG/검색 고도화\",\"title\":\"개인화된 RAG 기술 협업 프로젝트\",\"tagline\":\"텍스트웨이 개인화 태그 매칭 기법과 Anthropic RAG 기술 결합\",\"background\":\"Claude 역시 RAG를 사용하고 있고, 아주 우수한 품질임을 알고 있습니다. 개인화된 답변을 만들기 위해 텍스트웨이 만의 개인화된 태그 매칭 기법과 앤트로픽의 RAG 기술에 대해 협업하고 싶습니다.\",\"currentStatus\":\"자체 개인화 태그 시스템을 보유하고 있으나, RAG 성능 고도화가 필요합니다.\",\"expectedOutcome\":\"개인화 품질 향상, RAG 정확도 개선, 사용자 만족도 증가\",\"difficulty\":\"advanced\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"rag\",\"nlp\",\"prompt-engineering\"],\"duration\":\"2-3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"개인화 태그 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"기술 멘토링\"}],\"provider\":{\"organization\":\"텍스트웨이\",\"contact\":\"유승민 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":18,\"isVerified\":true,\"deadline\":\"2026-02-15\"},{\"id\":\"zikida-legal-doc-analysis\",\"companyName\":\"지키다\",\"companyId\":\"zikida\",\"companyMission\":\"법률 정보 접근성 격차를 AI로 해소하고, 모두가 공정한 법률 서비스를 받을 수 있도록 합니다\",\"companyImageUrl\":\"https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop\",\"sdgs\":[\"sdg-16\"],\"aiCategory\":\"document-processing\",\"aiCategoryName\":\"문서 처리/분석\",\"title\":\"Legal Document Analysis 인사이트 연구\",\"tagline\":\"법률 문서 분석 AI 시스템 구축을 위한 인사이트 및 성공사례 연구\",\"background\":\"Legal Document Analysis 관련 insight나 성공사례가 있으면 조언을 듣고 싶습니다. 저희는 법률 문서를 대규모로 처리하며, AI를 활용한 분석 시스템을 고도화하고자 합니다.\",\"currentStatus\":\"기본적인 문서 처리 시스템은 있으나, AI 기반 심화 분석 기능이 필요합니다.\",\"expectedOutcome\":\"법률 문서 자동 분석, 핵심 정보 추출, 리스크 식별 자동화\",\"difficulty\":\"advanced\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"nlp\",\"python\",\"document-processing\",\"rag\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"샘플 법률 문서 제공\"},{\"id\":\"2\",\"description\":\"법률 전문가 자문\"},{\"id\":\"3\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"지키다\",\"contact\":\"김진환 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":15,\"isVerified\":true},{\"id\":\"slunchfactory-food-automation\",\"companyName\":\"슬런치팩토리\",\"companyId\":\"slunchfactory\",\"companyMission\":\"지속가능한 식품 시스템을 통해 환경과 건강을 함께 지키는 미래를 만듭니다\",\"companyImageUrl\":\"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop\",\"sdgs\":[\"sdg-2\",\"sdg-12\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"생성형 AI 기반 HACCP 식품개발 자동화\",\"tagline\":\"비건/친환경 식품 분야 데이터 분석 및 공정 자동화 모델링\",\"background\":\"슬런치팩토리는 생성형 AI 기반의 소규모 HACCP 식품개발·운영 자동화에 깊은 관심을 가지고 있습니다. Claude와의 협업을 통해 보다 고도화된 데이터 분석, 제품 추천 알고리즘 개선, 공정 자동화 모델링 등에서 시너지를 기대하고 있습니다.\",\"currentStatus\":\"기본적인 식품 개발 프로세스가 있으나, AI 기반 자동화가 필요합니다. 특히 비건·친환경 식품 분야의 다양한 소비 패턴을 더 정교하게 이해하기 위해 AI 모델 기반의 인사이트 지원이 필요합니다.\",\"expectedOutcome\":\"식품 개발 시간 단축, 소비자 패턴 분석 정확도 향상, 공정 자동화를 통한 효율성 증대\",\"difficulty\":\"intermediate\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\",\"api-development\"],\"duration\":\"3-4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"식품 개발 데이터 제공\"},{\"id\":\"2\",\"description\":\"HACCP 전문가 멘토링\"},{\"id\":\"3\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"슬런치팩토리\",\"contact\":\"이현아 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-17\",\"interestedCount\":9,\"isVerified\":true,\"deadline\":\"2026-03-31\"},{\"id\":\"ainb-drug-discovery\",\"companyName\":\"AinB\",\"companyId\":\"ainb\",\"companyMission\":\"AI Agent 기술로 신약 발굴 과정을 혁신하여 치료제 개발 속도를 높입니다\",\"companyImageUrl\":\"https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=600&fit=crop\",\"sdgs\":[\"sdg-3\",\"sdg-9\"],\"aiCategory\":\"research-development\",\"aiCategoryName\":\"R&D/신기술 연구\",\"title\":\"AI 기반 신약 발굴 Agent 개발 프로젝트\",\"tagline\":\"Claude와 AlphaEvolve, Coscientist 같은 Agent로 신약 발굴 협업\",\"background\":\"Claude와 AlphaEvolve, Coscientist와 같은 Agent나 신약 발굴에 사용할 수 있는 방향으로 협업하고 싶습니다.\",\"currentStatus\":\"신약 발굴 연구를 진행 중이며, AI Agent를 활용한 자동화 및 효율화가 필요합니다.\",\"expectedOutcome\":\"신약 후보 물질 발견 시간 단축, AI Agent 기반 연구 자동화, 연구 생산성 향상\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"research-development\",\"api-development\"],\"duration\":\"4-5개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"연구 데이터 제공\"},{\"id\":\"2\",\"description\":\"생명과학 전문가 자문\"},{\"id\":\"3\",\"description\":\"Claude API 크레딧\"},{\"id\":\"4\",\"description\":\"공동 연구 환경 제공\"}],\"provider\":{\"organization\":\"AinB\",\"contact\":\"박은영 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-18\",\"interestedCount\":21,\"isVerified\":true},{\"id\":\"mindfulconnect-agent-consulting\",\"companyName\":\"마인드풀커넥트\",\"companyId\":\"mindfulconnect\",\"sdgs\":[\"sdg-3\",\"sdg-4\"],\"aiCategory\":\"education-training\",\"aiCategoryName\":\"AI 교육/컨설팅\",\"title\":\"에이전트 구축 컨설팅 및 교육 프로그램\",\"tagline\":\"AI 에이전트 구축을 위한 실무 컨설팅 및 교육\",\"background\":\"에이전트 구축 컨설팅/교육을 통해 실무자들이 AI Agent를 효과적으로 활용할 수 있도록 지원하고자 합니다.\",\"currentStatus\":\"에이전트 구축 교육 프로그램 개발 단계입니다.\",\"expectedOutcome\":\"실무자 AI 역량 강화, 에이전트 활용도 증가, 생산성 향상\",\"difficulty\":\"beginner\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"prompt-engineering\",\"python\",\"api-development\"],\"duration\":\"2개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"교육 자료 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"마인드풀커넥트\",\"contact\":\"루 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":7,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop\",\"companyMission\":\"AI 교육을 통해 더 많은 사람들이 AI 기술을 활용할 수 있도록 지원합니다\"},{\"id\":\"angelswing-ax-cases\",\"companyName\":\"엔젤스윙\",\"companyId\":\"angelswing\",\"sdgs\":[\"sdg-9\",\"sdg-11\"],\"aiCategory\":\"customer-experience\",\"aiCategoryName\":\"고객 경험 개선\",\"title\":\"AX(Agent Experience) 관련 사례 연구\",\"tagline\":\"AI를 활용한 고객 경험 개선 사례 및 인사이트\",\"background\":\"AX관련 사례들을 듣고 싶습니다. 드론 데이터 분석 플랫폼을 운영하며 고객 경험을 AI로 개선하고자 합니다.\",\"currentStatus\":\"고객 경험 개선을 위한 AI 활용 방안을 모색 중입니다.\",\"expectedOutcome\":\"고객 만족도 향상, AI 기반 고객 지원 시스템 구축\",\"difficulty\":\"intermediate\",\"teamSize\":\"2명\",\"requiredSkills\":[\"nlp\",\"prompt-engineering\",\"data-analysis\"],\"duration\":\"2개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"고객 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"엔젤스윙\",\"contact\":\"박원녕 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":11,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop\",\"companyMission\":\"AI 기반 고객 경험 개선으로 사용자 만족도를 높입니다\"},{\"id\":\"cnrikorea-ai-training\",\"companyName\":\"탄소중립연구원\",\"companyId\":\"cnrikorea\",\"sdgs\":[\"sdg-13\",\"sdg-4\"],\"aiCategory\":\"education-training\",\"aiCategoryName\":\"AI 교육/컨설팅\",\"title\":\"실무 현장 AI 도구 활용 교육 및 가이드\",\"tagline\":\"AI 할루시네이션 대응 및 실무 산출물 생성 교육\",\"background\":\"현재 실무 현장에서 AI 도구를 활용할 때, AI의 한계와 할루시네이션 리스크에 대한 이해 부족, 텍스트 외 산출물 활용 능력 부족 등의 어려움이 있습니다.\",\"currentStatus\":\"AI 도구 활용 교육 프로그램이 필요하며, 특히 엑셀, PDF, 이미지 등 실무에서 즉시 사용 가능한 형태의 산출물 생성 방법을 숙지하지 못하고 있습니다.\",\"expectedOutcome\":\"실무 생산성 향상, AI 신뢰성 판단 능력 강화, 산출물 품질 개선\",\"difficulty\":\"beginner\",\"teamSize\":\"2명\",\"requiredSkills\":[\"prompt-engineering\",\"data-analysis\"],\"duration\":\"1-2개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"교육 자료 및 가이드 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"탄소중립연구원\",\"contact\":\"이민 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":6,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=600&fit=crop\",\"companyMission\":\"AI 교육을 통해 더 많은 사람들이 AI 기술을 활용할 수 있도록 지원합니다\"},{\"id\":\"uniquegood-claude-services\",\"companyName\":\"유니크굿컴퍼니\",\"companyId\":\"uniquegood\",\"sdgs\":[\"sdg-9\",\"sdg-12\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"Claude 기반 다양한 서비스 개발 프로젝트\",\"tagline\":\"Claude를 활용한 여러 서비스 개발 및 확장\",\"background\":\"Claude를 사용한 여러 서비스들을 더 적극적으로 개발하고 싶습니다. 다양한 분야에서 Claude를 활용한 자동화 및 서비스 개발을 진행하고자 합니다.\",\"currentStatus\":\"서비스 아이디어 기획 단계이며, Claude API 활용 방안을 모색 중입니다.\",\"expectedOutcome\":\"신규 서비스 출시, 업무 자동화, 사용자 경험 개선\",\"difficulty\":\"intermediate\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"api-development\",\"frontend\",\"backend\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"기술 멘토링\"}],\"provider\":{\"organization\":\"유니크굿컴퍼니\",\"contact\":\"송인혁 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":8,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop\",\"companyMission\":\"AI 자동화로 업무 효율성을 높이고 생산성을 향상시킵니다\"},{\"id\":\"60hz-claude-code-usage\",\"companyName\":\"식스티헤르츠\",\"companyId\":\"60hz\",\"sdgs\":[\"sdg-7\",\"sdg-13\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"Claude Code 활용 다양화 프로젝트\",\"tagline\":\"사내 Claude Code 활용도 증대 및 다양한 방식의 활용\",\"background\":\"사내에서 클로드 코드를 많이 사용하고 있기 때문에, 여러 기회로 크레딧을 많이 지원해주셔서 다양한 방식으로 활용할 수 있도록 도와주시면 좋겠습니다.\",\"currentStatus\":\"Claude Code를 활발히 사용 중이며, 추가 활용 방안을 모색하고 있습니다.\",\"expectedOutcome\":\"개발 생산성 향상, 코드 품질 개선, 팀 협업 효율성 증대\",\"difficulty\":\"beginner\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"frontend\",\"backend\"],\"duration\":\"2개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"식스티헤르츠\",\"contact\":\"김종규 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":5,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop\",\"companyMission\":\"AI 자동화로 업무 효율성을 높이고 생산성을 향상시킵니다\"},{\"id\":\"constacts-adhd-agent\",\"companyName\":\"컨스택츠코리아\",\"companyId\":\"constacts\",\"sdgs\":[\"sdg-3\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"성인 ADHD를 위한 AI Agent 'Arota' 고도화\",\"tagline\":\"Claude API 기반 성인 ADHD 지원 에이전트 운영 및 개선\",\"background\":\"저희는 이미 Claude API를 이용해서, 성인ADHD를 위한 AI Agent인 Arota를 운영하고 있습니다. 앞으로 Claude 차원에서 다양한 스콜라십 프로그램이 마련되면 더욱 좋을 것 같습니다.\",\"currentStatus\":\"Arota 서비스를 운영 중이며, 고도화 및 확장이 필요합니다.\",\"expectedOutcome\":\"ADHD 사용자 지원 품질 향상, 서비스 확장, 사용자 만족도 증가\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"nlp\",\"prompt-engineering\",\"api-development\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"의료 전문가 자문\"}],\"provider\":{\"organization\":\"컨스택츠코리아\",\"contact\":\"서기슬 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":14,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop\",\"companyMission\":\"AI 자동화로 업무 효율성을 높이고 생산성을 향상시킵니다\"},{\"id\":\"revation-service-integration\",\"companyName\":\"리베이션\",\"companyId\":\"revation\",\"sdgs\":[\"sdg-9\",\"sdg-12\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"리베이션 서비스에 Claude 모델 탑재 기회\",\"tagline\":\"리베이션의 서비스·데이터에 Claude 모델 통합\",\"background\":\"향후 리베이션의 서비스·데이터에 Claude 모델을 탑재할 수 있는 기회가 마련되었으면 좋겠습니다.\",\"currentStatus\":\"서비스 고도화를 위한 AI 모델 통합을 계획 중입니다.\",\"expectedOutcome\":\"서비스 품질 향상, AI 기반 기능 추가, 사용자 경험 개선\",\"difficulty\":\"intermediate\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"api-development\",\"backend\",\"frontend\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"기술 지원\"}],\"provider\":{\"organization\":\"리베이션\",\"contact\":\"이민성 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":10,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop\",\"companyMission\":\"AI 자동화로 업무 효율성을 높이고 생산성을 향상시킵니다\"},{\"id\":\"airorder-service-improvement\",\"companyName\":\"에어오더\",\"companyId\":\"airorder\",\"sdgs\":[\"sdg-9\",\"sdg-12\"],\"aiCategory\":\"customer-experience\",\"aiCategoryName\":\"고객 경험 개선\",\"title\":\"AI 기반 서비스 개발 향상 프로젝트\",\"tagline\":\"Claude 지원을 통한 서비스 개발 품질 개선\",\"background\":\"지원해주시는 것으로도 서비스 개발 향상에 큰 도움이 될 것 같습니다. AI를 활용하여 서비스 품질을 개선하고자 합니다.\",\"currentStatus\":\"서비스 개발 및 개선 작업을 진행 중입니다.\",\"expectedOutcome\":\"서비스 품질 향상, 개발 속도 증가, 사용자 만족도 개선\",\"difficulty\":\"beginner\",\"teamSize\":\"2명\",\"requiredSkills\":[\"python\",\"api-development\",\"frontend\"],\"duration\":\"2개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"에어오더\",\"contact\":\"김영진 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":4,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800&h=600&fit=crop\",\"companyMission\":\"AI 기반 고객 경험 개선으로 사용자 만족도를 높입니다\"},{\"id\":\"saesol-usecase-sharing\",\"companyName\":\"새솔테크\",\"companyId\":\"saesol\",\"sdgs\":[\"sdg-7\",\"sdg-13\"],\"aiCategory\":\"education-training\",\"aiCategoryName\":\"AI 교육/컨설팅\",\"title\":\"Claude 활용 가이드 및 Use Case 공유\",\"tagline\":\"실무 활용 가이드와 다양한 사용 사례 연구\",\"background\":\"활용가이드 혹은 Usecase를 공유해주시면 좋겠습니다. 다양한 산업 분야에서의 Claude 활용 사례를 학습하고자 합니다.\",\"currentStatus\":\"Claude 활용 방안을 모색 중입니다.\",\"expectedOutcome\":\"AI 활용 역량 강화, 업무 효율성 증대\",\"difficulty\":\"beginner\",\"teamSize\":\"2명\",\"requiredSkills\":[\"prompt-engineering\"],\"duration\":\"1개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"활용 가이드 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"새솔테크\",\"contact\":\"한준혁 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":3,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop\",\"companyMission\":\"AI 교육을 통해 더 많은 사람들이 AI 기술을 활용할 수 있도록 지원합니다\"},{\"id\":\"myorange-ai-integration\",\"companyName\":\"마이오렌지\",\"companyId\":\"myorange\",\"sdgs\":[\"sdg-3\",\"sdg-9\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"AI 기반 서비스 자동화 및 개선\",\"tagline\":\"마이오렌지 플랫폼에 AI 자동화 기능 추가\",\"background\":\"마이오렌지 플랫폼의 사용자 경험 개선 및 자동화를 위해 AI 기술을 도입하고자 합니다.\",\"currentStatus\":\"AI 통합을 위한 초기 기획 단계입니다.\",\"expectedOutcome\":\"사용자 경험 개선, 업무 자동화, 서비스 품질 향상\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"api-development\",\"nlp\"],\"duration\":\"2-3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"기술 멘토링\"}],\"provider\":{\"organization\":\"마이오렌지\",\"contact\":\"조성도 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":7,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop\",\"companyMission\":\"AI 자동화로 업무 효율성을 높이고 생산성을 향상시킵니다\"},{\"id\":\"schneitech-tech-innovation\",\"companyName\":\"슈니테크\",\"companyId\":\"schneitech\",\"sdgs\":[\"sdg-9\",\"sdg-12\"],\"aiCategory\":\"research-development\",\"aiCategoryName\":\"R&D/신기술 연구\",\"title\":\"AI 기술 혁신 및 연구개발\",\"tagline\":\"신기술 연구 및 AI 기반 혁신 프로젝트\",\"background\":\"슈니테크의 기술 혁신을 위해 AI 기술을 활용한 R&D를 진행하고자 합니다.\",\"currentStatus\":\"연구개발 프로젝트 기획 단계입니다.\",\"expectedOutcome\":\"신기술 개발, 혁신 가속화, 경쟁력 강화\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"research-development\"],\"duration\":\"4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"연구 환경 제공\"}],\"provider\":{\"organization\":\"슈니테크\",\"contact\":\"정승호 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":13,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop\",\"companyMission\":\"첨단 기술 연구로 미래 혁신을 이끌어갑니다\"},{\"id\":\"missiondriven-impact-analysis\",\"companyName\":\"미션드리븐\",\"companyId\":\"missiondriven\",\"sdgs\":[\"sdg-9\",\"sdg-17\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"임팩트 데이터 분석 및 인사이트 도출\",\"tagline\":\"AI 기반 임팩트 측정 및 분석 시스템\",\"background\":\"사회적 임팩트를 측정하고 분석하기 위해 AI 기술을 활용하고자 합니다.\",\"currentStatus\":\"임팩트 측정 방법론 개발 중입니다.\",\"expectedOutcome\":\"임팩트 측정 정확도 향상, 데이터 기반 의사결정 지원\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"임팩트 데이터 제공\"}],\"provider\":{\"organization\":\"미션드리븐\",\"contact\":\"김진수 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":16,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop\",\"companyMission\":\"데이터 분석을 통해 인사이트를 발견하고 의사결정을 지원합니다\"},{\"id\":\"vuilder-construction-ai\",\"companyName\":\"빌드코퍼레이션\",\"companyId\":\"vuilder\",\"sdgs\":[\"sdg-9\",\"sdg-11\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"건설 데이터 AI 분석 및 최적화\",\"tagline\":\"건설 프로젝트 데이터 기반 AI 인사이트\",\"background\":\"건설 현장 데이터를 AI로 분석하여 프로젝트 최적화 및 효율성 증대를 목표로 합니다.\",\"currentStatus\":\"데이터 수집 및 분석 시스템 구축 중입니다.\",\"expectedOutcome\":\"프로젝트 효율성 증대, 비용 절감, 안전성 향상\",\"difficulty\":\"intermediate\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"건설 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"빌드코퍼레이션\",\"contact\":\"이준호 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":9,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop\",\"companyMission\":\"데이터 분석을 통해 인사이트를 발견하고 의사결정을 지원합니다\"},{\"id\":\"aply-hr-automation\",\"companyName\":\"어플라이\",\"companyId\":\"aply\",\"sdgs\":[\"sdg-8\",\"sdg-10\"],\"aiCategory\":\"matching-algorithm\",\"aiCategoryName\":\"매칭/추천 알고리즘\",\"title\":\"AI 기반 HR 매칭 시스템\",\"tagline\":\"구직자-기업 매칭 알고리즘 고도화\",\"background\":\"구직자와 기업 간의 매칭을 AI로 고도화하여 채용 효율성을 높이고자 합니다.\",\"currentStatus\":\"매칭 알고리즘 개선 작업 중입니다.\",\"expectedOutcome\":\"매칭 정확도 향상, 채용 성공률 증가\",\"difficulty\":\"advanced\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"data-analysis\",\"api-development\"],\"duration\":\"3-4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"HR 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"어플라이\",\"contact\":\"이건우 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":11,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop\",\"companyMission\":\"AI 매칭 기술로 최적의 연결을 만들어냅니다\"},{\"id\":\"needs-customer-insights\",\"companyName\":\"니즈\",\"companyId\":\"needs\",\"sdgs\":[\"sdg-9\",\"sdg-12\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"고객 니즈 분석 AI 시스템\",\"tagline\":\"고객 데이터 기반 니즈 분석 및 인사이트 도출\",\"background\":\"고객 데이터를 AI로 분석하여 숨겨진 니즈를 발견하고 제품/서비스를 개선하고자 합니다.\",\"currentStatus\":\"고객 데이터 수집 및 분석 시스템을 구축 중입니다.\",\"expectedOutcome\":\"고객 이해도 향상, 제품/서비스 개선, 고객 만족도 증가\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"nlp\",\"machine-learning\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"고객 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"니즈\",\"contact\":\"박상호 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":8,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop\",\"companyMission\":\"데이터 분석을 통해 인사이트를 발견하고 의사결정을 지원합니다\"},{\"id\":\"onclev-platform-ai\",\"companyName\":\"온클레브\",\"companyId\":\"onclev\",\"sdgs\":[\"sdg-4\",\"sdg-9\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"교육 플랫폼 AI 자동화\",\"tagline\":\"온라인 교육 플랫폼의 AI 기반 자동화 및 개인화\",\"background\":\"교육 플랫폼에 AI를 접목하여 학습자 맞춤형 콘텐츠 추천 및 학습 지원을 자동화하고자 합니다.\",\"currentStatus\":\"AI 통합을 위한 시스템 설계 중입니다.\",\"expectedOutcome\":\"학습 효과 증대, 개인화된 학습 경험 제공, 운영 효율성 향상\",\"difficulty\":\"intermediate\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"api-development\",\"nlp\"],\"duration\":\"3-4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"학습 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"교육 전문가 자문\"}],\"provider\":{\"organization\":\"온클레브\",\"contact\":\"이재원 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":12,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop\",\"companyMission\":\"AI 자동화로 업무 효율성을 높이고 생산성을 향상시킵니다\"},{\"id\":\"recl-recycling-optimization\",\"companyName\":\"리클\",\"companyId\":\"recl\",\"sdgs\":[\"sdg-12\",\"sdg-13\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"재활용 데이터 분석 및 최적화\",\"tagline\":\"AI 기반 재활용 프로세스 최적화 및 효율성 증대\",\"background\":\"재활용 데이터를 AI로 분석하여 수거 경로 최적화 및 재활용률 증대를 목표로 합니다.\",\"currentStatus\":\"데이터 수집 및 분석 모델 개발 중입니다.\",\"expectedOutcome\":\"재활용률 증가, 운영 비용 절감, 환경 임팩트 증대\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"재활용 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"리클\",\"contact\":\"양수빈 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":10,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop\",\"companyMission\":\"데이터 분석을 통해 인사이트를 발견하고 의사결정을 지원합니다\"},{\"id\":\"earlypay-fintech-ai\",\"companyName\":\"얼리페이\",\"companyId\":\"earlypay\",\"sdgs\":[\"sdg-8\",\"sdg-10\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"핀테크 데이터 분석 및 리스크 관리\",\"tagline\":\"AI 기반 신용 분석 및 리스크 예측\",\"background\":\"핀테크 서비스의 신용 분석과 리스크 관리를 AI로 고도화하고자 합니다.\",\"currentStatus\":\"AI 모델 개발 및 테스트 중입니다.\",\"expectedOutcome\":\"신용 평가 정확도 향상, 리스크 감소, 서비스 확대\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"data-analysis\"],\"duration\":\"4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"금융 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"금융 전문가 자문\"}],\"provider\":{\"organization\":\"얼리페이\",\"contact\":\"장환성 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":17,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&h=600&fit=crop\",\"companyMission\":\"데이터 분석을 통해 인사이트를 발견하고 의사결정을 지원합니다\"},{\"id\":\"laniakia-space-data\",\"companyName\":\"라니아키아\",\"companyId\":\"laniakia\",\"sdgs\":[\"sdg-9\",\"sdg-13\"],\"aiCategory\":\"research-development\",\"aiCategoryName\":\"R&D/신기술 연구\",\"title\":\"우주 데이터 분석 AI 연구\",\"tagline\":\"인공위성 데이터 기반 AI 분석 시스템\",\"background\":\"우주 및 위성 데이터를 AI로 분석하여 환경 모니터링 및 예측 모델을 개발하고자 합니다.\",\"currentStatus\":\"연구 개발 초기 단계이며, AI 모델 설계 중입니다.\",\"expectedOutcome\":\"환경 모니터링 정확도 향상, 예측 모델 개발, 신규 서비스 출시\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"data-analysis\",\"computer-vision\"],\"duration\":\"4-5개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"위성 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"연구 환경 지원\"}],\"provider\":{\"organization\":\"라니아키아\",\"contact\":\"김진형 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":19,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&h=600&fit=crop\",\"companyMission\":\"첨단 기술 연구로 미래 혁신을 이끌어갑니다\"},{\"id\":\"greenribbon-mental-health-ai\",\"companyName\":\"그린리본\",\"companyId\":\"greenribbon\",\"sdgs\":[\"sdg-3\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"정신건강 지원 AI 챗봇 개발\",\"tagline\":\"AI 기반 정신건강 상담 및 지원 서비스\",\"background\":\"정신건강 지원이 필요한 사용자들에게 AI 챗봇을 통한 초기 상담 및 지원을 제공하고자 합니다.\",\"currentStatus\":\"챗봇 프로토타입 개발 단계입니다.\",\"expectedOutcome\":\"정신건강 접근성 향상, 사용자 지원 품질 개선, 상담 효율성 증대\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"nlp\",\"prompt-engineering\",\"api-development\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"정신건강 전문가 자문\"}],\"provider\":{\"organization\":\"그린리본\",\"contact\":\"천명호 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":13,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop\",\"companyMission\":\"AI 자동화로 업무 효율성을 높이고 생산성을 향상시킵니다\"},{\"id\":\"truevalue-esg-analysis\",\"companyName\":\"트루밸류\",\"companyId\":\"truevalue\",\"sdgs\":[\"sdg-12\",\"sdg-17\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"ESG 데이터 분석 및 평가 시스템\",\"tagline\":\"AI 기반 ESG 평가 및 인사이트 도출\",\"background\":\"기업의 ESG 데이터를 AI로 분석하여 객관적인 평가 및 개선 방안을 도출하고자 합니다.\",\"currentStatus\":\"ESG 평가 모델 개발 중입니다.\",\"expectedOutcome\":\"ESG 평가 정확도 향상, 데이터 기반 개선 방안 제시, 투명성 증대\",\"difficulty\":\"advanced\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\"],\"duration\":\"3-4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"ESG 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"ESG 전문가 자문\"}],\"provider\":{\"organization\":\"트루밸류\",\"contact\":\"정주영 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":14,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop\",\"companyMission\":\"데이터 분석을 통해 인사이트를 발견하고 의사결정을 지원합니다\"},{\"id\":\"mushn-sustainable-food\",\"companyName\":\"머쉬앤\",\"companyId\":\"mushn\",\"sdgs\":[\"sdg-2\",\"sdg-12\"],\"aiCategory\":\"research-development\",\"aiCategoryName\":\"R&D/신기술 연구\",\"title\":\"지속가능 식품 연구 AI 지원\",\"tagline\":\"AI 기반 지속가능 식품 개발 및 연구\",\"background\":\"지속가능한 식품 개발을 위해 AI를 활용한 연구 및 제품 개발을 진행하고자 합니다.\",\"currentStatus\":\"연구 개발 초기 단계입니다.\",\"expectedOutcome\":\"신제품 개발 가속화, 지속가능성 향상, 시장 경쟁력 강화\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"연구 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"머쉬앤\",\"contact\":\"정지현 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":6,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=800&h=600&fit=crop\",\"companyMission\":\"첨단 기술 연구로 미래 혁신을 이끌어갑니다\"},{\"id\":\"futureconnect-smart-logistics\",\"companyName\":\"퓨처커넥트\",\"companyId\":\"futureconnect\",\"sdgs\":[\"sdg-9\",\"sdg-11\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"스마트 물류 AI 최적화\",\"tagline\":\"AI 기반 물류 경로 최적화 및 효율성 증대\",\"background\":\"물류 데이터를 AI로 분석하여 배송 경로 최적화 및 운영 효율성을 높이고자 합니다.\",\"currentStatus\":\"AI 모델 개발 및 테스트 중입니다.\",\"expectedOutcome\":\"배송 시간 단축, 운영 비용 절감, 고객 만족도 향상\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"data-analysis\"],\"duration\":\"4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"물류 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"퓨처커넥트\",\"contact\":\"강길모 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":11,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&h=600&fit=crop\",\"companyMission\":\"데이터 분석을 통해 인사이트를 발견하고 의사결정을 지원합니다\"},{\"id\":\"codeofnature-biotech-ai\",\"companyName\":\"코드오브네이처\",\"companyId\":\"codeofnature\",\"sdgs\":[\"sdg-3\",\"sdg-9\"],\"aiCategory\":\"research-development\",\"aiCategoryName\":\"R&D/신기술 연구\",\"title\":\"바이오테크 AI 연구 프로젝트\",\"tagline\":\"AI 기반 생명과학 연구 및 신약 개발 지원\",\"background\":\"생명과학 분야에서 AI를 활용한 연구 및 신약 개발을 가속화하고자 합니다.\",\"currentStatus\":\"연구 프로젝트 기획 및 초기 개발 단계입니다.\",\"expectedOutcome\":\"연구 효율성 증대, 신약 개발 가속화, 과학적 발견 증가\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"research-development\",\"data-analysis\"],\"duration\":\"4-5개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"연구 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"생명과학 전문가 자문\"}],\"provider\":{\"organization\":\"코드오브네이처\",\"contact\":\"박재홍 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":16,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=600&fit=crop\",\"companyMission\":\"첨단 기술 연구로 미래 혁신을 이끌어갑니다\"},{\"id\":\"mapsea-ocean-data\",\"companyName\":\"Mapsea\",\"companyId\":\"mapsea\",\"sdgs\":[\"sdg-14\",\"sdg-13\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"해양 데이터 AI 분석 시스템\",\"tagline\":\"AI 기반 해양 환경 모니터링 및 예측\",\"background\":\"해양 데이터를 AI로 분석하여 환경 변화를 모니터링하고 예측 모델을 개발하고자 합니다.\",\"currentStatus\":\"데이터 수집 및 분석 시스템 구축 중입니다.\",\"expectedOutcome\":\"해양 환경 모니터링 정확도 향상, 예측 능력 개선, 환경 보호 기여\",\"difficulty\":\"advanced\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\",\"computer-vision\"],\"duration\":\"4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"해양 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"Mapsea\",\"contact\":\"김지수 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":12,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop\",\"companyMission\":\"데이터 분석을 통해 인사이트를 발견하고 의사결정을 지원합니다\"},{\"id\":\"oysterable-accessibility-ai\",\"companyName\":\"오이스터에이블\",\"companyId\":\"oysterable\",\"sdgs\":[\"sdg-10\",\"sdg-11\"],\"aiCategory\":\"customer-experience\",\"aiCategoryName\":\"고객 경험 개선\",\"title\":\"접근성 향상 AI 서비스\",\"tagline\":\"AI 기반 장애인 접근성 개선 솔루션\",\"background\":\"장애인의 디지털 접근성을 향상시키기 위해 AI 기술을 활용하고자 합니다.\",\"currentStatus\":\"접근성 개선 솔루션 개발 중입니다.\",\"expectedOutcome\":\"디지털 접근성 향상, 사용자 경험 개선, 포용성 증대\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"nlp\",\"computer-vision\",\"api-development\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"접근성 전문가 자문\"}],\"provider\":{\"organization\":\"오이스터에이블\",\"contact\":\"배태관 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":15,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=600&fit=crop\",\"companyMission\":\"AI 기반 고객 경험 개선으로 사용자 만족도를 높입니다\"},{\"id\":\"cosmoslab-space-tech\",\"companyName\":\"코스모스랩\",\"companyId\":\"cosmoslab\",\"sdgs\":[\"sdg-9\",\"sdg-17\"],\"aiCategory\":\"research-development\",\"aiCategoryName\":\"R&D/신기술 연구\",\"title\":\"우주 기술 AI 연구 프로젝트\",\"tagline\":\"AI 기반 우주 기술 연구 및 개발\",\"background\":\"우주 기술 분야에서 AI를 활용한 혁신적인 연구 및 개발을 진행하고자 합니다.\",\"currentStatus\":\"연구 프로젝트 초기 기획 단계입니다.\",\"expectedOutcome\":\"우주 기술 혁신, 연구 효율성 증대, 신기술 개발\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"research-development\",\"data-analysis\"],\"duration\":\"5개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"연구 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"연구 환경 지원\"}],\"provider\":{\"organization\":\"코스모스랩\",\"contact\":\"이주혁 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":18,\"isVerified\":true,\"companyImageUrl\":\"https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop\",\"companyMission\":\"첨단 기술 연구로 미래 혁신을 이끌어갑니다\"}]"));}),
"[project]/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TopicCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TopicCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FilterBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/FilterBar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SearchBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SearchBar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$topics$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/data/topics.json (json)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function HomePage() {
    _s();
    const topics = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$topics$2e$json__$28$json$29$__["default"];
    // 필터 상태
    const [selectedSDGs, setSelectedSDGs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedAICategories, setSelectedAICategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedDifficulties, setSelectedDifficulties] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedSkills, setSelectedSkills] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    // 필터 토글 함수
    const handleSDGToggle = (sdg)=>{
        setSelectedSDGs((prev)=>prev.includes(sdg) ? prev.filter((s)=>s !== sdg) : [
                ...prev,
                sdg
            ]);
    };
    const handleAICategoryToggle = (category)=>{
        setSelectedAICategories((prev)=>prev.includes(category) ? prev.filter((c)=>c !== category) : [
                ...prev,
                category
            ]);
    };
    const handleDifficultyToggle = (difficulty)=>{
        setSelectedDifficulties((prev)=>prev.includes(difficulty) ? prev.filter((d)=>d !== difficulty) : [
                ...prev,
                difficulty
            ]);
    };
    const handleSkillToggle = (skill)=>{
        setSelectedSkills((prev)=>prev.includes(skill) ? prev.filter((s)=>s !== skill) : [
                ...prev,
                skill
            ]);
    };
    const handleClearAll = ()=>{
        setSelectedSDGs([]);
        setSelectedAICategories([]);
        setSelectedDifficulties([]);
        setSelectedSkills([]);
    };
    // 필터링 로직
    const filteredTopics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "HomePage.useMemo[filteredTopics]": ()=>{
            return topics.filter({
                "HomePage.useMemo[filteredTopics]": (topic)=>{
                    // SDGs 필터 (선택된 SDG 중 하나라도 토픽의 SDGs에 포함되어야 함)
                    if (selectedSDGs.length > 0) {
                        const hasMatchingSDG = selectedSDGs.some({
                            "HomePage.useMemo[filteredTopics].hasMatchingSDG": (sdg)=>topic.sdgs.includes(sdg)
                        }["HomePage.useMemo[filteredTopics].hasMatchingSDG"]);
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
                        const hasMatchingSkill = selectedSkills.some({
                            "HomePage.useMemo[filteredTopics].hasMatchingSkill": (skill)=>topic.requiredSkills.includes(skill)
                        }["HomePage.useMemo[filteredTopics].hasMatchingSkill"]);
                        if (!hasMatchingSkill) {
                            return false;
                        }
                    }
                    // 검색 쿼리
                    if (searchQuery) {
                        const query = searchQuery.toLowerCase();
                        return topic.title.toLowerCase().includes(query) || topic.tagline.toLowerCase().includes(query) || topic.companyName.toLowerCase().includes(query) || topic.aiCategoryName.toLowerCase().includes(query) || topic.background.toLowerCase().includes(query);
                    }
                    return true;
                }
            }["HomePage.useMemo[filteredTopics]"]);
        }
    }["HomePage.useMemo[filteredTopics]"], [
        topics,
        selectedSDGs,
        selectedAICategories,
        selectedDifficulties,
        selectedSkills,
        searchQuery
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gray-50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-3xl font-bold text-gray-900 mb-2",
                            children: "Open Innovation with Claude Code"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 106,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-gray-600",
                            children: "AI를 통해 사회적 가치를 창출하는 기업들의 협업 아젠다"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 107,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-gray-500 mt-1",
                            children: "MYSC Impact Family 기업들이 공유하는 AI 연구·개발 아젠다를 탐색하고, 함께 문제를 해결하세요"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 105,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 104,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-8",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SearchBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            value: searchQuery,
                            onChange: setSearchQuery,
                            resultCount: filteredTopics.length
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 118,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col lg:flex-row gap-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                                className: "lg:w-80 flex-shrink-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "lg:sticky lg:top-32",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FilterBar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        selectedSDGs: selectedSDGs,
                                        selectedAICategories: selectedAICategories,
                                        selectedDifficulties: selectedDifficulties,
                                        selectedSkills: selectedSkills,
                                        onSDGToggle: handleSDGToggle,
                                        onAICategoryToggle: handleAICategoryToggle,
                                        onDifficultyToggle: handleDifficultyToggle,
                                        onSkillToggle: handleSkillToggle,
                                        onClearAll: handleClearAll
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 129,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 128,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 127,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1",
                                children: filteredTopics.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6",
                                    children: filteredTopics.map((topic)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TopicCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            topic: topic
                                        }, topic.id, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 148,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 146,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center py-16 bg-white rounded-xl border border-gray-200",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-6xl mb-4",
                                            children: "🔍"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 153,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-xl font-semibold text-gray-900 mb-2",
                                            children: "검색 결과가 없습니다"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 154,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-600 mb-6",
                                            children: "다른 필터나 검색어를 시도해보세요"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 157,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>{
                                                handleClearAll();
                                                setSearchQuery('');
                                            },
                                            className: "px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors",
                                            children: "필터 초기화"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 160,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 152,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 144,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "bg-white border-t border-gray-200 mt-16",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-center text-gray-600 text-sm",
                        children: "© 2025 Quests for Impact Family. Powered by MYSC x Anthropic."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 178,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 177,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 176,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 102,
        columnNumber: 5
    }, this);
}
_s(HomePage, "loblswNMHOJL24BkCdQBC4PxfM4=");
_c = HomePage;
var _c;
__turbopack_context__.k.register(_c, "HomePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        "object" === typeof node && null !== node && node.$$typeof === REACT_ELEMENT_TYPE && node._store && (node._store.validated = 1);
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, trackActualOwner ? Error("react-stack-top-frame") : unknownOwnerDebugStack, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/node_modules/next/dist/shared/lib/router/utils/querystring.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    assign: null,
    searchParamsToUrlQuery: null,
    urlQueryToSearchParams: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    assign: function() {
        return assign;
    },
    searchParamsToUrlQuery: function() {
        return searchParamsToUrlQuery;
    },
    urlQueryToSearchParams: function() {
        return urlQueryToSearchParams;
    }
});
function searchParamsToUrlQuery(searchParams) {
    const query = {};
    for (const [key, value] of searchParams.entries()){
        const existing = query[key];
        if (typeof existing === 'undefined') {
            query[key] = value;
        } else if (Array.isArray(existing)) {
            existing.push(value);
        } else {
            query[key] = [
                existing,
                value
            ];
        }
    }
    return query;
}
function stringifyUrlQueryParam(param) {
    if (typeof param === 'string') {
        return param;
    }
    if (typeof param === 'number' && !isNaN(param) || typeof param === 'boolean') {
        return String(param);
    } else {
        return '';
    }
}
function urlQueryToSearchParams(query) {
    const searchParams = new URLSearchParams();
    for (const [key, value] of Object.entries(query)){
        if (Array.isArray(value)) {
            for (const item of value){
                searchParams.append(key, stringifyUrlQueryParam(item));
            }
        } else {
            searchParams.set(key, stringifyUrlQueryParam(value));
        }
    }
    return searchParams;
}
function assign(target) {
    for(var _len = arguments.length, searchParamsList = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
        searchParamsList[_key - 1] = arguments[_key];
    }
    for (const searchParams of searchParamsList){
        for (const key of searchParams.keys()){
            target.delete(key);
        }
        for (const [key, value] of searchParams.entries()){
            target.append(key, value);
        }
    }
    return target;
} //# sourceMappingURL=querystring.js.map
}),
"[project]/node_modules/next/dist/shared/lib/router/utils/format-url.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

// Format function modified from nodejs
// Copyright Joyent, Inc. and other Node contributors.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to permit
// persons to whom the Software is furnished to do so, subject to the
// following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
// USE OR OTHER DEALINGS IN THE SOFTWARE.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    formatUrl: null,
    formatWithValidation: null,
    urlObjectKeys: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    formatUrl: function() {
        return formatUrl;
    },
    formatWithValidation: function() {
        return formatWithValidation;
    },
    urlObjectKeys: function() {
        return urlObjectKeys;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _querystring = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/querystring.js [app-client] (ecmascript)"));
const slashedProtocols = /https?|ftp|gopher|file/;
function formatUrl(urlObj) {
    let { auth, hostname } = urlObj;
    let protocol = urlObj.protocol || '';
    let pathname = urlObj.pathname || '';
    let hash = urlObj.hash || '';
    let query = urlObj.query || '';
    let host = false;
    auth = auth ? encodeURIComponent(auth).replace(/%3A/i, ':') + '@' : '';
    if (urlObj.host) {
        host = auth + urlObj.host;
    } else if (hostname) {
        host = auth + (~hostname.indexOf(':') ? "[" + hostname + "]" : hostname);
        if (urlObj.port) {
            host += ':' + urlObj.port;
        }
    }
    if (query && typeof query === 'object') {
        query = String(_querystring.urlQueryToSearchParams(query));
    }
    let search = urlObj.search || query && "?" + query || '';
    if (protocol && !protocol.endsWith(':')) protocol += ':';
    if (urlObj.slashes || (!protocol || slashedProtocols.test(protocol)) && host !== false) {
        host = '//' + (host || '');
        if (pathname && pathname[0] !== '/') pathname = '/' + pathname;
    } else if (!host) {
        host = '';
    }
    if (hash && hash[0] !== '#') hash = '#' + hash;
    if (search && search[0] !== '?') search = '?' + search;
    pathname = pathname.replace(/[?#]/g, encodeURIComponent);
    search = search.replace('#', '%23');
    return "" + protocol + host + pathname + search + hash;
}
const urlObjectKeys = [
    'auth',
    'hash',
    'host',
    'hostname',
    'href',
    'path',
    'pathname',
    'port',
    'protocol',
    'query',
    'search',
    'slashes'
];
function formatWithValidation(url) {
    if ("TURBOPACK compile-time truthy", 1) {
        if (url !== null && typeof url === 'object') {
            Object.keys(url).forEach((key)=>{
                if (!urlObjectKeys.includes(key)) {
                    console.warn("Unknown key passed via urlObject into url.format: " + key);
                }
            });
        }
    }
    return formatUrl(url);
} //# sourceMappingURL=format-url.js.map
}),
"[project]/node_modules/next/dist/client/use-merged-ref.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "useMergedRef", {
    enumerable: true,
    get: function() {
        return useMergedRef;
    }
});
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
function useMergedRef(refA, refB) {
    const cleanupA = (0, _react.useRef)(null);
    const cleanupB = (0, _react.useRef)(null);
    // NOTE: In theory, we could skip the wrapping if only one of the refs is non-null.
    // (this happens often if the user doesn't pass a ref to Link/Form/Image)
    // But this can cause us to leak a cleanup-ref into user code (e.g. via `<Link legacyBehavior>`),
    // and the user might pass that ref into ref-merging library that doesn't support cleanup refs
    // (because it hasn't been updated for React 19)
    // which can then cause things to blow up, because a cleanup-returning ref gets called with `null`.
    // So in practice, it's safer to be defensive and always wrap the ref, even on React 19.
    return (0, _react.useCallback)((current)=>{
        if (current === null) {
            const cleanupFnA = cleanupA.current;
            if (cleanupFnA) {
                cleanupA.current = null;
                cleanupFnA();
            }
            const cleanupFnB = cleanupB.current;
            if (cleanupFnB) {
                cleanupB.current = null;
                cleanupFnB();
            }
        } else {
            if (refA) {
                cleanupA.current = applyRef(refA, current);
            }
            if (refB) {
                cleanupB.current = applyRef(refB, current);
            }
        }
    }, [
        refA,
        refB
    ]);
}
function applyRef(refA, current) {
    if (typeof refA === 'function') {
        const cleanup = refA(current);
        if (typeof cleanup === 'function') {
            return cleanup;
        } else {
            return ()=>refA(null);
        }
    } else {
        refA.current = current;
        return ()=>{
            refA.current = null;
        };
    }
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
} //# sourceMappingURL=use-merged-ref.js.map
}),
"[project]/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    DecodeError: null,
    MiddlewareNotFoundError: null,
    MissingStaticPage: null,
    NormalizeError: null,
    PageNotFoundError: null,
    SP: null,
    ST: null,
    WEB_VITALS: null,
    execOnce: null,
    getDisplayName: null,
    getLocationOrigin: null,
    getURL: null,
    isAbsoluteUrl: null,
    isResSent: null,
    loadGetInitialProps: null,
    normalizeRepeatedSlashes: null,
    stringifyError: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    DecodeError: function() {
        return DecodeError;
    },
    MiddlewareNotFoundError: function() {
        return MiddlewareNotFoundError;
    },
    MissingStaticPage: function() {
        return MissingStaticPage;
    },
    NormalizeError: function() {
        return NormalizeError;
    },
    PageNotFoundError: function() {
        return PageNotFoundError;
    },
    SP: function() {
        return SP;
    },
    ST: function() {
        return ST;
    },
    WEB_VITALS: function() {
        return WEB_VITALS;
    },
    execOnce: function() {
        return execOnce;
    },
    getDisplayName: function() {
        return getDisplayName;
    },
    getLocationOrigin: function() {
        return getLocationOrigin;
    },
    getURL: function() {
        return getURL;
    },
    isAbsoluteUrl: function() {
        return isAbsoluteUrl;
    },
    isResSent: function() {
        return isResSent;
    },
    loadGetInitialProps: function() {
        return loadGetInitialProps;
    },
    normalizeRepeatedSlashes: function() {
        return normalizeRepeatedSlashes;
    },
    stringifyError: function() {
        return stringifyError;
    }
});
const WEB_VITALS = [
    'CLS',
    'FCP',
    'FID',
    'INP',
    'LCP',
    'TTFB'
];
function execOnce(fn) {
    let used = false;
    let result;
    return function() {
        for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
            args[_key] = arguments[_key];
        }
        if (!used) {
            used = true;
            result = fn(...args);
        }
        return result;
    };
}
// Scheme: https://tools.ietf.org/html/rfc3986#section-3.1
// Absolute URL: https://tools.ietf.org/html/rfc3986#section-4.3
const ABSOLUTE_URL_REGEX = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/;
const isAbsoluteUrl = (url)=>ABSOLUTE_URL_REGEX.test(url);
function getLocationOrigin() {
    const { protocol, hostname, port } = window.location;
    return protocol + "//" + hostname + (port ? ':' + port : '');
}
function getURL() {
    const { href } = window.location;
    const origin = getLocationOrigin();
    return href.substring(origin.length);
}
function getDisplayName(Component) {
    return typeof Component === 'string' ? Component : Component.displayName || Component.name || 'Unknown';
}
function isResSent(res) {
    return res.finished || res.headersSent;
}
function normalizeRepeatedSlashes(url) {
    const urlParts = url.split('?');
    const urlNoQuery = urlParts[0];
    return urlNoQuery // first we replace any non-encoded backslashes with forward
    // then normalize repeated forward slashes
    .replace(/\\/g, '/').replace(/\/\/+/g, '/') + (urlParts[1] ? "?" + urlParts.slice(1).join('?') : '');
}
async function loadGetInitialProps(App, ctx) {
    if ("TURBOPACK compile-time truthy", 1) {
        var _App_prototype;
        if ((_App_prototype = App.prototype) == null ? void 0 : _App_prototype.getInitialProps) {
            const message = '"' + getDisplayName(App) + '.getInitialProps()" is defined as an instance method - visit https://nextjs.org/docs/messages/get-initial-props-as-an-instance-method for more information.';
            throw Object.defineProperty(new Error(message), "__NEXT_ERROR_CODE", {
                value: "E394",
                enumerable: false,
                configurable: true
            });
        }
    }
    // when called from _app `ctx` is nested in `ctx`
    const res = ctx.res || ctx.ctx && ctx.ctx.res;
    if (!App.getInitialProps) {
        if (ctx.ctx && ctx.Component) {
            // @ts-ignore pageProps default
            return {
                pageProps: await loadGetInitialProps(ctx.Component, ctx.ctx)
            };
        }
        return {};
    }
    const props = await App.getInitialProps(ctx);
    if (res && isResSent(res)) {
        return props;
    }
    if (!props) {
        const message = '"' + getDisplayName(App) + '.getInitialProps()" should resolve to an object. But found "' + props + '" instead.';
        throw Object.defineProperty(new Error(message), "__NEXT_ERROR_CODE", {
            value: "E394",
            enumerable: false,
            configurable: true
        });
    }
    if ("TURBOPACK compile-time truthy", 1) {
        if (Object.keys(props).length === 0 && !ctx.ctx) {
            console.warn("" + getDisplayName(App) + " returned an empty object from `getInitialProps`. This de-optimizes and prevents automatic static optimization. https://nextjs.org/docs/messages/empty-object-getInitialProps");
        }
    }
    return props;
}
const SP = typeof performance !== 'undefined';
const ST = SP && [
    'mark',
    'measure',
    'getEntriesByName'
].every((method)=>typeof performance[method] === 'function');
class DecodeError extends Error {
}
class NormalizeError extends Error {
}
class PageNotFoundError extends Error {
    constructor(page){
        super();
        this.code = 'ENOENT';
        this.name = 'PageNotFoundError';
        this.message = "Cannot find module for page: " + page;
    }
}
class MissingStaticPage extends Error {
    constructor(page, message){
        super();
        this.message = "Failed to load static file for page: " + page + " " + message;
    }
}
class MiddlewareNotFoundError extends Error {
    constructor(){
        super();
        this.code = 'ENOENT';
        this.message = "Cannot find the middleware module";
    }
}
function stringifyError(error) {
    return JSON.stringify({
        message: error.message,
        stack: error.stack
    });
} //# sourceMappingURL=utils.js.map
}),
"[project]/node_modules/next/dist/shared/lib/router/utils/is-local-url.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "isLocalURL", {
    enumerable: true,
    get: function() {
        return isLocalURL;
    }
});
const _utils = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)");
const _hasbasepath = __turbopack_context__.r("[project]/node_modules/next/dist/client/has-base-path.js [app-client] (ecmascript)");
function isLocalURL(url) {
    // prevent a hydration mismatch on href for url with anchor refs
    if (!(0, _utils.isAbsoluteUrl)(url)) return true;
    try {
        // absolute urls can be local if they are on the same origin
        const locationOrigin = (0, _utils.getLocationOrigin)();
        const resolved = new URL(url, locationOrigin);
        return resolved.origin === locationOrigin && (0, _hasbasepath.hasBasePath)(resolved.pathname);
    } catch (_) {
        return false;
    }
} //# sourceMappingURL=is-local-url.js.map
}),
"[project]/node_modules/next/dist/shared/lib/utils/error-once.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "errorOnce", {
    enumerable: true,
    get: function() {
        return errorOnce;
    }
});
let errorOnce = (_)=>{};
if ("TURBOPACK compile-time truthy", 1) {
    const errors = new Set();
    errorOnce = (msg)=>{
        if (!errors.has(msg)) {
            console.error(msg);
        }
        errors.add(msg);
    };
} //# sourceMappingURL=error-once.js.map
}),
"[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use client';
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    default: null,
    useLinkStatus: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    /**
 * A React component that extends the HTML `<a>` element to provide
 * [prefetching](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#2-prefetching)
 * and client-side navigation. This is the primary way to navigate between routes in Next.js.
 *
 * @remarks
 * - Prefetching is only enabled in production.
 *
 * @see https://nextjs.org/docs/app/api-reference/components/link
 */ default: function() {
        return LinkComponent;
    },
    useLinkStatus: function() {
        return useLinkStatus;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _formaturl = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/format-url.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _usemergedref = __turbopack_context__.r("[project]/node_modules/next/dist/client/use-merged-ref.js [app-client] (ecmascript)");
const _utils = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)");
const _addbasepath = __turbopack_context__.r("[project]/node_modules/next/dist/client/add-base-path.js [app-client] (ecmascript)");
const _warnonce = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/warn-once.js [app-client] (ecmascript)");
const _links = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/links.js [app-client] (ecmascript)");
const _islocalurl = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/is-local-url.js [app-client] (ecmascript)");
const _approuterinstance = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/app-router-instance.js [app-client] (ecmascript)");
const _erroronce = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/error-once.js [app-client] (ecmascript)");
const _segmentcache = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/segment-cache.js [app-client] (ecmascript)");
function isModifiedEvent(event) {
    const eventTarget = event.currentTarget;
    const target = eventTarget.getAttribute('target');
    return target && target !== '_self' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || // triggers resource download
    event.nativeEvent && event.nativeEvent.which === 2;
}
function linkClicked(e, href, as, linkInstanceRef, replace, scroll, onNavigate) {
    const { nodeName } = e.currentTarget;
    // anchors inside an svg have a lowercase nodeName
    const isAnchorNodeName = nodeName.toUpperCase() === 'A';
    if (isAnchorNodeName && isModifiedEvent(e) || e.currentTarget.hasAttribute('download')) {
        // ignore click for browser’s default behavior
        return;
    }
    if (!(0, _islocalurl.isLocalURL)(href)) {
        if (replace) {
            // browser default behavior does not replace the history state
            // so we need to do it manually
            e.preventDefault();
            location.replace(href);
        }
        // ignore click for browser’s default behavior
        return;
    }
    e.preventDefault();
    if (onNavigate) {
        let isDefaultPrevented = false;
        onNavigate({
            preventDefault: ()=>{
                isDefaultPrevented = true;
            }
        });
        if (isDefaultPrevented) {
            return;
        }
    }
    _react.default.startTransition(()=>{
        (0, _approuterinstance.dispatchNavigateAction)(as || href, replace ? 'replace' : 'push', scroll != null ? scroll : true, linkInstanceRef.current);
    });
}
function formatStringOrUrl(urlObjOrString) {
    if (typeof urlObjOrString === 'string') {
        return urlObjOrString;
    }
    return (0, _formaturl.formatUrl)(urlObjOrString);
}
function LinkComponent(props) {
    const [linkStatus, setOptimisticLinkStatus] = (0, _react.useOptimistic)(_links.IDLE_LINK_STATUS);
    let children;
    const linkInstanceRef = (0, _react.useRef)(null);
    const { href: hrefProp, as: asProp, children: childrenProp, prefetch: prefetchProp = null, passHref, replace, shallow, scroll, onClick, onMouseEnter: onMouseEnterProp, onTouchStart: onTouchStartProp, legacyBehavior = false, onNavigate, ref: forwardedRef, unstable_dynamicOnHover, ...restProps } = props;
    children = childrenProp;
    if (legacyBehavior && (typeof children === 'string' || typeof children === 'number')) {
        children = /*#__PURE__*/ (0, _jsxruntime.jsx)("a", {
            children: children
        });
    }
    const router = _react.default.useContext(_approutercontextsharedruntime.AppRouterContext);
    const prefetchEnabled = prefetchProp !== false;
    const fetchStrategy = prefetchProp !== false ? getFetchStrategyFromPrefetchProp(prefetchProp) : _segmentcache.FetchStrategy.PPR;
    if ("TURBOPACK compile-time truthy", 1) {
        function createPropError(args) {
            return Object.defineProperty(new Error("Failed prop type: The prop `" + args.key + "` expects a " + args.expected + " in `<Link>`, but got `" + args.actual + "` instead." + (typeof window !== 'undefined' ? "\nOpen your browser's console to view the Component stack trace." : '')), "__NEXT_ERROR_CODE", {
                value: "E319",
                enumerable: false,
                configurable: true
            });
        }
        // TypeScript trick for type-guarding:
        const requiredPropsGuard = {
            href: true
        };
        const requiredProps = Object.keys(requiredPropsGuard);
        requiredProps.forEach((key)=>{
            if (key === 'href') {
                if (props[key] == null || typeof props[key] !== 'string' && typeof props[key] !== 'object') {
                    throw createPropError({
                        key,
                        expected: '`string` or `object`',
                        actual: props[key] === null ? 'null' : typeof props[key]
                    });
                }
            } else {
                // TypeScript trick for type-guarding:
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const _ = key;
            }
        });
        // TypeScript trick for type-guarding:
        const optionalPropsGuard = {
            as: true,
            replace: true,
            scroll: true,
            shallow: true,
            passHref: true,
            prefetch: true,
            unstable_dynamicOnHover: true,
            onClick: true,
            onMouseEnter: true,
            onTouchStart: true,
            legacyBehavior: true,
            onNavigate: true
        };
        const optionalProps = Object.keys(optionalPropsGuard);
        optionalProps.forEach((key)=>{
            const valType = typeof props[key];
            if (key === 'as') {
                if (props[key] && valType !== 'string' && valType !== 'object') {
                    throw createPropError({
                        key,
                        expected: '`string` or `object`',
                        actual: valType
                    });
                }
            } else if (key === 'onClick' || key === 'onMouseEnter' || key === 'onTouchStart' || key === 'onNavigate') {
                if (props[key] && valType !== 'function') {
                    throw createPropError({
                        key,
                        expected: '`function`',
                        actual: valType
                    });
                }
            } else if (key === 'replace' || key === 'scroll' || key === 'shallow' || key === 'passHref' || key === 'legacyBehavior' || key === 'unstable_dynamicOnHover') {
                if (props[key] != null && valType !== 'boolean') {
                    throw createPropError({
                        key,
                        expected: '`boolean`',
                        actual: valType
                    });
                }
            } else if (key === 'prefetch') {
                if (props[key] != null && valType !== 'boolean' && props[key] !== 'auto' && props[key] !== 'unstable_forceStale') {
                    throw createPropError({
                        key,
                        expected: '`boolean | "auto" | "unstable_forceStale"`',
                        actual: valType
                    });
                }
            } else {
                // TypeScript trick for type-guarding:
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const _ = key;
            }
        });
    }
    if ("TURBOPACK compile-time truthy", 1) {
        if (props.locale) {
            (0, _warnonce.warnOnce)('The `locale` prop is not supported in `next/link` while using the `app` router. Read more about app router internalization: https://nextjs.org/docs/app/building-your-application/routing/internationalization');
        }
        if (!asProp) {
            let href;
            if (typeof hrefProp === 'string') {
                href = hrefProp;
            } else if (typeof hrefProp === 'object' && typeof hrefProp.pathname === 'string') {
                href = hrefProp.pathname;
            }
            if (href) {
                const hasDynamicSegment = href.split('/').some((segment)=>segment.startsWith('[') && segment.endsWith(']'));
                if (hasDynamicSegment) {
                    throw Object.defineProperty(new Error("Dynamic href `" + href + "` found in <Link> while using the `/app` router, this is not supported. Read more: https://nextjs.org/docs/messages/app-dir-dynamic-href"), "__NEXT_ERROR_CODE", {
                        value: "E267",
                        enumerable: false,
                        configurable: true
                    });
                }
            }
        }
    }
    const { href, as } = _react.default.useMemo({
        "LinkComponent.useMemo": ()=>{
            const resolvedHref = formatStringOrUrl(hrefProp);
            return {
                href: resolvedHref,
                as: asProp ? formatStringOrUrl(asProp) : resolvedHref
            };
        }
    }["LinkComponent.useMemo"], [
        hrefProp,
        asProp
    ]);
    // This will return the first child, if multiple are provided it will throw an error
    let child;
    if (legacyBehavior) {
        if ("TURBOPACK compile-time truthy", 1) {
            if (onClick) {
                console.warn('"onClick" was passed to <Link> with `href` of `' + hrefProp + '` but "legacyBehavior" was set. The legacy behavior requires onClick be set on the child of next/link');
            }
            if (onMouseEnterProp) {
                console.warn('"onMouseEnter" was passed to <Link> with `href` of `' + hrefProp + '` but "legacyBehavior" was set. The legacy behavior requires onMouseEnter be set on the child of next/link');
            }
            try {
                child = _react.default.Children.only(children);
            } catch (err) {
                if (!children) {
                    throw Object.defineProperty(new Error("No children were passed to <Link> with `href` of `" + hrefProp + "` but one child is required https://nextjs.org/docs/messages/link-no-children"), "__NEXT_ERROR_CODE", {
                        value: "E320",
                        enumerable: false,
                        configurable: true
                    });
                }
                throw Object.defineProperty(new Error("Multiple children were passed to <Link> with `href` of `" + hrefProp + "` but only one child is supported https://nextjs.org/docs/messages/link-multiple-children" + (typeof window !== 'undefined' ? " \nOpen your browser's console to view the Component stack trace." : '')), "__NEXT_ERROR_CODE", {
                    value: "E266",
                    enumerable: false,
                    configurable: true
                });
            }
        } else //TURBOPACK unreachable
        ;
    } else {
        if ("TURBOPACK compile-time truthy", 1) {
            if ((children == null ? void 0 : children.type) === 'a') {
                throw Object.defineProperty(new Error('Invalid <Link> with <a> child. Please remove <a> or use <Link legacyBehavior>.\nLearn more: https://nextjs.org/docs/messages/invalid-new-link-with-extra-anchor'), "__NEXT_ERROR_CODE", {
                    value: "E209",
                    enumerable: false,
                    configurable: true
                });
            }
        }
    }
    const childRef = legacyBehavior ? child && typeof child === 'object' && child.ref : forwardedRef;
    // Use a callback ref to attach an IntersectionObserver to the anchor tag on
    // mount. In the future we will also use this to keep track of all the
    // currently mounted <Link> instances, e.g. so we can re-prefetch them after
    // a revalidation or refresh.
    const observeLinkVisibilityOnMount = _react.default.useCallback({
        "LinkComponent.useCallback[observeLinkVisibilityOnMount]": (element)=>{
            if (router !== null) {
                linkInstanceRef.current = (0, _links.mountLinkInstance)(element, href, router, fetchStrategy, prefetchEnabled, setOptimisticLinkStatus);
            }
            return ({
                "LinkComponent.useCallback[observeLinkVisibilityOnMount]": ()=>{
                    if (linkInstanceRef.current) {
                        (0, _links.unmountLinkForCurrentNavigation)(linkInstanceRef.current);
                        linkInstanceRef.current = null;
                    }
                    (0, _links.unmountPrefetchableInstance)(element);
                }
            })["LinkComponent.useCallback[observeLinkVisibilityOnMount]"];
        }
    }["LinkComponent.useCallback[observeLinkVisibilityOnMount]"], [
        prefetchEnabled,
        href,
        router,
        fetchStrategy,
        setOptimisticLinkStatus
    ]);
    const mergedRef = (0, _usemergedref.useMergedRef)(observeLinkVisibilityOnMount, childRef);
    const childProps = {
        ref: mergedRef,
        onClick (e) {
            if ("TURBOPACK compile-time truthy", 1) {
                if (!e) {
                    throw Object.defineProperty(new Error('Component rendered inside next/link has to pass click event to "onClick" prop.'), "__NEXT_ERROR_CODE", {
                        value: "E312",
                        enumerable: false,
                        configurable: true
                    });
                }
            }
            if (!legacyBehavior && typeof onClick === 'function') {
                onClick(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onClick === 'function') {
                child.props.onClick(e);
            }
            if (!router) {
                return;
            }
            if (e.defaultPrevented) {
                return;
            }
            linkClicked(e, href, as, linkInstanceRef, replace, scroll, onNavigate);
        },
        onMouseEnter (e) {
            if (!legacyBehavior && typeof onMouseEnterProp === 'function') {
                onMouseEnterProp(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onMouseEnter === 'function') {
                child.props.onMouseEnter(e);
            }
            if (!router) {
                return;
            }
            if ("TURBOPACK compile-time truthy", 1) {
                return;
            }
            //TURBOPACK unreachable
            ;
            const upgradeToDynamicPrefetch = undefined;
        },
        onTouchStart: ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : function onTouchStart(e) {
            if (!legacyBehavior && typeof onTouchStartProp === 'function') {
                onTouchStartProp(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onTouchStart === 'function') {
                child.props.onTouchStart(e);
            }
            if (!router) {
                return;
            }
            if (!prefetchEnabled) {
                return;
            }
            const upgradeToDynamicPrefetch = unstable_dynamicOnHover === true;
            (0, _links.onNavigationIntent)(e.currentTarget, upgradeToDynamicPrefetch);
        }
    };
    // If child is an <a> tag and doesn't have a href attribute, or if the 'passHref' property is
    // defined, we specify the current 'href', so that repetition is not needed by the user.
    // If the url is absolute, we can bypass the logic to prepend the basePath.
    if ((0, _utils.isAbsoluteUrl)(as)) {
        childProps.href = as;
    } else if (!legacyBehavior || passHref || child.type === 'a' && !('href' in child.props)) {
        childProps.href = (0, _addbasepath.addBasePath)(as);
    }
    let link;
    if (legacyBehavior) {
        if ("TURBOPACK compile-time truthy", 1) {
            (0, _erroronce.errorOnce)('`legacyBehavior` is deprecated and will be removed in a future ' + 'release. A codemod is available to upgrade your components:\n\n' + 'npx @next/codemod@latest new-link .\n\n' + 'Learn more: https://nextjs.org/docs/app/building-your-application/upgrading/codemods#remove-a-tags-from-link-components');
        }
        link = /*#__PURE__*/ _react.default.cloneElement(child, childProps);
    } else {
        link = /*#__PURE__*/ (0, _jsxruntime.jsx)("a", {
            ...restProps,
            ...childProps,
            children: children
        });
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(LinkStatusContext.Provider, {
        value: linkStatus,
        children: link
    });
}
const LinkStatusContext = /*#__PURE__*/ (0, _react.createContext)(_links.IDLE_LINK_STATUS);
const useLinkStatus = ()=>{
    return (0, _react.useContext)(LinkStatusContext);
};
function getFetchStrategyFromPrefetchProp(prefetchProp) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        return prefetchProp === null || prefetchProp === 'auto' ? _segmentcache.FetchStrategy.PPR : // (although invalid values should've been filtered out by prop validation in dev)
        _segmentcache.FetchStrategy.Full;
    }
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
} //# sourceMappingURL=link.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "mergeClasses",
    ()=>mergeClasses,
    "toKebabCase",
    ()=>toKebabCase
]);
const toKebabCase = (string)=>string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const mergeClasses = function() {
    for(var _len = arguments.length, classes = new Array(_len), _key = 0; _key < _len; _key++){
        classes[_key] = arguments[_key];
    }
    return classes.filter((className, index, array)=>{
        return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
    }).join(" ").trim();
};
;
 //# sourceMappingURL=utils.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>defaultAttributes
]);
var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
;
 //# sourceMappingURL=defaultAttributes.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/Icon.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>Icon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)");
;
;
;
const Icon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])((param, ref)=>{
    let { color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest } = param;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])("svg", {
        ref,
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeClasses"])("lucide", className),
        ...rest
    }, [
        ...iconNode.map((param)=>{
            let [tag, attrs] = param;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(tag, attrs);
        }),
        ...Array.isArray(children) ? children : [
            children
        ]
    ]);
});
;
 //# sourceMappingURL=Icon.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>createLucideIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/Icon.js [app-client] (ecmascript)");
;
;
;
const createLucideIcon = (iconName, iconNode)=>{
    const Component = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])((param, ref)=>{
        let { className, ...props } = param;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            ref,
            iconNode,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeClasses"])("lucide-".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toKebabCase"])(iconName)), className),
            ...props
        });
    });
    Component.displayName = "".concat(iconName);
    return Component;
};
;
 //# sourceMappingURL=createLucideIcon.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>Users
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Users = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Users", [
    [
        "path",
        {
            d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
            key: "1yyitq"
        }
    ],
    [
        "circle",
        {
            cx: "9",
            cy: "7",
            r: "4",
            key: "nufk8"
        }
    ],
    [
        "path",
        {
            d: "M22 21v-2a4 4 0 0 0-3-3.87",
            key: "kshegd"
        }
    ],
    [
        "path",
        {
            d: "M16 3.13a4 4 0 0 1 0 7.75",
            key: "1da9ce"
        }
    ]
]);
;
 //# sourceMappingURL=users.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Users",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>X
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const X = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("X", [
    [
        "path",
        {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }
    ],
    [
        "path",
        {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }
    ]
]);
;
 //# sourceMappingURL=x.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "X",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "default",
    ()=>Search
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Search = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Search", [
    [
        "circle",
        {
            cx: "11",
            cy: "11",
            r: "8",
            key: "4ej97u"
        }
    ],
    [
        "path",
        {
            d: "m21 21-4.3-4.3",
            key: "1qie3q"
        }
    ]
]);
;
 //# sourceMappingURL=search.js.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Search",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_b32b836a._.js.map