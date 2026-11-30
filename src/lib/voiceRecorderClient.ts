// Reusable MediaRecorder + /api/transcribe (Gemini Audio) fallback capture controller.
// Guarantees all MediaStream tracks are stopped cleanly on stop, cancel, error, or unmount,
// and never logs raw console.error stack traces on expected microphone permission denials.

import {
  classifySpeechError,
  normalizeAudioMimeType,
  pickSupportedRecorderMimeType,
  resolveSpeechLocale,
  type SpeechErrorClassification,
} from "./multilingualSpeech";

export interface AudioRecordingStartResult {
  ok: boolean;
  stream?: MediaStream;
  mimeType?: string;
  error?: SpeechErrorClassification;
}

export interface AudioTranscriptionResult {
  ok: boolean;
  transcript?: string;
  errorMessage?: string;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const commaIdx = result.indexOf(",");
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error("Failed to encode recorded audio"));
    reader.readAsDataURL(blob);
  });
}

export class GeminiAudioRecorderController {
  private mediaRecorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private chunks: Blob[] = [];
  private activeMimeType = "audio/webm";
  private isStopping = false;

  getStream(): MediaStream | null {
    return this.stream;
  }

  isRecording(): boolean {
    return Boolean(this.mediaRecorder && this.mediaRecorder.state === "recording");
  }

  async start(): Promise<AudioRecordingStartResult> {
    this.cancel();

    if (
      typeof window === "undefined" ||
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== "function" ||
      typeof MediaRecorder === "undefined"
    ) {
      return {
        ok: false,
        error: {
          nextMicState: "blocked",
          message: "Microphone recording is not supported in this browser—please type your symptoms or open in a supported browser",
          shouldFallbackToGemini: false,
          isPermissionError: true,
          isSilentNoSpeech: false,
        },
      };
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      this.stream = stream;
      this.chunks = [];
      this.isStopping = false;

      const preferredMime = pickSupportedRecorderMimeType(
        typeof MediaRecorder.isTypeSupported === "function"
          ? (m) => MediaRecorder.isTypeSupported(m)
          : null
      );

      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      this.activeMimeType = preferredMime || recorder.mimeType || "audio/webm";
      recorder.ondataavailable = (event: BlobEvent) => {
        if (event.data && event.data.size > 0) {
          this.chunks.push(event.data);
        }
      };

      this.mediaRecorder = recorder;
      recorder.start(250);

      return {
        ok: true,
        stream,
        mimeType: this.activeMimeType,
      };
    } catch (err: any) {
      this.cleanupTracks();
      const rawErr = err?.name || err?.message || "not-allowed";
      return {
        ok: false,
        error: classifySpeechError(rawErr),
      };
    }
  }

  async stopAndTranscribe(languageLocale: string): Promise<AudioTranscriptionResult> {
    if (!this.mediaRecorder || this.isStopping) {
      this.cleanupTracks();
      return { ok: false, errorMessage: "No active audio recording to transcribe" };
    }

    this.isStopping = true;
    const recorder = this.mediaRecorder;
    const mimeType = this.activeMimeType;

    try {
      const recordedBlob = await new Promise<Blob>((resolve, reject) => {
        const finalize = () => {
          const normalizedMime = normalizeAudioMimeType(mimeType) || "audio/webm";
          const blob = new Blob(this.chunks, { type: normalizedMime });
          resolve(blob);
        };

        if (recorder.state === "inactive") {
          finalize();
          return;
        }

        recorder.onstop = finalize;
        recorder.onerror = () => reject(new Error("Audio recording interrupted"));
        try {
          recorder.stop();
        } catch (stopErr) {
          reject(stopErr);
        }
      });

      this.cleanupTracks();

      if (!recordedBlob || recordedBlob.size < 256) {
        return {
          ok: false,
          errorMessage: "Didn't catch that—try speaking closer to the mic",
        };
      }

      const audioBase64 = await blobToBase64(recordedBlob);
      const safeMime = normalizeAudioMimeType(recordedBlob.type || mimeType) || "audio/webm";
      const canonicalLocale = resolveSpeechLocale(languageLocale);

      const response = await fetch("/api/transcribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          audioBase64,
          mimeType: safeMime,
          language: canonicalLocale,
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        return {
          ok: false,
          errorMessage:
            typeof payload?.error === "string" && payload.error.trim()
              ? payload.error.trim()
              : "Multilingual audio transcription failed—please try again or type your message",
        };
      }

      const transcript = typeof payload?.transcript === "string" ? payload.transcript.trim() : "";
      if (!transcript) {
        return {
          ok: false,
          errorMessage: "Didn't catch that—try speaking closer to the mic",
        };
      }

      return { ok: true, transcript };
    } catch {
      this.cleanupTracks();
      return {
        ok: false,
        errorMessage: "Unable to transcribe audio right now—please check your connection or type your message",
      };
    } finally {
      this.mediaRecorder = null;
      this.chunks = [];
      this.isStopping = false;
    }
  }

  cancel(): void {
    this.isStopping = true;
    if (this.mediaRecorder) {
      try {
        this.mediaRecorder.onstop = null;
        this.mediaRecorder.onerror = null;
        this.mediaRecorder.ondataavailable = null;
        if (this.mediaRecorder.state !== "inactive") {
          this.mediaRecorder.stop();
        }
      } catch {
        // Ignore stop error on already inactive recorder
      }
      this.mediaRecorder = null;
    }
    this.chunks = [];
    this.cleanupTracks();
    this.isStopping = false;
  }

  private cleanupTracks(): void {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // Ignore track stop errors
        }
      });
      this.stream = null;
    }
  }
}
