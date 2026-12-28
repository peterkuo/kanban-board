'use strict';

(() => {
  const APP_ID = 'kanban-board';
  const STATE_KEY = 'kanban-board.state.v1';
  const LANG_KEY = 'kanban-board.language';
  const SCHEMA_VERSION = 1;
  const MAX_COLUMNS = 16;
  const MAX_CARDS = 600;
  const MAX_TAGS_PER_CARD = 8;

  const PRESET_TAGS = [
    { key: 'planning', tone: 0, en: 'Planning', 'zh-TW': '規劃' },
    { key: 'design', tone: 1, en: 'Design', 'zh-TW': '設計' },
    { key: 'build', tone: 2, en: 'Build', 'zh-TW': '開發' },
    { key: 'bug', tone: 5, en: 'Bug', 'zh-TW': '修正' },
    { key: 'docs', tone: 4, en: 'Docs', 'zh-TW': '文件' },
    { key: 'idea', tone: 3, en: 'Idea', 'zh-TW': '靈感' }
  ];

  const APP_COPY = {
    en: {
      appTitle: 'Kanban Board',
      newCard: 'New card',
      searchPlaceholder: 'Search cards or tags…',
      clearSearch: 'Clear search',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      addColumn: 'Add column',
      allTags: 'All',
      cardCount: '{shown} of {total} cards',
      cardCountSimple: '{total} cards',
      cardCountOne: '1 card',
      emptyColumn: 'No cards yet.',
      emptyFiltered: 'No matching cards.',
      addCardInline: 'Add a card',
      addBtn: 'Add',
      cancel: 'Cancel',
      saveCard: 'Save card',
      saveColumn: 'Save column',
      editCard: 'Edit card',
      deleteCard: 'Delete card',
      editColumn: 'Edit column',
      deleteColumn: 'Delete column',
      columnNameLabel: 'Column name',
      columnNamePlaceholder: 'e.g. Review',
      moveLeft: '← Move left',
      moveRight: 'Move right →',
      moveCardLeft: 'Move card to previous column',
      moveCardRight: 'Move card to next column',
      columnMenuLabel: 'Column settings',
      quickAddLabel: 'Add card to this column',
      fieldTitle: 'Title',
      fieldNotes: 'Notes',
      fieldColumn: 'Column',
      fieldDue: 'Due date',
      fieldPriority: 'Priority',
      fieldTags: 'Tags',
      titlePlaceholder: 'What needs to be done?',
      notesPlaceholder: 'Optional details, links, or checklist notes…',
      customTagPlaceholder: 'Add a custom tag',
      prioLow: 'Low',
      prioNormal: 'Normal',
      prioHigh: 'High',
      overdue: 'Overdue',
      backupHeading: 'Board data & backup',
      backupNote: 'All boards stay strictly in this browser. Export a JSON file regularly to back up or move between devices.',
      resetSample: 'Reset sample board',
      shareApp: 'Share link',
      shareCopied: 'Share text copied.',
      shareText: 'Kanban Board — minimalist offline multi-column board with drag and drop, tag filtering, and JSON backup.',
      shareFailed: 'Could not copy link. Copy the address bar instead.',
      tipsHeading: 'Quick guide',
      tipMove: 'Move cards by <strong>drag and drop</strong> on desktop, or tap the <strong>← / → buttons</strong> on any card.',
      tipFilter: 'Use the <strong>search bar</strong> and <strong>tag chips</strong> to narrow focus. Click a column title to rename, reorder, or delete it.',
      tipKeys: 'Shortcuts: <strong>N</strong> new card, <strong>/</strong> search, <strong>?</strong> help, <strong>Esc</strong> close, <strong>Ctrl+S / ⌘S</strong> offline file.',
      importPreviewTitle: 'Import JSON backup',
      importSummaryText: 'Found {cols} columns and {cards} cards in this backup file.',
      importMerge: 'Merge into current board',
      importReplace: 'Replace current board',
      importInvalid: 'Invalid backup file. Choose a valid Kanban Board JSON export.',
      importMerged: 'Backup merged.',
      importReplaced: 'Backup restored.',
      exportDone: 'JSON backup downloaded.',
      cardCreated: 'Card added.',
      cardSaved: 'Card updated.',
      cardDeleted: 'Card deleted.',
      cardMoved: 'Moved to {col}.',
      colCreated: 'Column added.',
      colSaved: 'Column updated.',
      colDeleted: 'Column removed. Cards moved to {col}.',
      colDeletedLast: 'Keep at least one column.',
      colDeleteMoveHint: 'Deleting this column moves its {n} card(s) to “{target}”.',
      colDeleteEmptyHint: 'This column is empty and can be removed safely.',
      colLimitReached: 'Maximum {max} columns reached.',
      cardLimitReached: 'Maximum {max} cards reached.',
      sampleReset: 'Sample board restored.',
      undo: 'Undo',
      undone: 'Change undone.',
      saveBlocked: 'Not saved. Keep this tab open and export JSON before reloading the latest board.',
      storageWarn: 'Browser storage is unavailable; changes apply to this session only.',
      errorBanner: 'Something went wrong. Your saved data is safe.',
      reload: 'Reload',
      moreApps: 'View TaiOne’s other apps ↗'
    },
    'zh-TW': {
      appTitle: '極簡看板',
      newCard: '新增卡片',
      searchPlaceholder: '搜尋卡片或標籤…',
      clearSearch: '清除搜尋',
      exportJson: '匯出 JSON',
      importJson: '匯入 JSON',
      addColumn: '新增欄位',
      allTags: '全部',
      cardCount: '顯示 {shown} / {total} 張',
      cardCountSimple: '{total} 張卡片',
      cardCountOne: '1 張卡片',
      emptyColumn: '尚無卡片。',
      emptyFiltered: '沒有符合的卡片。',
      addCardInline: '新增卡片',
      addBtn: '新增',
      cancel: '取消',
      saveCard: '儲存卡片',
      saveColumn: '儲存欄位',
      editCard: '編輯卡片',
      deleteCard: '刪除卡片',
      editColumn: '編輯欄位',
      deleteColumn: '刪除欄位',
      columnNameLabel: '欄位名稱',
      columnNamePlaceholder: '例如：待審核',
      moveLeft: '← 向左移',
      moveRight: '向右移 →',
      moveCardLeft: '移至上一欄',
      moveCardRight: '移至下一欄',
      columnMenuLabel: '欄位設定',
      quickAddLabel: '在此欄新增卡片',
      fieldTitle: '標題',
      fieldNotes: '備註',
      fieldColumn: '所屬欄位',
      fieldDue: '到期日',
      fieldPriority: '優先度',
      fieldTags: '標籤',
      titlePlaceholder: '接下來要完成什麼？',
      notesPlaceholder: '選填細節、連結或備忘事項…',
      customTagPlaceholder: '輸入自訂標籤',
      prioLow: '低',
      prioNormal: '中',
      prioHigh: '高',
      overdue: '已逾期',
      backupHeading: '看板資料與備份',
      backupNote: '所有看板內容僅保存在本機瀏覽器中。建議定期匯出 JSON 檔案作為備份或跨裝置轉移。',
      resetSample: '重設範例看板',
      shareApp: '分享連結',
      shareCopied: '已複製分享內容。',
      shareText: '極簡看板 — 免登入、零廣告、可離線使用的多欄拖拉看板，支援標籤篩選與 JSON 備份。',
      shareFailed: '無法自動複製，請手動複製網址列。',
      tipsHeading: '快速操作指南',
      tipMove: '桌面版可直接<strong>拖拉卡片</strong>跨欄或排序；手機或鍵盤可點卡片上的<strong>← / → 按鈕</strong>快速搬移。',
      tipFilter: '透過<strong>搜尋列</strong>與<strong>標籤篩選</strong>聚焦當下任務。點擊欄位標題可改名、移動順序或刪除欄位。',
      tipKeys: '快捷鍵：<strong>N</strong> 新增卡片、<strong>/</strong> 搜尋、<strong>?</strong> 說明、<strong>Esc</strong> 關閉、<strong>Ctrl+S / ⌘S</strong> 存離線單檔。',
      importPreviewTitle: '匯入 JSON 備份',
      importSummaryText: '此備份包含 {cols} 個欄位與 {cards} 張卡片。',
      importMerge: '合併至目前看板',
      importReplace: '覆蓋目前看板',
      importInvalid: '備份檔格式無效，請選擇極簡看板匯出的 JSON 檔案。',
      importMerged: '已合併備份資料。',
      importReplaced: '已還原備份資料。',
      exportDone: '已下載 JSON 備份檔。',
      cardCreated: '已新增卡片。',
      cardSaved: '已更新卡片。',
      cardDeleted: '已刪除卡片。',
      cardMoved: '已移至「{col}」。',
      colCreated: '已新增欄位。',
      colSaved: '已更新欄位。',
      colDeleted: '已刪除欄位，卡片已移至「{col}」。',
      colDeletedLast: '至少須保留一個欄位。',
      colDeleteMoveHint: '刪除此欄後，裡面的 {n} 張卡片會自動移至「{target}」。',
      colDeleteEmptyHint: '此欄位目前沒有卡片，可安全刪除。',
      colLimitReached: '最多可建立 {max} 個欄位。',
      cardLimitReached: '最多可建立 {max} 張卡片。',
      sampleReset: '已還原範例看板。',
      undo: '復原',
      undone: '已復原變更。',
      saveBlocked: '未能儲存。請保留本頁並先匯出 JSON，再重載最新看板。',
      storageWarn: '瀏覽器目前無法寫入儲存空間，變更僅保留於本次開啟。',
      errorBanner: '發生非預期錯誤，已儲存的資料不受影響。',
      reload: '重新載入',
      moreApps: '查看 TaiOne 的其他應用程式 ↗'
    }
  };

  const SAMPLE_COLUMNS = [
    { id: 'col-todo', sampleKey: 'todo', en: 'To Do', 'zh-TW': '待辦' },
    { id: 'col-doing', sampleKey: 'doing', en: 'In Progress', 'zh-TW': '進行中' },
    { id: 'col-done', sampleKey: 'done', en: 'Done', 'zh-TW': '已完成' }
  ];

  function isoOffset(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function createSampleState(uiLang) {
    const langKey = uiLang === 'zh-TW' ? 'zh-TW' : 'en';
    const tagOf = key => PRESET_TAGS.find(t => t.key === key)[langKey];
    const items = [
      {
        id: 'card-1', columnId: 'col-todo', priority: 'high', due: isoOffset(2), tagKeys: ['planning'],
        sampleKey: 'c1',
        enTitle: 'Plan weekly priorities', zhTitle: '整理本週優先事項',
        enNotes: 'Pick 3 key outcomes before starting new tasks.', zhNotes: '開工前先挑出 3 件最關鍵的完成目標。'
      },
      {
        id: 'card-2', columnId: 'col-todo', priority: 'normal', due: '', tagKeys: ['design'],
        sampleKey: 'c2',
        enTitle: 'Review mobile spacing and tap targets', zhTitle: '檢查手機版間距與觸控區',
        enNotes: 'Verify column tabs and buttons feel comfortable one-handed.', zhNotes: '確認分頁切換與常用按鈕單手好按。'
      },
      {
        id: 'card-3', columnId: 'col-todo', priority: 'low', due: '', tagKeys: ['docs'],
        sampleKey: 'c3',
        enTitle: 'Update release checklist', zhTitle: '補齊上線前檢查清單',
        enNotes: 'Export a backup snapshot before major changes.', zhNotes: '大型異動前先匯出一份 JSON 備份。'
      },
      {
        id: 'card-4', columnId: 'col-doing', priority: 'high', due: isoOffset(1), tagKeys: ['build'],
        sampleKey: 'c4',
        enTitle: 'Try dragging cards across columns', zhTitle: '試試跨欄拖拉卡片',
        enNotes: 'On mobile, tap ← or → on any card to move it quickly.', zhNotes: '手機版可點卡片上的 ← / → 按鈕快速移動。'
      },
      {
        id: 'card-5', columnId: 'col-doing', priority: 'normal', due: '', tagKeys: ['build', 'idea'],
        sampleKey: 'c5',
        enTitle: 'Test tag filtering and search', zhTitle: '體驗標籤篩選與搜尋',
        enNotes: 'Combine a search keyword with any tag chip above.', zhNotes: '可同時搭配搜尋關鍵字與上方標籤篩選。'
      },
      {
        id: 'card-6', columnId: 'col-done', priority: 'normal', due: '', tagKeys: ['planning'],
        sampleKey: 'c6',
        enTitle: 'Keep workflow clean and focused', zhTitle: '保持流程純粹極簡',
        enNotes: 'Zero sign-up, zero ads, instant local persistence.', zhNotes: '免登入、零廣告、本機即時保存。'
      },
      {
        id: 'card-7', columnId: 'col-done', priority: 'low', due: '', tagKeys: ['docs'],
        sampleKey: 'c7',
        enTitle: 'Verify offline single-file backup', zhTitle: '確認離線單檔可獨立運作',
        enNotes: 'Press Ctrl+S / ⌘S anytime to save a portable HTML copy.', zhNotes: '隨時可按 Ctrl+S / ⌘S 另存離線 HTML 單檔。'
      }
    ];
    return {
      schemaVersion: SCHEMA_VERSION,
      columns: SAMPLE_COLUMNS.map(c => ({
        id: c.id,
        title: c[langKey],
        sampleKey: c.sampleKey
      })),
      cards: items.map(item => ({
        id: item.id,
        columnId: item.columnId,
        title: langKey === 'zh-TW' ? item.zhTitle : item.enTitle,
        notes: langKey === 'zh-TW' ? item.zhNotes : item.enNotes,
        priority: item.priority,
        due: item.due,
        tags: item.tagKeys.map(tagOf),
        sampleKey: item.sampleKey
      }))
    };
  }

  const SAMPLE_CARD_MAP = new Map([
    ['c1', { enTitle: 'Plan weekly priorities', zhTitle: '整理本週優先事項', enNotes: 'Pick 3 key outcomes before starting new tasks.', zhNotes: '開工前先挑出 3 件最關鍵的完成目標。', tagKeys: ['planning'] }],
    ['c2', { enTitle: 'Review mobile spacing and tap targets', zhTitle: '檢查手機版間距與觸控區', enNotes: 'Verify column tabs and buttons feel comfortable one-handed.', zhNotes: '確認分頁切換與常用按鈕單手好按。', tagKeys: ['design'] }],
    ['c3', { enTitle: 'Update release checklist', zhTitle: '補齊上線前檢查清單', enNotes: 'Export a backup snapshot before major changes.', zhNotes: '大型異動前先匯出一份 JSON 備份。', tagKeys: ['docs'] }],
    ['c4', { enTitle: 'Try dragging cards across columns', zhTitle: '試試跨欄拖拉卡片', enNotes: 'On mobile, tap ← or → on any card to move it quickly.', zhNotes: '手機版可點卡片上的 ← / → 按鈕快速移動。', tagKeys: ['build'] }],
    ['c5', { enTitle: 'Test tag filtering and search', zhTitle: '體驗標籤篩選與搜尋', enNotes: 'Combine a search keyword with any tag chip above.', zhNotes: '可同時搭配搜尋關鍵字與上方標籤篩選。', tagKeys: ['build', 'idea'] }],
    ['c6', { enTitle: 'Keep workflow clean and focused', zhTitle: '保持流程純粹極簡', enNotes: 'Zero sign-up, zero ads, instant local persistence.', zhNotes: '免登入、零廣告、本機即時保存。', tagKeys: ['planning'] }],
    ['c7', { enTitle: 'Verify offline single-file backup', zhTitle: '確認離線單檔可獨立運作', enNotes: 'Press Ctrl+S / ⌘S anytime to save a portable HTML copy.', zhNotes: '隨時可按 Ctrl+S / ⌘S 另存離線 HTML 單檔。', tagKeys: ['docs'] }]
  ]);

  const el = id => document.getElementById(id);

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }

  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch {}
  }

  function uid(prefix) {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return prefix + '-' + crypto.randomUUID().slice(0, 8);
    }
    return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  function cloneState(s) {
    return {
      schemaVersion: SCHEMA_VERSION,
      columns: s.columns.map(c => ({ ...c })),
      cards: s.cards.map(c => ({ ...c, tags: [...c.tags] }))
    };
  }

  function cleanStr(val, maxLen) {
    if (typeof val !== 'string') return '';
    return val.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '').trim().slice(0, maxLen);
  }

  function sanitizeDate(val) {
    if (typeof val !== 'string') return '';
    const trimmed = val.trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : '';
  }

  function sanitizePriority(val) {
    return val === 'high' || val === 'low' ? val : 'normal';
  }

  function sanitizeTags(raw) {
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    const out = [];
    for (const item of raw) {
      const t = cleanStr(item, 24);
      if (!t) continue;
      const key = t.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(t);
      if (out.length >= MAX_TAGS_PER_CARD) break;
    }
    return out;
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    if (!Array.isArray(raw.columns) || !Array.isArray(raw.cards)) return null;
    const cols = [];
    const colIds = new Set();
    for (const col of raw.columns) {
      if (!col || typeof col !== 'object') continue;
      const title = cleanStr(col.title, 40);
      if (!title) continue;
      let id = cleanStr(col.id, 60);
      if (!id || colIds.has(id)) id = uid('col');
      colIds.add(id);
      const cleanCol = { id, title };
      if (typeof col.sampleKey === 'string' && SAMPLE_COLUMNS.some(s => s.sampleKey === col.sampleKey)) {
        cleanCol.sampleKey = col.sampleKey;
      }
      cols.push(cleanCol);
      if (cols.length >= MAX_COLUMNS) break;
    }
    if (!cols.length) return null;

    const fallbackColId = cols[0].id;
    const cards = [];
    const cardIds = new Set();
    for (const card of raw.cards) {
      if (!card || typeof card !== 'object') continue;
      const title = cleanStr(card.title, 120);
      if (!title) continue;
      let id = cleanStr(card.id, 60);
      if (!id || cardIds.has(id)) id = uid('card');
      cardIds.add(id);
      const colId = colIds.has(card.columnId) ? card.columnId : fallbackColId;
      const cleanCard = {
        id,
        columnId: colId,
        title,
        notes: cleanStr(card.notes, 1500),
        priority: sanitizePriority(card.priority),
        due: sanitizeDate(card.due),
        tags: sanitizeTags(card.tags)
      };
      if (typeof card.sampleKey === 'string' && SAMPLE_CARD_MAP.has(card.sampleKey)) {
        cleanCard.sampleKey = card.sampleKey;
      }
      cards.push(cleanCard);
      if (cards.length >= MAX_CARDS) break;
    }
    return { schemaVersion: SCHEMA_VERSION, columns: cols, cards };
  }

  // Language state
  const languageSelect = el('language');
  let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
  choice ||= matchLanguage(safeGet(LANG_KEY));

  function activeLang() {
    return choice || detectLanguage(navigator.languages, navigator.language);
  }

  function uiLang() {
    return activeLang() === 'zh-TW' ? 'zh-TW' : 'en';
  }

  function str(key, vars) {
    const dict = APP_COPY[uiLang()];
    let text = Object.hasOwn(dict, key) ? dict[key] : (APP_COPY.en[key] ?? key);
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        text = text.replaceAll('{' + k + '}', String(v));
      }
    }
    return text;
  }

  function relabelSampleItems(targetState, langKey) {
    for (const col of targetState.columns) {
      const def = SAMPLE_COLUMNS.find(s => s.sampleKey === col.sampleKey);
      if (def) col.title = def[langKey];
    }
    for (const card of targetState.cards) {
      const def = SAMPLE_CARD_MAP.get(card.sampleKey);
      if (!def) continue;
      card.title = langKey === 'zh-TW' ? def.zhTitle : def.enTitle;
      card.notes = langKey === 'zh-TW' ? def.zhNotes : def.enNotes;
      card.tags = def.tagKeys.map(k => PRESET_TAGS.find(t => t.key === k)[langKey]);
    }
  }

  // Load persisted state safely
  let baseRaw = safeGet(STATE_KEY);
  function loadInitialState() {
    const raw = baseRaw;
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        const normalized = normalizeState(parsed);
        if (normalized) return normalized;
      } catch {}
    }
    return createSampleState(uiLang());
  }

  let state = loadInitialState();
  let activeMobileColId = state.columns[0].id;
  let searchQuery = '';
  let activeTagFilter = '';
  let composerColId = null;
  let editingCardId = null;
  let editingCardPriority = 'normal';
  let editingCardTags = [];
  let editingColumnId = null;
  let pendingImport = null;
  let draggingCardId = null;
  let undoSnapshot = null;
  let toastTimer = 0;

  // Populate language selector
  if (languageSelect) {
    languageSelect.add(new Option('', 'auto'));
    for (const [code, text] of Object.entries(messages)) {
      languageSelect.add(new Option(text.name, code));
    }
  }
  const verNode = el('version');
  if (verNode && typeof RELEASE === 'string') verNode.textContent = RELEASE;

  // Toast with Top Layer popover="manual" + optional Undo
  const toastEl = el('toast');
  const toastMsgEl = el('toastMessage');
  const toastUndoBtn = el('toastUndoBtn');

  function hideToast() {
    clearTimeout(toastTimer);
    toastTimer = 0;
    if (!toastEl) return;
    toastEl.classList.remove('show');
    if (typeof toastEl.hidePopover === 'function') {
      try { if (toastEl.matches(':popover-open')) toastEl.hidePopover(); } catch {}
    }
    undoSnapshot = null;
  }

  function showToast(message, options = {}) {
    if (!toastEl || !toastMsgEl || !toastUndoBtn) return;
    clearTimeout(toastTimer);
    toastMsgEl.textContent = String(message ?? '');
    if (options.undoState) {
      undoSnapshot = options.undoState;
      toastUndoBtn.textContent = str('undo');
      toastUndoBtn.hidden = false;
    } else {
      undoSnapshot = null;
      toastUndoBtn.hidden = true;
    }
    if (typeof toastEl.showPopover === 'function') {
      try { if (toastEl.matches(':popover-open')) toastEl.hidePopover(); } catch {}
      try { toastEl.showPopover(); } catch {}
    }
    toastEl.classList.add('show');
    const ms = options.undoState ? 5000 : (options.durationMs || 1900);
    toastTimer = setTimeout(hideToast, ms);
  }

  if (toastUndoBtn) {
    toastUndoBtn.onclick = () => {
      if (!undoSnapshot) return;
      state = cloneState(undoSnapshot);
      ensureValidMobileCol();
      persistState();
      hideToast();
      renderAll();
      showToast(str('undone'));
    };
  }

  let baseline = cloneState(state);
  let lastWrite = null;
  let pending = false;
  let saving = false;
  let removed = false;
  let replacing = false;
  const settle = () => new Promise(resolve => setTimeout(resolve, 15));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  function reconcileRows(base, local, remote) {
    const original = new Map(base.map(row => [row.id, row]));
    const output = new Map(remote.map(row => [row.id, row]));
    const localIds = new Set(local.map(row => row.id));
    const common = base.filter(row => localIds.has(row.id) && output.has(row.id)).map(row => row.id);
    const order = rows => rows.map(row => row.id).filter(id => common.includes(id));
    const reordered = !same(common, order(local));
    if (reordered && !same(common, order(remote))) throw Error('Order conflict');
    for (const item of local) {
      const old = original.get(item.id);
      const current = output.get(item.id);
      original.delete(item.id);
      if (same(item, old) || same(item, current)) continue;
      if (!same(old, current)) throw Error('Edit conflict');
      output.set(item.id, item);
    }
    for (const [id, old] of original) {
      if (output.has(id) && !same(old, output.get(id))) throw Error('Delete conflict');
      output.delete(id);
    }
    if (!reordered) return [...output.values()];
    const ids = new Set([...localIds, ...output.keys()]);
    return [...ids].filter(id => output.has(id)).map(id => output.get(id));
  }

  function reconcileBoard(base, local, remote) {
    const columns = reconcileRows(base.columns, local.columns, remote.columns);
    const cards = reconcileRows(base.cards, local.cards, remote.cards);
    const ids = new Set(columns.map(c => c.id));
    if (!columns.length || columns.length > MAX_COLUMNS || cards.length > MAX_CARDS ||
        cards.some(c => !ids.has(c.columnId))) throw Error('Incompatible board');
    return { schemaVersion: SCHEMA_VERSION, columns, cards };
  }

  async function persistState(replace = false) {
    replacing ||= replace;
    pending = true;
    if (saving) return;
    saving = true;
    try {
      while (pending) {
        await navigator.locks.request(STATE_KEY, async () => {
          await settle();
          const raw = localStorage.getItem(STATE_KEY);
          if (removed || (!raw && baseRaw)) throw Error('Cleared');
          const changed = raw !== baseRaw;
          if (changed && replacing) throw Error('Stale replacement');
          const disk = raw ? JSON.parse(raw) : null;
          const remote = changed && normalizeState(disk);
          if (changed && !remote) throw Error('Invalid board');
          const merged = changed ? reconcileBoard(baseline, state, remote) : state;
          const undo = changed && undoSnapshot ? reconcileBoard(baseline, undoSnapshot, remote) : undoSnapshot;
          const revision = uid('rev');
          const parent = disk?.revision || '';
          const next = JSON.stringify({ ...merged, revision, parent });
          localStorage.setItem(STATE_KEY, next);
          lastWrite = { baseRaw, baseline, revision, parent, replacing };
          baseRaw = next;
          baseline = cloneState(merged);
          pending = replacing = false;
          if (changed) {
            state = merged;
            undoSnapshot = undo;
            ensureValidMobileCol();
            renderAll();
          }
          await settle();
        });
      }
    } catch {
      showToast(str('saveBlocked'), { durationMs: 5200 });
    } finally {
      saving = false;
    }
  }

  window.addEventListener('storage', event => {
    if (event.key !== STATE_KEY && event.key !== null) return;
    try {
      if (event.newValue !== localStorage.getItem(STATE_KEY) || event.newValue === baseRaw) return;
      const own = lastWrite;
      lastWrite = null;
      if (!event.newValue) {
        removed = true;
        return;
      }
      const disk = JSON.parse(event.newValue);
      if (own && disk.revision && disk.revision !== own.revision && disk.parent === own.parent) {
        // A renderer may see a stale snapshot just after the lock changes hands.
        baseRaw = own.baseRaw;
        baseline = own.baseline;
        persistState(own.replacing);
      }
    } catch { showToast(str('saveBlocked')); }
  });
  window.addEventListener('beforeunload', event => {
    if (!pending) return;
    event.preventDefault();
    event.returnValue = true;
  });

  function ensureValidMobileCol() {
    if (!state.columns.some(c => c.id === activeMobileColId)) {
      activeMobileColId = state.columns[0]?.id || '';
    }
  }

  function tagTone(tag) {
    const lower = tag.toLowerCase();
    const preset = PRESET_TAGS.find(t =>
      t.key === lower || t.en.toLowerCase() === lower || t['zh-TW'].toLowerCase() === lower
    );
    if (preset) return preset.tone;
    let sum = 0;
    for (let i = 0; i < lower.length; i++) sum = (sum + lower.charCodeAt(i) * (i + 1)) % 6;
    return sum;
  }

  function collectAllTags() {
    const map = new Map();
    for (const card of state.cards) {
      for (const tag of card.tags) {
        const key = tag.toLowerCase();
        if (!map.has(key)) map.set(key, tag);
      }
    }
    return [...map.values()].sort((a, b) => a.localeCompare(b));
  }

  function collectPickerTags() {
    const langKey = uiLang();
    const map = new Map();
    for (const preset of PRESET_TAGS) {
      const label = preset[langKey];
      map.set(label.toLowerCase(), label);
    }
    for (const tag of collectAllTags()) {
      const key = tag.toLowerCase();
      if (!map.has(key)) map.set(key, tag);
    }
    for (const tag of editingCardTags) {
      const key = tag.toLowerCase();
      if (!map.has(key)) map.set(key, tag);
    }
    return [...map.values()];
  }

  function cardMatches(card) {
    if (activeTagFilter) {
      const needle = activeTagFilter.toLowerCase();
      if (!card.tags.some(t => t.toLowerCase() === needle)) return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const hay = (card.title + '\n' + card.notes + '\n' + card.tags.join(' ')).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function isOverdue(due) {
    if (!due) return false;
    return due < isoOffset(0);
  }

  // Translation
  function translate() {
    const code = activeLang();
    const t = messages[code];
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    if (languageSelect) {
      languageSelect.options[0].textContent = t.auto;
      languageSelect.value = choice || 'auto';
      languageSelect.setAttribute('aria-label', t.language);
    }
    for (const id of ['help', 'close']) {
      const node = el(id);
      if (node) node.setAttribute('aria-label', t[id]);
    }
    for (const node of document.querySelectorAll('[data-text]')) {
      node.textContent = t[node.dataset.text];
    }
    for (const node of document.querySelectorAll('[data-i18n]')) {
      node.textContent = str(node.dataset.i18n);
    }
    for (const node of document.querySelectorAll('[data-i18n-html]')) {
      // Only trusted internal static strings from APP_COPY
      node.innerHTML = str(node.dataset.i18nHtml);
    }
    for (const node of document.querySelectorAll('[data-i18n-placeholder]')) {
      node.placeholder = str(node.dataset.i18nPlaceholder);
      node.setAttribute('aria-label', str(node.dataset.i18nPlaceholder));
    }
    el('clearSearchBtn')?.setAttribute('aria-label', str('clearSearch'));
    el('cardCloseBtn')?.setAttribute('aria-label', t.close);
    el('columnCloseBtn')?.setAttribute('aria-label', t.close);
    el('importCloseBtn')?.setAttribute('aria-label', t.close);
    el('errorFallbackText').textContent = str('errorBanner');
    el('errorReloadBtn').textContent = str('reload');
    el('errorResetBtn').textContent = str('resetSample');

    document.title = str('appTitle');
    const fb = el('feedback');
    if (fb) {
      const ver = typeof RELEASE === 'string' ? RELEASE : '';
      const params = new URLSearchParams({ app: APP_ID, v: ver, lang: code });
      fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
    }
  }

  // Rendering helpers (pure DOM creation, zero untrusted HTML interpolation)
  function createSvgIcon(paths, size = 16) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    for (const d of paths) {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', d);
      svg.append(p);
    }
    return svg;
  }

  function renderTagBar() {
    const bar = el('tagBar');
    if (!bar) return;
    const tags = collectAllTags();
    if (activeTagFilter && !tags.some(t => t.toLowerCase() === activeTagFilter.toLowerCase())) {
      activeTagFilter = '';
    }
    bar.replaceChildren();
    if (!tags.length) return;

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'tag-filter' + (!activeTagFilter ? ' active' : '');
    allBtn.textContent = str('allTags');
    allBtn.setAttribute('aria-pressed', String(!activeTagFilter));
    allBtn.onclick = () => {
      activeTagFilter = '';
      renderAll();
    };
    bar.append(allBtn);

    const toneDotColors = ['#3f7a5c', '#456384', '#946c32', '#8f4f6d', '#67538e', '#a84237'];
    for (const tag of tags) {
      const isActive = activeTagFilter.toLowerCase() === tag.toLowerCase();
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tag-filter' + (isActive ? ' active' : '');
      btn.setAttribute('aria-pressed', String(isActive));
      const dot = document.createElement('span');
      dot.className = 'tag-dot';
      dot.style.background = toneDotColors[tagTone(tag)] || '#525f57';
      btn.append(dot, document.createTextNode(tag));
      btn.onclick = () => {
        activeTagFilter = isActive ? '' : tag;
        renderAll();
      };
      bar.append(btn);
    }
  }

  function renderMobileTabs() {
    const nav = el('mobileTabs');
    if (!nav) return;
    nav.replaceChildren();
    for (const col of state.columns) {
      const colCards = state.cards.filter(c => c.columnId === col.id && cardMatches(c));
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mobile-tab' + (col.id === activeMobileColId ? ' active' : '');
      btn.setAttribute('aria-pressed', String(col.id === activeMobileColId));
      const name = document.createElement('span');
      name.textContent = col.title;
      const count = document.createElement('span');
      count.className = 'mobile-tab-count';
      count.textContent = String(colCards.length);
      btn.append(name, count);
      btn.onclick = () => {
        activeMobileColId = col.id;
        renderAll();
      };
      nav.append(btn);
    }
    const addTab = document.createElement('button');
    addTab.type = 'button';
    addTab.className = 'mobile-tab mobile-tab-add';
    addTab.setAttribute('aria-label', str('addColumn'));
    addTab.textContent = '+';
    addTab.onclick = () => openColumnDialog(null);
    nav.append(addTab);
  }

  function clearDropIndicators() {
    for (const node of document.querySelectorAll('.drop-before, .drop-after, .drag-over')) {
      node.classList.remove('drop-before', 'drop-after', 'drag-over');
    }
  }

  function moveCardToSlot(cardId, targetColId, beforeCardId, insertAfter = false) {
    const idx = state.cards.findIndex(c => c.id === cardId);
    if (idx === -1) return;
    const prevColId = state.cards[idx].columnId;
    const snapshot = cloneState(state);
    const [card] = state.cards.splice(idx, 1);
    card.columnId = targetColId;

    if (beforeCardId) {
      const targetIdx = state.cards.findIndex(c => c.id === beforeCardId);
      if (targetIdx !== -1) {
        state.cards.splice(insertAfter ? targetIdx + 1 : targetIdx, 0, card);
      } else {
        state.cards.push(card);
      }
    } else {
      // Append at end of target column group
      let lastIdx = -1;
      for (let i = 0; i < state.cards.length; i++) {
        if (state.cards[i].columnId === targetColId) lastIdx = i;
      }
      if (lastIdx !== -1) state.cards.splice(lastIdx + 1, 0, card);
      else state.cards.push(card);
    }

    const changed = JSON.stringify(snapshot.cards) !== JSON.stringify(state.cards);
    if (!changed) return;
    persistState();
    renderAll();
    if (prevColId !== targetColId) {
      const targetCol = state.columns.find(c => c.id === targetColId);
      if (targetCol) showToast(str('cardMoved', { col: targetCol.title }), { undoState: snapshot });
    }
  }

  function shiftCardColumn(cardId, delta) {
    const card = state.cards.find(c => c.id === cardId);
    if (!card) return;
    const curIdx = state.columns.findIndex(c => c.id === card.columnId);
    const nextIdx = curIdx + delta;
    if (nextIdx < 0 || nextIdx >= state.columns.length) return;
    const targetCol = state.columns[nextIdx];
    moveCardToSlot(cardId, targetCol.id, null, false);
    activeMobileColId = targetCol.id;
    renderAll();
  }

  function buildCardElement(card, colIndex, totalCols) {
    const article = document.createElement('article');
    article.className = 'card';
    article.draggable = true;
    article.dataset.cardId = card.id;

    article.addEventListener('dragstart', e => {
      draggingCardId = card.id;
      article.classList.add('dragging');
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        try { e.dataTransfer.setData('text/plain', card.id); } catch {}
      }
    });
    article.addEventListener('dragend', () => {
      draggingCardId = null;
      article.classList.remove('dragging');
      clearDropIndicators();
    });
    article.addEventListener('dragover', e => {
      if (!draggingCardId || draggingCardId === card.id) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
      clearDropIndicators();
      const rect = article.getBoundingClientRect();
      const after = e.clientY > rect.top + rect.height / 2;
      article.classList.add(after ? 'drop-after' : 'drop-before');
    });
    article.addEventListener('drop', e => {
      if (!draggingCardId || draggingCardId === card.id) return;
      e.preventDefault();
      e.stopPropagation();
      const rect = article.getBoundingClientRect();
      const after = e.clientY > rect.top + rect.height / 2;
      const movedId = draggingCardId;
      draggingCardId = null;
      clearDropIndicators();
      moveCardToSlot(movedId, card.columnId, card.id, after);
    });

    const mainBtn = document.createElement('button');
    mainBtn.type = 'button';
    mainBtn.className = 'card-main';
    mainBtn.onclick = () => openCardDialog(card.id, card.columnId);

    const titleEl = document.createElement('span');
    titleEl.className = 'card-title';
    titleEl.textContent = card.title;
    mainBtn.append(titleEl);

    if (card.notes) {
      const notesEl = document.createElement('span');
      notesEl.className = 'card-notes';
      notesEl.textContent = card.notes;
      mainBtn.append(notesEl);
    }

    if (card.tags.length) {
      const tagsEl = document.createElement('div');
      tagsEl.className = 'card-tags';
      for (const tag of card.tags) {
        const chip = document.createElement('span');
        chip.className = 'tag-chip tag-tone-' + tagTone(tag);
        chip.textContent = tag;
        tagsEl.append(chip);
      }
      mainBtn.append(tagsEl);
    }
    article.append(mainBtn);

    const footer = document.createElement('div');
    footer.className = 'card-footer';

    const meta = document.createElement('div');
    meta.className = 'card-meta';
    const prio = document.createElement('span');
    prio.className = 'priority-pill prio-' + card.priority;
    const prioDot = document.createElement('span');
    prioDot.className = 'priority-dot';
    prio.append(prioDot, document.createTextNode(
      card.priority === 'high' ? str('prioHigh') : card.priority === 'low' ? str('prioLow') : str('prioNormal')
    ));
    meta.append(prio);

    if (card.due) {
      const due = document.createElement('span');
      const late = isOverdue(card.due);
      due.className = 'due-badge' + (late ? ' overdue' : '');
      due.textContent = late ? `${card.due} · ${str('overdue')}` : card.due;
      meta.append(due);
    }

    const moves = document.createElement('div');
    moves.className = 'card-moves';
    const isRtl = document.documentElement.dir === 'rtl';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'move-btn';
    prevBtn.textContent = isRtl ? '→' : '←';
    prevBtn.disabled = colIndex === 0;
    prevBtn.setAttribute('aria-label', str('moveCardLeft'));
    prevBtn.onclick = e => {
      e.stopPropagation();
      shiftCardColumn(card.id, -1);
    };

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'move-btn';
    nextBtn.textContent = isRtl ? '←' : '→';
    nextBtn.disabled = colIndex === totalCols - 1;
    nextBtn.setAttribute('aria-label', str('moveCardRight'));
    nextBtn.onclick = e => {
      e.stopPropagation();
      shiftCardColumn(card.id, 1);
    };

    moves.append(prevBtn, nextBtn);
    footer.append(meta, moves);
    article.append(footer);
    return article;
  }

  function renderBoard() {
    const host = el('columnsHost');
    if (!host) return;
    ensureValidMobileCol();
    host.replaceChildren();

    const totalCards = state.cards.length;
    let shownCards = 0;
    const isFiltering = Boolean(searchQuery || activeTagFilter);

    state.columns.forEach((col, colIndex) => {
      const section = document.createElement('section');
      section.className = 'column' + (col.id === activeMobileColId ? ' mobile-active' : '');
      section.dataset.colId = col.id;
      section.setAttribute('aria-label', col.title);

      section.addEventListener('dragover', e => {
        if (!draggingCardId) return;
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        section.classList.add('drag-over');
      });
      section.addEventListener('dragleave', e => {
        if (!section.contains(e.relatedTarget)) {
          section.classList.remove('drag-over');
        }
      });
      section.addEventListener('drop', e => {
        if (!draggingCardId) return;
        e.preventDefault();
        const movedId = draggingCardId;
        draggingCardId = null;
        clearDropIndicators();
        moveCardToSlot(movedId, col.id, null, false);
      });

      const header = document.createElement('div');
      header.className = 'col-header';

      const colCards = state.cards.filter(c => c.columnId === col.id && cardMatches(c));
      shownCards += colCards.length;

      const titleBtn = document.createElement('button');
      titleBtn.type = 'button';
      titleBtn.className = 'col-title-btn';
      titleBtn.onclick = () => openColumnDialog(col.id);
      const titleText = document.createElement('span');
      titleText.className = 'col-title-text';
      titleText.textContent = col.title;
      const countBadge = document.createElement('span');
      countBadge.className = 'col-count';
      countBadge.textContent = String(colCards.length);
      titleBtn.append(titleText, countBadge);

      const actions = document.createElement('div');
      actions.className = 'col-actions';

      const quickAdd = document.createElement('button');
      quickAdd.type = 'button';
      quickAdd.className = 'col-icon-btn';
      quickAdd.setAttribute('aria-label', str('quickAddLabel'));
      quickAdd.append(createSvgIcon(['M10 4v12', 'M4 10h12'], 16));
      quickAdd.onclick = () => {
        composerColId = col.id;
        renderBoard();
      };

      const menuBtn = document.createElement('button');
      menuBtn.type = 'button';
      menuBtn.className = 'col-icon-btn';
      menuBtn.setAttribute('aria-label', str('columnMenuLabel'));
      menuBtn.append(createSvgIcon(['M4 10h.01', 'M10 10h.01', 'M16 10h.01'], 18));
      menuBtn.onclick = () => openColumnDialog(col.id);

      actions.append(quickAdd, menuBtn);
      header.append(titleBtn, actions);
      section.append(header);

      const list = document.createElement('div');
      list.className = 'card-list';
      if (!colCards.length) {
        const empty = document.createElement('p');
        empty.className = 'column-empty';
        empty.textContent = isFiltering ? str('emptyFiltered') : str('emptyColumn');
        list.append(empty);
      } else {
        for (const card of colCards) {
          list.append(buildCardElement(card, colIndex, state.columns.length));
        }
      }
      section.append(list);

      if (composerColId === col.id) {
        const form = document.createElement('form');
        form.className = 'inline-composer';
        const input = document.createElement('input');
        input.type = 'text';
        input.maxLength = 120;
        input.placeholder = str('titlePlaceholder');
        input.setAttribute('aria-label', str('fieldTitle'));
        const row = document.createElement('div');
        row.className = 'inline-composer-actions';
        const save = document.createElement('button');
        save.type = 'submit';
        save.className = 'btn btn-primary';
        save.textContent = str('addBtn');
        const cancel = document.createElement('button');
        cancel.type = 'button';
        cancel.className = 'btn btn-subtle';
        cancel.textContent = str('cancel');
        cancel.onclick = () => {
          composerColId = null;
          renderBoard();
        };
        row.append(save, cancel);
        form.append(input, row);
        form.onsubmit = e => {
          e.preventDefault();
          const title = cleanStr(input.value, 120);
          if (!title) { input.focus(); return; }
          if (state.cards.length >= MAX_CARDS) {
            showToast(str('cardLimitReached', { max: MAX_CARDS }));
            return;
          }
          state.cards.push({
            id: uid('card'),
            columnId: col.id,
            title,
            notes: '',
            priority: 'normal',
            due: '',
            tags: activeTagFilter ? [activeTagFilter] : []
          });
          composerColId = null;
          persistState();
          renderAll();
          showToast(str('cardCreated'));
        };
        section.append(form);
        queueMicrotask(() => input.focus());
      } else {
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'col-add-btn';
        addBtn.append(createSvgIcon(['M10 4v12', 'M4 10h12'], 15), document.createTextNode(str('addCardInline')));
        addBtn.onclick = () => {
          composerColId = col.id;
          renderBoard();
        };
        section.append(addBtn);
      }

      host.append(section);
    });

    const summary = el('cardSummary');
    if (summary) {
      if (isFiltering) {
        summary.textContent = str('cardCount', { shown: shownCards, total: totalCards });
      } else if (totalCards === 1) {
        summary.textContent = str('cardCountOne');
      } else {
        summary.textContent = str('cardCountSimple', { total: totalCards });
      }
    }
    const addColBtn = el('addColBtn');
    if (addColBtn) addColBtn.disabled = state.columns.length >= MAX_COLUMNS;
  }

  function renderAll() {
    renderTagBar();
    renderMobileTabs();
    renderBoard();
    const clearBtn = el('clearSearchBtn');
    if (clearBtn) clearBtn.hidden = !searchQuery;
  }

  // Card dialog
  const cardDialog = el('cardDialog');
  const cardForm = el('cardForm');

  function renderPriorityButtons() {
    for (const btn of document.querySelectorAll('#priorityGroup .seg-btn')) {
      const active = btn.dataset.priority === editingCardPriority;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
  }

  function renderCardTagPicker() {
    const picker = el('cardTagPicker');
    if (!picker) return;
    picker.replaceChildren();
    for (const tag of collectPickerTags()) {
      const active = editingCardTags.some(t => t.toLowerCase() === tag.toLowerCase());
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tag-toggle' + (active ? ' active' : '');
      btn.textContent = tag;
      btn.setAttribute('aria-pressed', String(active));
      btn.onclick = () => {
        const idx = editingCardTags.findIndex(t => t.toLowerCase() === tag.toLowerCase());
        if (idx >= 0) editingCardTags.splice(idx, 1);
        else if (editingCardTags.length < MAX_TAGS_PER_CARD) editingCardTags.push(tag);
        renderCardTagPicker();
      };
      picker.append(btn);
    }
  }

  function openCardDialog(cardId, defaultColId) {
    editingCardId = cardId;
    const existing = cardId ? state.cards.find(c => c.id === cardId) : null;
    el('cardDialogTitle').textContent = existing ? str('editCard') : str('newCard');
    el('cardTitleInput').value = existing ? existing.title : '';
    el('cardNotesInput').value = existing ? existing.notes : '';
    el('cardDueInput').value = existing ? existing.due : '';
    editingCardPriority = existing ? existing.priority : 'normal';
    editingCardTags = existing ? [...existing.tags] : (activeTagFilter ? [activeTagFilter] : []);

    const colSelect = el('cardColumnSelect');
    colSelect.replaceChildren();
    for (const col of state.columns) {
      colSelect.add(new Option(col.title, col.id));
    }
    const preferredCol = existing?.columnId || defaultColId || activeMobileColId || state.columns[0]?.id;
    colSelect.value = state.columns.some(c => c.id === preferredCol) ? preferredCol : state.columns[0]?.id;

    el('customTagInput').value = '';
    el('deleteCardBtn').hidden = !existing;
    renderPriorityButtons();
    renderCardTagPicker();
    cardDialog.showModal();
    queueMicrotask(() => el('cardTitleInput').focus());
  }

  for (const btn of document.querySelectorAll('#priorityGroup .seg-btn')) {
    btn.onclick = () => {
      editingCardPriority = btn.dataset.priority || 'normal';
      renderPriorityButtons();
    };
  }

  function addCustomTagFromInput() {
    const inp = el('customTagInput');
    const val = cleanStr(inp.value, 24);
    if (!val) return;
    if (!editingCardTags.some(t => t.toLowerCase() === val.toLowerCase()) && editingCardTags.length < MAX_TAGS_PER_CARD) {
      editingCardTags.push(val);
    }
    inp.value = '';
    renderCardTagPicker();
  }

  el('addCustomTagBtn').onclick = addCustomTagFromInput;
  el('customTagInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCustomTagFromInput();
    }
  });

  el('cardCloseBtn').onclick = () => cardDialog.close();
  el('cardCancelBtn').onclick = () => cardDialog.close();

  el('deleteCardBtn').onclick = () => {
    if (!editingCardId) return;
    const snapshot = cloneState(state);
    state.cards = state.cards.filter(c => c.id !== editingCardId);
    persistState();
    cardDialog.close();
    renderAll();
    showToast(str('cardDeleted'), { undoState: snapshot });
  };

  cardForm.onsubmit = e => {
    e.preventDefault();
    const title = cleanStr(el('cardTitleInput').value, 120);
    if (!title) { el('cardTitleInput').focus(); return; }
    const notes = cleanStr(el('cardNotesInput').value, 1500);
    const columnId = state.columns.some(c => c.id === el('cardColumnSelect').value)
      ? el('cardColumnSelect').value
      : state.columns[0].id;
    const due = sanitizeDate(el('cardDueInput').value);
    const tags = sanitizeTags(editingCardTags);

    if (editingCardId) {
      const card = state.cards.find(c => c.id === editingCardId);
      if (card) {
        card.title = title;
        card.notes = notes;
        card.columnId = columnId;
        card.due = due;
        card.priority = editingCardPriority;
        card.tags = tags;
        delete card.sampleKey;
      }
      persistState();
      cardDialog.close();
      activeMobileColId = columnId;
      renderAll();
      showToast(str('cardSaved'));
    } else {
      if (state.cards.length >= MAX_CARDS) {
        showToast(str('cardLimitReached', { max: MAX_CARDS }));
        return;
      }
      state.cards.push({
        id: uid('card'),
        columnId,
        title,
        notes,
        priority: editingCardPriority,
        due,
        tags
      });
      persistState();
      cardDialog.close();
      activeMobileColId = columnId;
      renderAll();
      showToast(str('cardCreated'));
    }
  };

  // Column dialog
  const columnDialog = el('columnDialog');
  const columnForm = el('columnForm');

  function openColumnDialog(colId) {
    editingColumnId = colId;
    const existingIdx = colId ? state.columns.findIndex(c => c.id === colId) : -1;
    const existing = existingIdx >= 0 ? state.columns[existingIdx] : null;
    el('columnDialogTitle').textContent = existing ? str('editColumn') : str('addColumn');
    el('columnNameInput').value = existing ? existing.title : '';
    el('columnOrderRow').hidden = !existing;
    el('deleteColumnBtn').hidden = !existing || state.columns.length <= 1;

    const noteEl = el('columnDeleteNote');
    if (existing && state.columns.length > 1) {
      const targetCol = existingIdx > 0 ? state.columns[existingIdx - 1] : state.columns[1];
      const count = state.cards.filter(c => c.columnId === existing.id).length;
      noteEl.textContent = count > 0
        ? str('colDeleteMoveHint', { n: count, target: targetCol.title })
        : str('colDeleteEmptyHint');
      noteEl.hidden = false;
    } else {
      noteEl.hidden = true;
    }
    el('colMoveLeftBtn').disabled = existingIdx <= 0;
    el('colMoveRightBtn').disabled = existingIdx < 0 || existingIdx >= state.columns.length - 1;
    columnDialog.showModal();
    queueMicrotask(() => el('columnNameInput').focus());
  }

  function shiftColumn(delta) {
    if (!editingColumnId) return;
    const idx = state.columns.findIndex(c => c.id === editingColumnId);
    const next = idx + delta;
    if (idx < 0 || next < 0 || next >= state.columns.length) return;
    const [col] = state.columns.splice(idx, 1);
    state.columns.splice(next, 0, col);
    persistState();
    el('colMoveLeftBtn').disabled = next <= 0;
    el('colMoveRightBtn').disabled = next >= state.columns.length - 1;
    renderAll();
  }

  el('colMoveLeftBtn').onclick = () => shiftColumn(-1);
  el('colMoveRightBtn').onclick = () => shiftColumn(1);
  el('columnCloseBtn').onclick = () => columnDialog.close();
  el('columnCancelBtn').onclick = () => columnDialog.close();

  el('deleteColumnBtn').onclick = () => {
    if (!editingColumnId || state.columns.length <= 1) {
      showToast(str('colDeletedLast'));
      return;
    }
    const idx = state.columns.findIndex(c => c.id === editingColumnId);
    if (idx < 0) return;
    const snapshot = cloneState(state);
    const targetCol = idx > 0 ? state.columns[idx - 1] : state.columns[1];
    for (const card of state.cards) {
      if (card.columnId === editingColumnId) card.columnId = targetCol.id;
    }
    state.columns.splice(idx, 1);
    activeMobileColId = targetCol.id;
    persistState();
    columnDialog.close();
    renderAll();
    showToast(str('colDeleted', { col: targetCol.title }), { undoState: snapshot });
  };

  columnForm.onsubmit = e => {
    e.preventDefault();
    const title = cleanStr(el('columnNameInput').value, 40);
    if (!title) { el('columnNameInput').focus(); return; }
    if (editingColumnId) {
      const col = state.columns.find(c => c.id === editingColumnId);
      if (col) {
        col.title = title;
        delete col.sampleKey;
      }
      persistState();
      columnDialog.close();
      renderAll();
      showToast(str('colSaved'));
    } else {
      if (state.columns.length >= MAX_COLUMNS) {
        showToast(str('colLimitReached', { max: MAX_COLUMNS }));
        return;
      }
      const newCol = { id: uid('col'), title };
      state.columns.push(newCol);
      activeMobileColId = newCol.id;
      persistState();
      columnDialog.close();
      renderAll();
      showToast(str('colCreated'));
    }
  };

  // JSON export & import
  function exportJson() {
    const payload = {
      app: APP_ID,
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      columns: state.columns,
      cards: state.cards
    };
    const blob = new Blob([JSON.stringify(payload, null, 2) + '\n'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${APP_ID}-${isoOffset(0)}.json`);
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(str('exportDone'));
  }

  const importDialog = el('importDialog');
  const importFileInput = el('importFile');

  function triggerImport() {
    importFileInput.value = '';
    importFileInput.click();
  }

  importFileInput.onchange = async () => {
    const file = importFileInput.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast(str('importInvalid'), { durationMs: 3200 });
      return;
    }
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const normalized = normalizeState(parsed);
      if (!normalized) throw Error('invalid');
      pendingImport = normalized;
      el('importSummary').textContent = str('importSummaryText', {
        cols: normalized.columns.length,
        cards: normalized.cards.length
      });
      if (helpDialog.open) helpDialog.close();
      importDialog.showModal();
    } catch {
      showToast(str('importInvalid'), { durationMs: 3200 });
    }
  };

  el('importCloseBtn').onclick = () => { pendingImport = null; importDialog.close(); };
  el('importCancelBtn').onclick = () => { pendingImport = null; importDialog.close(); };

  el('importReplaceBtn').onclick = () => {
    if (!pendingImport) return;
    const snapshot = cloneState(state);
    state = cloneState(pendingImport);
    pendingImport = null;
    activeTagFilter = '';
    ensureValidMobileCol();
    persistState(true);
    importDialog.close();
    renderAll();
    showToast(str('importReplaced'), { undoState: snapshot });
  };

  el('importMergeBtn').onclick = () => {
    if (!pendingImport) return;
    const snapshot = cloneState(state);
    const colMap = new Map();
    for (const incomingCol of pendingImport.columns) {
      const match = state.columns.find(c => c.title.toLowerCase() === incomingCol.title.toLowerCase());
      if (match) {
        colMap.set(incomingCol.id, match.id);
      } else if (state.columns.length < MAX_COLUMNS) {
        const newId = uid('col');
        state.columns.push({ id: newId, title: incomingCol.title });
        colMap.set(incomingCol.id, newId);
      } else {
        colMap.set(incomingCol.id, state.columns[0].id);
      }
    }
    const existingSignatures = new Set(
      state.cards.map(c => (c.columnId + '\n' + c.title.toLowerCase()))
    );
    for (const incomingCard of pendingImport.cards) {
      if (state.cards.length >= MAX_CARDS) break;
      const targetColId = colMap.get(incomingCard.columnId) || state.columns[0].id;
      const sig = targetColId + '\n' + incomingCard.title.toLowerCase();
      if (existingSignatures.has(sig)) continue;
      existingSignatures.add(sig);
      state.cards.push({
        id: uid('card'),
        columnId: targetColId,
        title: incomingCard.title,
        notes: incomingCard.notes,
        priority: incomingCard.priority,
        due: incomingCard.due,
        tags: [...incomingCard.tags]
      });
    }
    pendingImport = null;
    ensureValidMobileCol();
    persistState();
    importDialog.close();
    renderAll();
    showToast(str('importMerged'), { undoState: snapshot });
  };

  // Share (R053: personal local tool -> placed inside Help dialog, never leaks user tasks)
  el('shareBtn').onclick = async () => {
    const shareUrl = location.protocol === 'file:'
      ? 'https://peterkuo.github.io/kanban-board/'
      : location.origin + location.pathname;
    const text = str('shareText');
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: str('appTitle'), text, url: shareUrl });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${shareUrl}`);
      showToast(str('shareCopied'));
    } catch {
      showToast(str('shareFailed'), { durationMs: 3000 });
    }
  };

  // Reset sample board (R099: Undo toast protection)
  function resetSampleBoard() {
    const snapshot = cloneState(state);
    state = createSampleState(uiLang());
    searchQuery = '';
    el('searchInput').value = '';
    activeTagFilter = '';
    activeMobileColId = state.columns[0].id;
    persistState(true);
    if (helpDialog.open) helpDialog.close();
    renderAll();
    showToast(str('sampleReset'), { undoState: snapshot });
  }

  // Help & global wiring
  const helpDialog = el('helpDialog');
  el('help').onclick = () => helpDialog.showModal();
  el('newCardBtn').onclick = () => openCardDialog(null, activeMobileColId);
  el('addColBtn').onclick = () => openColumnDialog(null);
  el('helpAddColBtn').onclick = () => { helpDialog.close(); openColumnDialog(null); };
  el('exportBtn').onclick = exportJson;
  el('helpExportBtn').onclick = exportJson;
  el('importBtn').onclick = triggerImport;
  el('helpImportBtn').onclick = triggerImport;
  el('resetBoardBtn').onclick = resetSampleBoard;

  el('searchInput').oninput = e => {
    searchQuery = e.target.value.trim();
    renderAll();
  };
  el('clearSearchBtn').onclick = () => {
    searchQuery = '';
    el('searchInput').value = '';
    renderAll();
    el('searchInput').focus();
  };

  if (languageSelect) {
    languageSelect.onchange = () => {
      choice = matchLanguage(languageSelect.value);
      if (choice) safeSet(LANG_KEY, choice);
      else safeRemove(LANG_KEY);
      if (location.protocol !== 'file:') {
        const url = new URL(location.href);
        url.searchParams.delete('lang');
        history.replaceState(null, '', url);
      }
      relabelSampleItems(state, uiLang());
      persistState();
      translate();
      renderAll();
    };
  }

  window.addEventListener('languagechange', () => {
    if (!choice) {
      relabelSampleItems(state, uiLang());
      translate();
      renderAll();
    }
  });

  // Keyboard shortcuts (do not intercept Ctrl/⌘+S or typing inside inputs)
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape' && composerColId) {
      composerColId = null;
      renderBoard();
      return;
    }
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (document.querySelector('dialog[open]')) return;
    if (e.key === '/') {
      e.preventDefault();
      el('searchInput').focus();
    } else if (e.key === '?') {
      e.preventDefault();
      helpDialog.showModal();
    } else if (e.key.toLowerCase() === 'n') {
      e.preventDefault();
      openCardDialog(null, activeMobileColId);
    }
  });

  // Global error escape hatch
  function showFatalFallback() {
    const banner = el('errorFallback');
    if (banner) banner.hidden = false;
  }
  window.addEventListener('error', showFatalFallback);
  window.addEventListener('unhandledrejection', showFatalFallback);
  el('errorReloadBtn').onclick = () => history.go(0);
  el('errorResetBtn').onclick = async () => {
    try {
      await navigator.locks.request(STATE_KEY, async () => {
        await settle();
        if (pending || baseRaw !== localStorage.getItem(STATE_KEY)) throw Error('Stale reset');
        localStorage.removeItem(STATE_KEY);
        history.go(0);
      });
    } catch { showToast(str('saveBlocked')); }
  };

  translate();
  renderAll();
})();
