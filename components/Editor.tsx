// components/Editor.tsx
import React, { forwardRef } from 'react';

interface EditorProps {
    text: string;
    setText: (val: string) => void;
    onUndo: () => void;
    onRedo: () => void;
    pointer: number;
    historyLen: number;
    onScroll: () => void;
}

const Editor = forwardRef<HTMLTextAreaElement, EditorProps>(({
    text, setText, onUndo, onRedo, pointer, historyLen, onScroll
}, ref) => {

    const insertSyntax = (before: string, after: string = '') => {
        const el = (ref as React.RefObject<HTMLTextAreaElement>).current;
        if (!el) return;
        const start = el.selectionStart;
        const end = el.selectionEnd;
        const selected = text.substring(start, end);
        const newText = text.substring(0, start) + before + selected + after + text.substring(end);
        setText(newText);
        setTimeout(() => {
            el.focus();
            el.setSelectionRange(start + before.length, end + (before.length + after.length) - after.length);
        }, 10);
    };

    return (
        <section className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-green-200 overflow-hidden">
            <div className="bg-green-50 p-2 border-b border-green-100 flex flex-wrap gap-2 items-center">
                <div className="flex gap-1 pr-2 border-r border-green-200">
                    <button onClick={onUndo} disabled={pointer <= 0} className="btn-editor">↩️</button>
                    <button onClick={onRedo} disabled={pointer >= historyLen - 1} className="btn-editor">↪️</button>
                </div>
                <button onClick={() => insertSyntax('**', '**')} className="btn-editor font-bold">B</button>
                <button onClick={() => insertSyntax('# ')} className="btn-editor">H1</button>
                <button onClick={() => insertSyntax('- ')} className="btn-editor">List</button>
                <button onClick={() => insertSyntax('[', '](url)')} className="btn-editor text-blue-600">Link</button>
            </div>
            <textarea
                ref={ref}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onScroll={onScroll}
                // 文字色を text-slate-800 に、背景を白に固定して視認性向上
                className="flex-1 p-6 outline-none resize-none font-mono text-[15px] leading-relaxed text-slate-800 bg-white"
                placeholder="ここに執筆を開始してください..."
            />
        </section>
    );
});

Editor.displayName = 'Editor';
export default Editor;