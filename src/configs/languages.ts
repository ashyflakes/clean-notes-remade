export const SUPPORTED_LANGUAGES = [
	{ code: 'en', label: 'English' },
	{ code: 'ru', label: 'Русский' },
	{ code: 'be', label: 'Беларуская' },
	{ code: 'uk', label: 'Українська' },
	{ code: 'ja', label: '日本語' },
	{ code: 'es', label: 'Español' },
	{ code: 'fr', label: 'Français' },
	{ code: 'de', label: 'Deutsch' },
	{ code: 'da', label: 'Dansk' },
	{ code: 'hy', label: 'Հայերեն' },
	{ code: 'zh', label: '中文（普通话）' },
	{ code: 'sr', label: 'Српски' },
	{ code: 'pl', label: 'Polski' },
	{ code: 'pt', label: 'Português' },
] as const;

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]['code'];

export const SUPPORTED_CODES = SUPPORTED_LANGUAGES.map(l => l.code);
