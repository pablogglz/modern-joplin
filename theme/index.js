/* Modern Joplin - Theme — theme for Joplin. MIT License (see LICENSE). */
/* global joplin */

const SECTION = 'modernNotes';

// Setting types of the Joplin plugin API
const T = { Int: 1, String: 2, Bool: 3 };

const FONTS = {
	inter: { family: 'Inter Var', files: 'inter', weights: '100 900', stack: '"Inter Var", "Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif' },
	plex: { family: 'IBM Plex Sans Var', files: 'ibm-plex-sans', weights: '100 700', stack: '"IBM Plex Sans Var", "Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif' },
	atkinson: { family: 'Atkinson Hyperlegible Next Var', files: 'atkinson-hyperlegible-next', weights: '200 800', stack: '"Atkinson Hyperlegible Next Var", "Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif' },
	serif: { family: 'Source Serif Var', files: 'source-serif-4', weights: '100 900', stack: '"Source Serif Var", Georgia, serif' },
	segoe: { family: null, files: null, weights: null, stack: '"Segoe UI Variable Text", "Segoe UI", "Segoe WPC", system-ui, -apple-system, sans-serif' },
	system: { family: null, files: null, weights: null, stack: 'system-ui, "Segoe UI Variable Text", "Segoe UI", -apple-system, "SF Pro Text", sans-serif' },
};

const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const LATIN_EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';

const HEX = /^#[0-9a-fA-F]{3,8}$/;

const DEFAULTS = {
	lightBg: '#FFFFFF', lightSidebar: '#F4F4F6', lightList: '#FFFFFF', lightSelected: '#FDF3D7', lightHover: '#F2F2F7', lightBorder: '#E5E5EA',
	darkSidebar: '#1A1B1E', darkEditor: '#141416', darkSelected: '#332C1A', darkHover: '#24262A',
};
const LIGHT_KEYS = ['lightBg', 'lightSidebar', 'lightList', 'lightSelected', 'lightHover', 'lightBorder'];
const DARK_KEYS = ['darkSidebar', 'darkEditor', 'darkSelected', 'darkHover'];


// ---------- Language: Spanish if Joplin is in Spanish; otherwise English ----------
const I18N = {
	es: {
		"section": "Modern Joplin · Tema",
		"sectionDesc": "Los cambios se aplican al reiniciar Joplin (Archivo > Salir y volver a abrir). Los colores van en formato #RRGGBB; si uno no es válido se usa el original.",
		"mode": "Modo de color",
		"modeAuto": "Automático (sigue a Windows)",
		"paper": "Nota como hoja de papel",
		"paperDesc": "La nota se ve como una hoja blanca centrada sobre un fondo gris (como en Word o Pages).",
		"preset": "Estilo de colores (modo claro)",
		"presetDesc": "Gris: barra lateral gris y paneles claros. Barra lateral oscura: libretas sobre fondo oscuro, lista y editor claros. Con Barra lateral oscura no se usan los fondos y separadores del modo claro de abajo.",
		"presetGray": "Gris",
		"presetDarkSide": "Barra lateral oscura",
		"modeLight": "Siempre claro",
		"modeDark": "Siempre oscuro",
		"noteFont": "Fuente de las notas",
		"serif": "Source Serif 4 (con serifa)",
		"system": "Fuente del sistema",
		"noteSize": "Tamaño de letra de las notas (px)",
		"sideSize": "Tamaño de letra de la columna de libretas (px)",
		"sideRow": "Separación entre libretas: altura de cada fila de la columna de libretas (px)",
		"resetSide": "COLUMNA DE LIBRETAS  —  ↺ resetear columna de libretas",
		"resetSideDesc": "Marca esta casilla y pulsa Aplicar: el tamaño de letra y la separación vuelven al aspecto original (14 px y 32 px).",
		"uiFont": "Fuente de la interfaz",
		"treeLines": "Barra lateral: líneas visuales de jerarquía entre carpetas",
		"boldTop": "Barra lateral: títulos de las libretas principales en negrita",
		"topSpacing": "Barra lateral: espacio extra antes de cada libreta principal",
		"tint": "Iconos de las libretas: igualar su gris al del texto",
		"tintDesc": "Los iconos de imagen de las libretas se oscurecen en modo claro y se aclaran en modo oscuro, para que tengan el mismo tono que el texto de la barra lateral.",
		"compact": "Editor visual: párrafos compactos (Enter = línea normal, sin hueco grande)",
		"resetLight": "MODO CLARO  —  ↺ restaurar colores originales",
		"resetLightDesc": "Marca esta casilla y pulsa Aplicar: los colores del modo claro vuelven a los originales.",
		"resetDark": "MODO OSCURO  —  ↺ restaurar colores originales",
		"resetDarkDesc": "Marca esta casilla y pulsa Aplicar: los colores del modo oscuro vuelven a los originales.",
		"bg": "Fondo del editor",
		"sideBg": "Fondo de la barra lateral (libretas)",
		"listBg": "Fondo de la lista de notas",
		"selected": "Elemento seleccionado",
		"hover": "Al pasar el ratón",
		"border": "Separadores entre paneles",
		"darkSide": "Fondo de la barra lateral y la lista",
		"darkEd": "Fondo de la nota"
	},
	en: {
		"section": "Modern Joplin · Theme",
		"sectionDesc": "Changes apply after restarting Joplin (File > Quit and open it again). Colors use the #RRGGBB format; an invalid one falls back to the original.",
		"mode": "Color mode",
		"modeAuto": "Automatic (follows the system)",
		"paper": "Note as a sheet of paper",
		"paperDesc": "The note looks like a white sheet centered on a gray background (like Word or Pages).",
		"preset": "Color style (light mode)",
		"presetDesc": "Gray: gray sidebar and light panels. Dark sidebar: notebooks on a dark background, light note list and editor. With Dark sidebar, the light-mode backgrounds and separators below are not used.",
		"presetGray": "Gray",
		"presetDarkSide": "Dark sidebar",
		"modeLight": "Always light",
		"modeDark": "Always dark",
		"noteFont": "Note font",
		"serif": "Source Serif 4 (serif)",
		"system": "System font",
		"noteSize": "Note font size (px)",
		"sideSize": "Notebook column font size (px)",
		"sideRow": "Spacing between notebooks: height of each row in the notebook column (px)",
		"resetSide": "NOTEBOOK COLUMN  —  ↺ reset notebook column",
		"resetSideDesc": "Tick this box and press Apply: font size and spacing go back to the original look (14 px and 32 px).",
		"uiFont": "Interface font",
		"treeLines": "Sidebar: hierarchy lines between notebooks",
		"boldTop": "Sidebar: bold titles for top-level notebooks",
		"topSpacing": "Sidebar: extra space before each top-level notebook",
		"tint": "Notebook icons: match their grey to the text",
		"tintDesc": "Image icons of notebooks are darkened in light mode and lightened in dark mode so they match the sidebar text. Colored icons are left untouched.",
		"compact": "Rich text editor: compact paragraphs (Enter = normal line, no big gap)",
		"resetLight": "LIGHT MODE  —  ↺ restore original colors",
		"resetLightDesc": "Tick this box and press Apply: light mode colors go back to the originals.",
		"resetDark": "DARK MODE  —  ↺ restore original colors",
		"resetDarkDesc": "Tick this box and press Apply: dark mode colors go back to the originals.",
		"bg": "Editor background",
		"sideBg": "Sidebar (notebooks) background",
		"listBg": "Note list background",
		"selected": "Selected item",
		"hover": "Mouse hover",
		"border": "Separators between panels",
		"darkSide": "Sidebar and note list background",
		"darkEd": "Note background"
	},
};
let LANG = 'en';
function t(key) { return (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || key; }
async function detectLang() {
	try {
		const loc = String((await joplin.settings.globalValue('locale')) || '');
		LANG = /^es/i.test(loc) ? 'es' : 'en';
	} catch (e) { LANG = 'en'; }
}

async function registerSettings() {
	await joplin.settings.registerSection(SECTION, {
		label: t('section'),
		iconName: 'fas fa-palette',
		description: t('sectionDesc'),
	});

	const color = (value, label) => ({ value, type: T.String, section: SECTION, public: true, label });

	await joplin.settings.registerSettings({
		mode: {
			value: 'auto', type: T.String, section: SECTION, public: true, isEnum: true,
			label: t('mode'),
			options: { auto: t('modeAuto'), light: t('modeLight'), dark: t('modeDark') },
		},
		paperSheet: {
			value: false, type: T.Bool, section: SECTION, public: true,
			label: t('paper'), description: t('paperDesc'),
		},
		lightPreset: {
			value: 'darkSidebar', type: T.String, section: SECTION, public: true, isEnum: true,
			label: t('preset'), description: t('presetDesc'),
			options: { gray: t('presetGray'), darkSidebar: t('presetDarkSide') },
		},
		noteFont: {
			value: 'segoe', type: T.String, section: SECTION, public: true, isEnum: true,
			label: t('noteFont'),
			options: { segoe: 'Segoe UI', atkinson: 'Atkinson Hyperlegible Next', plex: 'IBM Plex Sans', inter: 'Inter', serif: t('serif'), system: t('system') },
		},
		noteFontSize: {
			value: 16, type: T.Int, section: SECTION, public: true, minimum: 12, maximum: 24, step: 1,
			label: t('noteSize'),
		},
		sidebarFontSize: {
			value: 13, type: T.Int, section: SECTION, public: true, minimum: 11, maximum: 18, step: 1,
			label: t('sideSize'),
		},
		sidebarRowHeight: {
			value: 29, type: T.Int, section: SECTION, public: true, minimum: 22, maximum: 48, step: 1,
			label: t('sideRow'),
		},
		resetSidebar: {
			value: false, type: T.Bool, section: SECTION, public: true,
			label: t('resetSide'),
			description: t('resetSideDesc'),
		},
		uiFont: {
			value: 'segoe', type: T.String, section: SECTION, public: true, isEnum: true,
			label: t('uiFont'),
			options: { segoe: 'Segoe UI', atkinson: 'Atkinson Hyperlegible Next', inter: 'Inter', plex: 'IBM Plex Sans', system: t('system') },
		},
		treeLines: { value: false, type: T.Bool, section: SECTION, public: true, label: t('treeLines') },
		boldTopLevel: { value: true, type: T.Bool, section: SECTION, public: true, label: t('boldTop') },
		topLevelSpacing: { value: true, type: T.Bool, section: SECTION, public: true, label: t('topSpacing') },
		tintImageIcons: {
			value: true, type: T.Bool, section: SECTION, public: true,
			label: t('tint'),
			description: t('tintDesc'),
		},
		compactParagraphs: { value: true, type: T.Bool, section: SECTION, public: true, label: t('compact') },

		resetLight: {
			value: false, type: T.Bool, section: SECTION, public: true,
			label: t('resetLight'),
			description: t('resetLightDesc'),
		},
		lightBg: color(DEFAULTS.lightBg, t('bg')),
		lightSidebar: color(DEFAULTS.lightSidebar, t('sideBg')),
		lightList: color(DEFAULTS.lightList, t('listBg')),
		lightSelected: color(DEFAULTS.lightSelected, t('selected')),
		lightHover: color(DEFAULTS.lightHover, t('hover')),
		lightBorder: color(DEFAULTS.lightBorder, t('border')),

		resetDark: {
			value: false, type: T.Bool, section: SECTION, public: true,
			label: t('resetDark'),
			description: t('resetDarkDesc'),
		},
		darkSidebar: color(DEFAULTS.darkSidebar, t('darkSide')),
		darkEditor: color(DEFAULTS.darkEditor, t('darkEd')),
		darkSelected: color(DEFAULTS.darkSelected, t('selected')),
		darkHover: color(DEFAULTS.darkHover, t('hover')),

	});
}

async function resetColors(keys) {
	for (const k of keys) await joplin.settings.setValue(k, DEFAULTS[k]);
}

function pick(v, def) {
	return typeof v === 'string' && HEX.test(v.trim()) ? v.trim() : def;
}

function toFileUrl(dir) {
	let p = dir.replace(/\\/g, '/');
	if (!p.startsWith('/')) p = '/' + p;
	return 'file://' + encodeURI(p).replace(/#/g, '%23');
}

function fontFaces(fontsUrl, keys) {
	let out = '';
	for (const k of keys) {
		const f = FONTS[k];
		if (!f || !f.files) continue;
		for (const style of ['normal', 'italic']) {
			for (const [sub, range] of [['latin', LATIN], ['latin-ext', LATIN_EXT]]) {
				out += `@font-face { font-family: "${f.family}"; font-style: ${style}; font-weight: ${f.weights}; font-display: swap; src: url("${fontsUrl}/${f.files}-${sub}-wght-${style}.woff2") format("woff2-variations"); unicode-range: ${range}; }\n`;
			}
		}
	}
	return out;
}

// Splits the "@media (prefers-color-scheme: dark) { ... }" block from the rest of the CSS
function splitDark(css) {
	const marker = '@media (prefers-color-scheme: dark) {';
	const start = css.indexOf(marker);
	if (start < 0) return { rest: css, dark: '' };
	let depth = 0;
	let i = start + marker.length - 1;
	for (; i < css.length; i++) {
		if (css[i] === '{') depth++;
		else if (css[i] === '}') { depth--; if (depth === 0) break; }
	}
	return { rest: css.slice(0, start) + css.slice(i + 1), dark: css.slice(start + marker.length, i) };
}

function wrapByMode(light, dark, mode) {
	if (mode === 'light') return light;
	if (mode === 'dark') return light + '\n/* Forced dark mode */\n' + dark;
	return light + '\n@media (prefers-color-scheme: dark) {\n' + dark + '\n}\n';
}

// "Note as a sheet of paper": the editor area is gray and the note a white sheet in the middle.
// The white comes from a band painted on the scroller (not from .cm-content), so CodeMirror's
// selection layer, which sits behind the text, stays visible.
const PAPER_CSS = `
/* Note as a sheet of paper */
.rli-editor, .rli-editor > div, .note-editor-wrapper,
.note-editor-viewer-row, .note-editor-viewer-row .editor, .cm-editor { background: var(--c-desk) !important; }
.cm-editor .cm-scroller {
  --mj-half: min(380px, calc(50% - 24px));
  background:
    linear-gradient(to right, transparent calc(50% - var(--mj-half)), var(--c-sheet) calc(50% - var(--mj-half)),
      var(--c-sheet) calc(50% + var(--mj-half)), transparent calc(50% + var(--mj-half)))
      0 24px / 100% calc(100% - 24px) no-repeat local,
    var(--c-desk) !important;
  padding: 0 24px !important;
}
.cm-editor .cm-content {
  max-width: 760px !important;
  margin: 24px auto 0 !important;
  min-height: calc(100% - 24px) !important;
  padding: 40px 56px 160px !important;
  box-sizing: border-box !important;
  box-shadow: var(--c-sheet-shadow) !important;
}
`;

const DARK_SIDEBAR_PRESET = { list: '#FFFFFF', bg: '#FFFFFF', border: '#E5E5EA' };
const DARK_SIDEBAR_CSS = `
/* Color style: dark sidebar (Style D) */
.rli-sideBar, .rli-sideBar .sidebar {
  --c-sidebar: #1E1F22;
  --c-text: #F0F0F3; --c-text-2: #B6B8C0; --c-text-3: #7D808A; --c-icon: #A1A1AA;
  --c-sel: #2E2A1E; --c-hover: #282A2E; --c-accent: #F5B82E; --c-guide: rgba(255,255,255,0.08);
  --joplin-color: #F0F0F3; --joplin-color-faded: #7D808A;
  --joplin-background-color2: #1E1F22;
}
.rli-sideBar { border-right-color: #2D2F34 !important; }
.rli-sideBar .sidebar .list-item-depth-1 .title { color: #F0F0F3 !important; }
.rli-sideBar .sidebar .list-item-depth-2 .title { color: #D4D6DC !important; }
.rli-sideBar .sidebar .list-item-depth-3 .title, .rli-sideBar .sidebar .list-item-depth-4 .title,
.rli-sideBar .sidebar .list-item-depth-5 .title, .rli-sideBar .sidebar .list-item-depth-6 .title { color: #B6B8C0 !important; }
.rli-sideBar .sidebar .list-item-wrapper.-selected .title,
.rli-sideBar .sidebar .list-item-wrapper.-selected .list-item { color: #FDE68A !important; }
.rli-sideBar .sidebar .list-item-depth-3 .fa-folder, .rli-sideBar .sidebar .list-item-depth-4 .fa-folder,
.rli-sideBar .sidebar .list-item-depth-5 .fa-folder { color: #A1A1AA !important; }
.rli-sideBar .sidebar > div:last-child { border-top-color: #2D2F34 !important; }
.rli-sideBar .sidebar .list-item img { filter: brightness(1.6) !important; }
.rli-sideBar .sidebar .list-item-depth-1 .list-item img { filter: brightness(1.85) !important; }
`;

// Lighten (+) or darken (-) a #RGB or #RRGGBB color by a fraction
function shade(hex, f) {
	let h = hex.slice(1);
	if (h.length === 3 || h.length === 4) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
	const n = parseInt(h.slice(0, 6), 16);
	const ch = (v) => Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f)));
	return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => ch(v).toString(16).padStart(2, '0')).join('');
}

const SETTING_KEYS = [
	'mode', 'paperSheet', 'lightPreset', 'noteFont', 'noteFontSize', 'sidebarFontSize', 'sidebarRowHeight', 'uiFont',
	'treeLines', 'boldTopLevel', 'topLevelSpacing', 'tintImageIcons', 'compactParagraphs',
	...LIGHT_KEYS, ...DARK_KEYS,
];

async function build() {
	const fs = joplin.require('fs-extra');
	const [installDir, dataDir, ...vals] = await Promise.all([
		joplin.plugins.installationDir(),
		joplin.plugins.dataDir(),
		...SETTING_KEYS.map(k => joplin.settings.value(k)),
	]);
	const s = Object.fromEntries(SETTING_KEYS.map((k, i) => [k, vals[i]]));

	const L = {
		bg: pick(s.lightBg, DEFAULTS.lightBg), side: pick(s.lightSidebar, DEFAULTS.lightSidebar), list: pick(s.lightList, DEFAULTS.lightList),
		sel: pick(s.lightSelected, DEFAULTS.lightSelected), hover: pick(s.lightHover, DEFAULTS.lightHover), border: pick(s.lightBorder, DEFAULTS.lightBorder),
	};
	// "Dark sidebar" color style (light mode only): dark notebooks panel, light list and editor
	const darkSide = s.lightPreset === 'darkSidebar';
	if (darkSide) Object.assign(L, DARK_SIDEBAR_PRESET);
	const D = {
		side: pick(s.darkSidebar, DEFAULTS.darkSidebar), ed: pick(s.darkEditor, DEFAULTS.darkEditor),
		sel: pick(s.darkSelected, DEFAULTS.darkSelected), hover: pick(s.darkHover, DEFAULTS.darkHover),
	};
	const noteFont = FONTS[s.noteFont] ? s.noteFont : 'segoe';
	const uiFont = FONTS[s.uiFont] ? s.uiFont : 'segoe';
	const size = Math.min(24, Math.max(12, Number(s.noteFontSize) || 16));
	const faces = fontFaces(toFileUrl(installDir + '/fonts'), [...new Set([noteFont, uiFont])]);

	const [chromeBase, noteBase] = await Promise.all([
		fs.readFile(installDir + '/chrome.base.css', 'utf8'),
		fs.readFile(installDir + '/note.base.css', 'utf8'),
	]);

	// ---------- UI (chrome) ----------
	let chrome = chromeBase
		.replace('__UI_FONT__', FONTS[uiFont].stack)
		.replace('__NOTE_FONT__', FONTS[noteFont].stack);
	const c = splitDark(chrome);

	let lightExtra = `
/* User settings: light colors */
:root { --c-bg: ${L.bg}; --c-list: ${L.list}; --c-sidebar: ${L.side}; --c-sel: ${L.sel}; --c-hover: ${L.hover}; --c-border: ${L.border}; }
/* Sidebar hover a step darker than its own background so it stays visible on gray */
.sidebar { --c-hover: ${shade(L.side, -0.04)}; }
.cm-editor .cm-content { font-size: ${size}px !important; }
`;
	if (darkSide) lightExtra += DARK_SIDEBAR_CSS;
	if (s.paperSheet) lightExtra += `:root { --c-desk: #EBEBEB; --c-sheet: #FFFFFF; --c-sheet-shadow: 0 1px 3px rgba(0,0,0,.08), 0 10px 30px rgba(0,0,0,.06); }\n` + PAPER_CSS;
	if (!s.treeLines) lightExtra += `.sidebar .list-item-wrapper { background-image: none !important; }\n`;
	if (!s.boldTopLevel) lightExtra += `.sidebar .list-item-depth-1 .title { font-size: var(--mj-side-size, 14px) !important; font-weight: 450 !important; color: var(--c-text) !important; }\n`;
	if (!s.topLevelSpacing) lightExtra += `.sidebar .list-item-wrapper:not(.all-notes):not(.sidebar-header-container) + .list-item-depth-1 { height: var(--mj-side-row, 32px) !important; padding-top: 0 !important; }
.sidebar .list-item-wrapper:not(.all-notes):not(.sidebar-header-container) + .list-item-depth-1::before { top: 2px !important; }\n`;
	if (!s.tintImageIcons) lightExtra += `.sidebar .list-item img, .sidebar .list-item-depth-1 .list-item img { filter: none !important; }\n`;

	let darkExtra = `
/* User settings: dark colors */
:root { --c-bg: ${D.ed}; --c-list: ${shade(D.side, -0.15)}; --c-sidebar: ${D.side}; --c-sel: ${D.sel}; --c-hover: ${D.hover}; }
`;
	if (s.paperSheet) darkExtra += `:root { --c-desk: #131313; --c-sheet: #1E1E1E; --c-sheet-shadow: 0 0 0 1px #2A2A2A, 0 10px 30px rgba(0,0,0,.35); }\n`;
	if (!s.tintImageIcons) darkExtra += `.sidebar .list-item img, .sidebar .list-item-depth-1 .list-item img { filter: none !important; }\n`;

	const sideSize = Math.min(18, Math.max(11, Number(s.sidebarFontSize) || 13));
	const sideRow = Math.min(48, Math.max(22, Number(s.sidebarRowHeight) || 32));
	chrome = `/* Generated by Modern Joplin - Theme — do not edit by hand */\n${faces}\n:root { --mj-side-size: ${sideSize}px; --mj-side-row: ${sideRow}px; }\n` + wrapByMode(c.rest + lightExtra, c.dark + darkExtra, s.mode);
	// Color icons (they carry an invisible marker in the PNG): keep vivid on dark sidebar, untouched on light
	const COLOR_ICON = 'AAAAIHRFWHRDb21tZW50AG1vZGVybi1qb3BsaW46Y29sb3It';
	const colorIconFilter = darkSide ? 'brightness(1.15) saturate(1.15)' : 'none';
	chrome += `\n/* Color icons: no filter */\n.sidebar .list-item img[src*="${COLOR_ICON}"], .sidebar .list-item-depth-1 .list-item img[src*="${COLOR_ICON}"] { filter: ${colorIconFilter} !important; }\n`;

	// ---------- Note viewer / rich text editor ----------
	let note = noteBase
		.split('__NOTE_FONT__').join(FONTS[noteFont].stack)
		.replace('__NOTE_BG_LIGHT__', L.bg)
		.replace('__NOTE_BG_DARK__', D.ed);
	if (!s.compactParagraphs) note = note.replace(/body\.mce-content-body p \{[^}]*\}/, '');
	const n = splitDark(note);
	const noteSize = `\nbody, #rendered-md { font-size: ${size}px !important; }\n`;
	note = `/* Generated by Modern Joplin - Theme — do not edit by hand */\n${faces}\n` + wrapByMode(n.rest + noteSize, n.dark, s.mode);

	await fs.mkdirp(dataDir);
	const chromePath = dataDir + '/modern-notes-chrome.css';
	const notePath = dataDir + '/modern-notes-note.css';
	await Promise.all([
		fs.writeFile(chromePath, chrome, 'utf8'),
		fs.writeFile(notePath, note, 'utf8'),
	]);
	return { chromePath, notePath };
}


joplin.plugins.register({
	onStart: async function () {
		await detectLang();
		await registerSettings();
		const { chromePath, notePath } = await build();
		await joplin.window.loadChromeCssFile(chromePath);
		await joplin.window.loadNoteCssFile(notePath);

		// Changing a setting regenerates the style; it shows after restarting Joplin.
		let resetting = false;
		await joplin.settings.onChange(async (event) => {
			if (resetting) return;
			try {
				const keys = (event && event.keys) || [];
				resetting = true;
				if (keys.includes('resetLight') && await joplin.settings.value('resetLight')) {
					await resetColors(LIGHT_KEYS);
					await joplin.settings.setValue('resetLight', false);
				}
				if (keys.includes('resetSidebar') && await joplin.settings.value('resetSidebar')) {
					await joplin.settings.setValue('sidebarFontSize', 14);
					await joplin.settings.setValue('sidebarRowHeight', 32);
					await joplin.settings.setValue('resetSidebar', false);
				}
				if (keys.includes('resetDark') && await joplin.settings.value('resetDark')) {
					await resetColors(DARK_KEYS);
					await joplin.settings.setValue('resetDark', false);
				}
				await build();
			} catch (e) { console.error('Modern Notes:', e); }
			finally { resetting = false; }
		});

	},
});
