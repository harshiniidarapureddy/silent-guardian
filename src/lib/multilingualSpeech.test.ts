import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  VOICE_LANGUAGES,
  buildTranscribePrompt,
  classifySpeechError,
  getVoiceLanguageOption,
  normalizeAudioMimeType,
  pickSupportedRecorderMimeType,
  resolveSpeechLocale,
  transitionTriageMicState,
} from "./multilingualSpeech";

describe("multilingualSpeech", () => {
  it("maps all 7 supported UI languages to exact BCP-47 locales", () => {
    assert.equal(VOICE_LANGUAGES.length, 7);
    assert.equal(resolveSpeechLocale("en"), "en-IN");
    assert.equal(resolveSpeechLocale("English"), "en-IN");
    assert.equal(resolveSpeechLocale("te"), "te-IN");
    assert.equal(resolveSpeechLocale("Telugu"), "te-IN");
    assert.equal(resolveSpeechLocale("hi"), "hi-IN");
    assert.equal(resolveSpeechLocale("Hindi"), "hi-IN");
    assert.equal(resolveSpeechLocale("ta"), "ta-IN");
    assert.equal(resolveSpeechLocale("Tamil"), "ta-IN");
    assert.equal(resolveSpeechLocale("kn"), "kn-IN");
    assert.equal(resolveSpeechLocale("Kannada"), "kn-IN");
    assert.equal(resolveSpeechLocale("bn"), "bn-IN");
    assert.equal(resolveSpeechLocale("Bengali"), "bn-IN");
    assert.equal(resolveSpeechLocale("es"), "es-ES");
    assert.equal(resolveSpeechLocale("Spanish"), "es-ES");
    assert.equal(resolveSpeechLocale(undefined), "en-IN");
  });

  it("returns structured language metadata including Kannada", () => {
    const kn = getVoiceLanguageOption("kn-IN");
    assert.equal(kn.bcp47, "kn-IN");
    assert.equal(kn.shortLabel, "KN");
    assert.equal(kn.nativeName, "ಕನ್ನಡ");
  });

  it("classifies microphone errors into exact human-readable messages and states", () => {
    const denied = classifySpeechError("not-allowed");
    assert.equal(denied.nextMicState, "blocked");
    assert.equal(denied.isPermissionError, true);
    assert.equal(denied.shouldFallbackToGemini, false);
    assert.equal(
      denied.message,
      "Microphone blocked—allow mic permission or open in a new tab"
    );

    const domDenied = classifySpeechError("NotAllowedError");
    assert.equal(domDenied.nextMicState, "blocked");
    assert.equal(domDenied.isPermissionError, true);

    const noSpeech = classifySpeechError("no-speech");
    assert.equal(noSpeech.nextMicState, "idle");
    assert.equal(noSpeech.isSilentNoSpeech, true);
    assert.equal(
      noSpeech.message,
      "Didn't catch that—try speaking closer to the mic"
    );

    const network = classifySpeechError("network");
    assert.equal(network.shouldFallbackToGemini, true);

    const langUnsupported = classifySpeechError("language-not-supported");
    assert.equal(langUnsupported.shouldFallbackToGemini, true);
  });

  it("transitions AI Triage microphone states cleanly across idle, listening, processing, and blocked", () => {
    let state = transitionTriageMicState("idle", "START_LISTENING");
    assert.equal(state, "listening");

    state = transitionTriageMicState(state, "START_PROCESSING");
    assert.equal(state, "processing");

    state = transitionTriageMicState(state, "COMPLETE");
    assert.equal(state, "idle");

    state = transitionTriageMicState(state, "BLOCK");
    assert.equal(state, "blocked");

    // Processing cannot override blocked until unblocked/re-started
    assert.equal(transitionTriageMicState(state, "START_PROCESSING"), "blocked");
    assert.equal(transitionTriageMicState(state, "UNBLOCK"), "idle");
  });

  it("normalizes and allowlists audio MIME types cleanly", () => {
    assert.equal(normalizeAudioMimeType("audio/webm;codecs=opus"), "audio/webm");
    assert.equal(normalizeAudioMimeType("audio/mp4"), "audio/mp4");
    assert.equal(normalizeAudioMimeType("audio/x-m4a"), "audio/mp4");
    assert.equal(normalizeAudioMimeType("audio/ogg;codecs=opus"), "audio/ogg");
    assert.equal(normalizeAudioMimeType("text/plain"), null);
    assert.equal(normalizeAudioMimeType("application/javascript"), null);
  });

  it("picks best supported MediaRecorder MIME type safely", () => {
    assert.equal(
      pickSupportedRecorderMimeType((m) => m === "audio/mp4"),
      "audio/mp4"
    );
    assert.equal(
      pickSupportedRecorderMimeType((m) => m === "audio/webm;codecs=opus"),
      "audio/webm;codecs=opus"
    );
    assert.equal(pickSupportedRecorderMimeType(() => false), "");
    assert.equal(pickSupportedRecorderMimeType(null), "");
  });

  it("builds transcription prompt supporting all 7 languages and Tenglish/Hinglish", () => {
    const prompt = buildTranscribePrompt("te-IN");
    assert.match(prompt, /Telugu/);
    assert.match(prompt, /Kannada/);
    assert.match(prompt, /Tenglish\/Hinglish/);
    assert.match(prompt, /Return ONLY the transcribed text/);
  });
});
