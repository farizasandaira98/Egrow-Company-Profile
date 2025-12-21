type StoredValue<T> = { v: T };

function safeParseJSON<T>(raw: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function readStorage<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(key);
  if (!raw) return null;
  const parsed = safeParseJSON<StoredValue<T>>(raw);
  return parsed?.v ?? null;
}

export function writeStorage<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  const payload: StoredValue<T> = { v: value };
  window.localStorage.setItem(key, JSON.stringify(payload));
}

export function ensureStorageSeed<T>(key: string, seed: T) {
  const existing = readStorage<T>(key);
  if (existing !== null) return existing;
  writeStorage(key, seed);
  return seed;
}

