import type { i18n as I18n } from 'i18next';

// Keeps <html lang> in step with the active UI language. The browser uses this
// attribute for language-aware text rules: with lang="tr", CSS `uppercase`
// turns "i" into "İ", so English labels would render as "MOVİE".
export function syncDocumentLanguage(
  i18n: Pick<I18n, 'language' | 'on'>,
  root: { lang: string },
): void {
  if (i18n.language) root.lang = i18n.language;
  i18n.on('languageChanged', (lng) => {
    root.lang = lng;
  });
}
