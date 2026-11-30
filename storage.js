// Thin wrappers over localStorage with JSON encoding and safe defaults.
//
// No IIFE wrapper: under ES modules the file itself is the private scope, so
// `read`/`write`/`remove` are simply module-private (not exported) and the
// public surface is the exported `Storage` object.
import { itemKey } from './keys.js';

const KEYS = {
  settings: 'settings',
  prefill: 'prefill',
  sessions: 'sessions',
  activeSession: 'activeSession',
  onboarded: 'onboarded',
  customItems: 'customItems',
  deletedItems: 'deletedItems'
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch (e) {
    console.warn('Storage.read failed for', key, e);
    return fallback;
  }
}

// Returns true on success, false on failure (e.g. quota exceeded / eviction).
// Callers that persist user-critical data should check the result.
function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.warn('Storage.write failed for', key, e);
    return false;
  }
}

function remove(key) {
  try { localStorage.removeItem(key); } catch (e) {}
}

export const Storage = {
  KEYS,

  getSettings() {
    return read(KEYS.settings, { userName: '', theme: 'purple' });
  },
  saveSettings(settings) {
    const merged = Object.assign(this.getSettings(), settings);
    write(KEYS.settings, merged);
    return merged;
  },

  getPrefill() { return read(KEYS.prefill, {}); },
  savePrefill(map) { return write(KEYS.prefill, map); },
  // Keyed by the item's stable identity (not its raw name) so same-named items
  // in different categories keep separate prefill memory.
  updatePrefill(item, values) {
    const v = values || item;
    const map = this.getPrefill();
    map[itemKey(item)] = {
      brand: v.brand || '',
      quantity: v.quantity || '',
      unit: v.unit || ''
    };
    return write(KEYS.prefill, map);
  },

  getSessions() { return read(KEYS.sessions, []); },
  saveSession(session) {
    const all = this.getSessions();
    all.unshift(session);
    return write(KEYS.sessions, all);
  },

  getActiveSession() { return read(KEYS.activeSession, null); },
  saveActiveSession(s) { return write(KEYS.activeSession, s); },
  clearActiveSession() { remove(KEYS.activeSession); },

  isOnboarded() { return read(KEYS.onboarded, false) === true; },
  setOnboarded() { write(KEYS.onboarded, true); },

  // ----- Custom items (added by the user in Settings) -----
  getCustomItems() { return read(KEYS.customItems, []); },
  addCustomItem(item) {
    const all = this.getCustomItems();
    all.push(item);
    write(KEYS.customItems, all);
    return all;
  },
  removeCustomItem(key) {
    const all = this.getCustomItems().filter(i => (i.key || itemKey(i)) !== key);
    write(KEYS.customItems, all);
    return all;
  },

  // ----- Deleted items (keys hidden from the master list) -----
  getDeletedItems() { return read(KEYS.deletedItems, []); },
  addDeletedItem(key) {
    const all = this.getDeletedItems();
    if (!all.includes(key)) { all.push(key); write(KEYS.deletedItems, all); }
    return all;
  },
  removeDeletedItem(key) {
    const all = this.getDeletedItems().filter(k => k !== key);
    write(KEYS.deletedItems, all);
    return all;
  },
  resetCustomisations() {
    remove(KEYS.customItems);
    remove(KEYS.deletedItems);
  }
};
