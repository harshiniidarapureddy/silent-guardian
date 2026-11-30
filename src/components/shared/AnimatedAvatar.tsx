import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { Check, Sparkles, X } from "lucide-react";
import {
  ANIMATED_AVATARS,
  type AnimatedAvatarSpec,
  getAnimatedAvatarById,
  isAnimatedAvatarRef,
  parseAnimatedAvatarId,
  saveSelectedAvatarId,
} from "../../lib/animatedAvatars";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: "w-7 h-7",
  sm: "w-9 h-9",
  md: "w-12 h-12",
  lg: "w-16 h-16",
  xl: "w-20 h-20",
};

interface AnimatedAvatarProps {
  avatarId?: string | null;
  size?: AvatarSize;
  className?: string;
  showLiveDot?: boolean;
  title?: string;
}

export function AnimatedAvatar({
  avatarId,
  size = "md",
  className = "",
  showLiveDot = false,
  title,
}: AnimatedAvatarProps) {
  const spec = getAnimatedAvatarById(avatarId);
  const gradId = `cp-av-grad-${spec.id}-${size}`;
  const { palette } = spec;

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 select-none ${SIZE_CLASSES[size]} ${className}`}
      title={title || spec.name}
      aria-label={`${spec.name} animated avatar`}
      data-testid={`animated-avatar-${spec.id}`}
      style={{ boxShadow: `0 6px 18px -6px ${palette.glow}` }}
    >
      <svg
        viewBox="0 0 80 80"
        className="w-full h-full rounded-full overflow-visible"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.bgFrom} />
            <stop offset="100%" stopColor={palette.bgTo} />
          </linearGradient>
        </defs>

        {/* Base circular frame */}
        <circle
          cx="40"
          cy="40"
          r="38"
          fill={`url(#${gradId})`}
          stroke={palette.primary}
          strokeWidth="2"
          strokeOpacity="0.7"
        />

        {/* Style-specific animated motif */}
        {spec.animationStyle === "pulse-ring" && (
          <g>
            <circle
              cx="40"
              cy="40"
              r="30"
              fill="none"
              stroke={palette.accent}
              strokeWidth="2"
              className="cp-avatar-pulse-ring"
            />
            <g className="cp-avatar-float">
              <circle cx="40" cy="30" r="10" fill="#FFFFFF" fillOpacity="0.95" />
              <path
                d="M24 58 C24 47 31 43 40 43 C49 43 56 47 56 58"
                fill="#FFFFFF"
                fillOpacity="0.9"
              />
              <path
                d="M17 44 L28 44 L33 34 L39 51 L45 38 L50 44 L63 44"
                fill="none"
                stroke={palette.primary}
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="cp-avatar-ecg"
              />
            </g>
          </g>
        )}

        {spec.animationStyle === "scanner-visor" && (
          <g>
            <circle
              cx="40"
              cy="40"
              r="32"
              fill="none"
              stroke={palette.primary}
              strokeWidth="1.5"
              strokeDasharray="6 6"
              className="cp-avatar-orbit"
            />
            <g className="cp-avatar-float">
              <rect
                x="23"
                y="21"
                width="34"
                height="26"
                rx="11"
                fill="#0F172A"
                stroke={palette.accent}
                strokeWidth="2"
              />
              <rect
                x="27"
                y="29"
                width="26"
                height="9"
                rx="4.5"
                fill={palette.primary}
                fillOpacity="0.28"
              />
              <rect
                x="35"
                y="30.5"
                width="10"
                height="6"
                rx="3"
                fill={palette.accent}
                className="cp-avatar-visor-scan"
              />
              <path
                d="M25 60 C27 50 33 48 40 48 C47 48 53 50 55 60"
                fill={palette.accent}
                fillOpacity="0.9"
              />
              <rect x="38" y="51" width="4" height="9" rx="1" fill="#0F172A" />
              <rect x="35.5" y="53.5" width="9" height="4" rx="1" fill="#0F172A" />
            </g>
          </g>
        )}

        {spec.animationStyle === "orbit-halo" && (
          <g>
            <g className="cp-avatar-orbit">
              <ellipse
                cx="40"
                cy="40"
                rx="32"
                ry="16"
                fill="none"
                stroke={palette.accent}
                strokeWidth="1.8"
                strokeOpacity="0.7"
              />
              <circle cx="72" cy="40" r="3.5" fill={palette.primary} />
            </g>
            <g className="cp-avatar-float">
              <polygon
                points="40,17 55,27 50,49 30,49 25,27"
                fill={palette.primary}
                fillOpacity="0.24"
                stroke={palette.accent}
                strokeWidth="2"
              />
              <circle cx="40" cy="33" r="8" fill="#FFFFFF" />
              <path
                d="M26 60 C28 52 33 50 40 50 C47 50 52 52 54 60"
                fill="#FFFFFF"
                fillOpacity="0.92"
              />
            </g>
          </g>
        )}

        {spec.animationStyle === "aegis-scan" && (
          <g>
            <circle
              cx="40"
              cy="40"
              r="31"
              fill="none"
              stroke={palette.primary}
              strokeWidth="2"
              className="cp-avatar-pulse-ring"
            />
            <g className="cp-avatar-float">
              <rect
                x="22"
                y="22"
                width="36"
                height="28"
                rx="9"
                fill="#1E293B"
                stroke={palette.primary}
                strokeWidth="2"
              />
              <circle cx="33" cy="35" r="4" fill={palette.primary} className="cp-avatar-ecg" />
              <circle cx="47" cy="35" r="4" fill={palette.primary} className="cp-avatar-ecg" />
              <rect
                x="32"
                y="43"
                width="16"
                height="2.6"
                rx="1.3"
                fill={palette.accent}
                className="cp-avatar-visor-scan"
              />
              <line x1="40" y1="14" x2="40" y2="22" stroke={palette.primary} strokeWidth="2.5" />
              <circle cx="40" cy="13" r="3" fill={palette.accent} />
              <path d="M27 59 C29 52 51 52 53 59" fill={palette.accent} fillOpacity="0.88" />
            </g>
          </g>
        )}

        {spec.animationStyle === "solar-flare" && (
          <g>
            <circle
              cx="40"
              cy="40"
              r="29"
              fill="none"
              stroke={palette.accent}
              strokeWidth="2.2"
              strokeDasharray="10 6"
              className="cp-avatar-orbit"
            />
            <circle
              cx="40"
              cy="40"
              r="22"
              fill={palette.primary}
              fillOpacity="0.3"
              className="cp-avatar-breath"
            />
            <g className="cp-avatar-float">
              <circle cx="40" cy="31" r="10.5" fill={palette.accent} />
              <path
                d="M24 58 C26 47 32 44 40 44 C48 44 54 47 56 58"
                fill="#FFFBEB"
              />
            </g>
          </g>
        )}

        {spec.animationStyle === "zen-breath" && (
          <g>
            <circle
              cx="40"
              cy="40"
              r="30"
              fill={palette.primary}
              fillOpacity="0.18"
              className="cp-avatar-breath"
            />
            <circle
              cx="40"
              cy="40"
              r="22"
              fill={palette.accent}
              fillOpacity="0.16"
              className="cp-avatar-pulse-ring"
            />
            <g className="cp-avatar-float">
              <circle cx="40" cy="31" r="9.5" fill="#ECFDF5" />
              <path
                d="M23 58 C26 47 33 44 40 44 C47 44 54 47 57 58"
                fill="#ECFDF5"
                fillOpacity="0.92"
              />
              <path
                d="M34 31 Q40 36 46 31"
                fill="none"
                stroke={palette.bgTo}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </g>
        )}

        {spec.animationStyle === "bio-hex" && (
          <g>
            <polygon
              points="40,10 66,25 66,55 40,70 14,55 14,25"
              fill="none"
              stroke={palette.accent}
              strokeWidth="1.8"
              strokeOpacity="0.7"
              className="cp-avatar-breath"
            />
            <g className="cp-avatar-float">
              <circle cx="40" cy="30" r="9.5" fill="#FFFFFF" />
              <path
                d="M25 58 C27 48 33 44 40 44 C47 44 53 48 55 58"
                fill={palette.primary}
                fillOpacity="0.9"
              />
              <path
                d="M33 52 L38 52 L40 46 L42 56 L44 52 L48 52"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="cp-avatar-ecg"
              />
            </g>
          </g>
        )}

        {spec.animationStyle === "lumina-wave" && (
          <g>
            <circle
              cx="40"
              cy="40"
              r="30"
              fill="none"
              stroke={palette.accent}
              strokeWidth="2"
              className="cp-avatar-pulse-ring"
            />
            <g className="cp-avatar-float">
              <path
                d="M40 53 C40 53 22 42 22 30 C22 24 26.5 20 31.5 20 C35.5 20 38.5 22.4 40 25.2 C41.5 22.4 44.5 20 48.5 20 C53.5 20 58 24 58 30 C58 42 40 53 40 53 Z"
                fill={palette.primary}
                fillOpacity="0.34"
                stroke={palette.accent}
                strokeWidth="2"
              />
              <path
                d="M23 36 L33 36 L37 28 L41 42 L45 33 L49 36 L58 36"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="cp-avatar-ecg"
              />
            </g>
          </g>
        )}
      </svg>

      {showLiveDot && (
        <span
          className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

interface AvatarDisplayProps {
  photoUrl?: string | null;
  fallbackAvatarId?: string | null;
  size?: AvatarSize;
  alt?: string;
  className?: string;
  showLiveDot?: boolean;
}

/**
 * Renders either the user's chosen Animated SVG/CSS Avatar (preferred default)
 * or a user-uploaded custom photo (data URI / valid local image).
 */
export function AvatarDisplay({
  photoUrl,
  fallbackAvatarId,
  size = "md",
  alt = "User profile avatar",
  className = "",
  showLiveDot = false,
}: AvatarDisplayProps) {
  const parsedFromPhoto = parseAnimatedAvatarId(photoUrl);
  const isExternalLegacy =
    Boolean(photoUrl) &&
    (photoUrl!.includes("dicebear.com") || photoUrl!.includes("unsplash.com"));

  if (
    !photoUrl ||
    isExternalLegacy ||
    isAnimatedAvatarRef(photoUrl) ||
    parsedFromPhoto
  ) {
    return (
      <AnimatedAvatar
        avatarId={parsedFromPhoto || fallbackAvatarId}
        size={size}
        className={className}
        showLiveDot={showLiveDot}
        title={alt}
      />
    );
  }

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 overflow-hidden border border-slate-200 bg-slate-100 ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={photoUrl}
        alt={alt}
        className="w-full h-full object-cover"
      />
      {showLiveDot && (
        <span
          className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

interface AnimatedAvatarGridProps {
  selectedAvatarId: string;
  onSelect: (spec: AnimatedAvatarSpec) => void;
  compact?: boolean;
}

export function AnimatedAvatarGrid({
  selectedAvatarId,
  onSelect,
  compact = false,
}: AnimatedAvatarGridProps) {
  return (
    <div
      className={`grid gap-3 ${
        compact ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-4"
      }`}
      role="radiogroup"
      aria-label="Choose Your Animated Avatar"
    >
      {ANIMATED_AVATARS.map((spec) => {
        const isSelected = spec.id === selectedAvatarId;
        return (
          <button
            key={spec.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            data-testid={`avatar-option-${spec.id}`}
            onClick={() => onSelect(spec)}
            className={`group relative rounded-2xl border p-3 text-left transition-all flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
              isSelected
                ? "border-teal-600 bg-teal-50/70 ring-2 ring-teal-500/20 shadow-sm"
                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
            }`}
          >
            {isSelected && (
              <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-teal-700 text-white flex items-center justify-center shadow-xs">
                <Check size={12} aria-hidden="true" />
              </span>
            )}
            <AnimatedAvatar avatarId={spec.id} size={compact ? "md" : "lg"} />
            <div className="mt-2.5 text-xs font-bold text-slate-900">
              {spec.name}
            </div>
            {!compact && (
              <div className="mt-0.5 text-[11px] text-slate-500 leading-snug line-clamp-2">
                {spec.tagline}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

interface AnimatedAvatarSelectorModalProps {
  open: boolean;
  selectedAvatarId: string;
  userId?: string | null;
  onSelect?: (spec: AnimatedAvatarSpec) => void;
  onClose: () => void;
}

export function AnimatedAvatarSelectorModal({
  open,
  selectedAvatarId,
  userId,
  onSelect,
  onClose,
}: AnimatedAvatarSelectorModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleChoose = (spec: AnimatedAvatarSpec) => {
    saveSelectedAvatarId(spec.id, userId);
    onSelect?.(spec);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="animated-avatar-modal-title"
      data-testid="animated-avatar-selector-modal"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50/70">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
              <Sparkles size={13} aria-hidden="true" />
              <span>Persistent User Identity</span>
            </div>
            <h2
              id="animated-avatar-modal-title"
              className="font-display text-lg font-bold text-slate-900 mt-0.5"
            >
              Choose Your Animated Avatar
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Saved automatically across reloads on your top navbar, User Profile, and Emergency & Organ Donor cards.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close animated avatar selector"
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-200/70"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 max-h-[70vh] overflow-y-auto">
          <AnimatedAvatarGrid
            selectedAvatarId={selectedAvatarId}
            onSelect={handleChoose}
          />
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs text-slate-600">
            <AnimatedAvatar avatarId={selectedAvatarId} size="xs" />
            <span>
              Active:{" "}
              <strong className="text-slate-900">
                {getAnimatedAvatarById(selectedAvatarId).name}
              </strong>
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-testid="save-avatar-selection-btn"
            className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
