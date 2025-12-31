# **G Markdown Writer**

Markdownで執筆した文章を、**Scrapbox (Cosense)** および **Discord** の記法へリアルタイムで変換・プレビューできる、執筆特化型ウェブアプリケーションです。

## **🌟 特徴**

* **リアルタイム変換**: Markdownを入力すると、即座にScrapboxとDiscordの記法に変換。  
* **シンクロスクロール**: エディタとプレビューのスクロール位置を完全に同期。  
* **高度な履歴管理**: カスタムフックによるUndo/Redo（元に戻す・やり直し）機能。  
* **プラットフォーム最適化**:  
  * **Scrapbox**: ブラケティング記法、リストのタブ変換、見出しの強調変換に対応。  
  * **Discord**: 見出し、太字、ネタバレ防止（||）対応。2000文字制限の自動計算と分割コピー機能付き。  
* **クリーンなUI**: 目に優しいグリーンを基調としたデザイン。Discordプレビューは専用のダークモードを適用。
* **柔軟なエクスポート**: 表示中のタブに合わせて、.md や .txt などの拡張子を動的に選択して保存可能。

## **🛠 技術スタック**

* **Framework**: [Next.js (App Router)](https://nextjs.org/)  
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)  
* **State Management**: React Hooks (useState, useCallback, useRef)  
* **Markdown Rendering**: react-markdown, remark-gfm

## **🚀 はじめに**

### **インストール**

npm install  
\# または  
yarn install

### **開発サーバーの起動**

npm run dev

http://localhost:3000 を開いて使用を開始してください。

## **📂 ディレクトリ構成**

* /app: ページの統合ロジック  
* /components: UIパーツ（Editor, PreviewPane, Header）  
* /hooks: カスタムロジック（履歴管理、スクロール同期）  
* /utils: 変換エンジン（正規表現ロジック）

## **📜 ライセンス**
ライセンスに関する問い合わせは作成者までお願いします。