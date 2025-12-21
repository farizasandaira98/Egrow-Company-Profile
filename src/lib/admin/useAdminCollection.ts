"use client";

import * as React from "react";
import { ensureStorageSeed, readStorage, writeStorage } from "./storage";

export function useAdminCollection<T extends { id: string }>({
  storageKey,
  seed,
}: {
  storageKey: string;
  seed: T[];
}) {
  const [items, setItems] = React.useState<T[]>(seed);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const initial = ensureStorageSeed<T[]>(storageKey, seed);
    setItems(initial);
    setReady(true);
  }, [seed, storageKey]);

  const persist = React.useCallback(
    (updater: (prev: T[]) => T[]) => {
      setItems((prev) => {
        const next = updater(prev);
        writeStorage(storageKey, next);
        return next;
      });
    },
    [storageKey],
  );

  const createItem = React.useCallback(
    (item: T) => {
      persist((prev) => [item, ...prev]);
    },
    [persist],
  );

  const updateItem = React.useCallback(
    (id: string, patch: Partial<T>) => {
      persist((prev) =>
        prev.map((it) => (it.id === id ? { ...it, ...patch } : it)),
      );
    },
    [persist],
  );

  const deleteItem = React.useCallback(
    (id: string) => {
      persist((prev) => prev.filter((it) => it.id !== id));
    },
    [persist],
  );

  const setAll = React.useCallback(
    (next: T[]) => {
      setItems(next);
      writeStorage(storageKey, next);
    },
    [storageKey],
  );

  const reload = React.useCallback(() => {
    const next = readStorage<T[]>(storageKey) ?? seed;
    setItems(next);
  }, [seed, storageKey]);

  return { items, ready, createItem, updateItem, deleteItem, setAll, reload };
}
