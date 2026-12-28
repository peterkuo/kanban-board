# kanban-board 接手紀錄

> **狀態：本機已驗收提交，待 GH 發布員單線建倉與 Pages 發布**

## 目標與使用情境

- 產品定位：9 人陪審團公投榜 #045｜生產力與商業辦公｜**極簡看板 Kanban Board**。
- 對標：Trello / Jira / Linear，80/20 純淨核心（免登入、無付費牆、無介面膨脹 → 本機拖拉多欄看板、標籤篩選、一鍵 JSON 匯入匯出）。
- 主要裝置：全裝置 RWD（桌面 `1280×800` 多欄並排滑鼠拖拉與鍵盤快捷鍵；手機 `390×844` 單欄分頁切換、`←`/`→` 一鍵搬移、全控件 ≥ `44×44px`）。
- 產品歸類：(C) 可泛化工具（不標記硬地區限定 `data-region`）；個人離線紀錄型工具。

## 施工前查核與適用條件

- 查核日期：2026-12-26。已閱讀 `webApp/AGENTS.md`、`webapp-kit/AGENTS.md`、`START.md`、`publishing.md`、`docs/TASTE.md`、`languages.md`、`legal.md`、`design.md`。
- 使用者當次明確授權：直接完成實作、自動化測試驗收、本機 Git 首次提交、填妥多語目錄名稱與交接文件（標註待 GH 發布）、登記 Local 清單並釋放鎖。
- **GH 單線解耦**：依鐵律**未執行** `gh repo create`、**未等** `gh-throttle.mjs` 冷卻、**未推送** GitHub、**未改動** `webApps`。
- R053 分享二分：純個人離線任務工具，分享按鈕置於「？」頂端，僅分享工具介紹與網址，絕不洩漏看板卡片。
- R098 / R099：`#toast` 使用 `popover="manual"` Top Layer，支援 5 秒可點擊 **Undo（復原）**（刪卡、移卡、刪欄、匯入合併／覆蓋、重設範例皆可復原）。
- R100：語言選單 `#language` 收於「？」頂端，主頁頂列保持極簡單列（標題＋`v001 · Beta by TaiOne` 純文字＋唯一主強調色 `+ 新增卡片`＋`?`）。
- 捷徑評估：純本機看板工具，不需 Siri 捷徑或 URL 參數帶入私人卡片（不適用 R035 / R038）。
- 多份安裝：iOS / iPadOS 加入主畫面多次各享獨立儲存空間，適合區分不同主題看板；Android Chrome 同一設定檔通常共用本機空間（可搭配 JSON 備份切換）。

## 預覽編號與版號

- `version.js`：`const RELEASE = 'v001';`（嚴守純三位數版號格式）。
- 頁首顯示：`v001 · Beta by TaiOne`（純文字不可點擊、`dir="ltr"`）。
- `offline.html`：由 `node tools/prepare-preview.mjs` 同步產生，無外部依賴、無統計、含完整 MIT 授權與回饋／公開清單白名單連結。

## 檔案分工、資料保存與離線機制

- `index.html`：主頁面、語意化結構、4 個 `<dialog>`（`#helpDialog` 置首以相容 `site.js`）、OG metadata、inline monochrome SVG 圖示。
- `style.css`：無印低彩度米白＋深森林綠設計系統（Design Tokens、零 `@import` / `url()`、零 emoji 圖示、RWD 760px 斷點＋手機分頁＋`prefers-reduced-motion`）。
- `app.js`：完整看板狀態機、HTML5 拖拉＋跨欄插槽排序、手機一鍵 `←`/`→` 搬移、行內快速新增、標籤篩選／關鍵字搜尋、欄位管理（含刪欄搬移卡片）、JSON 匯出匯入驗證（合併／覆蓋預覽）、中英雙語（未改動範例卡隨語系自動更新）、Top Layer Undo Toast、全域錯誤逃生出口；`localStorage` 僅用 `getItem`/`setItem`/`removeItem` 並全包 `try/catch`（相容 `tools/history.mjs` 隔離轉換）。
- `locales.js`：18 語系殼層翻譯（說明、更新、歷史版本、安裝教學、授權與意見許願箱）。
- `site.js` / `download.js` / `versions.js` / `sw.js`：瀏覽器自動查版與安裝版手動更新快取隔離、`Ctrl+S`/`⌘S` 離線單檔下載、按需讀取歷史版本（目前首版 `history/index.json` 為 `[]`）、GoatCounter 嚴格限定 `https://peterkuo.github.io/kanban-board/`。
- `tools/icons.mjs`：自製 180 / 192 / 512 三欄看板 PNG 圖示。
- `tools/verify.mjs` & `tools/history.mjs`：白名單放行精確 `id="feedback"` 與 R042 `id="moreApps"`（`https://peterkuo.github.io/webApps/`）。
- 儲存鍵：`kanban-board.state.v1`（`schemaVersion: 1`）、`kanban-board.language`。

## 18 語系目錄名稱（`tools/directory-names.json`）

- 已全數填妥並通過 `validateDirectoryNames` 驗證（`en`: `Kanban Board`、`zh-TW`: `極簡看板`、`zh-CN`: `极简看板`、`ja`: `カンバンボード`、`ko`: `칸반 보드`、`de`: `Kanban-Tafel` 等共 18 語系）。

## 本機預覽、測試與未來發布資訊

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

- **預定 GitHub 儲存庫**：`peterkuo/kanban-board`（Public，分支 `main`，Pages 來源為 `main` 根目錄）。
- **預定正式網址**：`https://peterkuo.github.io/kanban-board/`
- **GoatCounter 路徑**：`/kanban-board/`（`https://taione.goatcounter.com/count`，僅正式站連線頂層頁可見時計一次）。
- **意見許願箱入口**：`https://peterkuo.github.io/webApps/feedback/?app=kanban-board&v=v001&lang=<lang>`
- **待辦交給「GH 發布員」**：
  1. 單線排隊執行 `gh repo create peterkuo/kanban-board --public`（遵守 75 秒冷卻）。
  2. 推送本機 `main` 分支、設定 GitHub Pages（`main` `/`）、填寫英文 About 與 Website。
  3. 驗收線上首頁、`version.js`、`offline.html`、GoatCounter 路徑與 `history/index.json`。
  4. 投遞 `directory-queue` 同步 `webApps` 公開清單（帶低調 `Beta` 標籤，不標記 `data-region`）與更新 Local `catalog.mjs`。

## 驗收結果（2026-12-26｜本機）

- `node tools/prepare-preview.mjs`：PASS（`v001`＋`offline.html` 同步重建）。
- `node --test tools/verify.mjs`：PASS（19/19 全數通過，0 skip）。
- `webapp-kit/tools/stability-lint.mjs kanban-board --strict`：PASS（0 error / 0 warn）。
- `webapp-kit/tools/stability-smoke.mjs kanban-board`：PASS（5/5 gates：clean-load、corrupt-storage、3 viewports overflow、offline-mode、rapid-clicks）。
- 無頭瀏覽器 E2E（暫存腳本測畢已刪除）：PASS（JS 語法、無寫死根路徑、桌面 `1280×800` Hit-Test 與 3 欄排版、新增／行內新增／標籤篩選／搜尋／`←`/`→` 搬移／HTML5 拖拉／Undo Toast／欄位新增刪除搬移／JSON 匯入驗證與合併復原、`zh-TW` 切換與重整還原、`de`／`ar` RTL 零溢位、手機 `390×844` 零溢位與全按鈕 ≥ 44px、`file://` 直開 `offline.html`；0 `console.error` / `pageerror` / HTTP 4xx+）。
- 待實機驗收：iOS Safari / Android Chrome 主畫面安裝、頂端安全區、軟鍵盤彈出捲動、觸控長按操作、正式站 GoatCounter 入帳。
- 轉正（移除 `Beta`）前待辦：補齊看板本體 18 語系翻譯、執行 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T14:39:18.089Z
- **GitHub 儲存庫**：https://github.com/peterkuo/kanban-board（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/kanban-board/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs kanban-board --sync --queue` 投遞至 `webApps` 待合批收錄。

## 2026-12-28 · v002 跨頁儲存增量

- KANBAN-BOARD-P0-001 以欄與卡片 ID 核對上次讀取、目前看板與本頁差異。比對同父修訂，並對復原快照套用別頁修改。無法合併或無 Web Locks 時提示先匯出 JSON。部署前的舊分頁仍使用原寫法。
- Chrome 桌機、手機直橫向與單檔驗證原例、反序、同時寫、到期日、編輯與復原。兩端空白及預填各 10 輪，含清除、延遲事件和第三頁。19 項自動測試、全站 8 道及專案煙霧通過，靜態 0 錯誤 1 警告。
- [測試範圍](../tools/test-profile.json) 另列待實機，依 R227 r2 限本題獨立增量複驗。P1-001 原級暫緩，未發布。
