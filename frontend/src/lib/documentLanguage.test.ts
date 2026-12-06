import { describe, expect, it } from 'vitest';
import i18next from 'i18next';
import { syncDocumentLanguage } from './documentLanguage';

describe('syncDocumentLanguage', () => {
  it('sets the html lang attribute to the active language', async () => {
    const i18n = i18next.createInstance();
    await i18n.init({ lng: 'tr', supportedLngs: ['tr', 'en'], resources: {} });
    const root = { lang: '' };

    syncDocumentLanguage(i18n, root);

    expect(root.lang).toBe('tr');
  });

  it('updates the html lang attribute when the language changes', async () => {
    const i18n = i18next.createInstance();
    await i18n.init({ lng: 'tr', supportedLngs: ['tr', 'en'], resources: {} });
    const root = { lang: 'tr' };
    syncDocumentLanguage(i18n, root);

    await i18n.changeLanguage('en');

    expect(root.lang).toBe('en');
  });
});
