"use client";

import * as React from "react";
import { ensureStorageSeed, readStorage, writeStorage } from "./storage";

export function useAdminValue<T>({
  storageKey,
  seed,
}: {
  storageKey: string;
  seed: T;
}) {
  const [value, setValue] = React.useState<T>(seed);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const initial = ensureStorageSeed<T>(storageKey, seed);
    setValue(initial);
    setReady(true);
  }, [seed, storageKey]);

  const persist = React.useCallback(
    (next: T) => {
      setValue(next);
      writeStorage(storageKey, next);
    },
    [storageKey],
  );

  const reload = React.useCallback(() => {
    const next = readStorage<T>(storageKey) ?? seed;
    setValue(next);
  }, [seed, storageKey]);

  return { value, ready, setValue: persist, reload };
}

