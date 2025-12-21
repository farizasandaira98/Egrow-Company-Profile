export type AdminRole = "super_admin" | "editor";

export type AdminPermission =
  | "dashboard.view"
  | "home.manage"
  | "about.manage"
  | "services.manage"
  | "portfolio.manage"
  | "clients.manage"
  | "posts.manage"
  | "leads.manage"
  | "seo.manage"
  | "users.manage"
  | "media.manage"
  | "audit.view";

export type AdminUserStatus = "active" | "disabled";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: AdminUserStatus;
  password: string; // demo-only; never store plaintext in production
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
};

export type AdminSession = {
  token: string;
  user: Omit<AdminUser, "password">;
  createdAt: string;
};

export type AdminPublishStatus = "draft" | "published";

export type AdminServiceCategory = "MEP" | "Reparasi" | "IoT" | "Desain";

export type AdminService = {
  id: string;
  slug: string;
  title: string;
  category: AdminServiceCategory;
  summary: string;
  description: string;
  icon: string;
  status: AdminPublishStatus;
  order: number;
  updatedAt: string;
};

export type AdminProject = {
  id: string;
  slug: string;
  title: string;
  category: AdminServiceCategory;
  location: string;
  year: string;
  summary: string;
  description: string;
  scope: string[];
  gallery: string[];
  tags: string[];
  status: AdminPublishStatus;
  updatedAt: string;
};

export type AdminPostStatus = "draft" | "scheduled" | "published";

export type AdminPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishDate: string; // YYYY-MM-DD
  excerpt: string;
  content: string;
  tags: string[];
  thumbnailUrl: string;
  author: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  status: AdminPostStatus;
  updatedAt: string;
};

export type AdminOrganizationCategory = "Client" | "Partner";
export type AdminOrganizationStatus = "active" | "inactive";

export type AdminOrganization = {
  id: string;
  name: string;
  logoUrl: string;
  websiteUrl: string;
  category: AdminOrganizationCategory;
  order: number;
  status: AdminOrganizationStatus;
  updatedAt: string;
};

export type AdminPageContent = {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
};

export type AdminLeadStatus = "baru" | "diproses" | "selesai";

export type AdminLead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  status: AdminLeadStatus;
  assignedToUserId: string | null;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
};

export type AdminSeoSettings = {
  metaTitleTemplate: string;
  metaDescriptionDefault: string;
  canonicalBaseUrl: string;
  ogImageDataUrl: string | null;
  sitemapEnabled: boolean; // UI only
  robotsEnabled: boolean; // UI only
  updatedAt: string;
};

export type AdminMediaKind = "image" | "pdf" | "other";

export type AdminMediaItem = {
  id: string;
  name: string;
  url: string;
  mimeType: string;
  kind: AdminMediaKind;
  size: number;
  createdAt: string;
  previewDataUrl?: string;
};

export type AdminAuditAction = "create" | "update" | "delete" | "login" | "logout";

export type AdminAuditEvent = {
  id: string;
  action: AdminAuditAction;
  entity: string;
  entityId?: string;
  actorEmail: string;
  actorRole: AdminRole;
  message: string;
  createdAt: string;
};

export type AdminPageSectionType =
  | "hero"
  | "keunggulan"
  | "highlight-layanan"
  | "preview-portofolio"
  | "cta"
  | "story"
  | "visi"
  | "misi"
  | "nilai";

export type AdminPageSection = {
  id: string;
  type: AdminPageSectionType;
  title: string;
  enabled: boolean;
  data: Record<string, string>;
  updatedAt: string;
};
