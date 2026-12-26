# Kanban Board

A minimalist, offline-first multi-column kanban board for desktop browsers, phones, and tablets. No sign-up, zero ads, no backend, and zero external runtime dependencies.

> **Status:** Local Beta build (`v001 · Beta`) verified and committed locally. Pending single-line GitHub repository creation & Pages deployment (`https://peterkuo.github.io/kanban-board/`).

## Features

- **Multi-column board:** Ships with a ready-to-try sample board (To Do, In Progress, Done). Add, rename, reorder, or delete columns anytime. Deleting a column moves its cards to a neighboring column with an Undo toast.
- **Smooth card movement:** Drag and drop cards across columns or reorder within a column on desktop; use one-tap `←` / `→` buttons or the card editor on phones and tablets.
- **Fast capture & rich basics:** Single-click header **New card**, inline quick-add at the bottom of each column, optional notes, priority levels (Low / Normal / High), due dates with overdue cue, and custom tags.
- **Instant search & tag filtering:** Combine keyword search with clickable tag chips to narrow focus immediately.
- **One-click JSON backup & restore:** Export your board to a clean `.json` file anytime. Import validates schema strictly and lets you **Merge** or **Replace** with Undo support.
- **Keyboard shortcuts:** `N` new card, `/` search, `?` help, `Esc` close inline composer or dialog, `Ctrl+S` / `⌘S` save standalone offline HTML.

## Privacy & Page Views

All columns, cards, and settings stay strictly in your browser’s local storage. Nothing is uploaded.

On the official GitHub Pages site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/kanban-board/` using a fixed title and random cache buster. URL parameters, fragments, board content, and user actions are never sent. Local previews, offline launches, and downloaded HTML files skip counting.

## Updates and Offline Use

Browser tabs check for a new release each time you open or reload the page. An installed home-screen app keeps a separate copy and only updates when you tap **? → Check for updates and install**. Both modes work offline after the first online visit.

With the page focused, press **Ctrl+S** (**⌘S** on macOS) or choose **? → Download offline HTML** to save a self-contained single HTML file that runs from `file://` with no internet required. Downloaded files stay fixed at their version; download again for newer releases.

### Add to Home Screen

- **iPhone / iPad (Safari):** Tap **Share** → **Add to Home Screen** → **Add**.
- **Android (Chrome):** Open the **⋮** menu and choose **Install** or **Add to Home screen**.

## Languages

Currently ships with bilingual English and Traditional Chinese (`zh-TW`) board UI, plus 18-language support for the Help, update, version history, installation, feedback, and author shell. All 18 localized directory names are defined in `tools/directory-names.json`.

## Version History

Open **? → Version history** while online to open or download earlier published versions with isolated local storage.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Check `tools/publish.mjs` before publishing on a confirmed GitHub origin (`main` branch, root Pages source).

## Author and License

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
