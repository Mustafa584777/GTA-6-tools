'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';

const listeners = new Map<string, Set<() => void>>();

function subscribeKey(key: string, callback: () => void) {
  let set = listeners.get(key);
  if (!set) {
    set = new Set();
    listeners.set(key, set);
  }
  set.add(callback);

  const onStorage = (e: StorageEvent) => {
    if (e.key === key) callback();
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage);
  }

  return () => {
    set?.delete(callback);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', onStorage);
    }
  };
}

function emitKey(key: string) {
  listeners.get(key)?.forEach((cb) => cb());
}

export function useLocalStorageState<T>(
  key: string,
  defaultValue: T
): [T, (next: T | ((prev: T) => T)) => void] {
  const defaultJson = useMemo(() => JSON.stringify(defaultValue), [defaultValue]);

  const raw = useSyncExternalStore(
    (cb) => subscribeKey(key, cb),
    () => {
      try {
        return localStorage.getItem(key) ?? defaultJson;
      } catch {
        return defaultJson;
      }
    },
    () => defaultJson
  );

  const value = useMemo(() => {
    try {
      return JSON.parse(raw) as T;
    } catch {
      return defaultValue;
    }
  }, [raw, defaultValue]);

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      let current: T = defaultValue;
      try {
        const stored = localStorage.getItem(key);
        current = stored ? (JSON.parse(stored) as T) : defaultValue;
      } catch {
        current = defaultValue;
      }
      const resolved = typeof next === 'function' ? (next as (prev: T) => T)(current) : next;
      try {
        localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        // ignore quota errors
      }
      emitKey(key);
    },
    [key, defaultValue]
  );

  return [value, setValue];
}
