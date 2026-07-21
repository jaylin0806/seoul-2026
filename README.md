# 2026 首爾 6 日 · 隨身手冊

首爾自由行 PWA：每日行程時間軸、美食口袋清單、實用資訊（Naver 地圖、匯率、韓文短句）。
離線可用，手機瀏覽器開啟後可「加入主畫面」當 App 用。

**線上版**：https://jaylin0806.github.io/seoul-2026/

## 結構
- `index.html` / `styles.css` / `app.js` — 介面（韓系雜誌編輯風，支援深淺色）
- `data.js` — 全部行程與美食資料（改行程只要動這個檔）
- `sw.js` — Service Worker（離線快取，stale-while-revalidate）
- `manifest.json` / `icons/` — PWA 設定與圖示

## 更新內容
編輯 `data.js` 後 commit push 即可；使用者重開一次會自動拿到新版。
大改版時把 `sw.js` 的 `CACHE` 版本號 +1。
