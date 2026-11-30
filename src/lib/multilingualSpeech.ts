// Pure, deterministic multilingual speech-to-text configuration, microphone state machine,
// audio MIME normalization, and error classification for Care Preempt.

export type TriageMicState = "idle" | "listening" | "processing" | "blocked";

export interface VoiceLanguageOption {
  code: string;
  bcp47: string;
  label: string;
  shortLabel: string;
  nativeName: string;
}

export const VOICE_LANGUAGES: readonly VoiceLanguageOption[] = [
  { code: "en", bcp47: "en-IN", label: "English (EN)", shortLabel: "EN", nativeName: "English" },
  { code: "te", bcp47: "te-IN", label: "తెలుగు (TE)", shortLabel: "TE", nativeName: "తెలుగు" },
  { code: "hi", bcp47: "hi-IN", label: "हिन्दी (HI)", shortLabel: "HI", nativeName: "हिन्दी" },
  { code: "ta", bcp47: "ta-IN", label: "தமிழ் (TA)", shortLabel: "TA", nativeName: "தமிழ்" },
  { code: "kn", bcp47: "kn-IN", label: "ಕನ್ನಡ (KN)", shortLabel: "KN", nativeName: "ಕನ್ನಡ" },
  { code: "bn", bcp47: "bn-IN", label: "বাংলা (BN)", shortLabel: "BN", nativeName: "বাংলা" },
  { code: "es", bcp47: "es-ES", label: "Español (ES)", shortLabel: "ES", nativeName: "Español" },
] as const;

const LOCALE_ALIAS_MAP: Record<string, string> = {
  en: "en-IN",
  "en-in": "en-IN",
  "en-us": "en-IN",
  "en-gb": "en-IN",
  english: "en-IN",
  te: "te-IN",
  "te-in": "te-IN",
  telugu: "te-IN",
  hi: "hi-IN",
  "hi-in": "hi-IN",
  hindi: "hi-IN",
  ta: "ta-IN",
  "ta-in": "ta-IN",
  tamil: "ta-IN",
  kn: "kn-IN",
  "kn-in": "kn-IN",
  kannada: "kn-IN",
  bn: "bn-IN",
  "bn-in": "bn-IN",
  bengali: "bn-IN",
  es: "es-ES",
  "es-es": "es-ES",
  "es-mx": "es-ES",
  "es-us": "es-ES",
  spanish: "es-ES",
};

export const ALLOWED_AUDIO_MIME_TYPES = [
  "audio/webm",
  "audio/mp4",
  "audio/ogg",
  "audio/wav",
  "audio/mpeg",
] as const;

export type AllowedAudioMimeType = (typeof ALLOWED_AUDIO_MIME_TYPES)[number];

export const PREFERRED_RECORDER_MIME_TYPES = [
  "audio/webm;codecs=opus",
  "audio/webm",
  "audio/mp4",
  "audio/ogg;codecs=opus",
] as const;

export const VOICE_LOCALE_STORAGE_KEY = "care_preempt_voice_locale_v1";
export const ENHANCED_MIC_STORAGE_KEY = "care_preempt_enhanced_mic_v1";
export const VOICE_PREFS_EVENT = "care-preempt-voice-prefs-changed";

/**
 * Resolves any language code, name, or BCP-47 string into the canonical
 * BCP-47 locale tag required by SpeechRecognition & SpeechSynthesis.
 */
export function resolveSpeechLocale(langOrLocale?: string | null): string {
  if (!langOrLocale || typeof langOrLocale !== "string") {
    return "en-IN";
  }
  const normalized = langOrLocale.trim().toLowerCase();
  if (LOCALE_ALIAS_MAP[normalized]) {
    return LOCALE_ALIAS_MAP[normalized];
  }
  const prefix = normalized.split(/[-_]/)[0];
  if (prefix && LOCALE_ALIAS_MAP[prefix]) {
    return LOCALE_ALIAS_MAP[prefix];
  }
  return "en-IN";
}

export function getVoiceLanguageOption(langOrLocale?: string | null): VoiceLanguageOption {
  const bcp47 = resolveSpeechLocale(langOrLocale);
  return VOICE_LANGUAGES.find((item) => item.bcp47 === bcp47) || VOICE_LANGUAGES[0];
}

export interface SpeechErrorClassification {
  nextMicState: TriageMicState;
  message: string;
  shouldFallbackToGemini: boolean;
  isPermissionError: boolean;
  isSilentNoSpeech: boolean;
}

/**
 * Maps browser SpeechRecognition and MediaDevices getUserMedia error names/codes
 * into deterministic microphone UI states and human-readable status messages.
 */
export function classifySpeechError(errorCodeOrName?: string | null): SpeechErrorClassification {
  const raw = (errorCodeOrName || "").trim().toLowerCase();

  if (
    raw === "not-allowed" ||
    raw === "service-not-allowed" ||
    raw === "notallowederror" ||
    raw === "permissiondeniederror" ||
    raw === "securityerror" ||
    raw.includes("permission denied") ||
    raw.includes("not allowed")
  ) {
    return {
      nextMicState: "blocked",
      message: "Microphone blocked—allow mic permission or open in a new tab",
      shouldFallbackToGemini: false,
      isPermissionError: true,
      isSilentNoSpeech: false,
    };
  }

  if (raw === "no-speech" || raw === "nomatch") {
    return {
      nextMicState: "idle",
      message: "Didn't catch that—try speaking closer to the mic",
      shouldFallbackToGemini: false,
      isPermissionError: false,
      isSilentNoSpeech: true,
    };
  }

  if (
    raw === "network" ||
    raw === "language-not-supported" ||
    raw === "service-unavailable" ||
    raw === "unsupported"
  ) {
    return {
      nextMicState: "idle",
      message: "Browser speech service unavailable—switching to Enhanced Multilingual Mic (Gemini Audio)",
      shouldFallbackToGemini: true,
      isPermissionError: false,
      isSilentNoSpeech: false,
    };
  }

  if (
    raw === "audio-capture" ||
    raw === "notfounderror" ||
    raw === "devicesnotfounderror" ||
    raw === "notreadableerror" ||
    raw === "trackstarterror"
  ) {
    return {
      nextMicState: "blocked",
      message: "Microphone unavailable or in use by another app—check your audio device or open in a new tab",
      shouldFallbackToGemini: false,
      isPermissionError: true,
      isSilentNoSpeech: false,
    };
  }

  if (raw === "aborted") {
    return {
      nextMicState: "idle",
      message: "",
      shouldFallbackToGemini: false,
      isPermissionError: false,
      isSilentNoSpeech: false,
    };
  }

  return {
    nextMicState: "idle",
    message: "Voice capture interrupted—tap the microphone to try again",
    shouldFallbackToGemini: false,
    isPermissionError: false,
    isSilentNoSpeech: false,
  };
}

/**
 * Normalizes a browser MIME string (e.g., "audio/webm;codecs=opus") and validates it
 * against the server's allowlist of supported audio formats.
 */
export function normalizeAudioMimeType(mime?: string | null): AllowedAudioMimeType | null {
  if (!mime || typeof mime !== "string") return null;
  const base = mime.split(";")[0].trim().toLowerCase();
  if (base === "audio/x-m4a" || base === "audio/m4a" || base === "video/mp4") {
    return "audio/mp4";
  }
  if (base === "audio/x-wav") {
    return "audio/wav";
  }
  if ((ALLOWED_AUDIO_MIME_TYPES as readonly string[]).includes(base)) {
    return base as AllowedAudioMimeType;
  }
  return null;
}

/**
 * Selects the highest-compatibility MediaRecorder MIME type supported by the browser.
 */
export function pickSupportedRecorderMimeType(
  isTypeSupported?: ((mimeType: string) => boolean) | null
): string {
  if (typeof isTypeSupported !== "function") {
    return "";
  }
  for (const candidate of PREFERRED_RECORDER_MIME_TYPES) {
    try {
      if (isTypeSupported(candidate)) {
        return candidate;
      }
    } catch {
      // Ignore browser-specific probe error and check next candidate
    }
  }
  return "";
}

/**
 * Pure state-transition helper for AI Triage microphone lifecycle:
 * idle -> listening -> processing -> idle | blocked.
 */
export type TriageMicEvent =
  | "START_LISTENING"
  | "START_PROCESSING"
  | "COMPLETE"
  | "CANCEL"
  | "BLOCK"
  | "UNBLOCK";

export function transitionTriageMicState(
  current: TriageMicState,
  event: TriageMicEvent
): TriageMicState {
  switch (event) {
    case "START_LISTENING":
      return "listening";
    case "START_PROCESSING":
      return current === "blocked" ? "blocked" : "processing";
    case "COMPLETE":
    case "CANCEL":
    case "UNBLOCK":
      return "idle";
    case "BLOCK":
      return "blocked";
    default:
      return current;
  }
}

/**
 * Builds the exact Gemini audio transcription prompt supporting all 7 languages
 * plus code-mixed Tenglish/Hinglish speech.
 */
export function buildTranscribePrompt(language?: string | null): string {
  const option = getVoiceLanguageOption(language);
  return `Transcribe this audio accurately in its spoken language (supports English, Telugu, Hindi, Tamil, Kannada, Bengali, Spanish, and code-mixed Tenglish/Hinglish). Selected UI language hint: ${option.label} (${option.bcp47}). Return ONLY the transcribed text.`;
}

export function loadPreferredVoiceLocale(): string {
  if (typeof window === "undefined") return "en-IN";
  try {
    const saved = window.localStorage.getItem(VOICE_LOCALE_STORAGE_KEY);
    return resolveSpeechLocale(saved);
  } catch {
    return "en-IN";
  }
}

export function savePreferredVoiceLocale(locale: string): string {
  const canonical = resolveSpeechLocale(locale);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(VOICE_LOCALE_STORAGE_KEY, canonical);
      window.dispatchEvent(
        new CustomEvent(VOICE_PREFS_EVENT, {
          detail: { voiceLocale: canonical },
        })
      );
    } catch {
      // Ignore storage quota / sandbox restrictions
    }
  }
  return canonical;
}

export function loadEnhancedMicMode(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(ENHANCED_MIC_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function saveEnhancedMicMode(enabled: boolean): boolean {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(ENHANCED_MIC_STORAGE_KEY, enabled ? "true" : "false");
      window.dispatchEvent(
        new CustomEvent(VOICE_PREFS_EVENT, {
          detail: { enhancedMicMode: enabled },
        })
      );
    } catch {
      // Ignore storage quota / sandbox restrictions
    }
  }
  return enabled;
}

/**
 * Safely cancels any ongoing Web Speech synthesis output before opening the microphone
 * so the mic never transcribes the app's own spoken audio.
 */
export function cancelActiveSpeechOutput(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser speechSynthesis cancellation errors
    }
  }
}
