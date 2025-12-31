// hooks/useHistory.ts
import { useState, useCallback } from 'react';

export function useHistory(initialState: string) {
    const [state, _setState] = useState(initialState);
    const [history, setHistory] = useState([initialState]);
    const [pointer, setPointer] = useState(0);

    const setState = useCallback((nextState: string) => {
        if (nextState === state) return;
        const newHistory = history.slice(0, pointer + 1);
        newHistory.push(nextState);
        setHistory(newHistory);
        setPointer(newHistory.length - 1);
        _setState(nextState);
    }, [history, pointer, state]);

    const undo = () => { if (pointer > 0) { setPointer(pointer - 1); _setState(history[pointer - 1]); } };
    const redo = () => { if (pointer < history.length - 1) { setPointer(pointer + 1); _setState(history[pointer + 1]); } };

    return [state, setState, undo, redo, pointer, history.length] as const;
}