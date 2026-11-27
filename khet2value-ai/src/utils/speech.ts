
import { LanguageCode } from '../types';
import { SUPPORTED_LANGUAGES } from '../i18n/translations';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

export interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstanceLike;

export function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;

  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };

  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function isSpeechRecognitionSupported(): boolean {
  return Boolean(getSpeechRecognitionCtor());
}

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function getBcp47ForLang(lang: LanguageCode): string {
  const configured = SUPPORTED_LANGUAGES.find(
    (language) => language.code === lang
  )?.bcp47;

  if (configured) return configured;

  const fallback: Record<string, string> = {
    kn: 'kn-IN',
    hi: 'hi-IN',
    en: 'en-IN',
  };

  return fallback[String(lang)] ?? 'en-IN';
}

function getMatchingVoice(
  voices: SpeechSynthesisVoice[],
  bcp47: string
): SpeechSynthesisVoice | undefined {
  const target = bcp47.toLowerCase();
  const targetLanguage = target.split('-')[0];

  // Prefer an exact regional match, such as kn-IN.
  return (
    voices.find((voice) => voice.lang.toLowerCase() === target) ??
    // Otherwise accept another voice for the same language,
    // such as hi-US for Hindi, if the device provides one.
    voices.find(
      (voice) => voice.lang.toLowerCase().split('-')[0] === targetLanguage
    )
  );
}

export function speakText(
  text: string,
  lang: LanguageCode,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): boolean {
  if (!isSpeechSynthesisSupported() || !text.trim()) {
    callbacks?.onError?.();
    return false;
  }

  const synthesis = window.speechSynthesis;
  const bcp47 = getBcp47ForLang(lang);

  try {
    synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = bcp47;
    utterance.rate = 0.96;

    const voices = synthesis.getVoices();
    const voice = getMatchingVoice(voices, bcp47);

    // Never deliberately use an English voice for Kannada or Hindi.
    if (!voice && bcp47.toLowerCase().startsWith('kn')) {
      callbacks?.onError?.();
      return false;
    }

    if (!voice && bcp47.toLowerCase().startsWith('hi')) {
      callbacks?.onError?.();
      return false;
    }

    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => callbacks?.onStart?.();
    utterance.onend = () => callbacks?.onEnd?.();
    utterance.onerror = () => callbacks?.onError?.();

    synthesis.speak(utterance);
    return true;
  } catch {
    callbacks?.onError?.();
    return false;
  }
}

export function stopSpeaking(): void {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function pauseSpeaking(): void {
  if (isSpeechSynthesisSupported() && window.speechSynthesis.speaking) {
    window.speechSynthesis.pause();
  }
}

export function resumeSpeaking(): void {
  if (isSpeechSynthesisSupported() && window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }
}
