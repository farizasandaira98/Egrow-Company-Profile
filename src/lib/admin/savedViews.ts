"use client";

import * as React from "react";
import { adminStorageKeys } from "./keys";
import { readStorage, writeStorage } from "./storage";
import { slugify } from "@/lib/format";

export type AdminSavedView<T> = {
  id: string;
  name: string;
  state: T;
  scope: "built-in" | "custom";
  createdAt: string;
  updatedAt: string;
};

type StoreShape = Record<string, Array<AdminSavedView<unknown>>>;

function uuid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function readStore(): StoreShape {
  return readStorage<StoreShape>(adminStorageKeys.savedViews) ?? {};
}

function writeStore(next: StoreShape) {
  writeStorage(adminStorageKeys.savedViews, next);
}

export function useSavedViews<T>({
  namespace,
  builtIns = [],
}: {
  namespace: string;
  builtIns?: Array<{ id: string; name: string; state: T }>;
}) {
  const [ready, setReady] = React.useState(false);
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [customViews, setCustomViews] = React.useState<Array<AdminSavedView<T>>>([]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const store = readStore();
    const stored = (store[namespace] ?? []) as Array<AdminSavedView<T>>;
    setCustomViews(stored.filter((v) => v.scope === "custom"));
    setReady(true);
  }, [namespace]);

  const builtInViews = React.useMemo<Array<AdminSavedView<T>>>(() => {
    const now = new Date().toISOString();
    return builtIns.map((v) => ({
      id: v.id,
      name: v.name,
      state: v.state,
      scope: "built-in" as const,
      createdAt: now,
      updatedAt: now,
    }));
  }, [builtIns]);

  const views = React.useMemo(() => [...builtInViews, ...customViews], [
    builtInViews,
    customViews,
  ]);

  const createView = React.useCallback(
    (name: string, state: T) => {
      if (typeof window === "undefined") return null;
      const trimmed = name.trim();
      if (!trimmed) return null;

      const id = slugify(trimmed) || uuid();
      const store = readStore();
      const list = (store[namespace] ?? []) as Array<AdminSavedView<T>>;
      const exists = list.some((v) => v.id === id);
      const finalId = exists ? `${id}-${uuid().slice(0, 6)}` : id;

      const now = new Date().toISOString();
      const next: AdminSavedView<T> = {
        id: finalId,
        name: trimmed,
        state,
        scope: "custom",
        createdAt: now,
        updatedAt: now,
      };

      const nextList = [next, ...list.filter((v) => v.scope === "custom")];
      writeStore({ ...store, [namespace]: nextList });
      setCustomViews(nextList);
      setActiveId(next.id);
      return next;
    },
    [namespace],
  );

  const deleteView = React.useCallback(
    (id: string) => {
      if (typeof window === "undefined") return;
      const store = readStore();
      const list = (store[namespace] ?? []) as Array<AdminSavedView<T>>;
      const nextList = list.filter((v) => v.id !== id);
      writeStore({ ...store, [namespace]: nextList });
      setCustomViews(nextList.filter((v) => v.scope === "custom"));
      setActiveId((prev) => (prev === id ? null : prev));
    },
    [namespace],
  );

  return { ready, views, activeId, setActiveId, createView, deleteView };
}

