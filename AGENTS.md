# kanban-board 專案規則

此為獨立的 GitHub Pages 純靜態 Web App（極簡看板 Kanban Board，Top 100 #045）。先讀全域指示指定的共用庫，或相鄰的 `../webapp-kit/AGENTS.md` 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文（台灣）溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes kanban-board`，核對收件匣與適用範圍；無可靠基準時重讀完整原文。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（必先完整讀完第一、二層，絕不擅改真人原話與憲法）、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。
- 討論定案、出現隱性技術取捨、解坑或換題時依共用庫 `docs/KNOWLEDGE.md` 自動記錄重點並定期壓縮；使用者說「`收尾`」時依標準收尾 SOP 執行。
- **新 App 首發 GH 單線解耦**：本專案首發完成本機驗收、乾淨 `git commit`、填妥 `tools/directory-names.json` 與 `docs/HANDOFF.md`（標註待 GH 發布）、登記 Local `catalog.mjs` 並釋放鎖即可；建倉、推送、Pages 啟用與投遞 `directory-queue` 統一交由「**GH 發布員**」單線處理。
- App 交付內容修改後，第一次預覽前執行 `node tools/prepare-preview.mjs` 編版並重建離線單檔，再跑 `node --test tools/verify.mjs` 與 `stability-lint.mjs` / `stability-smoke.mjs`。用 `node tools/preview.mjs` 預覽。

## 新舊 App 交付重點

- 版號用小寫 `v` 加至少三位十進位整數（`version.js` 為純 `const RELEASE = 'v001';`，頁首低調顯示 `v001 · Beta by TaiOne`）。
- 瀏覽器與公開清單開啟自動查版，主畫面獨立安裝版只在「？」按「檢查更新並安裝」時更新；快取隔離，離線 HTML 單檔永不自動更新。
- 保留「？」歷史版本、`by TaiOne` 署名、MIT 授權、意見與許願箱連結（`https://peterkuo.github.io/webApps/feedback/?app=kanban-board&v=...&lang=...`）與「查看 TaiOne 的其他應用程式 ↗」連結。
- `tools/directory-names.json` 已填妥 18 語系名稱。

## 本專案特有規格與例外

- **產品歸類**：(C) 可泛化全球生產力工具（不標記硬地區限定 `data-region`）；個人離線紀錄型工具。
- **80/20 核心範圍**：免登入、零廣告、零外部 CDN；本機多欄看板（桌面拖拉＋手機分頁＋每張卡 `←`／`→` 一鍵搬移）、標籤篩選與關鍵字搜尋、優先度／到期日／備註編輯、欄位新增／改名／排序／刪除（刪欄自動搬移卡片並附 Undo）、JSON 匯出匯入（合併／覆蓋雙模式＋格式驗證）、Top Layer `#toast` 5 秒復原（Undo）。
- **Beta 階段語言說明**：`tools/directory-names.json` 已填妥 18 語系；`locales.js`（說明／更新／歷史／安裝／授權／回饋殼層）完整支援 18 語系；看板主操作區 `APP_COPY` 目前採 `en`＋`zh-TW` 雙語（其餘語系自動回退英文），轉正（移除 `Beta`）前可補齊 18 語系與通過 5 角色黑盒假人驗貨。
- **R053 分享歸類**：純個人本機工具（含私人任務內容），分享按鈕收於「？」頂端，僅分享工具簡介與網址，絕不含看板卡片內容。
