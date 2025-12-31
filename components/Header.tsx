// components/Header.tsx
import React, { useState, useEffect } from 'react';
import { TabType } from '@/utils/converter';

interface HeaderProps {
    onReset: () => void;
    converted: string;
    activeTab: TabType;
}

const Header: React.FC<HeaderProps> = ({ onReset, converted, activeTab }) => {
    const [extension, setExtension] = useState('.txt');

    // タブが切り替わったとき、デフォルトの拡張子を推奨のものに変更
    useEffect(() => {
        if (activeTab === 'md') setExtension('.md');
        else setExtension('.txt');
    }, [activeTab]);

    const downloadFile = () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([converted], { type: 'text/plain' }));
        // activeTabをファイル名に含め、選択された拡張子で保存
        a.download = `export-${activeTab}-${new Date().getTime()}${extension}`;
        a.click();
    };

    return (
        <header className="bg-green-700 text-white p-3 flex justify-between items-center shadow-sm shrink-0">
            <h1 className="font-bold flex items-center gap-2 text-lg">
                <span className="bg-white text-green-700 px-2 py-0.5 rounded text-sm">G</span>
                Markdown Writer
            </h1>
            <div className="flex gap-4 items-center">
                <button onClick={onReset} className="text-xs font-medium hover:text-red-300 transition opacity-80">Reset</button>

                {/* 拡張子選択ドロップダウン */}
                <div className="flex items-center bg-green-800 rounded-full pl-3 pr-1 py-1 border border-green-600">
                    <span className="text-[10px] font-bold text-green-300 mr-2 uppercase">Format</span>
                    <select
                        value={extension}
                        onChange={(e) => setExtension(e.target.value)}
                        className="bg-transparent text-xs font-bold outline-none cursor-pointer mr-2"
                    >
                        <option value=".txt" className="text-gray-800">.txt</option>
                        <option value=".md" className="text-gray-800">.md</option>
                    </select>
                    <button
                        onClick={downloadFile}
                        className="bg-green-500 hover:bg-green-400 text-white px-4 py-1 rounded-full text-xs font-bold transition-colors"
                    >
                        Export
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;