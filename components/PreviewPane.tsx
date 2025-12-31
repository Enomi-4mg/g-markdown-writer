// components/PreviewPane.tsx
import React, { forwardRef, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { TabType } from '@/utils/converter';

interface PreviewPaneProps {
    activeTab: TabType;
    setActiveTab: (tab: TabType) => void;
    converted: string;
    onScroll: () => void;
}

const PreviewPane = forwardRef<HTMLDivElement, PreviewPaneProps>(({
    activeTab, setActiveTab, converted, onScroll
}, ref) => {

    // Discord用に2000文字ずつ分割するロジック
    const chunks = useMemo(() => {
        const size = 2000;
        const res = [];
        for (let i = 0; i < converted.length; i += size) {
            res.push(converted.substring(i, i + size));
        }
        return res;
    }, [converted]);

    const copyToClipboard = (text: string, label: string) => {
        navigator.clipboard.writeText(text);
        alert(`${label} をコピーしました！`);
    };

    return (
        <section className={`flex-1 flex flex-col rounded-2xl shadow-sm border overflow-hidden transition-all ${activeTab === 'dc' ? 'bg-[#313338] border-slate-700' :
            activeTab === 'sb' ? 'bg-[#f4f4f4] border-gray-300' : 'bg-white border-green-200'
            }`}>
            {/* 1. タブナビゲーション */}
            <div className={`flex border-b ${activeTab === 'dc' ? 'bg-[#2b2d31] border-slate-800' : 'bg-green-50 border-green-100'}`}>
                {(['md', 'sb', 'dc'] as const).map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-3 text-xs font-bold transition-all ${activeTab === tab
                            ? (activeTab === 'dc' ? 'bg-[#313338] text-white border-b-2 border-indigo-400' : 'bg-white text-green-700 border-b-2 border-green-600')
                            : 'text-gray-400 hover:bg-opacity-50'
                            }`}
                    >
                        {tab === 'md' ? 'MARKDOWN' : tab === 'sb' ? 'SCRAPBOX' : 'DISCORD'}
                    </button>
                ))}
            </div>

            {/* 2. ステータス・アクションバー */}
            <div className={`px-4 py-2 flex items-center border-b text-[11px] font-bold ${activeTab === 'dc' ? 'bg-[#2b2d31] border-slate-800 text-slate-400' : 'bg-white border-gray-100 text-gray-500'
                }`}>
                {/* 左側：文字数（固定幅） */}
                <div className="shrink-0 mr-4 border-r pr-4 border-gray-200 dark:border-slate-700">
                    CHARS: <span className={converted.length > 2000 && activeTab === 'dc' ? 'text-red-400' : ''}>
                        {converted.length}
                    </span>
                    {activeTab === 'dc' && ` / 2000 (${chunks.length})`}
                </div>

                {/* 右側：ボタンエリア（横スクロール可能） */}
                <div className="flex-1 flex gap-2 overflow-x-auto no-scrollbar py-1">
                    {activeTab === 'dc' && chunks.length > 1 ? (
                        chunks.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => copyToClipboard(chunks[i], `Part ${i + 1}`)}
                                className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1 rounded-sm transition-colors whitespace-nowrap"
                            >
                                Copy P{i + 1}
                            </button>
                        ))
                    ) : (
                        <button
                            onClick={() => copyToClipboard(converted, 'All content')}
                            className={`${activeTab === 'dc' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-green-600 hover:bg-green-700'} text-white px-3 py-1 rounded-sm transition-colors whitespace-nowrap`}
                        >
                            Copy All
                        </button>
                    )}
                </div>
            </div>

            {/* 3. プレビュー表示エリア */}
            <div ref={ref} onScroll={onScroll} className="flex-1 p-6 overflow-y-auto relative scroll-smooth">
                {activeTab === 'md' ? (
                    <div className="prose prose-green max-w-none prose-sm text-slate-800">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{converted}</ReactMarkdown>
                    </div>
                ) : (
                    <div className="h-full">
                        <pre className={`whitespace-pre-wrap leading-relaxed ${activeTab === 'dc' ? 'text-[#dbdee1] font-mono text-sm font-medium' : 'text-[#333] font-sans text-[15px] bg-white p-6 rounded-lg shadow-sm border border-gray-200'
                            }`}>
                            {converted}
                        </pre>
                    </div>
                )}
            </div>
        </section>
    );
});

PreviewPane.displayName = 'PreviewPane';
export default PreviewPane;