import type { PersistedState } from '../types/cbt';

const STORAGE_KEY = 'pm_gacor_mister_jonas_2_v1';

export const TRYOUT_DURATION_SECONDS = 42 * 60 + 30; // 42,5 menit sesuai PDF asli

export function createInitialPersistedState(): PersistedState {
  return {
    latihanAnswers: {},
    latihanTF: {},
    latihanSlideIndex: 0,
    tryoutAnswers: {},
    tryoutTF: {},
    tryoutFlags: [],
    tryoutSlideIndex: 0,
    tryoutRemainingSeconds: TRYOUT_DURATION_SECONDS,
    tryoutSubmitted: false,
    tryoutCompletedAt: null,
  };
}

export function loadPersistedState(): PersistedState {
  if (typeof window === 'undefined') return createInitialPersistedState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialPersistedState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const defaults = createInitialPersistedState();
    return {
      latihanAnswers: parsed.latihanAnswers ?? defaults.latihanAnswers,
      latihanTF: parsed.latihanTF ?? defaults.latihanTF,
      latihanSlideIndex:
        typeof parsed.latihanSlideIndex === 'number' && parsed.latihanSlideIndex >= 0
          ? parsed.latihanSlideIndex
          : 0,
      tryoutAnswers: parsed.tryoutAnswers ?? defaults.tryoutAnswers,
      tryoutTF: parsed.tryoutTF ?? defaults.tryoutTF,
      tryoutFlags: Array.isArray(parsed.tryoutFlags) ? parsed.tryoutFlags : [],
      tryoutSlideIndex:
        typeof parsed.tryoutSlideIndex === 'number' && parsed.tryoutSlideIndex >= 0
          ? parsed.tryoutSlideIndex
          : 0,
      tryoutRemainingSeconds:
        typeof parsed.tryoutRemainingSeconds === 'number' && parsed.tryoutRemainingSeconds >= 0
          ? parsed.tryoutRemainingSeconds
          : TRYOUT_DURATION_SECONDS,
      tryoutSubmitted: Boolean(parsed.tryoutSubmitted),
      tryoutCompletedAt: parsed.tryoutCompletedAt ?? null,
    };
  } catch {
    return createInitialPersistedState();
  }
}

export function savePersistedState(state: PersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearPersistedState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors gracefully
  }
}
