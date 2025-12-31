export type TabType = 'md' | 'sb' | 'dc';

export const getConvertedText = (input: string, target: TabType): string => {
    if (!input) return '';
    const lines = input.split('\n');

    // --- Scrapbox (Cosense) 変換ロジック ---
    if (target === 'sb') {
        return lines.map(line => {
            let l = line;
            // 1. リスト階層（スペース2つにつきタブ1つ）
            l = l.replace(/^(\s*)[-*+]\s+/, (m, s) => '\t'.repeat(Math.ceil(s.length / 2) + 1));

            // 2. 見出し (Markdownの#をScrapboxの[* ]系に変換)
            l = l.replace(/^# (.*$)/, '[*** $1]');
            l = l.replace(/^## (.*$)/, '[** $1]');
            l = l.replace(/^### (.*$)/, '[* $1]');

            // 3. ブラケティング装飾
            // 太字 **text** -> [[text]]
            l = l.replace(/\*\*(.*?)\*\*/g, '[* $1]');
            // 斜体 *text* -> [/ text]
            l = l.replace(/\*(.*?)\*/g, '[/ $1]');
            // 打消し ~~text~~ -> [- text]
            l = l.replace(/~~(.*?)~~/g, '[- $1]');

            // 4. リンク [text](url) -> [url text] または [text url]
            l = l.replace(/\[(.*?)\]\((.*?)\)/g, '[$2 $1]');

            return l;
        }).join('\n');
    }

    // --- Discord 変換ロジック ---
    if (target === 'dc') {
        return lines.map(line => {
            let l = line;
            // 1. 見出し (Discord公式対応済みだが、より強調するために整理)
            // Qiita記事に基づき、公式記法を維持しつつ変換

            // 2. ネタバレ (||text||) - Markdownには標準ないが、独自記法として扱う
            // すでに Editor で挿入される想定

            // 3. 引用 (Markdownの > を維持)

            // 4. リスト (Markdownの - / * を維持)

            // 5. リンク装飾 (Discordは [text](url) をサポート)

            return l;
        }).join('\n');
    }

    return input;
};