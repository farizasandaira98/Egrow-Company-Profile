import type { AdminPermission, AdminRole } from "./types";

const rolePermissions: Record<AdminRole, AdminPermission[]> = {
  super_admin: [
    "dashboard.view",
    "home.manage",
    "about.manage",
    "services.manage",
    "portfolio.manage",
    "clients.manage",
    "posts.manage",
    "leads.manage",
    "seo.manage",
    "users.manage",
    "media.manage",
    "audit.view",
  ],
  editor: ["dashboard.view", "portfolio.manage", "posts.manage"],
};

export function hasPermission(role: AdminRole, permission: AdminPermission) {
  return rolePermissions[role].includes(permission);
}

export function permissionsForRole(role: AdminRole) {
  return rolePermissions[role];
}

export function roleLabel(role: AdminRole) {
  return role === "super_admin" ? "Super Admin" : "Editor";
}

