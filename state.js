// Shared application state, list loading, and the runtime "master list" merge.
import { Storage } from './storage.js';
import { DEFAULT_LIST } from './data.js';
import { itemKey } from './keys.js';

// Re-exported so existing importers (`import { itemKey } from './state.js'`)
// keep working; the canonical definition now lives in keys.js.
export { itemKey };

export const App = {
  list: null,            // raw item list (the built-in seed)
  session: null,         // active shopping session
  pendingTemplate: null  // template values when starting from history
};

// Load the raw list (the built-in seed) into App.list once.
export function ensureList() {
  if (App.list) return App.list;
  App.list = DEFAULT_LIST.slice();
  return App.list;
}

// Runtime master list = seed items + customItems − deletedItems.
// Each returned item is annotated with `key` and (for user items) `custom: true`.
export function getMasterList() {
  ensureList();
  const deleted = Storage.getDeletedItems();
  const custom = Storage.getCustomItems();
  const out = [];
  const byKey = new Map();
  const add = (item, isCustom) => {
    const key = item.key || itemKey(item);
    const entry = Object.assign({}, item, { key, custom: !!isCustom });
    if (byKey.has(key)) { Object.assign(byKey.get(key), entry); return; } // custom overrides
    byKey.set(key, entry);
    out.push(entry);
  };
  (App.list || []).forEach(i => add(i, false));
  custom.forEach(i => add(i, true));
  return out.filter(i => !deleted.includes(i.key));
}

export function applyTheme(name) {
  if (name && name !== 'purple') document.documentElement.setAttribute('data-theme', name);
  else document.documentElement.removeAttribute('data-theme');
}
