import type { User } from "../types";

export type LocalSyncRole = User["role"];

export const LOCAL_SYNC_MODE_KEY = "cp_local_sync_mode";

interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem?: (key: string) => void;
}

/**
 * Detects Firebase auth/unauthorized-domain (e.g. on Netlify or custom preview domains)
 * or popup environment restrictions so Care Preempt can seamlessly fall back to Local Sync Mode.
 */
export function isUnauthorizedDomainError(error: unknown): boolean {
  if (!error) return false;
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code || "")
      : "";
  const message =
    typeof error === "object" && error !== null && "message" in error
      ? String((error as { message?: unknown }).message || "")
      : String(error);

  const combined = `${code} ${message}`.toLowerCase();
  return (
    combined.includes("auth/unauthorized-domain") ||
    combined.includes("unauthorized-domain") ||
    combined.includes("domain is not authorized") ||
    combined.includes("auth/operation-not-supported-in-this-environment")
  );
}

export function buildLocalSyncUser(
  role: LocalSyncRole,
  email?: string,
  preferredName?: string
): User {
  const normalizedRole: LocalSyncRole =
    role === "hospital" || role === "admin" ? role : "patient";

  const defaults: Record<LocalSyncRole, { email: string; name: string; id: string }> = {
    patient: {
      id: "cp-local-user",
      email: "user@carepreempt.health",
      name: "Ramesh Sharma",
    },
    hospital: {
      id: "cp-local-hospital",
      email: "command@carepreempt.health",
      name: "City Trauma Emergency Command",
    },
    admin: {
      id: "cp-local-admin",
      email: "security-admin@carepreempt.health",
      name: "Platform Security Admin",
    },
  };

  const fallback = defaults[normalizedRole];
  const cleanEmail = (email || "").trim() || fallback.email;
  const derivedName =
    (preferredName || "").trim() ||
    (cleanEmail.includes("@") && email?.trim()
      ? cleanEmail.split("@")[0].replace(/[._-]+/g, " ")
      : fallback.name);

  return {
    id: `${fallback.id}-${normalizedRole}`,
    email: cleanEmail,
    role: normalizedRole,
    preferred_name: derivedName,
    created_at: new Date().toISOString(),
    onboarded: true,
  };
}

export function getLocalSyncRouteForRole(role: LocalSyncRole): string {
  if (role === "hospital") return "/hospital";
  if (role === "admin") return "/admin";
  return "/patient";
}

export function setLocalSyncModeFlag(
  active: boolean,
  storage?: StorageLike | null
): void {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
      ? window.localStorage
      : null;
  if (!store) return;
  try {
    if (active) {
      store.setItem(LOCAL_SYNC_MODE_KEY, "true");
    } else if (store.removeItem) {
      store.removeItem(LOCAL_SYNC_MODE_KEY);
    } else {
      store.setItem(LOCAL_SYNC_MODE_KEY, "false");
    }
  } catch {
    // ignore
  }
  if (typeof window !== "undefined" && storage === undefined) {
    window.dispatchEvent(new Event("local-sync-mode-changed"));
  }
}

export function isLocalSyncModeActive(storage?: StorageLike | null): boolean {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
      ? window.localStorage
      : null;
  if (!store) return false;
  try {
    return store.getItem(LOCAL_SYNC_MODE_KEY) === "true";
  } catch {
    return false;
  }
}
