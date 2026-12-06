import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';

type Tree = { [key: string]: string | Tree };

const load = (lng: string): Tree =>
  JSON.parse(
    readFileSync(path.resolve(__dirname, `../../public/locales/${lng}/translation.json`), 'utf8'),
  ) as Tree;

// Flattens nested keys to "a.b.c" and drops i18next plural suffixes, since
// languages need different plural forms (English has _one, Turkish does not).
const keys = (tree: Tree, prefix = ''): string[] =>
  Object.entries(tree).flatMap(([k, v]) => {
    const key = `${prefix}${k.replace(/_(zero|one|two|few|many|other)$/, '')}`;
    return typeof v === 'string' ? [key] : keys(v, `${key}.`);
  });

const tr = load('tr');
const en = load('en');

describe('translation files', () => {
  it('define the same keys in Turkish and English', () => {
    const trKeys = [...new Set(keys(tr))].sort();
    const enKeys = [...new Set(keys(en))].sort();
    expect(enKeys).toEqual(trKeys);
  });

  it.each([
    'content.runtime',
    'content.actions.watched',
    'content.actions.watchedActive',
    'content.actions.watchlist',
    'content.actions.watchlistActive',
    'content.actions.addFavorite',
    'content.actions.removeFavorite',
    'content.actions.addToList',
    'content.actions.newList',
    'reviews.containsSpoiler',
    'profile.lists',
    'list.likes',
    'list.empty',
  ])('define %s in both languages', (key) => {
    expect(keys(tr)).toContain(key);
    expect(keys(en)).toContain(key);
  });
});
