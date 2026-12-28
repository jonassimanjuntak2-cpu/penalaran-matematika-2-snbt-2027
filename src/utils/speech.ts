import type { SpeechLang } from '../types/cbt';

/**
 * Converts LaTeX expressions and mathematical symbols into natural spoken Indonesian (or English)
 * so Web Speech API reads formulas fluidly instead of spelling backslashes or braces.
 */
export function sanitizeMathForSpeech(raw: string, lang: SpeechLang = 'id-ID'): string {
  let text = raw;

  // Replace display & inline delimiters
  text = text.replace(/\$\$/g, '. ').replace(/\$/g, ' ');

  const isEn = lang.startsWith('en');

  // Common LaTeX commands -> natural spoken phrases
  text = text
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, isEn ? '$1 over $2' : '$1 per $2')
    .replace(/\\sqrt\{([^}]+)\}/g, isEn ? 'square root of $1' : 'akar dari $1')
    .replace(/\\times/g, isEn ? ' times ' : ' kali ')
    .replace(/\\cdot/g, isEn ? ' times ' : ' kali ')
    .replace(/\\div/g, isEn ? ' divided by ' : ' dibagi ')
    .replace(/\\leq|\\le/g, isEn ? ' less than or equal to ' : ' kurang dari atau sama dengan ')
    .replace(/\\geq|\\ge/g, isEn ? ' greater than or equal to ' : ' lebih dari atau sama dengan ')
    .replace(/\\neq/g, isEn ? ' not equal to ' : ' tidak sama dengan ')
    .replace(/\\approx/g, isEn ? ' approximately ' : ' mendekati ')
    .replace(/\\implies|\\Rightarrow/g, isEn ? ' therefore ' : ' sehingga ')
    .replace(/\\to/g, isEn ? ' to ' : ' menuju ')
    .replace(/\\pi/g, 'pi')
    .replace(/\\theta/g, 'teta')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\mathbf\{([^}]+)\}/g, '$1')
    .replace(/\\left|\\right/g, '')
    .replace(/\^3/g, isEn ? ' cubed' : ' pangkat tiga')
    .replace(/\^2/g, isEn ? ' squared' : ' kuadrat')
    .replace(/\^\{([^}]+)\}/g, isEn ? ' to the power of $1' : ' pangkat $1')
    .replace(/\_\{([^}]+)\}/g, ' $1')
    .replace(/\_([a-zA-Z0-9])/g, ' $1');

  // Common unicode math/currency readability fixes
  text = text
    .replace(/Rp\s*/g, isEn ? 'rupiah ' : 'rupiah ')
    .replace(/cm²/g, isEn ? ' square centimeters' : ' sentimeter persegi')
    .replace(/cm³/g, isEn ? ' cubic centimeters' : ' sentimeter kubik')
    .replace(/km\/jam/g, 'kilometer per jam')
    .replace(/m²/g, 'meter persegi')
    .replace(/(\d+)\.(\d{3})\.(\d{3})/g, '$1$2$3')
    .replace(/(\d+),(\d+)/g, isEn ? '$1 point $2' : '$1 koma $2')
    .replace(/%/g, isEn ? ' percent' : ' persen')
    .replace(/×/g, isEn ? ' times ' : ' kali ')
    .replace(/≤/g, isEn ? ' less than or equal to ' : ' kurang dari atau sama dengan ')
    .replace(/≥/g, isEn ? ' greater than or equal to ' : ' lebih dari atau sama dengan ')
    .replace(/=/g, isEn ? ' equals ' : ' sama dengan ')
    .replace(/\+/g, isEn ? ' plus ' : ' tambah ')
    .replace(/−/g, isEn ? ' minus ' : ' kurang ')
    .replace(/→/g, isEn ? ' then ' : ' menghasilkan ')
    .replace(/[{}]/g, '')
    .replace(/\\/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  return text;
}

export interface SpeechSegment {
  text: string;
  lang: SpeechLang;
}

/**
 * Splits text containing [[en:...]] markers into ordered speech segments
 * so Indonesian and English phrases use matching system voices naturally.
 */
export function parseMultilingualSegments(input: string, defaultLang: SpeechLang = 'id-ID'): SpeechSegment[] {
  const regex = /\[\[en:([\s\S]*?)\]\]/g;
  const segments: SpeechSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      const before = input.slice(lastIndex, match.index).trim();
      if (before) segments.push({ text: sanitizeMathForSpeech(before, defaultLang), lang: defaultLang });
    }
    const enPart = match[1].trim();
    if (enPart) segments.push({ text: sanitizeMathForSpeech(enPart, 'en-US'), lang: 'en-US' });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    const rest = input.slice(lastIndex).trim();
    if (rest) segments.push({ text: sanitizeMathForSpeech(rest, defaultLang), lang: defaultLang });
  }

  return segments.length > 0 ? segments : [{ text: sanitizeMathForSpeech(input, defaultLang), lang: defaultLang }];
}

function pickVoice(lang: SpeechLang): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const prefix = lang.slice(0, 2).toLowerCase();
  const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;
  const partial = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
  return partial ?? null;
}

export type NarratorStatus = 'idle' | 'playing' | 'paused';

let activeUtteranceId = 0;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function stopNarration(): void {
  activeUtteranceId++;
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function pauseNarration(): void {
  if (isSpeechSupported() && window.speechSynthesis.speaking) {
    window.speechSynthesis.pause();
  }
}

export function resumeNarration(): void {
  if (isSpeechSupported() && window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }
}

export function speakMultilingual(
  text: string,
  defaultLang: SpeechLang,
  onEnd: () => void,
  onError?: (msg: string) => void
): void {
  if (!isSpeechSupported()) {
    onError?.('Browser ini belum mendukung fitur narator audio.');
    onEnd();
    return;
  }

  stopNarration();
  const sessionId = activeUtteranceId;
  const segments = parseMultilingualSegments(text, defaultLang);

  const speakIndex = (idx: number) => {
    if (sessionId !== activeUtteranceId) return;
    if (idx >= segments.length) {
      onEnd();
      return;
    }

    const seg = segments[idx];
    const utterance = new SpeechSynthesisUtterance(seg.text);
    utterance.lang = seg.lang;
    utterance.rate = seg.lang === 'id-ID' ? 0.98 : 0.95;
    utterance.pitch = 1.0;

    const voice = pickVoice(seg.lang);
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      if (sessionId === activeUtteranceId) speakIndex(idx + 1);
    };
    utterance.onerror = (ev) => {
      if (ev.error === 'interrupted' || ev.error === 'canceled') return;
      if (sessionId === activeUtteranceId) {
        onError?.('Gagal memutar audio. Pastikan perangkat memiliki suara bahasa yang sesuai.');
        onEnd();
      }
    };

    window.speechSynthesis.speak(utterance);
  };

  speakIndex(0);
}
