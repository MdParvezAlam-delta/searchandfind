// All localStorage access goes through these helpers.
export const KEYS = {
  users: 'sf_users',
  token: 'sf_token',
  cards: 'sf_cards',
};

export function hasItem(key) {
  try {
    return localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}

export function getItem(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    // Corrupt JSON or storage blocked: fall back instead of crashing.
    return fallback;
  }
}

export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Could not save "${key}" to localStorage`, err);
  }
}

export function removeItem(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore: nothing else to do if storage is unavailable.
  }
}
