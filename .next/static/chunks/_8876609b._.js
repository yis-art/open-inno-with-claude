(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "aiCategoryIcons",
    ()=>aiCategoryIcons,
    "aiCategoryNames",
    ()=>aiCategoryNames,
    "difficultyColors",
    ()=>difficultyColors,
    "difficultyDots",
    ()=>difficultyDots,
    "difficultyNames",
    ()=>difficultyNames,
    "sdgColors",
    ()=>sdgColors,
    "sdgNames",
    ()=>sdgNames,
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
    'rag-search': 'RAG/검색 고도화',
    'agent-automation': '에이전트/자동화',
    'data-analysis': '데이터 분석/인사이트',
    'matching-algorithm': '매칭/추천 알고리즘',
    'document-processing': '문서 처리/분석',
    'research-development': 'R&D/신기술 연구',
    'customer-experience': '고객 경험 개선',
    'education-training': 'AI 교육/컨설팅'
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.js [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/target.js [app-client] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
function TopicCard(param) {
    let { topic } = param;
    const difficultyColor = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["difficultyColors"][topic.difficulty];
    const primarySDG = topic.sdgs[0]; // 주요 SDG
    const primarySDGColor = primarySDG ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sdgColors"][primarySDG] : 'bg-gray-500';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: "/topics/".concat(topic.id),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer h-full",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative w-full h-48 bg-gray-200 overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: topic.imageUrl,
                            alt: topic.title,
                            className: "absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        }, void 0, false, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 29,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 bg-black bg-opacity-20"
                        }, void 0, false, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 34,
                            columnNumber: 11
                        }, this),
                        topic.deadline && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute top-3 right-3 px-3 py-1 rounded-full bg-red-500 text-white text-xs font-medium shadow-md",
                            children: "마감 임박"
                        }, void 0, false, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 38,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/TopicCard.tsx",
                    lineNumber: 28,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col flex-1 p-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-1.5 text-sm text-gray-600 mb-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aiCategoryIcons"][topic.aiCategory]
                                }, void 0, false, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aiCategoryNames"][topic.aiCategory]
                                }, void 0, false, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 49,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 47,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-block px-3 py-1 rounded-full text-white text-xs font-semibold ".concat(primarySDGColor),
                                children: topic.companyName
                            }, void 0, false, {
                                fileName: "[project]/components/TopicCard.tsx",
                                lineNumber: 54,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 53,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors",
                            children: topic.title
                        }, void 0, false, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 60,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm text-gray-600 mb-4 line-clamp-2",
                            children: topic.tagline
                        }, void 0, false, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 65,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-xs font-semibold text-gray-700 mb-2",
                                    children: "기여 SDGs"
                                }, void 0, false, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-1.5",
                                    children: [
                                        topic.sdgs.slice(0, 3).map((sdg)=>{
                                            const sdgNumber = sdg.split('-')[1];
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "px-2 py-1 rounded text-white text-xs font-semibold ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sdgColors"][sdg]),
                                                title: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sdgNames"][sdg],
                                                children: [
                                                    "SDG ",
                                                    sdgNumber
                                                ]
                                            }, sdg, true, {
                                                fileName: "[project]/components/TopicCard.tsx",
                                                lineNumber: 76,
                                                columnNumber: 19
                                            }, this);
                                        }),
                                        topic.sdgs.length > 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "px-2 py-1 text-xs text-gray-500",
                                            children: [
                                                "+",
                                                topic.sdgs.length - 3
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 86,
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
                            lineNumber: 70,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2 mb-4 pb-4 border-b border-gray-100",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                                            className: "w-4 h-4 text-gray-400 flex-shrink-0"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 97,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-gray-600",
                                            children: "복잡도:"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 98,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-medium ".concat(difficultyColor),
                                            children: [
                                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["difficultyDots"][topic.difficulty],
                                                " ",
                                                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["difficultyNames"][topic.difficulty]
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 99,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 96,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                            className: "w-4 h-4 text-gray-400 flex-shrink-0"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 106,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-gray-600",
                                            children: "팀 규모:"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 107,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-medium text-gray-900",
                                            children: topic.teamSize
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 108,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 105,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-start gap-2 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                                            className: "w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 113,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-gray-600",
                                            children: "필요 기술:"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 114,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-1",
                                            children: [
                                                topic.requiredSkills.slice(0, 3).map((skill, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-full",
                                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["skillNames"][skill]
                                                    }, index, false, {
                                                        fileName: "[project]/components/TopicCard.tsx",
                                                        lineNumber: 117,
                                                        columnNumber: 19
                                                    }, this)),
                                                topic.requiredSkills.length > 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs text-gray-400",
                                                    children: [
                                                        "+",
                                                        topic.requiredSkills.length - 3
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/TopicCard.tsx",
                                                    lineNumber: 125,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 115,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 112,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                            className: "w-4 h-4 text-gray-400 flex-shrink-0"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 134,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-gray-600",
                                            children: "기간:"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 135,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-medium text-gray-900",
                                            children: topic.duration
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 136,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 133,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 94,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-yellow-500",
                                            children: "💡"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 143,
                                            columnNumber: 15
                                        }, this),
                                        "지원 항목"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 142,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-1",
                                    children: [
                                        topic.supportItems.slice(0, 2).map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "flex items-start gap-1.5 text-xs text-gray-600",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                        className: "w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TopicCard.tsx",
                                                        lineNumber: 149,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: item.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/TopicCard.tsx",
                                                        lineNumber: 150,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, item.id, true, {
                                                fileName: "[project]/components/TopicCard.tsx",
                                                lineNumber: 148,
                                                columnNumber: 17
                                            }, this)),
                                        topic.supportItems.length > 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "text-xs text-gray-400 ml-5",
                                            children: [
                                                "외 ",
                                                topic.supportItems.length - 2,
                                                "개"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 154,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 146,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 141,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between mt-auto pt-3 border-t border-gray-100",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1.5 text-sm text-gray-500",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 164,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: topic.interestedCount
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 165,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 163,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm font-medium text-blue-600 group-hover:text-blue-700 flex items-center gap-1",
                                    children: [
                                        "자세히 보기",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "group-hover:translate-x-1 transition-transform",
                                            children: "→"
                                        }, void 0, false, {
                                            fileName: "[project]/components/TopicCard.tsx",
                                            lineNumber: 169,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/TopicCard.tsx",
                                    lineNumber: 167,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TopicCard.tsx",
                            lineNumber: 162,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/TopicCard.tsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/TopicCard.tsx",
            lineNumber: 26,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/TopicCard.tsx",
        lineNumber: 25,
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
    const sdgs = [
        'sdg-1',
        'sdg-2',
        'sdg-3',
        'sdg-4',
        'sdg-5',
        'sdg-6',
        'sdg-7',
        'sdg-8',
        'sdg-9',
        'sdg-10',
        'sdg-11',
        'sdg-12',
        'sdg-13',
        'sdg-14',
        'sdg-15',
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

__turbopack_context__.v(JSON.parse("[{\"id\":\"workvisa-ai-matching\",\"companyName\":\"워크비자\",\"companyId\":\"workvisa\",\"sdgs\":[\"sdg-8\",\"sdg-10\"],\"aiCategory\":\"matching-algorithm\",\"aiCategoryName\":\"매칭/추천 알고리즘\",\"title\":\"외국인 구인구직 AI 매칭 시스템 고도화\",\"tagline\":\"이력서-채용공고 데이터 기반 정교한 매칭 알고리즘 및 비자 상담 자동화\",\"background\":\"외국인의 구인구직을 위해 반드시 취업비자가 필요합니다. 현재 플랫폼 내에는 외국인 이력서 데이터와 기업 채용 데이터를 대규모로 보유하고 있으며, 이를 활용해 더욱 정교한 매칭 프로세스를 구축하고자 합니다.\",\"currentStatus\":\"기존 매칭 시스템이 있으나, AI 기반 고도화가 필요합니다. 특히 비자 유형, 기업 요건 등을 빠르게 분석하여 정확한 판단을 제공하는 시스템이 필요합니다.\",\"expectedOutcome\":\"외국인 고용 분야에서 취업매칭과 비자발급 부분에서 정확도 높은 AI 매칭 시스템 구축. 비자 상담(변호사·행정사) 분야를 AI 기반으로 자동화하여 전문가들의 업무 생산성 향상\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"data-analysis\",\"api-development\"],\"duration\":\"3-4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"이력서 및 채용 데이터 제공\"},{\"id\":\"2\",\"description\":\"API 접근 권한\"},{\"id\":\"3\",\"description\":\"비자 전문가 자문\"},{\"id\":\"4\",\"description\":\"Claude API 크레딧 지원\"}],\"provider\":{\"organization\":\"워크비자\",\"contact\":\"고경우 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":12,\"isVerified\":true,\"deadline\":\"2026-02-28\"},{\"id\":\"textway-rag-personalization\",\"companyName\":\"텍스트웨이\",\"companyId\":\"textway\",\"sdgs\":[\"sdg-4\",\"sdg-9\"],\"aiCategory\":\"rag-search\",\"aiCategoryName\":\"RAG/검색 고도화\",\"title\":\"개인화된 RAG 기술 협업 프로젝트\",\"tagline\":\"텍스트웨이 개인화 태그 매칭 기법과 Anthropic RAG 기술 결합\",\"background\":\"Claude 역시 RAG를 사용하고 있고, 아주 우수한 품질임을 알고 있습니다. 개인화된 답변을 만들기 위해 텍스트웨이 만의 개인화된 태그 매칭 기법과 앤트로픽의 RAG 기술에 대해 협업하고 싶습니다.\",\"currentStatus\":\"자체 개인화 태그 시스템을 보유하고 있으나, RAG 성능 고도화가 필요합니다.\",\"expectedOutcome\":\"개인화 품질 향상, RAG 정확도 개선, 사용자 만족도 증가\",\"difficulty\":\"advanced\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"rag\",\"nlp\",\"prompt-engineering\"],\"duration\":\"2-3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"개인화 태그 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"기술 멘토링\"}],\"provider\":{\"organization\":\"텍스트웨이\",\"contact\":\"유승민 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":18,\"isVerified\":true,\"deadline\":\"2026-02-15\"},{\"id\":\"zikida-legal-doc-analysis\",\"companyName\":\"지키다\",\"companyId\":\"zikida\",\"sdgs\":[\"sdg-16\"],\"aiCategory\":\"document-processing\",\"aiCategoryName\":\"문서 처리/분석\",\"title\":\"Legal Document Analysis 인사이트 연구\",\"tagline\":\"법률 문서 분석 AI 시스템 구축을 위한 인사이트 및 성공사례 연구\",\"background\":\"Legal Document Analysis 관련 insight나 성공사례가 있으면 조언을 듣고 싶습니다. 저희는 법률 문서를 대규모로 처리하며, AI를 활용한 분석 시스템을 고도화하고자 합니다.\",\"currentStatus\":\"기본적인 문서 처리 시스템은 있으나, AI 기반 심화 분석 기능이 필요합니다.\",\"expectedOutcome\":\"법률 문서 자동 분석, 핵심 정보 추출, 리스크 식별 자동화\",\"difficulty\":\"advanced\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"nlp\",\"python\",\"document-processing\",\"rag\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"샘플 법률 문서 제공\"},{\"id\":\"2\",\"description\":\"법률 전문가 자문\"},{\"id\":\"3\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"지키다\",\"contact\":\"김진환 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":15,\"isVerified\":true},{\"id\":\"slunchfactory-food-automation\",\"companyName\":\"슬런치팩토리\",\"companyId\":\"slunchfactory\",\"sdgs\":[\"sdg-2\",\"sdg-12\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"생성형 AI 기반 HACCP 식품개발 자동화\",\"tagline\":\"비건/친환경 식품 분야 데이터 분석 및 공정 자동화 모델링\",\"background\":\"슬런치팩토리는 생성형 AI 기반의 소규모 HACCP 식품개발·운영 자동화에 깊은 관심을 가지고 있습니다. Claude와의 협업을 통해 보다 고도화된 데이터 분석, 제품 추천 알고리즘 개선, 공정 자동화 모델링 등에서 시너지를 기대하고 있습니다.\",\"currentStatus\":\"기본적인 식품 개발 프로세스가 있으나, AI 기반 자동화가 필요합니다. 특히 비건·친환경 식품 분야의 다양한 소비 패턴을 더 정교하게 이해하기 위해 AI 모델 기반의 인사이트 지원이 필요합니다.\",\"expectedOutcome\":\"식품 개발 시간 단축, 소비자 패턴 분석 정확도 향상, 공정 자동화를 통한 효율성 증대\",\"difficulty\":\"intermediate\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\",\"api-development\"],\"duration\":\"3-4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"식품 개발 데이터 제공\"},{\"id\":\"2\",\"description\":\"HACCP 전문가 멘토링\"},{\"id\":\"3\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"슬런치팩토리\",\"contact\":\"이현아 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-17\",\"interestedCount\":9,\"isVerified\":true,\"deadline\":\"2026-03-31\"},{\"id\":\"ainb-drug-discovery\",\"companyName\":\"AinB\",\"companyId\":\"ainb\",\"sdgs\":[\"sdg-3\",\"sdg-9\"],\"aiCategory\":\"research-development\",\"aiCategoryName\":\"R&D/신기술 연구\",\"title\":\"AI 기반 신약 발굴 Agent 개발 프로젝트\",\"tagline\":\"Claude와 AlphaEvolve, Coscientist 같은 Agent로 신약 발굴 협업\",\"background\":\"Claude와 AlphaEvolve, Coscientist와 같은 Agent나 신약 발굴에 사용할 수 있는 방향으로 협업하고 싶습니다.\",\"currentStatus\":\"신약 발굴 연구를 진행 중이며, AI Agent를 활용한 자동화 및 효율화가 필요합니다.\",\"expectedOutcome\":\"신약 후보 물질 발견 시간 단축, AI Agent 기반 연구 자동화, 연구 생산성 향상\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"research-development\",\"api-development\"],\"duration\":\"4-5개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"연구 데이터 제공\"},{\"id\":\"2\",\"description\":\"생명과학 전문가 자문\"},{\"id\":\"3\",\"description\":\"Claude API 크레딧\"},{\"id\":\"4\",\"description\":\"공동 연구 환경 제공\"}],\"provider\":{\"organization\":\"AinB\",\"contact\":\"박은영 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-18\",\"interestedCount\":21,\"isVerified\":true},{\"id\":\"mindfulconnect-agent-consulting\",\"companyName\":\"마인드풀커넥트\",\"companyId\":\"mindfulconnect\",\"sdgs\":[\"sdg-3\",\"sdg-4\"],\"aiCategory\":\"education-training\",\"aiCategoryName\":\"AI 교육/컨설팅\",\"title\":\"에이전트 구축 컨설팅 및 교육 프로그램\",\"tagline\":\"AI 에이전트 구축을 위한 실무 컨설팅 및 교육\",\"background\":\"에이전트 구축 컨설팅/교육을 통해 실무자들이 AI Agent를 효과적으로 활용할 수 있도록 지원하고자 합니다.\",\"currentStatus\":\"에이전트 구축 교육 프로그램 개발 단계입니다.\",\"expectedOutcome\":\"실무자 AI 역량 강화, 에이전트 활용도 증가, 생산성 향상\",\"difficulty\":\"beginner\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"prompt-engineering\",\"python\",\"api-development\"],\"duration\":\"2개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"교육 자료 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"마인드풀커넥트\",\"contact\":\"루 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":7,\"isVerified\":true},{\"id\":\"angelswing-ax-cases\",\"companyName\":\"엔젤스윙\",\"companyId\":\"angelswing\",\"sdgs\":[\"sdg-9\",\"sdg-11\"],\"aiCategory\":\"customer-experience\",\"aiCategoryName\":\"고객 경험 개선\",\"title\":\"AX(Agent Experience) 관련 사례 연구\",\"tagline\":\"AI를 활용한 고객 경험 개선 사례 및 인사이트\",\"background\":\"AX관련 사례들을 듣고 싶습니다. 드론 데이터 분석 플랫폼을 운영하며 고객 경험을 AI로 개선하고자 합니다.\",\"currentStatus\":\"고객 경험 개선을 위한 AI 활용 방안을 모색 중입니다.\",\"expectedOutcome\":\"고객 만족도 향상, AI 기반 고객 지원 시스템 구축\",\"difficulty\":\"intermediate\",\"teamSize\":\"2명\",\"requiredSkills\":[\"nlp\",\"prompt-engineering\",\"data-analysis\"],\"duration\":\"2개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"고객 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"엔젤스윙\",\"contact\":\"박원녕 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":11,\"isVerified\":true},{\"id\":\"cnrikorea-ai-training\",\"companyName\":\"탄소중립연구원\",\"companyId\":\"cnrikorea\",\"sdgs\":[\"sdg-13\",\"sdg-4\"],\"aiCategory\":\"education-training\",\"aiCategoryName\":\"AI 교육/컨설팅\",\"title\":\"실무 현장 AI 도구 활용 교육 및 가이드\",\"tagline\":\"AI 할루시네이션 대응 및 실무 산출물 생성 교육\",\"background\":\"현재 실무 현장에서 AI 도구를 활용할 때, AI의 한계와 할루시네이션 리스크에 대한 이해 부족, 텍스트 외 산출물 활용 능력 부족 등의 어려움이 있습니다.\",\"currentStatus\":\"AI 도구 활용 교육 프로그램이 필요하며, 특히 엑셀, PDF, 이미지 등 실무에서 즉시 사용 가능한 형태의 산출물 생성 방법을 숙지하지 못하고 있습니다.\",\"expectedOutcome\":\"실무 생산성 향상, AI 신뢰성 판단 능력 강화, 산출물 품질 개선\",\"difficulty\":\"beginner\",\"teamSize\":\"2명\",\"requiredSkills\":[\"prompt-engineering\",\"data-analysis\"],\"duration\":\"1-2개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"교육 자료 및 가이드 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"탄소중립연구원\",\"contact\":\"이민 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":6,\"isVerified\":true},{\"id\":\"uniquegood-claude-services\",\"companyName\":\"유니크굿컴퍼니\",\"companyId\":\"uniquegood\",\"sdgs\":[\"sdg-9\",\"sdg-12\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"Claude 기반 다양한 서비스 개발 프로젝트\",\"tagline\":\"Claude를 활용한 여러 서비스 개발 및 확장\",\"background\":\"Claude를 사용한 여러 서비스들을 더 적극적으로 개발하고 싶습니다. 다양한 분야에서 Claude를 활용한 자동화 및 서비스 개발을 진행하고자 합니다.\",\"currentStatus\":\"서비스 아이디어 기획 단계이며, Claude API 활용 방안을 모색 중입니다.\",\"expectedOutcome\":\"신규 서비스 출시, 업무 자동화, 사용자 경험 개선\",\"difficulty\":\"intermediate\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"api-development\",\"frontend\",\"backend\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"기술 멘토링\"}],\"provider\":{\"organization\":\"유니크굿컴퍼니\",\"contact\":\"송인혁 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":8,\"isVerified\":true},{\"id\":\"60hz-claude-code-usage\",\"companyName\":\"식스티헤르츠\",\"companyId\":\"60hz\",\"sdgs\":[\"sdg-7\",\"sdg-13\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"Claude Code 활용 다양화 프로젝트\",\"tagline\":\"사내 Claude Code 활용도 증대 및 다양한 방식의 활용\",\"background\":\"사내에서 클로드 코드를 많이 사용하고 있기 때문에, 여러 기회로 크레딧을 많이 지원해주셔서 다양한 방식으로 활용할 수 있도록 도와주시면 좋겠습니다.\",\"currentStatus\":\"Claude Code를 활발히 사용 중이며, 추가 활용 방안을 모색하고 있습니다.\",\"expectedOutcome\":\"개발 생산성 향상, 코드 품질 개선, 팀 협업 효율성 증대\",\"difficulty\":\"beginner\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"frontend\",\"backend\"],\"duration\":\"2개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"식스티헤르츠\",\"contact\":\"김종규 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":5,\"isVerified\":true},{\"id\":\"constacts-adhd-agent\",\"companyName\":\"컨스택츠코리아\",\"companyId\":\"constacts\",\"sdgs\":[\"sdg-3\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"성인 ADHD를 위한 AI Agent 'Arota' 고도화\",\"tagline\":\"Claude API 기반 성인 ADHD 지원 에이전트 운영 및 개선\",\"background\":\"저희는 이미 Claude API를 이용해서, 성인ADHD를 위한 AI Agent인 Arota를 운영하고 있습니다. 앞으로 Claude 차원에서 다양한 스콜라십 프로그램이 마련되면 더욱 좋을 것 같습니다.\",\"currentStatus\":\"Arota 서비스를 운영 중이며, 고도화 및 확장이 필요합니다.\",\"expectedOutcome\":\"ADHD 사용자 지원 품질 향상, 서비스 확장, 사용자 만족도 증가\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"nlp\",\"prompt-engineering\",\"api-development\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"의료 전문가 자문\"}],\"provider\":{\"organization\":\"컨스택츠코리아\",\"contact\":\"서기슬 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":14,\"isVerified\":true},{\"id\":\"revation-service-integration\",\"companyName\":\"리베이션\",\"companyId\":\"revation\",\"sdgs\":[\"sdg-9\",\"sdg-12\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"리베이션 서비스에 Claude 모델 탑재 기회\",\"tagline\":\"리베이션의 서비스·데이터에 Claude 모델 통합\",\"background\":\"향후 리베이션의 서비스·데이터에 Claude 모델을 탑재할 수 있는 기회가 마련되었으면 좋겠습니다.\",\"currentStatus\":\"서비스 고도화를 위한 AI 모델 통합을 계획 중입니다.\",\"expectedOutcome\":\"서비스 품질 향상, AI 기반 기능 추가, 사용자 경험 개선\",\"difficulty\":\"intermediate\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"api-development\",\"backend\",\"frontend\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"기술 지원\"}],\"provider\":{\"organization\":\"리베이션\",\"contact\":\"이민성 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":10,\"isVerified\":true},{\"id\":\"airorder-service-improvement\",\"companyName\":\"에어오더\",\"companyId\":\"airorder\",\"sdgs\":[\"sdg-9\",\"sdg-12\"],\"aiCategory\":\"customer-experience\",\"aiCategoryName\":\"고객 경험 개선\",\"title\":\"AI 기반 서비스 개발 향상 프로젝트\",\"tagline\":\"Claude 지원을 통한 서비스 개발 품질 개선\",\"background\":\"지원해주시는 것으로도 서비스 개발 향상에 큰 도움이 될 것 같습니다. AI를 활용하여 서비스 품질을 개선하고자 합니다.\",\"currentStatus\":\"서비스 개발 및 개선 작업을 진행 중입니다.\",\"expectedOutcome\":\"서비스 품질 향상, 개발 속도 증가, 사용자 만족도 개선\",\"difficulty\":\"beginner\",\"teamSize\":\"2명\",\"requiredSkills\":[\"python\",\"api-development\",\"frontend\"],\"duration\":\"2개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"에어오더\",\"contact\":\"김영진 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":4,\"isVerified\":true},{\"id\":\"saesol-usecase-sharing\",\"companyName\":\"새솔테크\",\"companyId\":\"saesol\",\"sdgs\":[\"sdg-7\",\"sdg-13\"],\"aiCategory\":\"education-training\",\"aiCategoryName\":\"AI 교육/컨설팅\",\"title\":\"Claude 활용 가이드 및 Use Case 공유\",\"tagline\":\"실무 활용 가이드와 다양한 사용 사례 연구\",\"background\":\"활용가이드 혹은 Usecase를 공유해주시면 좋겠습니다. 다양한 산업 분야에서의 Claude 활용 사례를 학습하고자 합니다.\",\"currentStatus\":\"Claude 활용 방안을 모색 중입니다.\",\"expectedOutcome\":\"AI 활용 역량 강화, 업무 효율성 증대\",\"difficulty\":\"beginner\",\"teamSize\":\"2명\",\"requiredSkills\":[\"prompt-engineering\"],\"duration\":\"1개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"활용 가이드 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"새솔테크\",\"contact\":\"한준혁 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":3,\"isVerified\":true},{\"id\":\"myorange-ai-integration\",\"companyName\":\"마이오렌지\",\"companyId\":\"myorange\",\"sdgs\":[\"sdg-3\",\"sdg-9\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"AI 기반 서비스 자동화 및 개선\",\"tagline\":\"마이오렌지 플랫폼에 AI 자동화 기능 추가\",\"background\":\"마이오렌지 플랫폼의 사용자 경험 개선 및 자동화를 위해 AI 기술을 도입하고자 합니다.\",\"currentStatus\":\"AI 통합을 위한 초기 기획 단계입니다.\",\"expectedOutcome\":\"사용자 경험 개선, 업무 자동화, 서비스 품질 향상\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"api-development\",\"nlp\"],\"duration\":\"2-3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"기술 멘토링\"}],\"provider\":{\"organization\":\"마이오렌지\",\"contact\":\"조성도 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":7,\"isVerified\":true},{\"id\":\"schneitech-tech-innovation\",\"companyName\":\"슈니테크\",\"companyId\":\"schneitech\",\"sdgs\":[\"sdg-9\",\"sdg-12\"],\"aiCategory\":\"research-development\",\"aiCategoryName\":\"R&D/신기술 연구\",\"title\":\"AI 기술 혁신 및 연구개발\",\"tagline\":\"신기술 연구 및 AI 기반 혁신 프로젝트\",\"background\":\"슈니테크의 기술 혁신을 위해 AI 기술을 활용한 R&D를 진행하고자 합니다.\",\"currentStatus\":\"연구개발 프로젝트 기획 단계입니다.\",\"expectedOutcome\":\"신기술 개발, 혁신 가속화, 경쟁력 강화\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"research-development\"],\"duration\":\"4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"연구 환경 제공\"}],\"provider\":{\"organization\":\"슈니테크\",\"contact\":\"정승호 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":13,\"isVerified\":true},{\"id\":\"missiondriven-impact-analysis\",\"companyName\":\"미션드리븐\",\"companyId\":\"missiondriven\",\"sdgs\":[\"sdg-9\",\"sdg-17\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"임팩트 데이터 분석 및 인사이트 도출\",\"tagline\":\"AI 기반 임팩트 측정 및 분석 시스템\",\"background\":\"사회적 임팩트를 측정하고 분석하기 위해 AI 기술을 활용하고자 합니다.\",\"currentStatus\":\"임팩트 측정 방법론 개발 중입니다.\",\"expectedOutcome\":\"임팩트 측정 정확도 향상, 데이터 기반 의사결정 지원\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"임팩트 데이터 제공\"}],\"provider\":{\"organization\":\"미션드리븐\",\"contact\":\"김진수 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":16,\"isVerified\":true},{\"id\":\"vuilder-construction-ai\",\"companyName\":\"빌드코퍼레이션\",\"companyId\":\"vuilder\",\"sdgs\":[\"sdg-9\",\"sdg-11\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"건설 데이터 AI 분석 및 최적화\",\"tagline\":\"건설 프로젝트 데이터 기반 AI 인사이트\",\"background\":\"건설 현장 데이터를 AI로 분석하여 프로젝트 최적화 및 효율성 증대를 목표로 합니다.\",\"currentStatus\":\"데이터 수집 및 분석 시스템 구축 중입니다.\",\"expectedOutcome\":\"프로젝트 효율성 증대, 비용 절감, 안전성 향상\",\"difficulty\":\"intermediate\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"건설 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"빌드코퍼레이션\",\"contact\":\"이준호 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":9,\"isVerified\":true},{\"id\":\"aply-hr-automation\",\"companyName\":\"어플라이\",\"companyId\":\"aply\",\"sdgs\":[\"sdg-8\",\"sdg-10\"],\"aiCategory\":\"matching-algorithm\",\"aiCategoryName\":\"매칭/추천 알고리즘\",\"title\":\"AI 기반 HR 매칭 시스템\",\"tagline\":\"구직자-기업 매칭 알고리즘 고도화\",\"background\":\"구직자와 기업 간의 매칭을 AI로 고도화하여 채용 효율성을 높이고자 합니다.\",\"currentStatus\":\"매칭 알고리즘 개선 작업 중입니다.\",\"expectedOutcome\":\"매칭 정확도 향상, 채용 성공률 증가\",\"difficulty\":\"advanced\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"data-analysis\",\"api-development\"],\"duration\":\"3-4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"HR 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"어플라이\",\"contact\":\"이건우 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":11,\"isVerified\":true},{\"id\":\"needs-customer-insights\",\"companyName\":\"니즈\",\"companyId\":\"needs\",\"sdgs\":[\"sdg-9\",\"sdg-12\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"고객 니즈 분석 AI 시스템\",\"tagline\":\"고객 데이터 기반 니즈 분석 및 인사이트 도출\",\"background\":\"고객 데이터를 AI로 분석하여 숨겨진 니즈를 발견하고 제품/서비스를 개선하고자 합니다.\",\"currentStatus\":\"고객 데이터 수집 및 분석 시스템을 구축 중입니다.\",\"expectedOutcome\":\"고객 이해도 향상, 제품/서비스 개선, 고객 만족도 증가\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"nlp\",\"machine-learning\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"고객 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"니즈\",\"contact\":\"박상호 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":8,\"isVerified\":true},{\"id\":\"onclev-platform-ai\",\"companyName\":\"온클레브\",\"companyId\":\"onclev\",\"sdgs\":[\"sdg-4\",\"sdg-9\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"교육 플랫폼 AI 자동화\",\"tagline\":\"온라인 교육 플랫폼의 AI 기반 자동화 및 개인화\",\"background\":\"교육 플랫폼에 AI를 접목하여 학습자 맞춤형 콘텐츠 추천 및 학습 지원을 자동화하고자 합니다.\",\"currentStatus\":\"AI 통합을 위한 시스템 설계 중입니다.\",\"expectedOutcome\":\"학습 효과 증대, 개인화된 학습 경험 제공, 운영 효율성 향상\",\"difficulty\":\"intermediate\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"api-development\",\"nlp\"],\"duration\":\"3-4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"학습 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"교육 전문가 자문\"}],\"provider\":{\"organization\":\"온클레브\",\"contact\":\"이재원 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":12,\"isVerified\":true},{\"id\":\"recl-recycling-optimization\",\"companyName\":\"리클\",\"companyId\":\"recl\",\"sdgs\":[\"sdg-12\",\"sdg-13\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"재활용 데이터 분석 및 최적화\",\"tagline\":\"AI 기반 재활용 프로세스 최적화 및 효율성 증대\",\"background\":\"재활용 데이터를 AI로 분석하여 수거 경로 최적화 및 재활용률 증대를 목표로 합니다.\",\"currentStatus\":\"데이터 수집 및 분석 모델 개발 중입니다.\",\"expectedOutcome\":\"재활용률 증가, 운영 비용 절감, 환경 임팩트 증대\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"재활용 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"리클\",\"contact\":\"양수빈 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":10,\"isVerified\":true},{\"id\":\"earlypay-fintech-ai\",\"companyName\":\"얼리페이\",\"companyId\":\"earlypay\",\"sdgs\":[\"sdg-8\",\"sdg-10\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"핀테크 데이터 분석 및 리스크 관리\",\"tagline\":\"AI 기반 신용 분석 및 리스크 예측\",\"background\":\"핀테크 서비스의 신용 분석과 리스크 관리를 AI로 고도화하고자 합니다.\",\"currentStatus\":\"AI 모델 개발 및 테스트 중입니다.\",\"expectedOutcome\":\"신용 평가 정확도 향상, 리스크 감소, 서비스 확대\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"data-analysis\"],\"duration\":\"4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"금융 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"금융 전문가 자문\"}],\"provider\":{\"organization\":\"얼리페이\",\"contact\":\"장환성 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":17,\"isVerified\":true},{\"id\":\"laniakia-space-data\",\"companyName\":\"라니아키아\",\"companyId\":\"laniakia\",\"sdgs\":[\"sdg-9\",\"sdg-13\"],\"aiCategory\":\"research-development\",\"aiCategoryName\":\"R&D/신기술 연구\",\"title\":\"우주 데이터 분석 AI 연구\",\"tagline\":\"인공위성 데이터 기반 AI 분석 시스템\",\"background\":\"우주 및 위성 데이터를 AI로 분석하여 환경 모니터링 및 예측 모델을 개발하고자 합니다.\",\"currentStatus\":\"연구 개발 초기 단계이며, AI 모델 설계 중입니다.\",\"expectedOutcome\":\"환경 모니터링 정확도 향상, 예측 모델 개발, 신규 서비스 출시\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"data-analysis\",\"computer-vision\"],\"duration\":\"4-5개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"위성 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"연구 환경 지원\"}],\"provider\":{\"organization\":\"라니아키아\",\"contact\":\"김진형 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":19,\"isVerified\":true},{\"id\":\"greenribbon-mental-health-ai\",\"companyName\":\"그린리본\",\"companyId\":\"greenribbon\",\"sdgs\":[\"sdg-3\"],\"aiCategory\":\"agent-automation\",\"aiCategoryName\":\"에이전트/자동화\",\"title\":\"정신건강 지원 AI 챗봇 개발\",\"tagline\":\"AI 기반 정신건강 상담 및 지원 서비스\",\"background\":\"정신건강 지원이 필요한 사용자들에게 AI 챗봇을 통한 초기 상담 및 지원을 제공하고자 합니다.\",\"currentStatus\":\"챗봇 프로토타입 개발 단계입니다.\",\"expectedOutcome\":\"정신건강 접근성 향상, 사용자 지원 품질 개선, 상담 효율성 증대\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"nlp\",\"prompt-engineering\",\"api-development\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"정신건강 전문가 자문\"}],\"provider\":{\"organization\":\"그린리본\",\"contact\":\"천명호 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-13\",\"interestedCount\":13,\"isVerified\":true},{\"id\":\"truevalue-esg-analysis\",\"companyName\":\"트루밸류\",\"companyId\":\"truevalue\",\"sdgs\":[\"sdg-12\",\"sdg-17\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"ESG 데이터 분석 및 평가 시스템\",\"tagline\":\"AI 기반 ESG 평가 및 인사이트 도출\",\"background\":\"기업의 ESG 데이터를 AI로 분석하여 객관적인 평가 및 개선 방안을 도출하고자 합니다.\",\"currentStatus\":\"ESG 평가 모델 개발 중입니다.\",\"expectedOutcome\":\"ESG 평가 정확도 향상, 데이터 기반 개선 방안 제시, 투명성 증대\",\"difficulty\":\"advanced\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\"],\"duration\":\"3-4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"ESG 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"ESG 전문가 자문\"}],\"provider\":{\"organization\":\"트루밸류\",\"contact\":\"정주영 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":14,\"isVerified\":true},{\"id\":\"mushn-sustainable-food\",\"companyName\":\"머쉬앤\",\"companyId\":\"mushn\",\"sdgs\":[\"sdg-2\",\"sdg-12\"],\"aiCategory\":\"research-development\",\"aiCategoryName\":\"R&D/신기술 연구\",\"title\":\"지속가능 식품 연구 AI 지원\",\"tagline\":\"AI 기반 지속가능 식품 개발 및 연구\",\"background\":\"지속가능한 식품 개발을 위해 AI를 활용한 연구 및 제품 개발을 진행하고자 합니다.\",\"currentStatus\":\"연구 개발 초기 단계입니다.\",\"expectedOutcome\":\"신제품 개발 가속화, 지속가능성 향상, 시장 경쟁력 강화\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"연구 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"머쉬앤\",\"contact\":\"정지현 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":6,\"isVerified\":true},{\"id\":\"futureconnect-smart-logistics\",\"companyName\":\"퓨처커넥트\",\"companyId\":\"futureconnect\",\"sdgs\":[\"sdg-9\",\"sdg-11\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"스마트 물류 AI 최적화\",\"tagline\":\"AI 기반 물류 경로 최적화 및 효율성 증대\",\"background\":\"물류 데이터를 AI로 분석하여 배송 경로 최적화 및 운영 효율성을 높이고자 합니다.\",\"currentStatus\":\"AI 모델 개발 및 테스트 중입니다.\",\"expectedOutcome\":\"배송 시간 단축, 운영 비용 절감, 고객 만족도 향상\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"data-analysis\"],\"duration\":\"4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"물류 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"퓨처커넥트\",\"contact\":\"강길모 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":11,\"isVerified\":true},{\"id\":\"codeofnature-biotech-ai\",\"companyName\":\"코드오브네이처\",\"companyId\":\"codeofnature\",\"sdgs\":[\"sdg-3\",\"sdg-9\"],\"aiCategory\":\"research-development\",\"aiCategoryName\":\"R&D/신기술 연구\",\"title\":\"바이오테크 AI 연구 프로젝트\",\"tagline\":\"AI 기반 생명과학 연구 및 신약 개발 지원\",\"background\":\"생명과학 분야에서 AI를 활용한 연구 및 신약 개발을 가속화하고자 합니다.\",\"currentStatus\":\"연구 프로젝트 기획 및 초기 개발 단계입니다.\",\"expectedOutcome\":\"연구 효율성 증대, 신약 개발 가속화, 과학적 발견 증가\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"research-development\",\"data-analysis\"],\"duration\":\"4-5개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"연구 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"생명과학 전문가 자문\"}],\"provider\":{\"organization\":\"코드오브네이처\",\"contact\":\"박재홍 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":16,\"isVerified\":true},{\"id\":\"mapsea-ocean-data\",\"companyName\":\"Mapsea\",\"companyId\":\"mapsea\",\"sdgs\":[\"sdg-14\",\"sdg-13\"],\"aiCategory\":\"data-analysis\",\"aiCategoryName\":\"데이터 분석/인사이트\",\"title\":\"해양 데이터 AI 분석 시스템\",\"tagline\":\"AI 기반 해양 환경 모니터링 및 예측\",\"background\":\"해양 데이터를 AI로 분석하여 환경 변화를 모니터링하고 예측 모델을 개발하고자 합니다.\",\"currentStatus\":\"데이터 수집 및 분석 시스템 구축 중입니다.\",\"expectedOutcome\":\"해양 환경 모니터링 정확도 향상, 예측 능력 개선, 환경 보호 기여\",\"difficulty\":\"advanced\",\"teamSize\":\"3명\",\"requiredSkills\":[\"python\",\"data-analysis\",\"machine-learning\",\"computer-vision\"],\"duration\":\"4개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"해양 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"}],\"provider\":{\"organization\":\"Mapsea\",\"contact\":\"김지수 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":12,\"isVerified\":true},{\"id\":\"oysterable-accessibility-ai\",\"companyName\":\"오이스터에이블\",\"companyId\":\"oysterable\",\"sdgs\":[\"sdg-10\",\"sdg-11\"],\"aiCategory\":\"customer-experience\",\"aiCategoryName\":\"고객 경험 개선\",\"title\":\"접근성 향상 AI 서비스\",\"tagline\":\"AI 기반 장애인 접근성 개선 솔루션\",\"background\":\"장애인의 디지털 접근성을 향상시키기 위해 AI 기술을 활용하고자 합니다.\",\"currentStatus\":\"접근성 개선 솔루션 개발 중입니다.\",\"expectedOutcome\":\"디지털 접근성 향상, 사용자 경험 개선, 포용성 증대\",\"difficulty\":\"intermediate\",\"teamSize\":\"2-3명\",\"requiredSkills\":[\"python\",\"nlp\",\"computer-vision\",\"api-development\"],\"duration\":\"3개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"Claude API 크레딧\"},{\"id\":\"2\",\"description\":\"접근성 전문가 자문\"}],\"provider\":{\"organization\":\"오이스터에이블\",\"contact\":\"배태관 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":15,\"isVerified\":true},{\"id\":\"cosmoslab-space-tech\",\"companyName\":\"코스모스랩\",\"companyId\":\"cosmoslab\",\"sdgs\":[\"sdg-9\",\"sdg-17\"],\"aiCategory\":\"research-development\",\"aiCategoryName\":\"R&D/신기술 연구\",\"title\":\"우주 기술 AI 연구 프로젝트\",\"tagline\":\"AI 기반 우주 기술 연구 및 개발\",\"background\":\"우주 기술 분야에서 AI를 활용한 혁신적인 연구 및 개발을 진행하고자 합니다.\",\"currentStatus\":\"연구 프로젝트 초기 기획 단계입니다.\",\"expectedOutcome\":\"우주 기술 혁신, 연구 효율성 증대, 신기술 개발\",\"difficulty\":\"advanced\",\"teamSize\":\"3-4명\",\"requiredSkills\":[\"python\",\"machine-learning\",\"research-development\",\"data-analysis\"],\"duration\":\"5개월\",\"supportItems\":[{\"id\":\"1\",\"description\":\"연구 데이터 제공\"},{\"id\":\"2\",\"description\":\"Claude API 크레딧\"},{\"id\":\"3\",\"description\":\"연구 환경 지원\"}],\"provider\":{\"organization\":\"코스모스랩\",\"contact\":\"이주혁 대표\"},\"imageUrl\":\"https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop\",\"registeredAt\":\"2025-11-14\",\"interestedCount\":18,\"isVerified\":true}]"));}),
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
                            children: "Quests for Impact Family"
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
]);

//# sourceMappingURL=_8876609b._.js.map