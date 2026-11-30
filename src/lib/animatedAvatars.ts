export interface AnimatedAvatarSpec {
  id: string;
  name: string;
  tagline: string;
  palette: {
    bgFrom: string;
    bgTo: string;
    primary: string;
    accent: string;
    glow: string;
  };
  animationStyle:
    | "pulse-ring"
    | "scanner-visor"
    | "orbit-halo"
    | "aegis-scan"
    | "solar-flare"
    | "zen-breath"
    | "bio-hex"
    | "lumina-wave";
}

export const ANIMATED_AVATAR_STORAGE_KEY = "cp_animated_avatar_id";
export const ANIMATED_AVATAR_PREFIX = "animated:";

export const ANIMATED_AVATARS: AnimatedAvatarSpec[] = [
  {
    id: "pulse-guardian",
    name: "Pulse Guardian",
    tagline: "Live heartbeat wave & glowing pulse rings",
    palette: {
      bgFrom: "#0F172A",
      bgTo: "#134E4A",
      primary: "#14B8A6",
      accent: "#5EEAD4",
      glow: "rgba(20, 184, 166, 0.45)",
    },
    animationStyle: "pulse-ring",
  },
  {
    id: "cyber-medic",
    name: "Cyber Medic",
    tagline: "Precision visor scan & clinical telemetry HUD",
    palette: {
      bgFrom: "#0B1120",
      bgTo: "#1E3A8A",
      primary: "#38BDF8",
      accent: "#BAE6FD",
      glow: "rgba(56, 189, 248, 0.45)",
    },
    animationStyle: "scanner-visor",
  },
  {
    id: "nova-responder",
    name: "Nova Responder",
    tagline: "Floating rescue core with orbital shield ring",
    palette: {
      bgFrom: "#1E1B4B",
      bgTo: "#0F766E",
      primary: "#2DD4BF",
      accent: "#A5B4FC",
      glow: "rgba(45, 212, 191, 0.45)",
    },
    animationStyle: "orbit-halo",
  },
  {
    id: "aegis-bot",
    name: "Aegis Bot",
    tagline: "Autonomous clinical sentinel with optical sweep",
    palette: {
      bgFrom: "#0F172A",
      bgTo: "#334155",
      primary: "#22D3EE",
      accent: "#E2E8F0",
      glow: "rgba(34, 211, 238, 0.4)",
    },
    animationStyle: "aegis-scan",
  },
  {
    id: "solaris",
    name: "Solaris",
    tagline: "Radiant amber corona & warm floating vitality",
    palette: {
      bgFrom: "#451A03",
      bgTo: "#B45309",
      primary: "#F59E0B",
      accent: "#FDE68A",
      glow: "rgba(245, 158, 11, 0.45)",
    },
    animationStyle: "solar-flare",
  },
  {
    id: "zen-aura",
    name: "Zen Aura",
    tagline: "Calm breathing aura ripples for mindful care",
    palette: {
      bgFrom: "#064E3B",
      bgTo: "#0F766E",
      primary: "#34D399",
      accent: "#A7F3D0",
      glow: "rgba(52, 211, 153, 0.42)",
    },
    animationStyle: "zen-breath",
  },
  {
    id: "bio-sentinel",
    name: "Bio Sentinel",
    tagline: "Hexagonal biometric lattice with active pulse",
    palette: {
      bgFrom: "#172554",
      bgTo: "#0F172A",
      primary: "#60A5FA",
      accent: "#5EEAD4",
      glow: "rgba(96, 165, 250, 0.42)",
    },
    animationStyle: "bio-hex",
  },
  {
    id: "lumina-care",
    name: "Lumina Care",
    tagline: "Rose-coral vitality prism & heartbeat beacon",
    palette: {
      bgFrom: "#4C0519",
      bgTo: "#881337",
      primary: "#FB7185",
      accent: "#FECDD3",
      glow: "rgba(251, 113, 133, 0.45)",
    },
    animationStyle: "lumina-wave",
  },
];

export const DEFAULT_ANIMATED_AVATAR_ID = ANIMATED_AVATARS[0].id;

export function buildAnimatedAvatarRef(avatarId: string): string {
  const valid = getAnimatedAvatarById(avatarId);
  return `${ANIMATED_AVATAR_PREFIX}${valid.id}`;
}

export function isAnimatedAvatarRef(value?: string | null): boolean {
  return Boolean(value && value.startsWith(ANIMATED_AVATAR_PREFIX));
}

export function parseAnimatedAvatarId(value?: string | null): string | null {
  if (!value) return null;
  if (value.startsWith(ANIMATED_AVATAR_PREFIX)) {
    const rawId = value.slice(ANIMATED_AVATAR_PREFIX.length);
    if (ANIMATED_AVATARS.some((a) => a.id === rawId)) {
      return rawId;
    }
  }
  if (ANIMATED_AVATARS.some((a) => a.id === value)) {
    return value;
  }
  return null;
}

export function getAnimatedAvatarById(id?: string | null): AnimatedAvatarSpec {
  const parsed = parseAnimatedAvatarId(id);
  return (
    ANIMATED_AVATARS.find((a) => a.id === parsed) || ANIMATED_AVATARS[0]
  );
}

interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export function loadSelectedAvatarId(
  userId?: string | null,
  storage?: StorageLike | null
): string {
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
      ? window.localStorage
      : null;

  if (!store) return DEFAULT_ANIMATED_AVATAR_ID;

  if (userId) {
    try {
      const userSpecific = store.getItem(`${ANIMATED_AVATAR_STORAGE_KEY}_${userId}`);
      const parsedUser = parseAnimatedAvatarId(userSpecific);
      if (parsedUser) return parsedUser;

      const profRaw = store.getItem(`sg_profile_${userId}`);
      if (profRaw) {
        const prof = JSON.parse(profRaw);
        const parsedProf = parseAnimatedAvatarId(prof?.photo_url);
        if (parsedProf) return parsedProf;
      }
    } catch {
      // fall through to global key
    }
  }

  try {
    const globalSaved = store.getItem(ANIMATED_AVATAR_STORAGE_KEY);
    const parsedGlobal = parseAnimatedAvatarId(globalSaved);
    if (parsedGlobal) return parsedGlobal;
  } catch {
    // ignore storage access issues
  }

  return DEFAULT_ANIMATED_AVATAR_ID;
}

export function saveSelectedAvatarId(
  avatarId: string,
  userId?: string | null,
  storage?: StorageLike | null
): AnimatedAvatarSpec {
  const spec = getAnimatedAvatarById(avatarId);
  const store =
    storage !== undefined
      ? storage
      : typeof window !== "undefined"
      ? window.localStorage
      : null;

  if (store) {
    try {
      store.setItem(ANIMATED_AVATAR_STORAGE_KEY, spec.id);
      if (userId) {
        store.setItem(`${ANIMATED_AVATAR_STORAGE_KEY}_${userId}`, spec.id);
        const profKey = `sg_profile_${userId}`;
        const existingRaw = store.getItem(profKey);
        const existing = existingRaw ? JSON.parse(existingRaw) : {};
        store.setItem(
          profKey,
          JSON.stringify({
            ...existing,
            photo_url: buildAnimatedAvatarRef(spec.id),
            animated_avatar_id: spec.id,
          })
        );
      }
    } catch {
      // ignore storage quota errors
    }
  }

  if (typeof window !== "undefined" && storage === undefined) {
    window.dispatchEvent(
      new CustomEvent("profile-updated", { detail: { avatarId: spec.id } })
    );
  }

  return spec;
}
