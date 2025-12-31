// app/page.tsx
'use client';

import React, { useState } from 'react';
import { useHistory } from '@/hooks/useHistory';
import { useSyncScroll } from '@/hooks/useSyncScroll';
import { getConvertedText, TabType } from '@/utils/converter';
import Header from '@/components/Header';
import Editor from '@/components/Editor';
import PreviewPane from '@/components/PreviewPane';

export default function DocumentToolPage() {
  // 1. 状態管理（履歴・タブ）
  const [text, setText, undo, redo, pointer, historyLen] = useHistory('');
  const [activeTab, setActiveTab] = useState<TabType>('md');

  // 2. スクロール同期
  const { editorRef, previewRef, handleScroll } = useSyncScroll();

  // 3. 変換ロジック
  const converted = getConvertedText(text, activeTab);

  return (
    <div className="h-screen bg-green-50 flex flex-col font-sans overflow-hidden">
      {/* 共通ヘッダー */}
      <Header
        onReset={() => setText('')}
        converted={converted}
        activeTab={activeTab}
      />

      <main className="flex-1 flex flex-col md:flex-row overflow-hidden p-4 gap-4">
        {/* 左側：エディタ */}
        <Editor
          ref={editorRef}
          text={text}
          setText={setText}
          onUndo={undo}
          onRedo={redo}
          pointer={pointer}
          historyLen={historyLen}
          onScroll={() => handleScroll('editor')}
        />

        {/* 右側：プレビューパネル */}
        <PreviewPane
          ref={previewRef}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          converted={converted}
          onScroll={() => handleScroll('preview')}
        />
      </main>

      {/* ステータスバー（シンプル版） */}
      <footer className="bg-gray-50 px-4 py-1 border-t border-gray-100 text-[10px] font-mono text-gray-400 flex justify-between">
        <span>SYNC SCROLL ENABLED</span>
        <span>{text.length} chars</span>
      </footer>

      <style jsx global>{`
        .btn-editor { 
          @apply w-8 h-8 flex items-center justify-center bg-white border border-green-200 rounded text-xs text-gray-600 hover:bg-green-100 hover:border-green-300 transition-all active:scale-95 disabled:opacity-30; 
        }
      `}</style>
    </div>
  );
}