# kanban-board 專案知識庫

> 最後壓縮日期：2026-12-26（初版建立）
> 本檔為 `kanban-board` 專案專屬知識（隨專案 Git 保存，換任何 AI 皆可無痛接手）。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 9 人陪審團公投榜 #045：作為 Trello / Jira / Linear 的 80/20 純淨替代品，提供免登入、零廣告、3 秒即開、100% 本機離線可用的拖拉式多欄看板、標籤篩選與 JSON 備份。

### 🏛️ 不可動憲法原則
- 100% 純前端靜態網頁（零後端、零外部 CDN、零付費牆與廣告）。
- 資料與設定嚴格保留於本機瀏覽器，絕不夾帶卡片內容至網址、分享文字或統計。
- 新 App 首發採 GH 單線解耦：本開發對話不建倉、不推送，待「GH 發布員」單線處理。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-26`：「直接依專業判斷完成實作、自動化測試驗收、本機 Git 首次提交、填妥多語目錄名稱與交接文件（標註待 GH 發布）、登記 Local 清單並釋放鎖，無需中途停下詢問『要開始實做嗎？』或『要不要 git？』。」

## 💡 第二層：給人看的技術真相與決策依據

- `2026-12-26`｜手機版欄位呈現｜在 `390×844` 窄螢幕採用「頂部分頁膠囊切換＋每張卡 `←`/`→` 一鍵搬移」而非多欄水平捲動；代價是手機一次只看一欄，好處是零水平溢位、單手大拇指好按、與 iOS 手勢零衝突。未來若實測需要，可評估加裝橫向滑動切換。
- `2026-12-26`｜雙語與 18 語系分工｜Beta 期看板操作文案採 `en`＋`zh-TW`（`APP_COPY`），其餘語系平滑回退英文；`locales.js` 殼層與 `tools/directory-names.json` 已完整備齊 18 語系。
- `2026-12-26`｜HTML5 拖拉與觸控裝置｜桌面滑鼠支援完整跨欄與同欄上下排序拖拉；觸控／鍵盤裝置一律可透過卡片上的 `←`／`→` 按鈕或編輯彈窗切換欄位完成全部操作，避免 iOS Safari 拖拉相容坑。
- `2026-12-26`｜`tools/history.mjs` 儲存隔離限制｜`history.mjs` 僅自動改寫 `localStorage.getItem/setItem/removeItem(`，禁止出現其他裸 `localStorage` 字樣（含註解），因此 `app.js` 嚴格遵守該介面。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- `2026-12-26`｜R053 分享入口｜屬純個人本機任務工具，分享鈕放於「？」頂端，僅分享工具介紹與網址。
- `2026-12-26`｜R098/R099 復原機制｜移卡、刪卡、刪欄、JSON 合併／覆蓋、重設範例一律保留狀態快照，於 Top Layer `#toast` 提供 5 秒可點擊 Undo。

### 踩坑與解法
- `2026-12-26`｜`offline.html` 不可含 `location.reload`｜`tools/verify.mjs` 嚴禁離線單檔出現 `location.reload`；錯誤逃生列「重新載入」改用 `history.go(0)` 解決。
- `2026-12-26`｜德國目錄名不可與 slug 同字｜`Kanban-Board` 被 `directory-names.mjs` 視為等於專案代號 `kanban-board`，改用道地德文 `Kanban-Tafel`。
- `2026-12-26`｜`verify.mjs` 與 R042 `moreApps` 白名單｜在 `tools/verify.mjs` 與 `tools/history.mjs` 精確放行 `id="moreApps"` (`https://peterkuo.github.io/webApps/`) 並保留 `id="feedback"` 白名單。
- `2026-12-26`｜手機 `+` 新增欄分頁觸控寬度｜`.mobile-tab-add` 補上 `min-width: var(--tap-min)` 與 `justify-content: center`，確保 `390×844` 全按鈕 ≥ `44×44px`。

### 🚫 故意不做／已否決方案
- 不加入註冊、雲端同步、團隊協作權限、甘特圖或子任務樹（守住 80/20 極簡核心）。
- 不引用任何外部字型、CSS 或 JS CDN（確保零依賴與離線長存）。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無）
## 領域與參考關係

欄與卡片均按 ID 核對，跨頁各自新增須同時保留。復原時也比對另一頁變更，遇同卡異動、替換或過期清除則停寫，提示匯出本頁 JSON。

```knowledge-links
{
  "app":"kanban-board",
  "domain":"文字／資料",
  "secondary":["看板與本機儲存"],
  "families":["KNOWLEDGE-TEXT-DATA"],
  "links":[{"source":"list-match","version":"v004","type":"reference","align":"同父修訂碰撞偵測與鎖內等待跨頁通知","triggers":["storage","R204"],"differences":[]}]
}
```
