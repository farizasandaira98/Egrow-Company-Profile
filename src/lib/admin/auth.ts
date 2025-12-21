import { adminStorageKeys } from "./keys";
import { appendAuditEvent } from "./audit";
import { seedUsers } from "./seeds";
import type { AdminSession, AdminUser } from "./types";
import { ensureStorageSeed, readStorage, writeStorage } from "./storage";

export const ADMIN_SESSION_KEY = "ergrow-admin-session";

function uuid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function getAdminUsers() {
  return ensureStorageSeed<AdminUser[]>(adminStorageKeys.users, seedUsers);
}

export function updateAdminUser(id: string, patch: Partial<AdminUser>) {
  const users = getAdminUsers();
  const next = users.map((u) =>
    u.id === id ? { ...u, ...patch, updatedAt: new Date().toISOString() } : u,
  );
  writeStorage(adminStorageKeys.users, next);
}

export function getAdminSession(): AdminSession | null {
  if (typeof window === "undefined") return null;

  const wrapped = readStorage<AdminSession>(ADMIN_SESSION_KEY);
  if (wrapped) return wrapped;

  const raw = window.localStorage.getItem(ADMIN_SESSION_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as AdminSession;
    if (parsed?.token && parsed?.user) return parsed;
  } catch {
    // ignore
  }

  return null;
}

export function getAdminUser() {
  return getAdminSession()?.user ?? null;
}

export function isAdminAuthed() {
  const session = getAdminSession();
  if (!session) return false;
  return session.user.status === "active";
}

export function adminLogin(email: string, password: string) {
  if (typeof window === "undefined") return false;

  const normalized = email.trim().toLowerCase();
  if (!normalized || !password) return false;

  const users = getAdminUsers();
  const match = users.find((u) => u.email.toLowerCase() === normalized);
  if (!match) return false;
  if (match.status !== "active") return false;
  if (match.password !== password) return false;

  const token = uuid();
  const session: AdminSession = {
    token,
    user: {
      id: match.id,
      name: match.name,
      email: match.email,
      role: match.role,
      status: match.status,
      createdAt: match.createdAt,
      updatedAt: match.updatedAt,
      lastLoginAt: new Date().toISOString(),
    },
    createdAt: new Date().toISOString(),
  };

  writeStorage(ADMIN_SESSION_KEY, session);
  updateAdminUser(match.id, { lastLoginAt: session.user.lastLoginAt });

  appendAuditEvent({
    action: "login",
    entity: "auth",
    message: `Login: ${match.email}`,
    actorEmail: match.email,
    actorRole: match.role,
  });
  return true;
}

export function adminLogout() {
  if (typeof window === "undefined") return;
  const user = getAdminUser();
  if (user) {
    appendAuditEvent({
      action: "logout",
      entity: "auth",
      message: `Logout: ${user.email}`,
      actorEmail: user.email,
      actorRole: user.role,
    });
  }
  window.localStorage.removeItem(ADMIN_SESSION_KEY);
}

export function defaultAdminRoute(role: AdminUser["role"]) {
  return role === "editor" ? "/admin/artikel" : "/admin/dashboard";
}
