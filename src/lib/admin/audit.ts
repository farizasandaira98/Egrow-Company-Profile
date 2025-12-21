import { adminStorageKeys } from "./keys";
import { seedAudit } from "./seeds";
import type { AdminAuditAction, AdminAuditEvent, AdminRole } from "./types";
import { ensureStorageSeed, writeStorage } from "./storage";

function uuid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function appendAuditEvent(input: {
  action: AdminAuditAction;
  entity: string;
  entityId?: string;
  message: string;
  actorEmail: string;
  actorRole: AdminRole;
}) {
  if (typeof window === "undefined") return;
  const current = ensureStorageSeed<AdminAuditEvent[]>(
    adminStorageKeys.audit,
    seedAudit,
  );

  const event: AdminAuditEvent = {
    id: uuid(),
    action: input.action,
    entity: input.entity,
    entityId: input.entityId,
    message: input.message,
    actorEmail: input.actorEmail,
    actorRole: input.actorRole,
    createdAt: new Date().toISOString(),
  };

  writeStorage(adminStorageKeys.audit, [event, ...current].slice(0, 500));
}

