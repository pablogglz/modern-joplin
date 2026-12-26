# Modern Joplin

Two companion plugins for Joplin desktop (3.0 or later) that bring an Apple Notes–inspired look, a dark sidebar, and modern productivity features — designed to stay compatible with Joplin Mobile.

| Light | Dark |
|---|---|
| ![Modern Joplin in light mode](docs/screenshot-light.png) | ![Modern Joplin in dark mode](docs/screenshot-dark.png) |

The UI is available in **English** and **Spanish** (automatically follows Joplin's language).

---

## Plugins

### 1. Modern Joplin - Features (`local.modernjoplin.features`)

- **Tabs (`View › Tabs`):** Preview (italic, replaced on next click), open, and pinned tabs above the editor; drag to reorder or drag notes directly from the list; middle-click to close; created and modified dates on the right; keyboard shortcuts (`Ctrl+Alt+P/W/L/Left/Right`).
- **Pinned notes:** Global pinned notes (visible across all notebooks) and per-notebook pinned notes above the list, shown as compact pills or a list, drag-to-reorder, synced via `user_data` without modifying note dates.
- **Mobile tag sync:** Optional two-way sync of pinned notes with tags (`# 📌 Pinned (global)` and `# 📌 Pinned (notebooks)`) so pinned notes are accessible and manageable on Joplin Mobile.
- **Daily notes:** Open or create today's note (`Ctrl+Alt+D` or 📅 button) and yesterday's note (`Ctrl+Alt+Y`) in an automatic `Daily notes › YYYY › YYYY-MM (Month) › YYYY-MM-DD` hierarchy, with a configurable day-start hour.
- **Note outline:** Collapsible outline panel (`Ctrl+Alt+O` or ☰ button) with click-to-jump in both the Markdown editor and viewer, plus optional auto-hide when a note has no headings.
- **Paragraph styles (`Aa`):** Toolbar button in the Markdown editor to switch selected lines between Title, Heading, Subheading, Body, Monospaced code block, Bulleted list, Numbered list, and Checklist.
- **Responsive header & customizable toolbar:** Full-width title row, wrapping metadata/toolbar, optional hiding of Joplin's duplicate date, and a drag-and-drop **Customize toolbar…** dialog (`View › Customize toolbar…`) with a `⌄` overflow menu and hidden buttons — synced across computers.
- **Remember scroll position:** Restores the top visible line when returning to a note, with optional sync across devices without altering the note's modified date.
- **Modern note list layout:** Built-in note list renderer (*Modern Joplin*) with bold titles, smart dates, 2-line Markdown-stripped excerpts, accent selection bar, checkboxes for to-dos, and tag pills.

### 2. Modern Joplin - Theme (`local.modernnotes.joplin`)

- **Light & dark palettes:** Apple Notes–inspired light and dark modes with warm gold accents, automatic system-mode following, and fully customizable hex colors (with one-click reset).
- **Dark sidebar (default) or light sidebar:** High-contrast dark charcoal sidebar that makes colored notebook icons pop, or switchable to a light gray sidebar.
- **Paper-sheet mode:** Optional centered sheet-of-paper layout for the editor.
- **Typography:** Bundled variable fonts (**Atkinson Hyperlegible Next**, **IBM Plex Sans**, **Inter**, **Source Serif 4**) plus **Segoe UI Variable** (default) and system font, with configurable note/sidebar font sizes and row height.
- **Sidebar hierarchy & mobile-safe icons:** Configurable bold top-level notebooks, section spacing, optional tree lines, and smart icon tinting that adapts grayscale Lucide icons to light/dark themes while keeping colored icons vibrant.
- **Compact rich-text paragraphs:** Optional single-line paragraph spacing in the rich text editor.

---

## Notebook icons (`icons/`)

The [`icons/`](icons/) folder includes 30 curated **Lucide** icons (ISC license) exported as transparent `64×64` PNGs in neutral gray (`#909090`):

- Readable on **Joplin Mobile** in both light and dark mode.
- Automatically adapted on **Joplin Desktop** by **Modern Joplin - Theme** (lightened on the dark sidebar / dark mode, darkened on the light sidebar).

To use them: right-click a notebook in Joplin › **Edit** › pick any PNG from `icons/`.

## Download

Get the two `.jpl` files from the [latest release](../../releases/latest).

## Install or update

**Windows, one click:** download [`update-windows.bat`](update-windows.bat) and double-click it. It closes Joplin, downloads both plugins from the latest release into your Joplin profile, enables the *Modern Joplin* note list layout, and reopens Joplin.

**Manual install:**

1. In Joplin: **Tools › Options › Plugins › ⚙ › Install from file** and select both `.jpl` files (or copy them into your Joplin profile's `plugins` folder).
2. Restart Joplin (restart once more if needed so newly generated theme CSS applies fully).
3. If upgrading from an older version, tick **restore original colors** (light and dark) in **Tools › Options › Modern Joplin · Theme** and click Apply.

## Build

No Node.js or external dependencies are required — a `.jpl` file is a `.tar` archive of each plugin folder.

- **Windows:** `.\build.ps1`
- **Linux / macOS:** `./build.sh`

Packages are written to `dist/`. To publish a release, run the **Release** workflow from the Actions tab (or push a tag like `v2026.12.26`).

## Licenses

MIT (see each plugin's `LICENSE`). Lucide icons (ISC) and the Atkinson Hyperlegible Next, Inter, IBM Plex Sans, and Source Serif 4 fonts (OFL) are in `*/licenses/`.

---

*These plugins were made with Claude Opus 5.5, 5.6, and Gemini Neon.*
